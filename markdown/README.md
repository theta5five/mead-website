# Project documentation

Planning, design, and tracking documents for the Southern California Mead
Company website (Astro, bilingual English/Japanese).

| Document | Purpose |
|---|---|
| [PROJECT-BRIEF.md](PROJECT-BRIEF.md) | What the project is, who it is for, current status, repository layout |
| [DECISIONS.md](DECISIONS.md) | Architecture and design decisions with rationale |
| [SITE-MAP.md](SITE-MAP.md) | Routes, navigation, language switching, file map |
| [DESIGN-GUIDE.md](DESIGN-GUIDE.md) | Visual language: palette, type, components, responsive rules |
| [CONTENT-INVENTORY.md](CONTENT-INVENTORY.md) | Every piece of copy, where it lives, and what still needs real content |
| [IMAGE-ASSETS.md](IMAGE-ASSETS.md) | Photography brief, current placeholders, replacement steps |
| [JAPAN-MARKET-NOTES.md](JAPAN-MARKET-NOTES.md) | Audience notes, tone guidance, and open questions for the Japan focus |
| [ROADMAP.md](ROADMAP.md) | Phased plan from scaffold to launch |
| [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md) | Everything that must be true before the site goes public |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Local development, Docker, builds, and production hosting |
| [GITHUB-PAGES.md](GITHUB-PAGES.md) | Walkthrough for publishing to GitHub Pages (base path, Actions, custom domain) |
| [CHANGELOG.md](CHANGELOG.md) | Log of notable changes to the site |

## Source material

- The original design/analysis script provided for this project is the file
  named `python` in the repository root. It is a Python script (despite its
  name) that generates a starter package for the site. It is kept for
  reference and is not run as part of the build.
- The site in `src/` is the implemented, adapted version of that design,
  updated for the installed Astro version (7.x) and this repository layout.
