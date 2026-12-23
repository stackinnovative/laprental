# Kochi Laptops – Website Build Spec

Build a fast, animated, responsive marketing website for **Kochi Laptops** (B2B laptop rentals, Kochi & Ernakulam).
The approved design is in `design/` (7 files). Match it closely. This file says how.

---

## 1. Stack (decided – do not change without asking)

| Item | Choice | Why |
|---|---|---|
| Framework | **Astro 5** (static output) | Shared header/footer as components, zero JS by default, very fast |
| Styling | **Plain CSS** with CSS variables (one global file + scoped component styles) | The design is already written in CSS. No Tailwind, no UI kit. |
| JS | **Vanilla JS only** | Only needed for: laptop scroll scene, mobile menu, form. No GSAP, no React, no Three.js. |
| Fonts | `@fontsource/inter` (400/500/600/700) + `@fontsource/space-grotesk` (500/600/700), self-hosted | No Google Fonts request, no font flash |
| Images | Astro `<Image>` → WebP, lazy-loaded below the fold | Performance |
| Form | **Web3Forms** (free, no backend) – key in `.env` as `PUBLIC_WEB3FORMS_KEY` | Static hosting friendly |
| Hosting | Static build (`dist/`) → Netlify / Vercel / any cPanel host | |

Target: Lighthouse **90+** on Performance, Accessibility, Best Practices, SEO (mobile).

---

## 2. How to read the design files

Each `design/*.dc.html` is a **design reference from a design tool**, not production code. Read it like this:

- Ignore: `<script src="./support.js">`, `<x-dc>`, `<helmet>` wrappers, `data-dc-script`, `data-props`, `data-picture-slot`.
- The **CSS inside `<helmet><style>`** is the real stylesheet (classes like `.btn`, `.wrap`, `.g3`, `.card`, `.rv`, animations, media queries). Copy it into `src/styles/global.css`.
- **Inline `style="…"`** = exact spacing, sizes, colours. Move repeated ones into classes; keep the values.
- `{{name}}` = data from the `renderVals()` function at the bottom of the same file (lists like `usps`, `models`, `steps`, `faqs`, `teams`, `payTerms`, `solDetail`, `specs`, `includes`). Move that data into `src/data/*.ts`.
- `<sc-for list="{{items}}" as="x">` = a loop → `{items.map(x => …)}` in Astro.
- `<sc-if value="{{cond}}">` = conditional render.
- `data-picture-slot` divs = **image placeholders** (laptop photos, partner logos, Google Map). Keep the box size; use a real `<img>` when the client gives photos.
- Text in `[SQUARE BRACKETS]` = placeholder the client must supply. Keep it visible until replaced.
- Links like `Models.dc.html` → map to routes (section 4).
- Image URLs starting `/_blob/` only work inside the design tool. `/_blob/7e57470fb90c926388921903e462d680` = `assets/logo-on-dark.png`. Put the logos in `src/assets/` and use those.

---

## 3. Design tokens

```css
:root {
  /* brand */
  --navy-900: #071423;  /* footer */
  --navy-800: #0A1A2C;  /* hero / dark sections */
  --navy-700: #142B45;  /* primary dark, cards, text headings */
  --navy-600: #1B3150;
  --orange:   #FF7A1A;  /* accent: buttons, highlights (navy text on it) */
  --orange-glow: #FF6A00;
  --orange-text: #C2410C; /* orange text on white (passes contrast) */
  --orange-50: #FFEDD5;
  --blue:     #1677C8;  /* eyebrows, links */
  --blue-dark:#0F5C9C;
  --blue-50:  #E4F0FB;
  /* neutrals */
  --bg-soft:  #F5F7FA;
  --border:   #E2E8F0;
  --text:     #142B45;
  --text-2:   #4D5E72;
  --text-3:   #5B6B7D;
  --on-dark:  #D5E0EC;
  --on-dark-2:#B8C7D8;
  --on-dark-3:#A9B8C9;
  /* type */
  --font-body: 'Inter', system-ui, sans-serif;
  --font-display: 'Space Grotesk', 'Inter', sans-serif;
  /* shape */
  --radius-card: 22px;
  --radius-panel: 28px;
  --radius-pill: 999px;
  --container: 1200px;
}
```

- Headings: Space Grotesk 700, `letter-spacing: -0.02em`. H2 = `clamp(32px, 4vw, 52px)`.
- Body: Inter 400–600, 15–18px, line-height 1.6.
- Eyebrow labels: 13px, 700, `letter-spacing: .12em`, uppercase, blue (orange on dark).
- Section padding: 120px top/bottom desktop. Reduce to ~72px under 640px.
- Buttons: min-height 48px (52–54px for hero CTAs), pill radius. `.btn-go` = orange bg + navy text.
- Check the ₹ sign renders in Space Grotesk. If it falls back to another font, render prices in Inter.

---

## 4. Pages and routes

| Route | Design file | Sections (top → bottom) |
|---|---|---|
| `/` | `Home.dc.html` | Header · **Laptop scroll hero** · industries marquee · Why rent (buy vs rent) · How it works (5 steps) · Industries grid · Testimonials · FAQ (accordion) · CTA band · Footer |
| `/laptops` | `Models.dc.html` | Page hero · 3 model cards · "Every laptop includes" · CTA · Footer |
| `/laptops/[slug]` | `ModelDetail.dc.html` | Breadcrumb · 5-photo gallery · specs table · price · CTAs · other categories · CTA. **Template** – generate from `src/data/models.ts` (start with entry, professional, premium; up to 8 later) |
| `/pricing` | `Pricing.dc.html` | Dark pricing hero with example table · team-size examples · payment terms · CTA |
| `/solutions` | `Solutions.dc.html` | Page hero · marquee · 5 solution rows · CTA |
| `/about` | `About.dc.html` | Page hero · partnership (Samecart + NVIG) · goal/what/where · 4 USPs · CTA |
| `/contact` | `Contact.dc.html` | Quote form (dark) · service area map + WhatsApp/call/email cards |
| `/404` | — | Simple branded page with link home |

Nav order: Laptops · Pricing · Solutions · About · Contact. The active page link is orange + bold, with `aria-current="page"`.
"How it works" in the footer → `/#how`.

---

## 5. Shared components (`src/components/`)

- `Header.astro` – sticky, blurred navy bar (`rgba(10,26,44,.82)` + `backdrop-filter: blur(14px)`), logo (`logo-on-dark`, 52px tall), nav, "Call us" (ghost) + "Get a Quote" (orange). Under 860px: hamburger toggles a stacked menu (real `<button aria-expanded>`).
- `Footer.astro` – logo 60px, short line, two link columns, © line + "Prices exclude GST. Terms apply."
- `PageHero.astro` – props: breadcrumb, eyebrow, title, sub. Dark navy + moving dot grid + blue glow.
- `CtaBand.astro` – "Ready to equip your team?" box with Request a Quote + WhatsApp.
- `FloatingWhatsApp.astro` – fixed bottom-right, 60px orange circle, pulse ring, `aria-label`.
- `ModelCard.astro`, `FaqItem.astro` (native `<details>`), `Marquee.astro`, `SectionHead.astro`.
- `LaptopHero.astro` – section 6.

---

## 6. The laptop scroll hero (most important part)

**Behaviour:** on first load the visitor sees the headline and a **closed laptop** (lid down, logo on the lid). As they scroll, the lid swings open in 3D, the screen lights up and shows a mini version of the site, the headline fades away, the laptop settles, and real CTA buttons slide in. Then the normal page continues.

**Structure** (copy the markup from the `<section id="top">` block in `Home.dc.html`):

```
section.lapsec            height: calc(min(100vh, 900px) + 1400px)   ← scroll distance
  div.lapstage            position: sticky; top: 0; height: min(100vh, 900px); overflow: hidden
    .laptext              badge + H1 + "Scroll to open"
    .lapwrap              perspective: 2400px; aspect-ratio 16/10
      .rig                preserve-3d, origin bottom, rotateX(-22deg → -6deg)
        .deck             keyboard base, rotateX(90deg) from top edge
        .lid              preserve-3d, origin bottom, rotateX(-89deg → +6deg)
          screen face     backface-visibility hidden, container-type: inline-size (cqw units)
          lid back        rotateX(180deg), backface hidden, logo
    .lapcta               real Request a Quote + WhatsApp buttons
```

Everything is driven by **4 CSS variables on `.lapstage`**: `--o` (lid open 0→1), `--t` (text out), `--s` (screen on), `--z` (settle/zoom). All transforms in the design use `calc(... var(--o) ...)` etc. Keep them exactly.

**Script** (`src/scripts/laptop-hero.js`, loaded only on `/`):

```js
const sec = document.querySelector('.lapsec');
const st  = document.querySelector('.lapstage');
const cta = document.querySelector('.lapcta');
const clamp = (x) => Math.min(1, Math.max(0, x));
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let raf = 0;

function tick() {
  raf = 0;
  let p;
  if (reduce.matches) p = 1;
  else {
    const r = sec.getBoundingClientRect();
    const total = r.height - st.offsetHeight;
    p = total > 0 ? clamp(-r.top / total) : 1;
  }
  const raw = clamp(p / 0.55);
  const o = 1 - Math.pow(1 - raw, 3);        // ease-out cubic
  const t = clamp((p - 0.2) / 0.3);
  const s = clamp((raw - 0.7) / 0.3);
  const zr = clamp((p - 0.6) / 0.3);
  const z = zr * zr * (3 - 2 * zr);          // smoothstep
  st.style.setProperty('--o', o.toFixed(4));
  st.style.setProperty('--t', t.toFixed(4));
  st.style.setProperty('--s', s.toFixed(4));
  st.style.setProperty('--z', z.toFixed(4));
  cta.style.visibility = z > 0.05 ? 'visible' : 'hidden';   // no invisible focusable links
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
reduce.addEventListener?.('change', onScroll);
tick();
```

Rules:
- **Reduced motion** → skip the scroll scene: show the open laptop, and set `.lapsec { height: auto }` and `.lapstage { position: relative }`.
- **No JS** → same fallback (add a `no-js` class on `<html>`, removed by an inline script).
- The mini site on the screen is **decorative** (`aria-hidden="true"`). The real H1 and real CTAs are outside it.
- Mobile (≤640px): `.lapsec` extra scroll 1000px, `.lapwrap { width: 76%; --zs: 0% }` (already in the design CSS).
- Only `transform` and `opacity` animate. **Never animate width/height/top.**
- Test on: Chrome desktop, Safari iPhone, Chrome Android, Firefox. The 3D must not flicker (keep `backface-visibility: hidden` and `-webkit-` prefix).

---

## 7. Other animations (CSS only)

All are in the design CSS already. Keep them:
- `.up` + `.d1…d5`: load slide-up with stagger (hero/page heroes).
- `.rv`: scroll reveal via `animation-timeline: view()` inside `@supports`. Elements are **visible by default** when unsupported (no hidden content).
- `.draw`: underline draws under "Don't buy".
- `.dotgrid` drift, `.glow` float, `.marquee` infinite scroll (pause on hover), `.dash` moving step line, `.bar` fleet bars, `.pulse` WhatsApp ring, `.live` dot, `.card:hover` lift.
- `@media (prefers-reduced-motion: reduce)` turns every animation off. Keep it.

---

## 8. Quote form (`/contact`)

Fields: Company name\*, Contact person\*, Mobile\* (Indian format, +91), Email\*, Business location\*, Number of laptops\* (min 4), Configuration (Not sure / Entry / Professional / Premium), Rental duration (6 / 12 / 18 / 24+ months), Expected deployment date, Notes.

- Real `<label>` for every field, HTML5 validation + friendly inline errors.
- Submit → Web3Forms (POST, JSON). On success show the "Thanks! We got your request." state from the design. On error show a retry message + WhatsApp link.
- Honeypot field for spam.
- After success, offer a **"Also send on WhatsApp"** button: `https://wa.me/<NUMBER>?text=` + URL-encoded summary of the form.
- Every "Request a Quote" button on the site → `/contact`. Model detail page → `/contact?model=professional` (pre-select the configuration).

---

## 9. SEO & tracking

- Unique `<title>` + meta description per page (e.g. "Business Laptop Rentals in Kochi | From ₹2,000/month | Kochi Laptops").
- Open Graph + Twitter card image (1200×630, make one from the logo on navy).
- JSON-LD `LocalBusiness` (name, area served: Kochi, Ernakulam; telephone; url) on `/`; `Product` + `Offer` on model pages; `FAQPage` on `/`.
- `@astrojs/sitemap`, `robots.txt`, canonical URLs.
- Favicon set from the laptop mark in the logo.
- GA4 / Meta Pixel: add only if the client asks, behind a `PUBLIC_GA_ID` env var. Track clicks on WhatsApp, Call, and form submit.

---

## 10. Placeholders to replace (client must supply)

- `[PHONE NUMBER]`, `[WHATSAPP NUMBER]`, `[EMAIL ADDRESS]` → put in `src/data/site.ts` (one place).
- `[PRICE]` for Professional and Premium.
- Laptop photos (5 per model), Samecart + NVIG logos, testimonials, Google Maps embed URL.
- Brand name check: logo says "Kochi **Laptops**", domain is kochilaptop.com. Keep all brand text in `site.ts` so it is a one-line change.

---

## 11. Build order (do one phase at a time, show me, then continue)

1. **Setup** – Astro project, fonts, `global.css` with tokens + design CSS, `site.ts`, layout with Header/Footer/FloatingWhatsApp. Commit.
2. **Home page** without the laptop scene (static open laptop). Commit.
3. **Laptop scroll hero** (section 6). Test desktop + mobile + reduced motion. Commit.
4. **Laptops + model detail template**. Commit.
5. **Pricing, Solutions, About**. Commit.
6. **Contact + form**. Commit.
7. **SEO, 404, sitemap, favicons, OG image**. Commit.
8. **QA** – checklist below. Fix everything. Commit.

---

## 12. Done checklist

- [ ] All 7 pages match the designs at 1440px, 1024px, 768px, 390px.
- [ ] No horizontal scroll at any width (watch the marquee and glows: use `overflow-x: clip` on the page wrapper).
- [ ] Laptop scene smooth (60fps) on a mid-range Android phone. No flicker in Safari.
- [ ] Reduced motion and no-JS both show a complete, usable page.
- [ ] Keyboard: every link/button reachable, visible focus ring, mobile menu works with Enter/Escape.
- [ ] Contrast 4.5:1 for all text (orange text on white must use `--orange-text`).
- [ ] Form submits, shows success, email arrives; spam honeypot works.
- [ ] Lighthouse mobile ≥ 90 on all four scores.
- [ ] All placeholders listed in a `TODO-CLIENT.md` file.
