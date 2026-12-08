# Site map

## Routes

| Path | Language | Page | Source file |
|---|---|---|---|
| `/` | — | Redirects to `/en/` | `src/pages/index.astro` |
| `/en/` | EN | Home | `src/pages/en/index.astro` |
| `/en/approach/` | EN | Our Approach | `src/pages/en/approach.astro` |
| `/en/founders/` | EN | Founders | `src/pages/en/founders.astro` |
| `/en/region/` | EN | Our Region | `src/pages/en/region.astro` |
| `/en/contact/` | EN | Contact | `src/pages/en/contact.astro` |
| `/ja/` | JA | ホーム | `src/pages/ja/index.astro` |
| `/ja/approach/` | JA | 私たちの姿勢 | `src/pages/ja/approach.astro` |
| `/ja/founders/` | JA | 創業者 | `src/pages/ja/founders.astro` |
| `/ja/region/` | JA | 地域と蜂蜜 | `src/pages/ja/region.astro` |
| `/ja/contact/` | JA | お問い合わせ | `src/pages/ja/contact.astro` |

URLs use trailing slashes because Astro's default build format is directory
(`/en/approach/index.html`).

> **Deployment base path:** the site is configured for a GitHub Pages project
> site, so every URL is served under `/mead-website/` (e.g.
> `/mead-website/en/approach/`). Internal links are built with `withBase()` from
> `src/content/site.ts`. See [GITHUB-PAGES.md](GITHUB-PAGES.md).

## Navigation

- Header nav items come from `navigation.en` / `navigation.ja` in
  `src/content/site.ts`.
- The current page is marked with `aria-current="page"`.
- The brand links to `/{lang}/`.

## Language switcher

The switcher lives in `src/layouts/BaseLayout.astro` and rewrites the current
path's language prefix:

- `/en/approach/` → EN active; 日本語 links to `/ja/approach/`
- `/ja/region/` → 日本語 active; EN links to `/en/region/`

Implementation: `currentPath.replace(/^\/(en|ja)(?=\/|$)/, '/<target>')`.
If the path has no language prefix (only possible on `/`, which redirects),
both links resolve to the same path.

## Layout

`src/layouts/BaseLayout.astro` renders everything around page content:

- `<html lang="en|ja">` and `<body lang>` (the body attribute drives the
  Japanese font switch in CSS)
- Meta description, Open Graph title/description/type/locale, favicon
- Header: brand, main nav, language switcher
- `<main><slot /></main>`
- Footer: copyright year, company name, location line

Pages pass props: `lang`, `page` (nav key), and optional `title` (used in
`<title>` as `title | company`).

## Page anatomy

| Pattern | Used by | Markup |
|---|---|---|
| Hero | Home (both languages) | `.hero` with background image + overlay |
| Section + card grid | Home, Approach, Region | `.section`, `.card-grid`, `.card` |
| Page hero | All inner pages | `.page-hero` with eyebrow, h1, lead |
| Founder grid | Founders | `.founder-grid`, `.founder-card`, `.founder-photo` placeholder |
| Contact panel | Contact | `.contact-panel` on olive background |
| Placeholder note | Region | `.placeholder-note` (remove once real photography is in) |

## Adding a new page

1. Add copy to both languages in `src/content/site.ts`.
2. Add nav entries for both languages (`href`, `label`, `key`).
3. Create `src/pages/en/<page>.astro` and `src/pages/ja/<page>.astro`.
4. Pass `lang`, `page` (matching the nav key), and `title`.
