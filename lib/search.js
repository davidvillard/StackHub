const normalize = (s) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Ranks resources for a free-text query. Every term must match somewhere.
export function searchResources(list, query) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];

  return list
    .map((r) => {
      const title = normalize(r.title);
      const tags = normalize(r.tags.join(" "));
      const meta = normalize(`${r.categoryName} ${r.category} ${r.domain}`);
      const desc = normalize(r.description);
      let score = 0;
      for (const t of terms) {
        if (title.startsWith(t)) score += 10;
        else if (title.includes(t)) score += 6;
        else if (tags.includes(t)) score += 4;
        else if (meta.includes(t)) score += 3;
        else if (desc.includes(t)) score += 1;
        else return null;
      }
      return { r, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.r.title.localeCompare(b.r.title))
    .map(({ r }) => r);
}
