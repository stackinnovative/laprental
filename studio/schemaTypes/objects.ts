import { defineField, defineType } from 'sanity';

// Reusable row types used inside the singleton documents.
const row = (name: string, title: string, fields: ReturnType<typeof defineField>[], preview?: { select: Record<string, string> }) =>
  defineType({ name, title, type: 'object', fields, preview });

export const navLink = row('navLink', 'Link', [
  defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'href', type: 'string', description: 'e.g. /laptops or https://…', validation: (r) => r.required() }),
], { select: { title: 'label', subtitle: 'href' } });

export const footerGroup = row('footerGroup', 'Footer column', [
  defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'links', type: 'array', of: [{ type: 'navLink' }] }),
], { select: { title: 'title' } });

export const step = row('step', 'Step', [
  defineField({ name: 'n', title: 'Number', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 't', title: 'Title', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'd', title: 'Description', type: 'text', rows: 2, validation: (r) => r.required() }),
], { select: { title: 't', subtitle: 'n' } });

export const solution = row('solution', 'Solution card', [
  defineField({ name: 'k', title: 'Label', description: 'e.g. 01 / STARTUPS', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 't', title: 'Title', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'd', title: 'Description', type: 'text', rows: 2, validation: (r) => r.required() }),
], { select: { title: 't', subtitle: 'k' } });

export const faq = row('faq', 'FAQ', [
  defineField({ name: 'q', title: 'Question', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'a', title: 'Answer', type: 'text', rows: 3, validation: (r) => r.required() }),
], { select: { title: 'q' } });

export const testimonial = row('testimonial', 'Testimonial', [
  defineField({ name: 'text', type: 'text', rows: 3 }),
  defineField({ name: 'name', type: 'string' }),
  defineField({ name: 'company', type: 'string' }),
], { select: { title: 'name', subtitle: 'company' } });

export const spec = row('spec', 'Spec row', [
  defineField({ name: 'k', title: 'Label', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'v', title: 'Value', type: 'string', validation: (r) => r.required() }),
], { select: { title: 'k', subtitle: 'v' } });

export const solutionDetail = row('solutionDetail', 'Solution detail', [
  defineField({ name: 'n', title: 'Number', type: 'string' }),
  defineField({ name: 't', title: 'Title', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'd', title: 'Description', type: 'text', rows: 2 }),
  defineField({ name: 'help', title: 'Bullet points', type: 'array', of: [{ type: 'string' }] }),
  defineField({ name: 'fit', title: 'Best fit plan', type: 'string' }),
], { select: { title: 't', subtitle: 'n' } });

export const usp = row('usp', 'Why us point', [
  defineField({ name: 'n', title: 'Number', type: 'string' }),
  defineField({
    name: 'icon',
    title: 'Icon',
    type: 'string',
    options: { list: ['calendar', 'shield', 'chip', 'headset'] },
    validation: (r) => r.required(),
  }),
  defineField({ name: 't', title: 'Title', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'd', title: 'Description', type: 'text', rows: 2 }),
], { select: { title: 't', subtitle: 'icon' } });

export const aboutPoint = row('aboutPoint', 'About point', [
  defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
  defineField({ name: 'dark', title: 'Dark card', type: 'boolean', initialValue: false }),
], { select: { title: 'label', subtitle: 'text' } });

export const include = row('include', 'Included item', [
  defineField({ name: 't', title: 'Title', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'd', title: 'Description', type: 'text', rows: 2 }),
], { select: { title: 't' } });

export const option = row('option', 'Form option', [
  defineField({ name: 'value', title: 'Value (sent with the form)', type: 'string', validation: (r) => r.required() }),
  defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
], { select: { title: 'label', subtitle: 'value' } });

export const objectTypes = [navLink, footerGroup, step, solution, faq, testimonial, spec, solutionDetail, usp, aboutPoint, include, option];
