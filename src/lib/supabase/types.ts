/**
 * Atomly DB Types
 *
 * Mirror of supabase/migrations/0001_initial_schema.sql
 * Update both together when schema changes.
 */

export type PieceStatus = 'draft' | 'approved' | 'published' | 'archived';
export type SwipeDirection = 'left' | 'right';
export type MarkType = 'want_to_learn' | 'not_interested' | 'mastered';

export interface Atom {
  id: string;
  name_zh: string;
  name_en: string | null;
  definition: string;
  proposed_by: string | null;
  proposed_year: number | null;
  board: string;
  related_atoms: string[];
  created_at: string;
  updated_at: string;
}

export interface DnaChain {
  step1_event: string;
  step2_observation: string;
  step3_pattern: string;
  step4_principle: string;
  step5_application: string;
  step6_counter: string;
}

export interface SourceNews {
  title: string;
  url: string;
  publisher: string;
  published_at: string;
}

export interface ReferenceItem {
  type: 'book' | 'paper' | 'article' | 'essay' | 'video' | 'other';
  title: string;
  author?: string;
  year?: number;
  url?: string;
  publisher?: string;
}

export interface CounterView {
  arguments: Array<{ claim: string; attribution?: string }>;
  open_question: string;
}

export interface Piece {
  id: string;
  atom_id: string | null;
  title: string;
  hook: string | null;
  content_md: string;
  dna_chain: DnaChain | null;
  counter_view: CounterView | null;
  source_news: SourceNews | null;
  references_data: ReferenceItem[] | null;
  visualization: Record<string, unknown> | null;
  tags: string[];
  discipline: string;
  difficulty: number;
  reading_minutes: number;
  status: PieceStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  // Joined when fetched with atom
  atom?: Atom;
}

export interface UserEvent {
  id: string;
  user_id: string | null;
  anon_session_id: string;
  event_type: string;
  event_payload: Record<string, unknown> | null;
  recommendation_id: string | null;
  source_piece_id: string | null;
  session_id: string | null;
  parent_event_id: string | null;
  created_at: string;
  client_ts: string | null;
  user_agent: string | null;
  ip_country: string | null;
  referrer: string | null;
}

export interface Recommendation {
  id: string;
  user_id: string | null;
  anon_session_id: string;
  piece_id: string;
  position: number | null;
  algorithm_version: string | null;
  predicted_score: number | null;
  features: Record<string, unknown> | null;
  served_at: string;
  viewed_at: string | null;
  view_duration_ms: number | null;
  swipe_direction: SwipeDirection | null;
  marked: MarkType | null;
  bookmarked: boolean;
  quiz_attempted: boolean;
  quiz_correct: number | null;
}

export interface UserProfile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  preference_vector: Record<string, unknown> | null;
  saved_atom_ids: string[];
  total_pieces_read: number;
  total_atoms_saved: number;
  created_at: string;
  updated_at: string;
}

// Supabase Database type for typed clients
export interface Database {
  public: {
    Tables: {
      atoms: { Row: Atom; Insert: Partial<Atom>; Update: Partial<Atom> };
      pieces: { Row: Piece; Insert: Partial<Piece>; Update: Partial<Piece> };
      user_events: { Row: UserEvent; Insert: Partial<UserEvent>; Update: Partial<UserEvent> };
      recommendations: { Row: Recommendation; Insert: Partial<Recommendation>; Update: Partial<Recommendation> };
      user_profiles: { Row: UserProfile; Insert: Partial<UserProfile>; Update: Partial<UserProfile> };
    };
  };
}
