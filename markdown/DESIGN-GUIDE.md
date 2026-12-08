# Design guide

The visual language is warm, agricultural, and editorial: paper-like
backgrounds, olive and sage tones, amber accents, a serif display face, and
generous whitespace. It should feel like a small producer with a clear sense of
place, not a startup landing page.

All styles live in `src/styles/global.css`.

## Palette

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f5f2e9` | Page background, primary button fill |
| `--paper-deep` | `#e9e2d3` | Muted sections, page heroes, photo placeholders |
| `--ink` | `#292b25` | Body text |
| `--muted` | `#686b5e` | Secondary text, nav links, leads |
| `--sage` | `#65745a` | Founder card top rules, mid hills in artwork |
| `--olive` | `#394a39` | Headings, contact panel, hero base |
| `--amber` | `#a66e43` | Eyebrows, roles, placeholder-note accent |
| `--earth` | `#57483b` | Placeholder-note text |
| `--line` | `rgba(57,74,57,.18)` | Borders and dividers |

Hero overlay: dark olive gradient over the landscape image. On the hero,
eyebrows use `#e7c49c` and the second headline line `#e5d6b9`.

## Typography

| Role | Font | Notes |
|---|---|---|
| Display / headings | Playfair Display (500–600) | `--serif`; used for `h2`, hero `h1`, brand, page hero `h1` |
| Body / UI | DM Sans (400–700) | `--sans`; default body font |
| Japanese | Noto Sans JP (400–700) | `--jp`; applied via `body[lang="ja"]`, and to Japanese headings |

Key sizes:

- Hero `h1`: `clamp(2.8rem, 7vw, 5.7rem)`, tight tracking (`-.035em`)
- Page hero `h1`: `clamp(2.6rem, 6vw, 4.4rem)`
- `h2`: `clamp(2rem, 4vw, 3.2rem)`
- Eyebrow: `.75rem`, uppercase, letter-spaced
- Body line-height: `1.7`

Japanese headings drop the letter-spacing and use Noto Sans JP.

Fonts are loaded from Google Fonts via `@import` in the stylesheet. If the site
must work offline or in restricted networks, self-host the fonts instead
(see [ROADMAP.md](ROADMAP.md)).

## Spacing and shape

- Container: `min(1120px, 100% - 48px)` (32px gutters below 620px)
- Section padding: 88px (64px mobile); page hero 92px/64px (68px/48px mobile)
- Cards: 28px padding, 1px `--line` border, faint white fill
- Buttons: 46px min height, square corners (no border radius), 1px border

There are no rounded corners or shadows in the system; separation comes from
borders, background shifts, and whitespace.

## Components

| Class | Description |
|---|---|
| `.site-header` / `.header-inner` | Sticky-looking paper header with 1px bottom rule |
| `.brand` | Two-line wordmark: company name + "Southern California" / 南カリフォルニア |
| `.nav` | Inline text navigation, wraps on small screens |
| `.language` | EN / 日本語 switcher separated by a vertical rule |
| `.hero` | Full-bleed olive hero with landscape background and gradient overlay |
| `.button-primary` | Paper fill, olive text |
| `.button-secondary` | Transparent with white border (for dark backgrounds) |
| `.section` / `.section-muted` | Standard and tinted content bands |
| `.card-grid` | 3 columns → 1 column at 860px |
| `.founder-grid` | 2 columns → 1 column at 620px |
| `.founder-photo` | 4:3 placeholder box labelled "Portrait forthcoming" / 写真は準備中です |
| `.page-hero` | Tinted intro band for inner pages |
| `.contact-panel` | Olive panel with white heading and amber link |
| `.placeholder-note` | Amber-ruled note for pending content (remove when resolved) |

## Responsive behavior

- **≤ 860px:** header stacks (brand above nav + language), card grid becomes one column.
- **≤ 620px:** tighter gutters, language switcher moves above the nav, smaller nav text, shorter section padding, founder grid becomes one column.

## Accessibility notes

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and `aria-current` on
  the active nav item are in place.
- The language switcher labels are visual ("EN", "日本語"); consider adding
  `lang` attributes to those links and a clearer accessible name.
- Contrast of muted text on paper should be checked with a contrast tool
  before launch; `--muted` on `--paper` is the main candidate to verify.
- Founder photo placeholders are decorative divs; when real images arrive,
  add `alt` text describing the person.

## Imagery direction

Balanced, seasonal Southern California: green hills, native vegetation,
orchards, farms, oak woodland, apiaries, honey, and production detail. Avoid
generic desert imagery and repeated vineyard/monoculture shots. Full brief:
[IMAGE-ASSETS.md](IMAGE-ASSETS.md).
