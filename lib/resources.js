import data from "@/data/resources";
import categories, { groups } from "@/data/categories";

export const SITE_URL = "https://stackhub-app.vercel.app";
export const REPO_URL = "https://github.com/davidvillard/StackHub";
export const SUGGEST_URL = `${REPO_URL}/issues/new?template=nuevo-recurso.yml`;

export const PRICING = {
  free: { label: "Gratis", dot: "bg-emerald-400/80" },
  freemium: { label: "Freemium", dot: "bg-sky-400/80" },
  paid: { label: "De pago", dot: "bg-amber-400/80" },
};

// Inlined at build time (next.config env) so server and client agree on "new".
const BUILD_TIME = Date.parse(process.env.BUILD_DATE || "1970-01-01");
const NEW_WINDOW_MS = 45 * 24 * 60 * 60 * 1000;

const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

function domainOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export const allResources = categories.flatMap((cat) =>
  (data[cat.id] || []).map((r, order) => ({
    ...r,
    category: cat.id,
    categoryName: cat.name,
    order,
    image: `/images/resources/${r.id}.webp`,
    domain: domainOf(r.url),
    isNew: Boolean(r.addedAt) && BUILD_TIME - Date.parse(r.addedAt) < NEW_WINDOW_MS,
  }))
);

export { categories, groups };

export const getCategory = (id) => categoryById[id];

export const getCategoryResources = (id) => allResources.filter((r) => r.category === id);

export const getResource = (category, id) =>
  allResources.find((r) => r.category === category && r.id === id);

export const getResourceById = (id) => allResources.find((r) => r.id === id);

export const categoryCounts = Object.fromEntries(
  categories.map((c) => [c.id, (data[c.id] || []).length])
);

export const stats = {
  total: allResources.length,
  categories: categories.length,
  free: allResources.filter((r) => r.pricing === "free").length,
};

export function getLatest(limit) {
  return allResources
    .filter((r) => r.addedAt)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt) || a.title.localeCompare(b.title))
    .slice(0, limit);
}

// Same category first, ranked by shared tags.
export function getRelated(resource, limit = 4) {
  const tags = new Set(resource.tags.map((t) => t.toLowerCase()));
  return allResources
    .filter((r) => r.category === resource.category && r.id !== resource.id)
    .map((r) => ({ r, score: r.tags.filter((t) => tags.has(t.toLowerCase())).length }))
    .sort((a, b) => b.score - a.score || a.r.order - b.r.order)
    .slice(0, limit)
    .map(({ r }) => r);
}

// Most common tags in a list, excluding ones present on every item (they don't filter anything).
export function topTags(list, limit = 10) {
  const counts = new Map();
  for (const r of list) for (const t of r.tags) counts.set(t, (counts.get(t) || 0) + 1);
  return [...counts.entries()]
    .filter(([, n]) => n > 1 && n < list.length)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([t]) => t);
}

export const resourcePath = (r) => `/${r.category}/${r.id}`;
