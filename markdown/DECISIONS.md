# Decisions

Short records of the main architecture and design decisions, in the spirit of
lightweight ADRs. Add new entries at the top.

## D-008 · Keep the original design script in the repository

- **Date:** 2026-12-07
- **Decision:** The file named `python` (a Python script that generated the
  original starter package) stays at the repository root, untouched.
- **Why:** It is the source design analysis for the project. The implemented
  site is an adaptation of it, and future changes may want to consult the
  original intent. It is not part of the build.

## D-007 · Hand-drawn SVG placeholders instead of generated imagery

- **Date:** 2026-12-07
- **Decision:** Ship abstract SVG landscape placeholders
  (`public/images/hero-landscape.svg`, `region-landscape.svg`) rather than
  AI-generated or stock photography.
- **Why:** The site must eventually use approved company photography. An
  obviously abstract placeholder cannot be mistaken for a real photo, while a
  realistic generated image could accidentally ship. Real files and steps are
  tracked in [IMAGE-ASSETS.md](IMAGE-ASSETS.md).

## D-006 · Docker is for local development only

- **Date:** 2026-12-07
- **Decision:** The Dockerfile runs the Astro dev server with a bind mount.
  Production is expected to be a static build (`dist/`) served by a static host
  or reverse proxy.
- **Why:** The site is fully static; containerizing a hot-reload dev server is
  useful locally but is not a production runtime. See [DEPLOYMENT.md](DEPLOYMENT.md).

## D-005 · No backend, no analytics, no e-commerce

- **Date:** 2026-12-07
- **Decision:** The site is a static introduction only. Contact is a `mailto:`
  link. No forms, cookies, or trackers.
- **Why:** The company is pre-launch and the site's job is introduction and
  relationship building. This also keeps Japanese-market privacy and consent
  questions simple until requirements are known.

## D-004 · Bilingual via a shared content module, not Astro's i18n routing

- **Date:** 2026-12-07
- **Decision:** Keep all copy for both languages in `src/content/site.ts` and
  duplicate small route files under `src/pages/en/` and `src/pages/ja/`.
- **Why:** Five pages per language is a small surface. A shared content module
  keeps translations side by side (easy review), and explicit route files keep
  page structure obvious. If the page count grows, migrate to Astro's i18n
  routing or content collections.

## D-003 · One global stylesheet with design tokens

- **Date:** 2026-12-07
- **Decision:** All styling lives in `src/styles/global.css` using CSS custom
  properties for palette and type.
- **Why:** The site is small and has a single visual language. Tokens make
  rebranding (the company name and identity are not final) a one-file change.
  Scoped component styles can be added later if the site grows.

## D-002 · Static output

- **Date:** 2026-12-07
- **Decision:** `output: 'static'` in `astro.config.mjs`; every route is
  pre-rendered.
- **Why:** No dynamic data exists. Static hosting is cheapest, fastest, and
  easiest to hand to a partner or agency in Japan.

## D-001 · Astro as the framework

- **Date:** 2026-12-07
- **Decision:** Build with Astro (currently 7.x).
- **Why:** Content-first marketing site, minimal client JavaScript, good
  file-based routing, and easy static deployment.
