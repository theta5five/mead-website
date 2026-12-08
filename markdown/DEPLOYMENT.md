# Deployment

## Requirements

- Node.js ≥ 22.23.4 and npm
- Docker (optional, for the containerized dev workflow)

## Local development

```bash
npm install
npm run dev
```

The dev server serves the site under the configured `base` path:
http://localhost:4321/mead-website/ (see `astro.config.mjs`).

Per the repository's `AGENTS.md`, agent/dev sessions should run the server in
background mode:

```bash
astro dev --background   # start
astro dev status         # check
astro dev logs           # inspect output
astro dev stop           # stop
```

## Docker (local development)

`Dockerfile` uses `node:24-alpine`, installs dependencies with `npm ci`, and
runs the dev server on `0.0.0.0:4321`. `docker-compose.yml` bind-mounts the
project and keeps `node_modules` in a named volume, with polling enabled for
file watching.

```bash
docker compose up --build
```

Then open http://localhost:4321/en/ or http://localhost:4321/ja/.

This container is a development environment, not a production runtime.

## Build

```bash
npm run build     # static output → dist/
npm run preview   # serve the built site locally
```

The build produces 11 static routes (see [SITE-MAP.md](SITE-MAP.md)).

## Production hosting

The site is fully static. Any static host works (S3/CloudFront, Cloudflare
Pages, Netlify, Vercel, GitHub Pages, Nginx, Caddy, etc.).

Recommended shape:

1. Set `site` in `astro.config.mjs` to the production URL.
2. Build with `npm run build`.
3. Upload/serve `dist/` with directory-index routing and trailing-slash
   support (`/en/approach/` → `en/approach/index.html`).
4. Point the domain at the host, enable HTTPS.

If you want a production container, use a multi-stage build, for example:

```dockerfile
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine AS runtime
COPY --from=build /app/dist /usr/share/nginx/html
```

(Keep the existing dev Dockerfile for local development, or split them into
`Dockerfile` and `Dockerfile.dev`.)

## Configuration notes

- `astro.config.mjs` currently has `site` commented out; set it before launch
  so canonical URLs, sitemaps, and OG tags can use the real domain.
- `output: 'static'` is explicit.
- No environment variables or secrets are required by the site today.
