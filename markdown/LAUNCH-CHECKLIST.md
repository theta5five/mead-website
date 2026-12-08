# Launch checklist

Everything below should be true before the site is public. Tick items only
when verified.

## Content

- [ ] Company name chosen and set in `src/content/site.ts`
- [ ] No bracketed placeholders remain (`grep -rn "\[" src/`)
- [ ] Founder names, roles, and approved bios are final
- [ ] Every page reads correctly in both languages
- [ ] Claims about products, production, history, and regional sourcing are accurate

## Japanese localization

- [ ] All Japanese copy reviewed by a fluent editor
- [ ] Keigo level appropriate for B2B correspondence
- [ ] Page titles and navigation reviewed
- [ ] "craftsmanship" wording decided
- [ ] Japanese line breaks and long-word wrapping checked on mobile

## Photography and visual assets

- [ ] Hero photography approved and in place
- [ ] Region photography approved and in place
- [ ] Founder portraits in place (or intentionally omitted)
- [ ] All images licensed/owned, compressed, and have alt text
- [ ] Placeholder SVGs and `.placeholder-note` blocks removed
- [ ] Favicon and social/OG image final

## Contact and business

- [ ] Real business email address live (Contact page `mailto:`)
- [ ] Email actually receives mail; consider a Japanese-market-friendly address
- [ ] Domain registered and `site` set in `astro.config.mjs`
- [ ] Company legal details decided (if published)

## Legal and compliance

- [ ] Privacy policy (if any data collection)
- [ ] Legal/imprint page as needed
- [ ] Alcohol-related notices appropriate to target markets
- [ ] Regulatory claims confirmed before publication
- [ ] Image and font licenses compatible with public use

## Technical

- [ ] `npm run build` passes
- [ ] All 11 routes render correctly (EN and JA)
- [ ] Root `/` redirects to `/en/`
- [ ] Language switcher maps to the equivalent page
- [ ] 404 page exists
- [ ] `robots.txt` and sitemap added
- [ ] Metadata/OG tags verified with the real domain
- [ ] Accessibility pass (contrast, `aria-current`, language attributes, focus)
- [ ] Tested on mobile widths (≤ 620px) and desktop
- [ ] Production hosting configured and backed up

## Post-launch

- [ ] Add the site URL to business cards / partner emails
- [ ] Update docs and [CHANGELOG.md](CHANGELOG.md)
- [ ] Decide on analytics (with privacy review) or leave none
