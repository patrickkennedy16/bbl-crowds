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

## Attendance methodology
- The master dataset contains 684 match records across BBL|01–BBL|15.
- Five abandoned matches with no ball bowled have no announced crowd and are excluded from attendance averages and totals.
- Two zero-attendance matches are retained as genuine closed-door COVID-era crowds.
- BBL|10 and BBL|11 are excluded from Standard analysis by default, but can be included through the dataset selector.
- The source workbook is retained separately; website summary values are derived from the cleaned master workbook.
