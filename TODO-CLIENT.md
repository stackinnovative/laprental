# Client to-do list

Everything the client must supply before launch. Placeholder text stays visible on the site until it is replaced.

## Contact details (`src/data/site.ts`)
- [ ] Phone number. Shown as `[PHONE NUMBER]`. The dial link uses a dummy number (`+910000000000`) until replaced.
- [ ] WhatsApp number. Shown as `[WHATSAPP NUMBER]`. The link uses a dummy number until replaced.
- [ ] Email address. Shown as `[EMAIL ADDRESS]`. Confirm the real address (the design's `hello@kochilaptop.com` is not confirmed).

## Prices
- [ ] Professional monthly price (`[PRICE]`)
- [ ] Premium monthly price (`[PRICE]`)

## Laptops
- [ ] Five photos per model (Entry-level, Professional, Premium)
- [ ] Confirm the spec rows for Entry-level and Premium (derived from the model cards)
- [ ] Entry-level and Premium descriptions (`[DESCRIPTION]` on their detail pages)

## Partners and content
- [ ] Samecart Group logo
- [ ] NVIG IT Solutions logo
- [ ] Client testimonials (name, company, quote). The section shows placeholders until then.
- [ ] Google Maps embed URL for the service area

## Legal
- [ ] Terms text. The footer says "Terms apply" but there is no Terms page yet.
- [ ] Privacy policy. The quote form collects personal data.

## Brand
- [ ] Confirm brand spelling for copy: "Kochi Laptops" (logo) vs "KochiLaptop" (domain and copyright)
- [ ] Confirm the domain (`kochilaptop.com` is assumed in `src/data/site.ts` and `astro.config.mjs`). Sitemap, robots.txt and canonical URLs depend on it.
- [ ] Review the generated social share image (`public/og-image.png`) and icons (`public/favicon-32.png`, `public/apple-touch-icon.png`). They are cropped from the logo.

## SEO
- [ ] Business phone number for LocalBusiness structured data. It is left out until the real number is set.
- [ ] Business street address for LocalBusiness structured data (optional, helps local search).

## Services
- [ ] Web3Forms access key (for the quote form, phase 6). Set `PUBLIC_WEB3FORMS_KEY` in `.env`.
- [ ] Hosting choice (Netlify, Vercel or cPanel)
- [ ] GA4 measurement ID, only if the client asks (`PUBLIC_GA_ID`)
