// Content access layer. Pages read content only through these functions.
// All content comes from the CMS (src/data/cms.json, built from Sanity). See scripts/sync-cms.mjs.
import { pricing } from '../data/site';
import { cms } from '../data/cms';

export interface LinkItem {
  label: string;
  href: string;
}

export interface LinkGroup {
  title: string;
  links: LinkItem[];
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

export interface Option {
  value: string;
  label: string;
}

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

export interface SolutionDetail {
  n: string;
  t: string;
  d: string;
  help: string[];
  fit: string;
}

export interface Usp {
  n: string;
  icon: 'calendar' | 'shield' | 'chip' | 'headset';
  t: string;
  d: string;
}

export interface AboutPoint {
  label: string;
  text: string;
  dark?: boolean | null;
}

// ---------- Site ----------

export function getNavLinks(): LinkItem[] {
  return cms.settings.navLinks;
}

export function getFooterGroups(): LinkGroup[] {
  return cms.settings.footerGroups;
}

// ---------- Home ----------

export function getMarqueeItems(): string[] {
  return cms.home.marquee;
}

export function getBuyingDrawbacks(): string[] {
  return cms.home.buyingDrawbacks;
}

export function getRentingBenefits(): string[] {
  return cms.home.rentingBenefits;
}

export function getSteps(): Step[] {
  return cms.home.steps;
}

export function getSolutions(): Solution[] {
  return cms.home.solutions;
}

export function getFaqs(): Faq[] {
  return cms.home.faqs;
}

export function getQuotePlaceholders(): QuotePlaceholder[] {
  return cms.home.testimonials;
}

// ---------- Models ----------

// Shows ₹2,000 style prices, or [PRICE] while unset.
export function formatPrice(amount: number | null): string {
  return amount === null ? '[PRICE]' : `₹${amount.toLocaleString('en-IN')}`;
}

// Prices come from the pricing document, matched by model slug.
function priceFor(slug: string): number | null {
  const prices: Record<string, number | null> = {
    entry: pricing.monthly.entry,
    professional: pricing.monthly.professional,
    premium: pricing.monthly.premium,
  };
  return prices[slug] ?? null;
}

export function getModels(): Model[] {
  return cms.models.map((model) => ({ ...model, monthlyPrice: priceFor(model.slug) }));
}

export function getModelBySlug(slug: string): Model | undefined {
  return getModels().find((model) => model.slug === slug);
}

export function getIncludes(): Include[] {
  return cms.laptops.includes;
}

// ---------- Pricing ----------

const entryPrice = pricing.monthly.entry;

// Team totals are multiples of the entry rate, so they update when the price changes.
function forLaptops(count: number): number | null {
  return entryPrice === null ? null : entryPrice * count;
}

// Sentences that embed numbers are built here from the pricing values.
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

export function getSolutionDetails(): SolutionDetail[] {
  return cms.solutionDetails;
}

// ---------- About ----------

export function getUsps(): Usp[] {
  return cms.about.usps;
}

export function getAboutPoints(): AboutPoint[] {
  return cms.about.points;
}

// ---------- Contact form options ----------

export function getQuoteConfigurations(): Option[] {
  return cms.contact.configurations;
}

export function getQuoteDurations(): Option[] {
  return cms.contact.durations;
}
