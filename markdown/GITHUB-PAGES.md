# Publishing to GitHub Pages

A walkthrough for deploying this Astro site from
`github.com/theta5five/mead-website` to GitHub Pages.

## Will I need modifications?

Depends on the URL you want:

| Setup | Resulting URL | Code changes |
|---|---|---|
| **Project page** (default for this repo) | `https://theta5five.github.io/mead-website/` | `site` + `base` + prefix every internal link and asset |
| **Custom domain** | `https://your-domain.com/` | Only `site` (plus `public/CNAME`) |
| **User site** (repo named `theta5five.github.io`) | `https://theta5five.github.io/` | Only `site` |

The project page is the important case: the site is served from a **subpath**
(`/mead-website/`), not the domain root. Astro's `base` option changes the
build's base URL, but it does **not** rewrite hardcoded root-absolute links
(`/en/`, `/images/...`). Without changes, every link and image would point at
`https://theta5five.github.io/en/` instead of
`https://theta5five.github.io/mead-website/en/`.

If you use a custom domain, the site lives at the root and nothing below this
section applies beyond setting `site` and adding `CNAME` (see
[Option B](#option-b-custom-domain)).

## Option A: project page (with `base`)

> **Status:** already implemented in this repository (2026-12-08). The steps
> below document what was done and how to reproduce it.

### 1. Configure Astro

```js
// astro.config.mjs
export default defineConfig({
  site: 'https://theta5five.github.io',
  base: '/mead-website',
  output: 'static',
});
```

### 2. Add a base-aware link helper

At the top of `src/content/site.ts`:

```ts
// "/mead-website/" on GitHub Pages, "/" locally -> "" after trimming
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export const withBase = (path: string) => `${base}${path}`;
```

`import.meta.env.BASE_URL` comes from the `base` config, so the same code works
locally (`/en/`) and on Pages (`/mead-website/en/`).

### 3. Prefix every internal link and asset

These are all the root-absolute paths in the project:

| File | What to change |
|---|---|
| `src/content/site.ts` | All 10 navigation `href`s: `withBase("/en/")` etc. |
| `src/layouts/BaseLayout.astro` | Favicon `href`, brand link, language switcher |
| `src/pages/en/index.astro`, `src/pages/ja/index.astro` | Hero CTA links |
| `src/pages/index.astro` | Root redirect target |
| `src/styles/global.css` | Hero background `url('/images/hero-landscape.svg')` |
| `src/pages/en/region.astro`, `src/pages/ja/region.astro` | Region `<img src>` |

Examples:

```ts
// site.ts navigation
{ href: withBase("/en/"), label: "Home", key: "home" },
```

```astro
<!-- BaseLayout -->
<link rel="icon" type="image/svg+xml" href={withBase("/favicon.svg")} />
<a class="brand" href={withBase(`/${lang}/`)} aria-label={company.name}>
```

```js
// BaseLayout language switcher - derive from the page prop,
// so the base path never needs to be parsed out of the URL
const languagePath = (target) =>
  withBase(page === "home" ? `/${target}/` : `/${target}/${page}/`);
```

```astro
<!-- src/pages/index.astro -->
---
return Astro.redirect(`${import.meta.env.BASE_URL}en/`);
---
```

The hero background lives in CSS, where the helper can't be used directly.
Either pass it in as a custom property:

```astro
<!-- both home pages -->
<section class="hero" style={`--hero-image: url('${withBase("/images/hero-landscape.svg")}')`}>
```

```css
.hero::before {
  /* ... */
  background: linear-gradient(90deg, rgba(25,39,29,.78), rgba(25,39,29,.25)),
    var(--hero-image) center 48% / cover;
}
```

…or, better long-term, move the image into `src/assets/` and import it, since
Astro automatically prefixes imported assets.

```astro
<!-- region pages -->
<img class="region-image" src={withBase("/images/region-landscape.svg")} alt="..." />
```

### 4. Verify the build locally

```bash
npm run build
npm run preview
```

With `base` set, the preview serves the site under
`http://localhost:4321/mead-website/`. Click through both languages and check
that images load.

## Deploy with GitHub Actions

### 1. Enable Pages

Repository → **Settings → Pages → Build and deployment → Source: GitHub
Actions**.

### 2. Add the workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v3
        with:
          node-version: 24

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

`withastro/action` installs dependencies, runs the build, and uploads the Pages
artifact; `actions/deploy-pages` publishes it. `node-version: 24` matches the
`engines` requirement in `package.json` (≥ 22.23.4).

### 3. Push and watch

```bash
git add .github/workflows/deploy.yml astro.config.mjs src
git commit -m "Configure GitHub Pages deployment"
git push origin main
```

Open the repository's **Actions** tab. The first run creates the Pages site;
if it fails with a "Pages site not found" style error, confirm step 1 was done
first, then re-run the workflow.

### 4. Open the site

The deployment URL appears in the workflow run and in **Settings → Pages**:

- `https://theta5five.github.io/mead-website/`
- The root redirects to `https://theta5five.github.io/mead-website/en/`

## Option B: custom domain

If you have (or will buy) a real domain, use it instead of the subpath:

1. In `astro.config.mjs`, set `site: 'https://your-domain.com'` and **remove**
   `base`.
2. Add `public/CNAME` containing only the domain, e.g. `mead.example.com`.
3. Configure DNS at your registrar:
   - Subdomain: `CNAME` → `theta5five.github.io`
   - Apex domain: `A` records → `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153` (or an `ALIAS`/`ANAME` if supported)
4. In **Settings → Pages → Custom domain**, enter the domain and save.
5. After DNS resolves, enable **Enforce HTTPS** (the certificate can take a
   little while to provision).

With a custom domain the site is served from the root, so all the `withBase`
changes in Option A are unnecessary.

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| Page loads but CSS/images are missing | `base` not set, or asset URLs not prefixed |
| Nav links go to `theta5five.github.io/en/` instead of `/mead-website/en/` | Hardcoded links not wrapped in `withBase` |
| Root URL shows a 404 | `src/pages/index.astro` redirect not prefixed with `BASE_URL` |
| `/en/` 404s | Trailing slash / directory index - keep links ending in `/` |
| Workflow can't deploy | Pages not enabled, or `permissions` / `environment` missing from the workflow |
| Deploy succeeded but old site shows | Check the latest deployment under Settings → Pages; hard-refresh the browser |
| Build fails in CI only | Node version too old - keep `node-version: 24` in the workflow |

## Good to know

- GitHub Pages serves static files only - no server, no forms, no database.
  That matches this site exactly.
- On free plans, Pages requires a **public** repository.
- Soft limits: ~1 GB published site and ~100 GB bandwidth per month. Far more
  than this site needs.
- `.nojekyll` is only needed for branch-based deployments (Jekyll would ignore
  Astro's `_astro/` folder). Deploying via Actions avoids that entirely.
- `dist/` is built in CI - never commit it.
- Consider adding a `404.astro` page before launch (already on the roadmap);
  GitHub Pages will serve it for unknown URLs.
- GitHub Pages does not support custom redirect rules - the `/` → `/en/`
  redirect relies on the generated meta-refresh page.
