# Atomly

> 原則的原子。從每日新聞萃取永恆的思考工具。

Mobile-first knowledge product for Chinese-speaking knowledge workers.
Each "atom" = a timeless mental model demonstrated by today's news.

**Live**: [atomly.app](https://atomly.app) (coming soon)
**Demo prototype**: [atomly-roan.vercel.app](https://atomly-roan.vercel.app)

---

## Stack

- **Framework**: Next.js 15 (App Router) + React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS (system fonts, indigo accent, white bg)
- **Backend**: Supabase (Postgres + Auth + Storage)
- **Auth**: Magic link via Resend
- **Analytics**: PostHog (US host)
- **Errors**: Sentry
- **LLM**: Anthropic Claude (content generation pipeline)
- **Hosting**: Vercel (Edge Functions + ISR)
- **Domain**: atomly.app (registered via Cloudflare)

---

## Getting Started

### Local development

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.local.example .env.local
# Edit .env.local with your keys (see /蘇格拉底的孤島/.env.local for source)

# 3. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Deploy

Push to `main` branch → Vercel auto-deploys.

```bash
git push origin main
```

---

## Project Structure

```
atomly-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx          Root layout (brand meta + body)
│   │   ├── page.tsx            Home (Tier 1: placeholder)
│   │   ├── globals.css         Tailwind + brand tokens
│   │   └── api/
│   │       └── health/         GET /api/health (uptime check)
│   └── (future folders)
│       ├── components/         UI components
│       ├── lib/                supabase, sentry, analytics clients
│       └── middleware.ts       Anonymous session + EU geo-block
├── public/                     Static assets (favicon, og-image)
├── package.json
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Brand & Design

Locked design direction (see `/蘇格拉底的孤島/02_產品設計/Atomly_Spec_v0.4_PatchNotes.md`):

- **Colors**: White bg, black text, **indigo accent** (`#4F46E5`)
- **Fonts**: System sans-serif only (no custom font load)
- **Look & feel**: Linear / Notion / Substack-level minimalist
- **Forbidden**: Dark mode, classic serif, gold/marble themes (rejected in v0.5_Academy experiment)

---

## Phase Roadmap

- **Tier 1 (now)**: Static "Hello Atomly" placeholder + brand identity ← you are here
- **Tier 2**: Supabase 4 tables + RLS + middleware + auth flow
- **Tier 3**: Feed page (6 cards, 5 golden samples) + Piece detail
- **Tier 4**: Cold-start recommendation + analytics tracking
- **Tier 5**: Soft launch 5/16

See `/蘇格拉底的孤島/Atomly_Master_TODO.md` for full plan.

---

## License

UNLICENSED · Personal project · 2026

---

*Built solo by Jennifer with Claude.*
