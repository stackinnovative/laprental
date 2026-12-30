import { defineField, defineType } from 'sanity';
// Page wording. The fields are generated from src/data/text.seed.json, so a new key in that file
// appears here after `npm run seed:sanity` or a restart of the Studio.
import textSeed from '../../src/data/text.seed.json';

const label = (key: string) => key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
const LONG_TEXT = 90;

export const pageText = defineType({
  name: 'pageText',
  title: 'Page text',
  type: 'document',
  fields: Object.entries(textSeed).map(([group, fields]) =>
    defineField({
      name: group,
      title: label(group),
      type: 'object',
      fields: Object.entries(fields).map(([key, value]) => {
        const long = String(value).length > LONG_TEXT;
        return defineField({
          name: key,
          title: label(key),
          type: long ? 'text' : 'string',
          ...(long ? { rows: 3 } : {}),
        });
      }),
    }),
  ),
  preview: { prepare: () => ({ title: 'Page text' }) },
});
