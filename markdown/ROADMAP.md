# Roadmap

Phased plan. Check items off as they are completed; keep this file in sync with
[CHANGELOG.md](CHANGELOG.md).

## Phase 0 · Scaffold ✅

- [x] Astro project with TypeScript strict config
- [x] Static output
- [x] Docker dev workflow

## Phase 1 · Bilingual site structure ✅

- [x] Shared content module for EN/JA
- [x] Base layout with header, nav, footer, language switcher
- [x] Five pages per language + root redirect
- [x] Global design system and responsive styles
- [x] Favicon and SVG image placeholders
- [x] Project documentation set

## Phase 2 · Real content (next)

- [ ] Decide the company name and update `company.name` / `shortName`
- [ ] Add the real business email and update the Contact page
- [ ] Write and approve founder names, roles, and bios (EN + JA)
- [ ] Review all page copy for accuracy and tone
- [ ] Remove all bracketed placeholders (`grep -n "\[" src/content/site.ts`)
- [ ] Move remaining hardcoded page copy into `site.ts`

## Phase 3 · Photography

- [ ] Shoot or select approved hero and region photography
- [ ] Obtain founder portraits
- [ ] Optimize images and add `alt` text
- [ ] Replace SVG placeholders and remove `.placeholder-note` blocks
- See [IMAGE-ASSETS.md](IMAGE-ASSETS.md)

## Phase 4 · Japanese localization review

- [ ] Professional review of all Japanese copy
- [ ] Confirm business etiquette and keigo level
- [ ] Decide the fate of "craftsmanship" in Japanese copy
- See [JAPAN-MARKET-NOTES.md](JAPAN-MARKET-NOTES.md)

## Phase 5 · Legal and compliance

- [ ] Privacy policy page (if any data is collected)
- [ ] Legal/imprint page as required
- [ ] Alcohol-related notices appropriate to the markets
- [ ] Confirm regulatory claims before publishing

## Phase 6 · Technical launch readiness

- [ ] Set `site` in `astro.config.mjs` to the production domain
- [ ] Add `robots.txt` and a sitemap (`@astrojs/sitemap` or manual)
- [ ] Add a 404 page
- [ ] Add Open Graph image
- [ ] Self-host fonts (optional, for offline/privacy)
- [ ] Accessibility pass (contrast, language attributes, focus states)
- [ ] Production deployment target and domain (GitHub Pages: [GITHUB-PAGES.md](GITHUB-PAGES.md))
- See [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md)

## Later / optional

- [ ] Product pages when the product line is real
- [ ] Contact form with a backend or form service
- [ ] Analytics (only with a privacy decision)
- [ ] Content collections or CMS if the page count grows
- [ ] Astro i18n routing if routes multiply
