import { defineField, defineType } from 'sanity';

// One laptop configuration, listed under its category.
export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({ name: 'order', title: 'Display order', type: 'number' }),
    defineField({ name: 'category', title: 'Category', type: 'reference', to: [{ type: 'category' }], validation: (r) => r.required() }),
    defineField({ name: 'name', title: 'Brand / model', description: 'e.g. Dell or Lenovo, HP EliteBook', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'processor', type: 'string', description: 'e.g. Intel Core i5 11th gen', validation: (r) => r.required() }),
    defineField({ name: 'memory', type: 'string', description: 'e.g. 16GB DDR4' }),
    defineField({ name: 'storage', type: 'string', description: 'e.g. 512GB SSD' }),
    defineField({ name: 'screen', type: 'string', description: 'e.g. 14" FHD' }),
    defineField({ name: 'os', title: 'Operating system', type: 'string', description: 'e.g. Windows 11 Pro' }),
    defineField({
      name: 'condition',
      title: 'Condition',
      type: 'string',
      options: { list: ['New', 'Renewed'] },
      initialValue: 'New',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'note', title: 'Note', description: 'Optional, e.g. warranty', type: 'string' }),
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'name', subtitle: 'processor', category: 'category.name' },
    prepare: ({ title, subtitle, category }) => ({ title, subtitle: [category, subtitle].filter(Boolean).join(' · ') }),
  },
});
