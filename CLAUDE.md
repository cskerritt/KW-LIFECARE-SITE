# KW Life Care Planning Website (kwlifecareplanning.com)

## Project

KW Life Care Planning is the life care planning division of the Kincaid Wolstein professional services group. The site provides educational content, practice information, and intake for plaintiff and defense attorneys retaining certified life care planners on personal injury, medical malpractice, workers' compensation, and catastrophic injury matters. Coverage spans all 50 states, DC, and US territories.

## Tech Stack

- Vite + React 19 + TypeScript + Tailwind 4 + shadcn/ui patterns
- Build: `npm run build` (sitemap + `tsc -b && vite build` + prerender)
- Dev: `npm run dev`
- Production server: `node server.js` (serves `dist/` with SPA fallback)

## Deployment (Railway)

- Dockerfile-based build via `railway.json`
- Multi-stage: build with Node 20, serve with lightweight Node 20 Alpine
- Server uses Node built-in `http` module (zero runtime dependencies)
- Port: `$PORT` env var (Railway sets this), defaults to 3000

### Deploy steps:
1. Push to GitHub/GitLab
2. Connect repo in Railway dashboard
3. Railway auto-detects `railway.json` and builds with Dockerfile
4. Set custom domain in Railway settings

### Local Docker test:
```bash
docker build -t kw-lifecare .
docker run --rm -p 3000:3000 kw-lifecare
```

## Content Rules

- OBJECTIVE TONE ALWAYS - the practice serves BOTH plaintiff AND defense attorneys. Never use advocacy language.
  - DO: "Independent analysis", "objective methodology", "court-admissible", "evidence-based"
  - DON'T: "Maximize recovery", "fight for justice", "win your case"
- NO stat numbers - Do not include "25+ years", "3,000+ cases", or any specific stat counts
- NO em dashes - Use hyphens (-) not em dashes
- NO TrustBar component - removed; do not re-add credential badge strips
- NO population numbers on state or city pages
- NO "experts in this state" sidebar
- Full brand name: "KW Life Care Planning"
- Long form (when context calls for it): "Kincaid Wolstein Life Care Planning"
- Sister site: kweconomics.com (forensic economics) and the parent KWVRS practice for vocational/rehabilitation expert work

## Design System

- Colors: Navy primary (#1a2744), Teal secondary (#0d7377), Amber accent (#d4922e), Forest green (#1a6b4a)
- Fonts: Source Serif 4 (serif headlines), Inter (body), JetBrains Mono (data)
- CSS variables: defined in `src/index.css` via Tailwind `@theme`

## Key Data Files

- `src/data/states.ts` - All 56 states/territories
- `src/data/services.ts` - LCP service catalog
- `src/data/team.ts` - Leadership and certified life care planners
- `src/data/cities/` - Cities across all states (one file per state)

## Site Structure

### Core Pages
- `/` - Homepage
- `/about` - About KW Life Care Planning
- `/team` - Team directory
- `/contact` - Contact + intake form

### Services
- `/services` - Services hub
- `/services/:slug` - LCP service pillar pages
- `/services/:service/:state` - Service x State
- `/services/:service/:state/:city` - Service x State x City

### Locations
- `/locations` - Location hub with state directory
- `/locations/:state` - State hub pages
- `/locations/:state/:city` - City pages

### Resources
- `/resources/faq` - FAQ with schema.org markup

## Form Submissions

Server-side `/api/contact` and `/api/consultation` POST handlers append JSON-Lines to `data/submissions.jsonl`. The `data/` directory is created on server startup. Note: this directory is ephemeral on Railway unless a volume is attached.

## Search Console / Analytics Setup

Replace placeholders in `index.html`:
- `REPLACE_WITH_GOOGLE_CODE` - Google Search Console verification
- `REPLACE_WITH_BING_CODE` - Bing Webmaster verification
- `G-XXXXXXXXXX` - GA4 measurement ID (two occurrences)

After verification, submit `https://kwlifecareplanning.com/sitemap.xml` to Search Console.

## Workflow

Local development first. Always Docker build/run locally before pushing.

1. `npm run dev` - start dev server
2. Make changes
3. `npm run build` - verify build passes
4. `docker build -t kw-lifecare . && docker run --rm -p 3000:3000 kw-lifecare` - test Docker locally
5. Git commit
6. Push to Railway when ready
