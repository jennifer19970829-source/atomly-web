-- =================================================================
-- Atomly v0 Initial Schema
-- Created: 2026-04-26
-- Run this in Supabase Studio → SQL Editor → paste → Run
-- =================================================================

-- ENUMs
create type piece_status as enum ('draft', 'approved', 'published', 'archived');
create type swipe_direction as enum ('left', 'right');
create type mark_type as enum ('want_to_learn', 'not_interested', 'mastered');

-- =================================================================
-- 1. ATOMS — first-class entity (mental models / principles)
-- =================================================================
create table atoms (
  id uuid primary key default gen_random_uuid(),
  name_zh text not null,                 -- e.g. "創造性破壞"
  name_en text,                          -- e.g. "Creative Destruction"
  definition text not null,
  proposed_by text,                      -- e.g. "Schumpeter"
  proposed_year int,
  board text not null,                   -- discipline: AI/科技, 經濟金融, etc.
  related_atoms uuid[] default '{}',     -- network: related principles
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index idx_atoms_board on atoms(board);
create index idx_atoms_name_zh on atoms(name_zh);

-- =================================================================
-- 2. PIECES — the news demonstrations of an atom
-- =================================================================
create table pieces (
  id uuid primary key default gen_random_uuid(),
  atom_id uuid references atoms(id) on delete restrict,
  title text not null,
  hook text,                             -- italic blockquote intro
  content_md text not null,              -- main markdown body
  dna_chain jsonb,                       -- 6-step reasoning structure
  counter_view jsonb,                    -- Munger inversion (steel-manned counter args)
  source_news jsonb,                     -- {title, url, publisher, published_at}
  references_data jsonb,                 -- citations array
  visualization jsonb,                   -- optional viz spec (type + data)
  tags text[] default '{}',              -- 5-7 multi-tags from controlled vocab
  discipline text not null,              -- primary board
  difficulty int default 3 check (difficulty between 1 and 5),
  reading_minutes int default 5,
  status piece_status default 'draft',
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index idx_pieces_atom on pieces(atom_id);
create index idx_pieces_status_published on pieces(status, published_at desc);
create index idx_pieces_discipline on pieces(discipline);
create index idx_pieces_tags on pieces using gin(tags);

-- =================================================================
-- 3. USER_EVENTS — raw event log (dual-write to PostHog)
-- =================================================================
create table user_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,  -- null if anonymous
  anon_session_id text not null,
  event_type text not null,
  event_payload jsonb,
  recommendation_id uuid,                                    -- closes the loop
  source_piece_id uuid references pieces(id) on delete set null,
  session_id uuid,
  parent_event_id uuid,
  created_at timestamptz default now(),
  client_ts timestamptz,
  user_agent text,
  ip_country text,
  referrer text
);

create index idx_events_user_time on user_events(user_id, created_at desc);
create index idx_events_anon_time on user_events(anon_session_id, created_at desc);
create index idx_events_type_time on user_events(event_type, created_at desc);
create index idx_events_recommendation on user_events(recommendation_id);
create index idx_events_piece on user_events(source_piece_id);

-- =================================================================
-- 4. RECOMMENDATIONS — closed-loop tracking
-- =================================================================
create table recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  anon_session_id text not null,
  piece_id uuid references pieces(id) on delete cascade not null,
  position int,                          -- position in feed when served
  algorithm_version text,                -- e.g. "cold_start_v1", "collab_v2"
  predicted_score float,
  features jsonb,                        -- snapshot of features used
  served_at timestamptz default now(),
  -- Outcomes (filled over time):
  viewed_at timestamptz,
  view_duration_ms int,
  swipe_direction swipe_direction,
  marked mark_type,
  bookmarked boolean default false,
  quiz_attempted boolean default false,
  quiz_correct int
);

create index idx_recs_user_served on recommendations(user_id, served_at desc);
create index idx_recs_anon_served on recommendations(anon_session_id, served_at desc);
create index idx_recs_piece on recommendations(piece_id);

-- =================================================================
-- 5. USER_PROFILES — extends auth.users
-- =================================================================
create table user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  preference_vector jsonb,               -- learned implicit preferences
  saved_atom_ids uuid[] default '{}',    -- "My Atoms Library"
  total_pieces_read int default 0,
  total_atoms_saved int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- =================================================================
-- ROW LEVEL SECURITY
-- =================================================================

-- Atoms & Pieces: PUBLIC read for published, only service role writes
alter table atoms enable row level security;
alter table pieces enable row level security;

create policy "atoms_public_read"
  on atoms for select
  using (true);

create policy "pieces_public_read_published"
  on pieces for select
  using (status = 'published');

-- User events: users can insert their own, read their own
alter table user_events enable row level security;

create policy "user_events_own_insert"
  on user_events for insert
  with check (
    auth.uid() = user_id
    or (auth.uid() is null and user_id is null)
  );

create policy "user_events_own_select"
  on user_events for select
  using (
    auth.uid() = user_id
    or (auth.uid() is null and anon_session_id = current_setting('request.jwt.claims', true)::jsonb->>'anon_session_id')
  );

-- Recommendations: users can read their own
alter table recommendations enable row level security;

create policy "recommendations_own_select"
  on recommendations for select
  using (
    auth.uid() = user_id
    or (auth.uid() is null and anon_session_id = current_setting('request.jwt.claims', true)::jsonb->>'anon_session_id')
  );

-- User profiles: users can read/update their own
alter table user_profiles enable row level security;

create policy "profiles_own_select"
  on user_profiles for select
  using (auth.uid() = id);

create policy "profiles_own_update"
  on user_profiles for update
  using (auth.uid() = id);

create policy "profiles_own_insert"
  on user_profiles for insert
  with check (auth.uid() = id);

-- =================================================================
-- TRIGGER: updated_at auto-touch
-- =================================================================
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger atoms_updated_at before update on atoms
  for each row execute function set_updated_at();
create trigger pieces_updated_at before update on pieces
  for each row execute function set_updated_at();
create trigger user_profiles_updated_at before update on user_profiles
  for each row execute function set_updated_at();

-- =================================================================
-- TRIGGER: auto-create profile when auth.user created
-- =================================================================
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into user_profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- =================================================================
-- DONE. Run 0002_seed_golden_samples.sql next.
-- =================================================================
