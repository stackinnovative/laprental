import { defineCliConfig } from 'sanity/cli';

// Project for Kochi Laptops (organisation ou18ibwc7, see README.md). Public identifiers, not secrets.
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '08bodzl4',
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
});
