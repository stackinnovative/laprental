// Typed view of the CMS content. The JSON is written at build time by scripts/sync-cms.mjs
// (from Sanity, or from cms.seed.json when no project is set). Do not edit cms.json by hand.
import raw from './cms.json';
import textSeed from './text.seed.json';

// Page copy. The shape comes from text.seed.json, so every key has a default.
export type CmsText = typeof textSeed;

export interface CmsLink {
  label: string;
  href: string;
}

export interface CmsSettings {
  brandName: string;
  copyrightName: string;
  domain: string;
  url: string;
  serviceArea: string;
  footerLine: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappHref: string;
  email: string;
  navLinks: CmsLink[];
  footerGroups: { title: string; links: CmsLink[] }[];
}

export interface CmsPricing {
  minLaptops: number;
  minMonths: number;
  advanceMonths: number;
}

export interface CmsHome {
  marquee: string[];
  buyingDrawbacks: string[];
  rentingBenefits: string[];
  steps: { n: string; t: string; d: string }[];
  solutions: { k: string; t: string; d: string }[];
  faqs: { q: string; a: string }[];
  testimonials: { text: string; name: string; company: string }[];
}

export interface CmsProduct {
  name: string;
  processor: string;
  memory: string;
  storage: string;
  screen: string;
  os: string;
  condition: string;
  note: string | null;
}

export interface CmsModel {
  slug: string;
  name: string;
  title: string;
  pill: string;
  tag: string;
  cpu: string;
  shortCpu: string;
  ram: string;
  ssd: string;
  use: string;
  description: string;
  monthlyPrice: number | null;
  products: CmsProduct[];
}

export interface CmsContent {
  text: CmsText;
  settings: CmsSettings;
  pricing: CmsPricing;
  home: CmsHome;
  models: CmsModel[];
  solutionDetails: { n: string; t: string; d: string; help: string[]; fit: string }[];
  about: {
    usps: { n: string; icon: 'calendar' | 'shield' | 'chip' | 'headset'; t: string; d: string }[];
    points: { label: string; text: string; dark?: boolean | null }[];
  };
  laptops: { includes: { t: string; d: string }[] };
  contact: {
    configurations: { value: string; label: string }[];
    durations: { value: string; label: string }[];
  };
}

export const cms = raw as unknown as CmsContent;
