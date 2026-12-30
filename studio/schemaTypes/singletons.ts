import { defineField, defineType } from 'sanity';

// Each singleton has a fixed _id (set in sanity.config.ts), so the site always finds it.
export const settings = defineType({
  name: 'settings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'brandName', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'copyrightName', type: 'string' }),
    defineField({ name: 'domain', type: 'string' }),
    defineField({ name: 'url', title: 'Site URL', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'serviceArea', type: 'string' }),
    defineField({ name: 'footerLine', type: 'text', rows: 2 }),
    defineField({ name: 'phoneDisplay', title: 'Phone (shown)', type: 'string' }),
    defineField({ name: 'phoneHref', title: 'Phone (tel: link)', type: 'string' }),
    defineField({ name: 'whatsappDisplay', title: 'WhatsApp (shown)', type: 'string' }),
    defineField({ name: 'whatsappHref', title: 'WhatsApp (wa.me link)', type: 'url' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'navLinks', title: 'Header links', type: 'array', of: [{ type: 'navLink' }] }),
    defineField({ name: 'footerGroups', title: 'Footer columns', type: 'array', of: [{ type: 'footerGroup' }] }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});

// Prices live here now. Leave a price empty to show [PRICE] on the site.
export const pricing = defineType({
  name: 'pricing',
  title: 'Prices & rental terms',
  type: 'document',
  fields: [
    defineField({ name: 'minLaptops', title: 'Minimum laptops', type: 'number', validation: (r) => r.required().integer().min(1) }),
    defineField({ name: 'minMonths', title: 'Minimum rental (months)', type: 'number', validation: (r) => r.required().integer().min(1) }),
    defineField({ name: 'advanceMonths', title: 'Months paid in advance', type: 'number', validation: (r) => r.required().integer().min(0) }),
    defineField({ name: 'entry', title: 'Entry-level: monthly rent per laptop (₹)', type: 'number', validation: (r) => r.min(0) }),
    defineField({ name: 'professional', title: 'Professional: monthly rent per laptop (₹)', type: 'number', validation: (r) => r.min(0) }),
    defineField({ name: 'premium', title: 'Premium: monthly rent per laptop (₹)', type: 'number', validation: (r) => r.min(0) }),
  ],
  preview: { prepare: () => ({ title: 'Prices & rental terms' }) },
});

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({ name: 'marquee', title: 'Customer types (scrolling strip)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'buyingDrawbacks', title: '"Buying" drawbacks', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'rentingBenefits', title: '"Renting" benefits', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'steps', title: 'How it works steps', type: 'array', of: [{ type: 'step' }] }),
    defineField({ name: 'solutions', title: 'Solution cards', type: 'array', of: [{ type: 'solution' }] }),
    defineField({ name: 'faqs', title: 'FAQs', type: 'array', of: [{ type: 'faq' }] }),
    defineField({ name: 'testimonials', title: 'Testimonials', type: 'array', of: [{ type: 'testimonial' }] }),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
});

export const solutionsPage = defineType({
  name: 'solutionsPage',
  title: 'Solutions page',
  type: 'document',
  fields: [defineField({ name: 'details', title: 'Solutions', type: 'array', of: [{ type: 'solutionDetail' }] })],
  preview: { prepare: () => ({ title: 'Solutions page' }) },
});

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  fields: [
    defineField({ name: 'usps', title: 'Why us', type: 'array', of: [{ type: 'usp' }] }),
    defineField({ name: 'points', title: 'Goal / what we do / where', type: 'array', of: [{ type: 'aboutPoint' }] }),
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
});

export const laptopsPage = defineType({
  name: 'laptopsPage',
  title: 'Laptops page',
  type: 'document',
  fields: [defineField({ name: 'includes', title: 'Every rental includes', type: 'array', of: [{ type: 'include' }] })],
  preview: { prepare: () => ({ title: 'Laptops page' }) },
});

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact & quote form',
  type: 'document',
  fields: [
    defineField({ name: 'configurations', title: 'Laptop model choices', type: 'array', of: [{ type: 'option' }] }),
    defineField({ name: 'durations', title: 'Rental period choices', type: 'array', of: [{ type: 'option' }] }),
  ],
  preview: { prepare: () => ({ title: 'Contact & quote form' }) },
});

export const singletonTypes = [settings, pricing, homePage, solutionsPage, aboutPage, laptopsPage, contactPage];
