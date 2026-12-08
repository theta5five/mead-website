# Project brief

## What this is

A small, bilingual (English / Japanese) marketing website for a developing
Southern California mead company. The site is an introduction to the company,
its approach, its region, its founders, and its business contact.

- **Primary audience for the Japanese version:** prospective Japanese
  importers, distributors, and business partners.
- **Primary audience for the English version:** general company introduction,
  partners, and anyone evaluating the founders and the region story.
- **Tone:** restrained, agricultural, craft-oriented, professional. No
  e-commerce, no hype, no product catalogue yet.

## Status snapshot (as of 2026-12-07)

| Area | State |
|---|---|
| Site structure (11 routes, EN + JA) | Done |
| Layout, header/nav, language switcher | Done |
| Global design system and responsive styles | Done |
| Page copy | Provisional — bracketed placeholders remain in company name, email, and founder bios |
| Photography | Placeholder SVGs only; real photography pending |
| Japanese copy review | Pending professional review |
| Contact destination | Placeholder `[Business email]` |
| Legal / privacy pages | Not created |
| Docker dev workflow | Done |
| Production deployment | Not configured (static build works) |

## Stack

- **Astro 7.x** (static output), TypeScript (strict config)
- No UI framework, no client-side JavaScript beyond what Astro ships by default
- One global stylesheet (`src/styles/global.css`) with CSS custom properties
- Node.js ≥ 22.23.4 (see `package.json` → `engines`)
- Docker / Docker Compose for local development

## Repository layout

```
.
├── AGENTS.md                 # Agent/dev instructions (background dev server, docs links)
├── README.md                 # Project readme (setup, routes, launch notes)
├── astro.config.mjs          # Astro config (static output; `site` not yet set)
├── package.json              # Scripts + dependencies (astro ^7.4.14)
├── python                    # Original design script (Python, kept for reference)
├── Dockerfile                # Dev container (node:24-alpine)
├── docker-compose.yml        # Local Docker dev workflow
├── .dockerignore
├── markdown/                 # This documentation set
├── public/
│   ├── favicon.svg           # Mead-drop favicon (custom)
│   └── images/               # Placeholder SVGs + README for real photography
├── src/
│   ├── content/site.ts       # All shared content (company, nav, EN/JA copy)
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro       # Redirects / → /en/
│   │   ├── en/               # home, approach, founders, region, contact
│   │   └── ja/               # home, approach, founders, region, contact
│   └── styles/global.css
└── tsconfig.json
```

## Scope

**In scope now:** static bilingual pages, company introduction, contact
information, regional story, founder bios.

**Explicitly out of scope (for now):** e-commerce, product listings, database,
analytics, contact-form backend, CMS, user accounts.

## Related documents

- Routes and pages: [SITE-MAP.md](SITE-MAP.md)
- Visual language: [DESIGN-GUIDE.md](DESIGN-GUIDE.md)
- What still needs writing: [CONTENT-INVENTORY.md](CONTENT-INVENTORY.md)
- Plan and checklists: [ROADMAP.md](ROADMAP.md), [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md)
