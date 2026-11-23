// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Intended production domain (supplied by the owner). Used for canonical
  // URLs, hreflang links, the sitemap and social tags. The site's own copy
  // lives in src/config/site.ts (SITE.url); keep the two in sync.
  site: 'https://rblsholdings.com',

  // Static output: every page is built to plain HTML at build time,
  // which is what Netlify Forms needs to detect the form.
  output: 'static',

  // Clean URLs such as /en/about/ (one folder + index.html per page).
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
