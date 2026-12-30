// One-time (and repeatable) import of src/data/cms.seed.json into Sanity.
// Needs a write token: SANITY_WRITE_TOKEN in .env (never commit it).
// Creates or replaces the singleton documents and the laptop models.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const envFile = resolve(root, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
}

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || 'production';
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId || !token) {
  console.error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env first.');
  process.exit(1);
}

const seed = JSON.parse(readFileSync(resolve(root, 'src/data/cms.seed.json'), 'utf8'));
const text = JSON.parse(readFileSync(resolve(root, 'src/data/text.seed.json'), 'utf8'));

// Arrays of objects need a _key in Sanity.
const keyed = (items) => items.map((item, i) => ({ _key: `k${i}`, ...item }));

const docs = [
  { _id: 'settings', _type: 'settings', ...seed.settings, navLinks: keyed(seed.settings.navLinks), footerGroups: keyed(seed.settings.footerGroups.map((g) => ({ ...g, links: keyed(g.links) }))) },
  { _id: 'pricing', _type: 'pricing', ...seed.pricing },
  { _id: 'pageText', _type: 'pageText', ...text },
  {
    _id: 'homePage',
    _type: 'homePage',
    marquee: seed.home.marquee,
    buyingDrawbacks: seed.home.buyingDrawbacks,
    rentingBenefits: seed.home.rentingBenefits,
    steps: keyed(seed.home.steps),
    solutions: keyed(seed.home.solutions),
    faqs: keyed(seed.home.faqs),
    testimonials: keyed(seed.home.testimonials),
  },
  { _id: 'solutionsPage', _type: 'solutionsPage', details: keyed(seed.solutionDetails.map((s) => ({ ...s, help: s.help }))) },
  { _id: 'aboutPage', _type: 'aboutPage', usps: keyed(seed.about.usps), points: keyed(seed.about.points) },
  { _id: 'laptopsPage', _type: 'laptopsPage', includes: keyed(seed.laptops.includes) },
  { _id: 'contactPage', _type: 'contactPage', configurations: keyed(seed.contact.configurations), durations: keyed(seed.contact.durations) },
  ...seed.models.map((m, i) => ({
    _id: `category-${m.slug}`,
    _type: 'category',
    order: i + 1,
    name: m.name,
    title: m.title,
    slug: { _type: 'slug', current: m.slug },
    pill: m.pill,
    tag: m.tag,
    cpu: m.cpu,
    shortCpu: m.shortCpu,
    ram: m.ram,
    ssd: m.ssd,
    use: m.use,
    description: m.description,
    monthlyPrice: m.monthlyPrice,
  })),
  ...seed.models.flatMap((m) =>
    m.products.map((p, i) => ({
      _id: `product-${m.slug}-${i + 1}`,
      _type: 'product',
      order: i + 1,
      name: p.name,
      category: { _type: 'reference', _ref: `category-${m.slug}` },
      processor: p.processor,
      memory: p.memory,
      storage: p.storage,
      screen: p.screen,
      os: p.os,
      condition: p.condition,
      note: p.note ?? '',
    })),
  ),
];

// Pass --only=pageText to load just the page wording and leave other documents as they are.
const only = process.argv.find((arg) => arg.startsWith('--only='))?.slice('--only='.length);
const selected = only ? docs.filter((doc) => doc._type === only) : docs;

// Old Entry, Professional and Premium documents, replaced by the categories above.
const legacy = only ? [] : ['model-entry', 'model-professional', 'model-premium'].map((id) => ({ delete: { id } }));
const mutations = [...legacy, ...selected.map((doc) => ({ createOrReplace: doc }))];
const res = await fetch(`https://${projectId}.api.sanity.io/v2025-02-19/data/mutate/${dataset}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
  body: JSON.stringify({ mutations }),
});
if (!res.ok) {
  console.error(`Seed failed: ${res.status} ${res.statusText}\n${await res.text()}`);
  process.exit(1);
}
console.log(`Seeded ${selected.length} documents into ${projectId} (${dataset}). Publish them in Studio if they show as drafts.`);
