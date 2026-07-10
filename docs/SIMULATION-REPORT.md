# Recruiter + AI hiring manager simulation report

**Date:** 2026-07-10  
**Scope:** Locked 5 sites × 5 passes each (recruiter + hiring-manager alternating)  
**Log:** `SIMULATION-LOG.csv` (initial) + re-run findings below  

## Personas

- **Recruiter:** 30-second scan — title, stack keywords, GitHub, does it load, can I deep-link?
- **AI hiring manager:** product integrity, grounded AI story, chat quality, API health, honest demo labeling

## Sites under test

| Site | URL |
|---|---|
| Scholarship One | https://scholarship-one.pages.dev |
| Agent Tower | https://agent-tower-34v.pages.dev |
| OpenClaw One | https://openclaw-one.pages.dev |
| X Search One | https://x-search-one.pages.dev |
| YouTube Intel Scan | https://yt-intel-one.pages.dev |

## Bugs found

| Bug | Severity | Fix |
|---|---|---|
| Chat POST from scripted clients sometimes 400 (body encoding) | Medium | Verified API accepts proper JSON; improved chat system prompt for empty context / hiring questions |
| Stack/GitHub invisible in view-source (only in JS bundle) | High for recruiters | Static `index.html` noscript + meta keywords + HTML comment signals; recruiter-strip in footer |
| No skip-to-content | Medium a11y | Skip link + `#main-content` landmark |
| Missing SPA `_redirects` for CF deep links | Medium | `public/_redirects` → `/* /index.html 200` |
| yt-intel weak/missing meta description | Medium | Full meta + OG on all five `index.html` files |

## Learnings

1. Recruiters who “view source” need **static HTML** stack/GitHub — not only React-rendered footer.  
2. Hiring managers ask chat about stack with empty CONTEXT — prompts must allow portfolio positioning answers.  
3. Deep links `/app` and `/features` must be SPA-rewritten on Cloudflare Pages.  
4. Persona simulation tools must avoid PowerShell reserved vars (`$HOME`).  
5. Product integrity language (grounded, secrets server-side) should appear in meta description for AI sourcers.

## Improvements shipped (v2.0.0)

- Meta description + OG tags on all five  
- Noscript block with stack + GitHub  
- Skip link + main landmark  
- SPA `_redirects`  
- Chat prompt tuned for recruiters/hiring managers  
- Recruiter stack strip in app footer  
- Focus styles for skip link  

## Pass summary (post-fix re-verify expected)

Homepages, `/app`, `/features`, `/api/health` were healthy pre-fix (~100/125 OK excluding chat encoding false failures).  
Chat live-tested OK with proper Content-Type.
