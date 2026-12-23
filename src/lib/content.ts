// Content access layer. Pages read content only through these functions.
// Phase 1: they return static data. Later (Sanity CMS), only this file changes.

export interface LinkItem {
  label: string;
  href: string;
}

export interface LinkGroup {
  title: string;
  links: LinkItem[];
}

export function getNavLinks(): LinkItem[] {
  return [
    { label: 'Laptops', href: '/laptops' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];
}

export interface Step {
  n: string;
  t: string;
  d: string;
}

export interface Solution {
  k: string;
  t: string;
  d: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface QuotePlaceholder {
  text: string;
  name: string;
  company: string;
}

export function getMarqueeItems(): string[] {
  return ['Startups', 'SMEs', 'IT & Software', 'BPOs', 'Digital agencies', 'Training institutes', 'Corporate project teams'];
}

export function getBuyingDrawbacks(): string[] {
  return [
    'Large upfront cost locks up working capital',
    'Repairs and breakdowns are on you',
    'Hard to scale up or down with your team',
    'Machines age on your balance sheet',
  ];
}

export function getRentingBenefits(): string[] {
  return [
    'Keep your cash for hiring, marketing and growth',
    'Predictable monthly cost, one consolidated bill',
    'Add laptops as your team grows',
    'Engineer visits and on-call hardware support',
  ];
}

export function getSteps(): Step[] {
  return [
    { n: '1', t: 'Share your needs', d: 'Tell us quantity, configuration, location and rental period.' },
    { n: '2', t: 'Get a quotation', d: 'We send a custom rental proposal for your team.' },
    { n: '3', t: 'Verify & sign', d: 'Quick business KYC, deposit and rental agreement.' },
    { n: '4', t: 'We deliver', d: 'Laptops arrive configured and ready to use.' },
    { n: '5', t: 'Ongoing support', d: 'Pay monthly. Get engineer visits and on-call help.' },
  ];
}

export function getSolutions(): Solution[] {
  return [
    { k: '01 / STARTUPS', t: 'Startups', d: 'Get 4–20 laptops without burning your funding on hardware.' },
    { k: '02 / SMEs', t: 'Growing SMEs', d: 'Equip new hires or a new office without a big purchase.' },
    { k: '03 / IT & SOFTWARE', t: 'IT & software teams', d: 'Reliable machines for developers, agencies, BPOs and IT service firms.' },
    { k: '04 / TRAINING', t: 'Training institutions', d: 'Set up computer labs and batches without owning the equipment.' },
    { k: '05 / CORPORATE', t: 'Corporate project teams', d: 'Short-term laptops for projects, branches or extra staff.' },
  ];
}

// Placeholders only. Replace with real client testimonials (BUILD_SPEC section 10).
export function getQuotePlaceholders(): QuotePlaceholder[] {
  return [1, 2, 3].map(() => ({
    text: '[Client testimonial – add after first customers]',
    name: '[Name]',
    company: '[Company, Kochi]',
  }));
}

export function getFaqs(): Faq[] {
  return [
    { q: 'What is the minimum order?', a: 'You need to rent at least 4 laptops, for a minimum of 6 months.' },
    { q: 'How does payment work?', a: 'The first 3 months are paid in advance before delivery. This is adjusted against your first 3 months of rent, not an extra fee. After that, rent is paid monthly in advance.' },
    { q: 'Is GST included in the price?', a: 'No. Rates are exclusive of GST. GST, security deposit and any delivery charges are shown separately in your quotation.' },
    { q: 'Do I need to pay a security deposit?', a: 'A refundable security deposit may be needed, based on the laptop model and your requirement. The exact amount is shown in your quotation.' },
    { q: 'What support do I get?', a: 'Engineers visit your office at agreed intervals, and experienced hardware engineers are on call for issues. Exact coverage is set in your service agreement.' },
    { q: 'Which areas do you serve?', a: 'We currently serve Kochi and Ernakulam, with plans to expand across Kerala.' },
  ];
}

export function getFooterGroups(): LinkGroup[] {
  return [
    {
      title: 'Rentals',
      links: [
        { label: 'Laptop models', href: '/laptops' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'How it works', href: '/#how' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About us', href: '/about' },
        { label: 'Solutions', href: '/solutions' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ];
}
