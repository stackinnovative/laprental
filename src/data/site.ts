// Brand, contact, legal and price values. Now read from the CMS (see cms.ts).
// Pages keep importing `site` and `pricing` from here, unchanged.
// Placeholder values stay as [PLACEHOLDER] text until the client supplies real details.
import { cms } from './cms';

export const site = cms.settings;

// Rental terms. Monthly prices are set per category in the Studio.
export const pricing = {
  minLaptops: cms.pricing.minLaptops,
  minMonths: cms.pricing.minMonths,
  advanceMonths: cms.pricing.advanceMonths,
};

// Lowest monthly price across categories that have one. null = no price set yet (shows [PRICE]).
export function startingPrice(): number | null {
  const prices = cms.models.map((model) => model.monthlyPrice).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}
