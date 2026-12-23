// Content access layer. Pages read content only through these functions.
// Phase 1: they return static data. Later (Sanity CMS), only this file changes.
import { pricing } from '../data/site';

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

export interface Spec {
  k: string;
  v: string;
}

export interface Model {
  slug: string;
  name: string; // card title, e.g. "Entry-level"
  title: string; // detail heading, e.g. "Entry-level Business"
  pill: string; // small badge on the detail page
  tag: string; // small badge on the card
  cpu: string; // card wording
  shortCpu: string; // compact wording for lists
  ram: string;
  ssd: string;
  use: string;
  monthlyPrice: number | null; // null = not yet set, shows [PRICE]
  description: string;
  specs: Spec[];
}

export interface Include {
  t: string;
  d: string;
}

// Shows ₹2,000 style prices, or [PRICE] while unset.
export function formatPrice(amount: number | null): string {
  return amount === null ? '[PRICE]' : `₹${amount.toLocaleString('en-IN')}`;
}

export function getModels(): Model[] {
  return [
    {
      slug: 'entry',
      name: 'Entry-level',
      title: 'Entry-level Business',
      pill: 'Office & admin',
      tag: 'Office & admin',
      cpu: 'Core i3 or equal',
      shortCpu: 'Core i3',
      ram: '8GB',
      ssd: '256GB SSD',
      use: 'Office apps, admin',
      monthlyPrice: pricing.monthly.entry,
      description: '[DESCRIPTION]',
      specs: [
        { k: 'Processor', v: 'Intel Core i3 or equivalent, Gen 8+' },
        { k: 'Memory', v: '8GB RAM' },
        { k: 'Storage', v: '256GB SSD' },
        { k: 'Operating system', v: 'Windows 11 preloaded' },
        { k: 'Best for', v: 'Office apps, admin' },
        { k: 'Support', v: 'Engineer visits + on-call help' },
      ],
    },
    {
      slug: 'professional',
      name: 'Professional',
      title: 'Professional Business',
      pill: 'For SMEs & professional teams',
      tag: 'Most teams',
      cpu: 'Core i5 or equal',
      shortCpu: 'Core i5',
      ram: '8–16GB',
      ssd: '256–512GB SSD',
      use: 'SMEs, pro teams',
      monthlyPrice: pricing.monthly.professional,
      description:
        'A dependable all-rounder for everyday office and professional work. Business-series build, ready to use on delivery.',
      specs: [
        { k: 'Processor', v: 'Intel Core i5 or equivalent, Gen 8+' },
        { k: 'Memory', v: '8GB – 16GB RAM' },
        { k: 'Storage', v: '256GB – 512GB SSD' },
        { k: 'Operating system', v: 'Windows 11 preloaded' },
        { k: 'Best for', v: 'SMEs and professional teams' },
        { k: 'Support', v: 'Engineer visits + on-call help' },
      ],
    },
    {
      slug: 'premium',
      name: 'Premium',
      title: 'Premium Business',
      pill: 'Power users',
      tag: 'Power users',
      cpu: 'Core i5/i7 or equal',
      shortCpu: 'Core i5/i7',
      ram: '16GB',
      ssd: '512GB SSD',
      use: 'Developers, managers',
      monthlyPrice: pricing.monthly.premium,
      description: '[DESCRIPTION]',
      specs: [
        { k: 'Processor', v: 'Intel Core i5/i7 or equivalent, Gen 8+' },
        { k: 'Memory', v: '16GB RAM' },
        { k: 'Storage', v: '512GB SSD' },
        { k: 'Operating system', v: 'Windows 11 preloaded' },
        { k: 'Best for', v: 'Developers, managers' },
        { k: 'Support', v: 'Engineer visits + on-call help' },
      ],
    },
  ];
}

export function getModelBySlug(slug: string): Model | undefined {
  return getModels().find((model) => model.slug === slug);
}

export function getIncludes(): Include[] {
  return [
    { t: 'Gen 8+ processors', d: '8th Gen or newer Intel Core or equivalent.' },
    { t: 'Windows 11 preloaded', d: 'Ready to use on delivery, subject to hardware compatibility.' },
    { t: 'Engineer visits', d: 'Regular health checks at your office, on an agreed schedule.' },
    { t: 'On-call support', d: 'Experienced hardware engineers to fix issues fast.' },
  ];
}

// ---------- Pricing ----------

export interface TeamExample {
  label: string;
  monthly: string;
  advance: string;
  total: string;
}

export interface ExampleRow {
  label: string;
  value: string;
  total?: boolean;
}

export interface PayTerm {
  n: string;
  t: string;
  d: string;
}

const entryPrice = pricing.monthly.entry;

// Team totals are multiples of the entry rate, so they update when the price changes.
function forLaptops(count: number): number | null {
  return entryPrice === null ? null : entryPrice * count;
}

export function getPricingBullets(): string[] {
  return [
    `Minimum ${pricing.minLaptops} laptops per customer`,
    `Minimum ${pricing.minMonths}-month rental`,
    `First ${pricing.advanceMonths} months paid in advance, adjusted against rent`,
    'Custom quotes for bigger teams',
  ];
}

export function getExampleRows(): ExampleRow[] {
  const four = forLaptops(4);
  return [
    { label: 'Monthly rent, 1 laptop', value: formatPrice(entryPrice) },
    { label: 'Monthly rent, 4 laptops', value: formatPrice(four) },
    {
      label: `${pricing.advanceMonths}-month advance, 4 laptops`,
      value: formatPrice(four === null ? null : four * pricing.advanceMonths),
    },
    {
      label: `${pricing.minMonths}-month total, 4 laptops`,
      value: formatPrice(four === null ? null : four * pricing.minMonths),
      total: true,
    },
  ];
}

export function getTeamExamples(): TeamExample[] {
  return [4, 10, 20].map((count) => {
    const monthly = forLaptops(count);
    return {
      label: `Team of ${count} laptops`,
      monthly: formatPrice(monthly),
      advance: formatPrice(monthly === null ? null : monthly * pricing.advanceMonths),
      total: formatPrice(monthly === null ? null : monthly * pricing.minMonths),
    };
  });
}

export function getPayTerms(): PayTerm[] {
  return [
    { n: '01', t: `${pricing.advanceMonths} months in advance`, d: `Rent for the first ${pricing.advanceMonths} months is paid before delivery. It is adjusted against your first ${pricing.advanceMonths} months, not an extra fee.` },
    { n: '02', t: 'Then monthly in advance', d: `From month ${pricing.advanceMonths + 1}, rent is paid monthly on or before the agreed due date.` },
    { n: '03', t: 'Refundable security deposit', d: 'May apply, based on model and requirement. The amount is shown in your quotation.' },
    { n: '04', t: 'GST extra', d: 'Rental rates exclude GST and other applicable taxes.' },
    { n: '05', t: 'Delivery and installation', d: 'Any delivery, installation or collection charges are listed in your quotation.' },
  ];
}

// ---------- Solutions ----------

export interface SolutionDetail {
  n: string;
  t: string;
  d: string;
  help: string[];
  fit: string;
}

export function getSolutionDetails(): SolutionDetail[] {
  return [
    { n: '01', t: 'Startups', d: 'New companies that need 4–20 laptops without spending funding on hardware.', help: ['Start with just 4 laptops', 'No big upfront spend', 'Add laptops as you hire'], fit: 'Entry-level or Professional' },
    { n: '02', t: 'Growing SMEs', d: 'Businesses adding staff or opening a new office.', help: ['Equip new hires quickly', 'One consolidated monthly bill', 'Regular engineer health checks'], fit: 'Professional' },
    { n: '03', t: 'IT & software companies', d: 'Development teams, digital agencies, BPOs and IT service providers.', help: ['Higher-spec machines for developers', 'On-call hardware engineers', 'Less downtime for your team'], fit: 'Premium or Professional' },
    { n: '04', t: 'Training institutions', d: 'Computer training centres, colleges and professional training organisations.', help: ['Set up labs without buying', 'Same configuration across a batch', 'Maintenance handled for you'], fit: 'Entry-level' },
    { n: '05', t: 'Corporate project teams', d: 'Organisations that need laptops for projects, branches or extra staff.', help: ['Laptops for the project period', 'Deployed ready to use', 'Clear terms for renewal'], fit: 'Professional or Premium' },
  ];
}

// ---------- About ----------

export interface Usp {
  n: string;
  icon: 'calendar' | 'shield' | 'chip' | 'headset';
  t: string;
  d: string;
}

export function getUsps(): Usp[] {
  return [
    { n: '01', icon: 'calendar', t: 'Regular engineer visits', d: 'Our engineers visit your office on a fixed schedule to check laptop health and catch problems early.' },
    { n: '02', icon: 'shield', t: 'Business-series machines', d: 'Business-class laptops from reputed brands, picked for daily professional use.' },
    { n: '03', icon: 'chip', t: 'Gen 8+ with Windows 11', d: '8th Gen or newer processors with Windows 11 preloaded, so your team works on modern systems.' },
    { n: '04', icon: 'headset', t: 'Engineers on call', d: 'Experienced hardware engineers on call to fix issues fast and cut downtime.' },
  ];
}

export interface AboutPoint {
  label: string;
  text: string;
  dark?: boolean;
}

export function getAboutPoints(): AboutPoint[] {
  return [
    { label: 'OUR GOAL', text: 'Make professional computing affordable and easy for startups, SMEs and growing organisations.', dark: true },
    { label: 'WHAT WE DO', text: 'Rent business-series laptops monthly, deliver them ready to use, and support them on-site and on call.' },
    { label: 'WHERE WE WORK', text: 'Kochi and Ernakulam today, expanding across Kerala.' },
  ];
}

// ---------- Contact form options ----------

export interface Option {
  value: string;
  label: string;
}

export function getQuoteConfigurations(): Option[] {
  return [
    { value: 'not-sure', label: 'Not sure yet' },
    { value: 'entry', label: 'Entry-level Business' },
    { value: 'professional', label: 'Professional Business' },
    { value: 'premium', label: 'Premium Business' },
  ];
}

export function getQuoteDurations(): Option[] {
  return [
    { value: '6', label: '6 months' },
    { value: '12', label: '12 months' },
    { value: '18', label: '18 months' },
    { value: '24', label: '24 months or more' },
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
