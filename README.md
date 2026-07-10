# YouTube Intel Scan

**Extract structured product-management insights from real YouTube transcripts.**

Add a channel or video → fetch metadata → pull transcripts → run Claude analysis that stays **grounded in the transcript text** (nuggets, why it matters, actionable steps, RICE score, tools, prompts).

> Portfolio full-stack product: React + Express + TypeScript + Python workers + PostgreSQL. Built for PMs and builders who learn from public video content at scale.

## Why it matters

| Problem | What this app does |
|---|---|
| Hours of long-form video | Transcript pipeline + searchable library |
| Generic AI summaries | Elite framework fields tied to quotes from the transcript |
| Scattered notes | Channels → videos → transcripts → insights data model |
| Cloud IP blocks on YouTube | Proxy fallbacks (Cloudflare worker / optional Netlify function) |

## Features

- **Channel & video ingest** — YouTube Data API for metadata; Shorts filtered out  
- **Transcript download** — Python `youtube-transcript-api` + optional residential proxy / edge proxies  
- **AI PM analysis** — Claude extracts categorized insights with RICE priority  
- **Concurrent analysis** — multiple videos at once  
- **Exports** — markdown for transcripts and insight packs  
- **Light / dark UI** — persisted theme toggle  
- **Ops-friendly** — Zod validation, status tracking, toast feedback  

## Stack

| Layer | Tech |
|---|---|
| Client | React 18, TypeScript, Wouter, TanStack Query, shadcn/ui, Tailwind, Vite |
| Server | Node Express, Drizzle ORM, **Supabase Postgres** (or any Postgres) |
| Workers | Python (YouTube fetch, transcripts, Claude analysis) |
| Public product site | **Cloudflare Pages** — [yt-intel-one.pages.dev](https://yt-intel-one.pages.dev) |
| Data API (public site) | Cloudflare Functions → Supabase REST (`yt_insights`, `yt_channels`, `yt_videos`) |
| Edge options | Cloudflare Worker transcript proxy (preferred); Netlify path is legacy |

**Public URL:** https://yt-intel-one.pages.dev

## Architecture

```
Browser (React)
  → Express API (server/routes.ts)
      → PostgreSQL (channels, videos, transcripts, insights)
      → Python scripts (server/python/*) for YouTube + Claude
      → Optional: CLOUDFLARE_WORKER_URL / NETLIFY_FUNCTION_URL transcript proxies
```

## Quick start

### Prerequisites

- Node 20+
- Python 3.11+ with deps from `pyproject.toml` / `uv`
- PostgreSQL (`DATABASE_URL`)
- API keys (see `.env.example`)

### Setup

```bash
cp .env.example .env
# fill DATABASE_URL, YOUTUBE_API_KEY, ANTHROPIC_API_KEY, …

npm install
npm run db:push
npm run dev
```

App defaults to http://localhost:5000

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server (API + Vite) |
| `npm run build` | Production client + server bundle |
| `npm start` | Run production server |
| `npm run check` | TypeScript check |
| `npm run db:push` | Push Drizzle schema |

## Environment variables

See **[`.env.example`](.env.example)** for the full list. Core:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string |
| `YOUTUBE_API_KEY` | YouTube Data API v3 |
| `ANTHROPIC_API_KEY` | Claude analysis |
| `CLOUDFLARE_WORKER_URL` | Optional transcript proxy |
| `NETLIFY_FUNCTION_URL` | Optional legacy transcript proxy |
| `RESIDENTIAL_PROXY_URL` | Optional proxy for blocked IPs |
| `PORT` | Server port (default `5000`) |

**Never commit `.env`.** Prefer environment injection on the host (Railway, Render, Fly, etc.).

## Engineering signals (recruiters)

- Full-stack TypeScript with a clear domain model  
- Multi-language orchestration (Node + Python child processes)  
- AI product design with structured outputs, not free-form chat only  
- Production pragmatism: proxy fallbacks when cloud IPs are blocked  
- UI craft: accessible components, mobile sidebar, light/dark  

## Related portfolio apps

- [Social Pulse](https://github.com/brianference/social-pulse) — multi-platform social intel UI  
- [Trip One](https://github.com/brianference/trip-one) — grounded AI trip planner  
- [Agent Tower](https://github.com/brianference/agent-tower) — AI agent cost / session ops  

## Quick wins next

- Demo mode with seeded channels when `DATABASE_URL` is absent  
- Cloudflare Pages + Functions deploy path (prefer over Netlify for this stack)  
- Rate-limit Claude analysis per IP  
- Insight search embeddings  
- Public read-only demo deployment  

## Docs in repo

- `replit.md` — historical architecture notes  
- `DEPLOYMENT_NOTES.md`, `cloudflare-worker/` — edge transcript proxy  
- `design_guidelines.md` — UI guidance  
- `CHANGELOG.md` — release history  

## License

MIT — see [`LICENSE`](LICENSE).

## Author

[Brian Ference](https://github.com/brianference)
