# Changelog

Notable changes to the website and its documentation. Newest first.

## 2026-12-07

### Added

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
