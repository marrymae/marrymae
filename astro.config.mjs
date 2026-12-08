// @ts-check
import { defineConfig } from 'astro/config';

// Served from GitHub Pages at https://marrymae.github.io/marrymae/
// When marrymae.com is connected, set `site` to 'https://marrymae.com' and `base` to '/'.
export default defineConfig({
  site: 'https://marrymae.github.io',
  base: '/marrymae',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
