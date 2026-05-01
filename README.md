# KW Life Care Planning (kwlifecareplanning.com)

Vite + React 19 + TypeScript + Tailwind 4 marketing/educational site for KW Life Care Planning, the life care planning division of the Kincaid Wolstein professional services group.

## Local development

```bash
npm install
npm run dev      # Vite dev server
npm run build    # type-check + Vite build + sitemap + prerender
npm run preview  # serve built dist/
npm test         # vitest run
```

## Production server

`node server.js` serves `dist/` with SPA fallback, gzip, security headers, and JSON-Lines persistence for `/api/contact` and `/api/consultation` submissions to `data/submissions.jsonl`.

## Deployment (Railway)

Dockerfile-based build via `railway.json`. Multi-stage: build with Node 20, serve with Node 20 Alpine. Server uses Node built-in `http` (zero runtime deps). Port: `$PORT` (Railway sets), default 3000.

Local Docker test:

```bash
docker build -t kw-lifecare .
docker run --rm -p 3000:3000 kw-lifecare
```

## Heritage

Forked from the KWVRS site (github.com/cskerritt/kwvrs-site) on 2026-05-01 and rebranded for the life care planning practice.
