# KWVRS Website (kwvrs.com)

## Project

Kincaid Wolstein Vocational and Rehabilitation Services - nationwide vocational expert, life care planning, forensic economics, and expert witness services site. ~1,400+ pages of geographic SEO coverage across all 50 states, DC, and US territories.

## Tech Stack

- Vite + React 19 + TypeScript + Tailwind 4 + shadcn/ui patterns
- Build: `npm run build` (runs `tsc -b && vite build`)
- Dev: `npm run dev`
- Production server: `node server.js` (serves `dist/` with SPA fallback)

## Deployment (Railway)

- **Dockerfile-based build** via `railway.json`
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
docker build -t kwvrs .
docker run --rm -p 3000:3000 kwvrs
```

## Content Rules

- **OBJECTIVE TONE ALWAYS** - Chris serves BOTH plaintiff AND defense attorneys. Never use advocacy language.
  - DO: "Independent analysis", "objective methodology", "court-admissible"
  - DON'T: "Maximize recovery", "fight for justice", "win your case"
- **NO stat numbers** - Do not include "25+ years", "3,000+ cases", or any specific stat counts
- **NO em dashes** - Use hyphens (-) not em dashes (-)
- **NO TrustBar component** - Removed. Do not re-add credential badge strips
- **NO population numbers** - Do not display population on state or city pages
- **NO "experts in this state" sidebar** - Do not show team members filtered by state
- **Full company name:** "Kincaid Wolstein Vocational and Rehabilitation Services"
- **Abbreviation:** KWVRS

## Design System

- **Colors:** Navy primary (#1a2744), Teal secondary (#0d7377), Amber accent (#d4922e), Forest green (#1a6b4a)
- **Fonts:** Source Serif 4 (serif headlines), Inter (body), JetBrains Mono (data)
- **CSS variables:** Defined in `src/index.css` via Tailwind `@theme`

## Key Data Files

- `src/data/states.ts` - All 56 states/territories
- `src/data/services.ts` - 8 service definitions
- `src/data/team.ts` - Leadership team
- `src/data/cities/` - ~800 cities across all states (one file per state)
- `src/data/labor/state-labor.ts` - BLS unemployment, wages, industries (51 entries)
- `src/data/labor/metro-labor.ts` - Metro-level labor data (20 metros)
- `src/data/courts/state-courts.ts` - State court systems (51 entries)
- `src/data/regulations/state-regs.ts` - Vocational rehab regulations (51 entries)

## Site Structure

### Core Pages
- `/` - Homepage
- `/about` - About KWVRS
- `/team` - Team directory
- `/contact` - Contact with office info

### Services
- `/services` - Services hub
- `/services/:slug` - Service pillar pages (8)
- `/services/:service/:state` - Service x State (~336 pages)
- `/services/:service/:state/:city` - Service x State x City (top metros)

### Locations
- `/locations` - Location hub with state directory
- `/locations/:state` - State hub pages (56)
- `/locations/:state/:city` - City pages (~800)

### Resources
- `/resources/faq` - FAQ with schema.org markup

## Form Submissions

Contact and consultation form submissions are saved server-side to `data/submissions.jsonl` (JSON Lines format, one entry per line). Each entry includes a `type` field (`"contact"` or `"consultation"`), a `timestamp`, and all submitted fields.

The API endpoints are:
- `POST /api/contact` - required fields: `name`, `email`, `message`
- `POST /api/consultation` - required fields: `name`, `email`

The `data/` directory is created automatically on server startup. In Docker, it is pre-created by the Dockerfile (`RUN mkdir -p data`). Note: this directory is ephemeral in Railway - submissions will not persist across deploys unless a Railway volume is attached.

## Google Search Console Setup

1. Go to [Google Search Console](https://search.google.com/search-console) and add `kwvrs.com` as a property.
2. Choose "HTML tag" verification. Copy the `content` value from the verification meta tag.
3. In `index.html`, replace `REPLACE_WITH_YOUR_VERIFICATION_CODE` with the copied value.
4. Deploy the updated `index.html` (it will be included in the next build).
5. Click "Verify" in Search Console.
6. After verification, submit the sitemap at: `https://kwvrs.com/sitemap.xml`

## Google Analytics Setup

1. Go to [Google Analytics](https://analytics.google.com) and create a GA4 property for `kwvrs.com`.
2. Copy the Measurement ID (format: `G-XXXXXXXXXX`).
3. In `index.html`, replace both instances of `G-XXXXXXXXXX` with your Measurement ID.
4. Deploy - Analytics will begin tracking on next visit.

## Workflow

Local development only (for now). No remote server deployment until approved.

1. `npm run dev` - Start dev server
2. Make changes
3. `npm run build` - Verify build passes
4. `docker build -t kwvrs . && docker run --rm -p 3000:3000 kwvrs` - Test Docker locally
5. Git commit
6. Push to Railway when ready
