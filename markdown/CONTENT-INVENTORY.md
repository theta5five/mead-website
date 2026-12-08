# Content inventory

All shared content lives in `src/content/site.ts`. Some section microcopy is
hardcoded directly in page files (noted below). This document tracks what
exists and what still needs real content.

## Placeholders that must be replaced

| Item | Current value | Location |
|---|---|---|
| Company name | `[Company Name]` | `company.name`, `company.shortName` (site.ts) |
| Business email | `[Business email]` | `company.email` (site.ts) |
| Founder 1 name | `Andrew [Last Name]` / `Andrew [姓]` | `content.en.founders` / `content.ja.founders` |
| Founder 2 name | `[Your Name]` / `[お名前]` | same |
| Founder 1 bio | Bracketed English and Japanese guidance text | same |
| Founder 2 bio | Bracketed English and Japanese guidance text | same |

Search for `[` in `src/content/site.ts` to find every placeholder. The root
`README.md` and these docs also mention them intentionally.

## Copy that exists (per language)

| Page | English source | Japanese source |
|---|---|---|
| Home | `content.en.home` | `content.ja.home` |
| Approach | `content.en.approach` (intro + 3 pillars) | `content.ja.approach` |
| Founders | `content.en.founders` (intro + 2 people) | `content.ja.founders` |
| Region | `content.en.region` (intro + 3 sections) | `content.ja.region` |
| Contact | `content.en.contact` | `content.ja.contact` |
| Navigation labels | `navigation.en` | `navigation.ja` |

## Hardcoded microcopy (outside site.ts)

These strings live in page templates and must be edited in both languages:

| String | File |
|---|---|
| "Our point of origin" | `src/pages/en/index.astro` |
| "What guides us" | `src/pages/en/index.astro` |
| "Traditional foundations. Technical care. Regional character." + 3 cards | `src/pages/en/index.astro` |
| 私たちの出発点 / 大切にしていること / heading + 3 cards | `src/pages/ja/index.astro` |
| Photography placeholder note | `src/pages/en/region.astro`, `src/pages/ja/region.astro` |
| "Portrait forthcoming" / 写真は準備中です | CSS `::before` in `src/styles/global.css` |

Decision to revisit: move the remaining hardcoded copy into `site.ts` so all
editable text is in one place.

## Copy needing review

- **Japanese copy** was written as provisional, polite business Japanese. It
  must be reviewed by a fluent professional editor (keigo level, naturalness,
  business etiquette).
- The Japanese copy uses the English word "craftsmanship" in two places
  (`home.body` and `approach.title`). Confirm whether that is intentional
  branding or should be translated.
- Founder bios are the biggest missing content: names, roles, short approved
  biographies, and photo availability.
- Company-level facts not yet written anywhere: legal name, location, year
  founded, product plans, regulatory status.

## Tone guidance

- English: calm, specific, agricultural, understated. Avoid hype and
  superlatives.
- Japanese: formal business Japanese (`です・ます`), respectful toward
  importers and distributors. Avoid literal translation of English marketing
  phrases.

## Related

- Japan audience notes: [JAPAN-MARKET-NOTES.md](JAPAN-MARKET-NOTES.md)
- Photography: [IMAGE-ASSETS.md](IMAGE-ASSETS.md)
- Launch requirements: [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md)
