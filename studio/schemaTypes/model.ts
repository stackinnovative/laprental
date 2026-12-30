import { defineField, defineType } from 'sanity';

// Laptop model. Its monthly price is set on the Prices & rental terms document, matched by slug.
export const model = defineType({
  name: 'model',
  title: 'Laptop model',
  type: 'document',
  fields: [
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
    defineField({ name: 'name', title: 'Card title', description: 'e.g. Entry-level', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'title', title: 'Detail heading', description: 'e.g. Entry-level Business', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'URL slug',
      description: 'Use entry, professional or premium. It must match the price fields.',
      type: 'slug',
      options: { source: 'name' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'pill', title: 'Detail badge', type: 'string' }),
    defineField({ name: 'tag', title: 'Card badge', type: 'string' }),
    defineField({ name: 'cpu', title: 'Processor (card)', type: 'string' }),
    defineField({ name: 'shortCpu', title: 'Processor (short)', type: 'string' }),
    defineField({ name: 'ram', title: 'Memory', type: 'string' }),
    defineField({ name: 'ssd', title: 'Storage', type: 'string' }),
    defineField({ name: 'use', title: 'Best for (short)', type: 'string' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'specs', title: 'Spec rows', type: 'array', of: [{ type: 'spec' }] }),
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'slug.current' } },
});
