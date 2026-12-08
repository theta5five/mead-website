// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project site: https://theta5five.github.io/mead-website/
  // When moving to a custom domain, set `site` to that domain and remove `base`.
  site: 'https://theta5five.github.io',
  base: '/mead-website',
  output: 'static',
});
