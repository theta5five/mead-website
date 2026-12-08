# Southern California Mead Company Website

A small bilingual (English/Japanese) Astro site introducing a developing
Southern California mead company, with a Japan-focused business audience.

## Requirements

- Node.js 22.23.4 or later (see `package.json` → `engines`)
- npm

## Run locally

```bash
npm install
npm run dev
```

The dev server prints its URL. With the GitHub Pages `base` configured, the
site is served under http://localhost:4321/mead-website/.

Open:

- English: http://localhost:4321/mead-website/en/
- Japanese: http://localhost:4321/mead-website/ja/

The root redirects to the English home page.

## Run locally with Docker

```bash
docker compose up --build
```

Stop with `Ctrl+C`, or run `docker compose down`.

## Build

```bash
npm run build     # static output in dist/
npm run preview   # preview the production build
```

## Where to edit content

- `src/content/site.ts` — shared company details, navigation labels, founder
  bios, and page copy for both languages.
- `src/pages/en/` — English page routes.
- `src/pages/ja/` — Japanese page routes.
- `src/layouts/BaseLayout.astro` — shared header, footer, language switcher, and metadata.
- `src/styles/global.css` — colors, typography, spacing, and responsive styles.
- `public/images/` — approved company photography (currently placeholders).

The current copy is intentionally provisional. Replace all bracketed
placeholders and review Japanese copy with a professional Japanese-language
editor before publication.

## Current routes

| English | Japanese |
|---|---|
| `/en/` | `/ja/` |
| `/en/approach/` | `/ja/approach/` |
| `/en/founders/` | `/ja/founders/` |
| `/en/region/` | `/ja/region/` |
| `/en/contact/` | `/ja/contact/` |

The language switcher takes visitors to the equivalent page in the other
language.

## Before public launch

1. Choose the company name and domain.
2. Replace placeholder copy and founder details.
3. Add approved founder, apiary, landscape, honey, and production photographs.
4. Confirm product, production, export, and regulatory claims before publishing.
5. Add a real business email/contact destination.
6. Add privacy, legal, and any applicable alcohol-related notices appropriate to the eventual markets.
7. Review Japanese wording and business etiquette with a fluent editor.

This site intentionally has no e-commerce, database, analytics, or contact-form
backend.

## Project documentation

Planning, design, and tracking documents live in [`markdown/`](markdown/README.md).
The original design script provided for this project is kept at `python` in the
repository root.
