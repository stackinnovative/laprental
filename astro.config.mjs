import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output (BUILD_SPEC section 1). Sitemap is generated at build time.
export default defineConfig({
  site: 'https://kochilaptop.com',
  output: 'static',
  integrations: [sitemap()],
});
