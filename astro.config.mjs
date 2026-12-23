import { defineConfig } from 'astro/config';

// Static output (BUILD_SPEC section 1). Sitemap and SEO come in phase 7.
export default defineConfig({
  site: 'https://kochilaptop.com',
  output: 'static',
});
