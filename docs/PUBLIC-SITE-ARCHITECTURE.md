# Public product modularization

The public site (yt-intel-one) is modular:

```
yt-intel-one/src/
  App.tsx                 # routes only
  config/site.ts
  pages/
  components/
  features/insights/
  lib/
  data/
```

Canonical full-stack app remains this repo (server/, client/, shared/).
