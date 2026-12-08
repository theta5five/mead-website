# Image assets

## Current state

| Asset | Path | Status |
|---|---|---|
| Hero background | `public/images/hero-landscape.svg` | Abstract SVG placeholder |
| Region landscape | `public/images/region-landscape.svg` | Abstract SVG placeholder |
| Founder portraits | CSS placeholder boxes (`.founder-photo`) | No images |
| Favicon | `public/favicon.svg` | Custom mead-drop mark |

The SVGs are deliberately abstract so they cannot be mistaken for real
photography. They use the site palette and are referenced from:

- `src/styles/global.css` (`.hero::before`)
- `src/pages/en/region.astro`, `src/pages/ja/region.astro`

## Required final photography

| Final filename | Use | Suggested subject |
|---|---|---|
| `hero-landscape.jpg` | Home hero background | Wide, warm Southern California landscape; enough contrast for white text overlay |
| `region-landscape.jpg` | Region page | Varied mix of native vegetation, orchards, farms, or apiaries |
| `andrew.jpg` | Founder 1 | Portrait, 4:3 crop |
| `cofounder.jpg` | Founder 2 | Portrait, 4:3 crop |

Optionally: honey close-ups, production/cellar detail, apiary shots for future
pages or a gallery.

## Photography direction

- Balanced and seasonal: green hills, native vegetation, orchards, farms, oak
  woodland, wildflowers, apiaries, honey, production detail.
- Avoid generic desert imagery and repetitive vineyard/monoculture shots.
- Do not use unlicensed photographs. Every image must be owned by the company
  or licensed for web use, with a record of the license.
- Prefer images that suggest a real working region rather than stock-photo
  perfection.

## Technical guidance

- Hero: at least 2000px wide, landscape orientation; it sits under a dark
  gradient, so favor images with a calmer lower-left area for text.
- Region: at least 1600px wide; displayed up to 440px tall with `object-fit: cover`.
- Portraits: 4:3, consistent lighting/background across founders.
- Use compressed JPEG/WebP; keep individual files well under ~500 KB.
- Write descriptive `alt` text for every content image; the hero background is
  decorative (CSS) and needs no alt.

## Replacement steps

1. Add approved photos to `public/images/`.
2. Hero: update the `url(...)` in `.hero::before` in `src/styles/global.css`.
3. Region: update the `<img src>` in both `src/pages/en/region.astro` and
   `src/pages/ja/region.astro`; remove the `.placeholder-note` block.
4. Founders: replace the `.founder-photo` div with an `<img class="founder-photo" ...>`
   (keep the existing class for sizing) in both founders pages, or move the
   photo path into `site.ts` per founder.
5. Delete the placeholder SVGs once no longer referenced.
6. Update `public/images/README.txt` if the expected filenames change.
