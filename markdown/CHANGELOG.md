# Changelog

Notable changes to the website and its documentation. Newest first.

## 2026-12-08

### Added

- GitHub Actions workflow (`.github/workflows/deploy.yml`) to build and deploy
  the site to GitHub Pages

### Changed

- `astro.config.mjs`: set `site` to `https://theta5five.github.io` and
  `base` to `/mead-website` for the GitHub Pages project URL
- Added a `withBase()` helper in `src/content/site.ts` and applied it to
  navigation, brand/language links, favicon, hero CTAs, hero background,
  region imagery, and the root redirect
- Language switcher now derives its target from the `page` prop instead of
  parsing the URL path
- Hero background image moved from a hardcoded CSS `url()` to a
  `--hero-image` custom property set per page
- README and deployment docs updated for the `/mead-website/` local URL

### Verified

- `npm run build` succeeds; all internal links and assets emit the
  `/mead-website/` prefix

## 2026-12-07

### Added

- GitHub Pages deployment walkthrough ([GITHUB-PAGES.md](GITHUB-PAGES.md)) covering
  the `/mead-website/` base-path changes, the Actions workflow, and custom domains

- Full bilingual (EN/JA) site built from the design script (`python`):
  - `src/content/site.ts` with company info, navigation, and page copy
  - `src/layouts/BaseLayout.astro` with header, nav, language switcher, footer,
    meta description and Open Graph tags
  - Five English routes and five Japanese routes (`home`, `approach`,
    `founders`, `region`, `contact`) plus a root redirect to `/en/`
  - `src/styles/global.css` design system with palette/type tokens and
    responsive breakpoints (860px, 620px)
- Placeholder artwork:
  - `public/images/hero-landscape.svg`
  - `public/images/region-landscape.svg`
  - Custom mead-drop `public/favicon.svg`
  - `public/images/README.txt` photography instructions
- Founder portrait placeholders labelled "Portrait forthcoming" / 写真は準備中です
- Docker development workflow: `Dockerfile` (node:24-alpine), `docker-compose.yml`,
  `.dockerignore`
- Project documentation set in `markdown/` (brief, decisions, site map, design
  guide, content inventory, image assets, Japan market notes, roadmap, launch
  checklist, deployment, changelog)

### Changed

- Replaced the default Astro starter `README.md` with project-specific
  documentation
- `astro.config.mjs`: explicit static output, `site` left unset with a comment
- Japanese contact copy: kept the design's wording and fixed one corrupted
  character in "共有を進めています"

### Removed

- Astro starter files: `src/components/Welcome.astro`,
  `src/layouts/Layout.astro`, `src/assets/astro.svg`,
  `src/assets/background.svg`, `public/favicon.ico`

### Verified

- `npm run build` succeeds (11 static pages)
- Language switcher maps `/ja/approach/` ↔ `/en/approach/`
- `<html lang>` is correct per language
