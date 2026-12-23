// Brand, contact and legal details. The one place to change them.
// Placeholder values stay as [PLACEHOLDER] text until the client supplies real details.
// Links use dummy numbers so they don't break; see TODO-CLIENT.md.

export const site = {
  brandName: 'Kochi Laptops',
  copyrightName: 'KochiLaptop.com',
  domain: 'kochilaptop.com',
  url: 'https://kochilaptop.com',
  serviceArea: 'Kochi & Ernakulam',

  footerLine:
    'Business laptop rentals made easy. A Samecart Group initiative in association with NVIG IT Solutions Pvt. Ltd.',

  // Phone: shown as placeholder text, dialled via a dummy number.
  phoneDisplay: '[PHONE NUMBER]',
  phoneHref: 'tel:+910000000000',

  // WhatsApp: shown as placeholder text, opened via a dummy number.
  whatsappDisplay: '[WHATSAPP NUMBER]',
  whatsappHref: 'https://wa.me/910000000000',

  // Email: placeholder until the client confirms the real address.
  email: '[EMAIL ADDRESS]',
};

// Prices and rental terms. Prices live only in this file (CLAUDE.md).
// null = not yet set by the client; shows [PRICE] on the site.
export const pricing: {
  minLaptops: number;
  minMonths: number;
  advanceMonths: number;
  monthly: { entry: number | null; professional: number | null; premium: number | null };
} = {
  minLaptops: 4,
  minMonths: 6,
  advanceMonths: 3,
  monthly: {
    entry: 2000,
    professional: null,
    premium: null,
  },
};
