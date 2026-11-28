# BBL Crowds 2.0

The definitive Big Bash League attendance analytics platform.

## Stack
- React + TypeScript + Vite
- Recharts for interactive data visualisations
- Static-first architecture, suitable for Cloudflare Pages

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
The production site is generated in `dist/`.

## Match archive
The complete 684-match dataset is stored in `public/data/matches.json.gz` as gzip-compressed JSON. The Data Explorer decompresses it in the browser and supports text search, season and attendance-status filters, plus CSV export.

## Attendance methodology
- 684 match records across BBL|01–BBL|15.
- 677 positive attendance figures, two genuine zero-attendance closed-door matches and five abandoned matches without an announced crowd.
- Unknown attendance is null and excluded from averages; closed-door zeroes remain in calculations.
- BBL|10 and BBL|11 are retained in the archive but excluded from Standard analysis by default.
- 29 source venue labels are mapped to 21 canonical physical venues, with the original source label retained for audit.
- Perth Scorchers* is consolidated into Perth Scorchers.
- The BBL|04 Grand Final at Manuka is explicitly marked neutral. Other venue relationships remain unclassified until a historical home-ground reference is verified.

See [docs/data-model.md](docs/data-model.md) for the full field definitions and mapping rules.
