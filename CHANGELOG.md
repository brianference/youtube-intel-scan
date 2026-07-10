# Changelog

## 1.1.0 — 2026-07-10

### Added

- Public **README** with architecture, env table, recruiter signals, quick wins  
- **`.env.example`** listing all runtime keys (no secrets)  
- **MIT LICENSE** file matching package license  
- **Light / dark theme toggle** (persisted) in app shell  
- Branding: **YouTube Intel Scan** (was “PM Insights” in chrome)  
- SEO meta + FOUC-safe theme init in `client/index.html`  
- GitHub About polish (description, topics) + this release  

### Changed

- Package name `rest-express` → `youtube-intel-scan`  
- Safer deploy guidance: do not embed PATs in git remotes  

### Notes

- Python workers under `server/python/` unchanged  
- Full production still needs Postgres + YouTube + Anthropic keys  
