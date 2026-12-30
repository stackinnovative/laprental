import { defineConfig } from 'sanity';
import { structureTool, type StructureResolver } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';

// Singletons are fixed documents. The IDs here must match scripts/sync-cms.mjs.
const singleton = (S: Parameters<StructureResolver>[0], id: string, title: string) =>
  S.listItem().id(id).title(title).child(S.document().schemaType(id).documentId(id));

const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      singleton(S, 'settings', 'Site settings'),
      singleton(S, 'pricing', 'Prices & rental terms'),
      S.divider(),
      singleton(S, 'homePage', 'Home page'),
      S.listItem().title('Laptop categories').child(S.documentTypeList('category').title('Laptop categories')),
      S.listItem().title('Products').child(S.documentTypeList('product').title('Products')),
      singleton(S, 'solutionsPage', 'Solutions page'),
      singleton(S, 'aboutPage', 'About page'),
      singleton(S, 'laptopsPage', 'Laptops page'),
      singleton(S, 'contactPage', 'Contact & quote form'),
      S.divider(),
      singleton(S, 'pageText', 'Page text (all wording)'),
    ]);

export default defineConfig({
  name: 'default',
  title: 'Kochi Laptops',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [structureTool({ structure }), visionTool()],
  schema: { types: schemaTypes },
});
