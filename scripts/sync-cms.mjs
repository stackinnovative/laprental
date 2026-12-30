// Writes src/data/cms.json, which the site reads at build time.
// - SANITY_PROJECT_ID set: fetch the published content from Sanity. Fails if anything is missing.
// - Not set: copy src/data/cms.seed.json (the starting content), so the site still builds offline.
// Runs automatically before `npm run dev` and `npm run build` (see package.json).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outPath = resolve(root, 'src/data/cms.json');
const textSeedPath = resolve(root, 'src/data/text.seed.json');
const seedPath = resolve(root, 'src/data/cms.seed.json');

// Read .env so the same settings work for npm scripts and for Astro.
function loadDotEnv() {
  const file = resolve(root, '.env');
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
    }
  }
}

// Keep this query in step with the schemas in studio/schemaTypes.
const QUERY = `{
  "settings": *[_id == "settings"][0]{
    brandName, copyrightName, domain, url, serviceArea, footerLine,
    phoneDisplay, phoneHref, whatsappDisplay, whatsappHref, email,
    "navLinks": navLinks[]{ label, href },
    "footerGroups": footerGroups[]{ title, "links": links[]{ label, href } }
  },
  "pricing": *[_id == "pricing"][0]{ minLaptops, minMonths, advanceMonths },
  "home": *[_id == "homePage"][0]{
    "marquee": marquee,
    buyingDrawbacks, rentingBenefits,
    "steps": steps[]{ n, t, d },
    "solutions": solutions[]{ k, t, d },
    "faqs": faqs[]{ q, a },
    "testimonials": testimonials[]{ text, name, company }
  },
  "models": *[_type == "category" && !(_id in path("drafts.**"))] | order(order asc){
    "slug": slug.current, name, title, pill, tag, cpu, shortCpu, ram, ssd, use, description, monthlyPrice,
    "products": *[_type == "product" && references(^._id) && !(_id in path("drafts.**"))] | order(order asc){
      name, processor, memory, storage, screen, os, condition, note
    }
  },
  "solutionDetails": *[_id == "solutionsPage"][0].details[]{ n, t, d, help, fit },
  "about": *[_id == "aboutPage"][0]{
    "usps": usps[]{ n, icon, t, d },
    "points": points[]{ label, text, dark }
  },
  "laptops": *[_id == "laptopsPage"][0]{ "includes": includes[]{ t, d } },
  "contact": *[_id == "contactPage"][0]{
    "configurations": configurations[]{ value, label },
    "durations": durations[]{ value, label }
  },
  "text": *[_id == "pageText"][0]
}`;

const REQUIRED = ['settings', 'pricing', 'home', 'solutionDetails', 'about', 'laptops', 'contact'];

async function fromSanity(projectId, dataset) {
  const url = `https://${projectId}.apicdn.sanity.io/v2025-02-19/data/query/${dataset}?query=${encodeURIComponent(QUERY)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Sanity query failed (${res.status} ${res.statusText}) for project "${projectId}", dataset "${dataset}".`);
  }
  const { result } = await res.json();
  const missing = REQUIRED.filter((key) => !result[key]);
  if (!result.models?.length) missing.push('models (no published laptop models)');
  if (missing.length) {
    throw new Error(`Published content is missing: ${missing.join(', ')}. Publish the documents in Sanity Studio first.`);
  }
  return result;
}

// Page copy: any field left empty in Sanity falls back to text.seed.json, so nothing renders blank.
function withTextFallback(sanityText, textSeed) {
  const merged = {};
  for (const [group, fields] of Object.entries(textSeed)) {
    merged[group] = {};
    for (const [key, seedValue] of Object.entries(fields)) {
      const value = sanityText?.[group]?.[key];
      merged[group][key] = typeof value === 'string' && value.trim() !== '' ? value : seedValue;
    }
  }
  return merged;
}

loadDotEnv();
const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || 'production';

const textSeed = JSON.parse(readFileSync(textSeedPath, 'utf8'));

if (!projectId) {
  const seed = JSON.parse(readFileSync(seedPath, 'utf8'));
  seed.text = textSeed;
  writeFileSync(outPath, JSON.stringify(seed, null, 2) + '\n');
  console.log('[cms] SANITY_PROJECT_ID not set. Using src/data/cms.seed.json and text.seed.json.');
} else {
  const content = await fromSanity(projectId, dataset);
  if (!content.text) console.warn('[cms] No page copy published yet. Using text.seed.json.');
  content.text = withTextFallback(content.text, textSeed);
  writeFileSync(outPath, JSON.stringify(content, null, 2) + '\n');
  console.log(`[cms] Wrote content from Sanity project ${projectId} (${dataset}).`);
}
