// Brand, contact, legal and price values. Now read from the CMS (see cms.ts).
// Pages keep importing `site` and `pricing` from here, unchanged.
// Placeholder values stay as [PLACEHOLDER] text until the client supplies real details.
import { cms } from './cms';

export const site = cms.settings;

// Prices and rental terms. null = not yet set in Sanity; shows [PRICE] on the site.
export const pricing: {
  minLaptops: number;
  minMonths: number;
  advanceMonths: number;
  monthly: { entry: number | null; professional: number | null; premium: number | null };
} = {
  minLaptops: cms.pricing.minLaptops,
  minMonths: cms.pricing.minMonths,
  advanceMonths: cms.pricing.advanceMonths,
  monthly: {
    entry: cms.pricing.entry,
    professional: cms.pricing.professional,
    premium: cms.pricing.premium,
  },
};
