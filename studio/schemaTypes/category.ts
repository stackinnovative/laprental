import { defineField, defineType } from 'sanity';

// A category is one card on the laptops page (e.g. Core i5 Business series).
// Its products are separate Product documents that point back to it.
// The monthly price is set here, per category. Leave empty to show [PRICE] on the site.
export const category = defineType({
  name: 'category',
  title: 'Laptop category',
  type: 'document',
  fields: [
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
    defineField({ name: 'name', title: 'Card title', description: 'e.g. Core i5 Business', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'title', title: 'Page heading', description: 'e.g. Core i5 Business Series', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'URL slug',
      description: 'Short and permanent, e.g. i5, i7, renewed. The quote form uses it too.',
      type: 'slug',
      options: { source: 'name' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'monthlyPrice', title: 'Monthly rent per laptop (₹)', type: 'number', validation: (r) => r.min(0) }),
    defineField({ name: 'pill', title: 'Page badge', type: 'string' }),
    defineField({ name: 'tag', title: 'Card badge', type: 'string' }),
    defineField({ name: 'cpu', title: 'Processor (summary)', type: 'string' }),
    defineField({ name: 'shortCpu', title: 'Processor (short)', type: 'string' }),
    defineField({ name: 'ram', title: 'Memory (summary)', type: 'string' }),
    defineField({ name: 'ssd', title: 'Storage (summary)', type: 'string' }),
    defineField({ name: 'use', title: 'Best for (short)', type: 'string' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'slug.current' } },
});
