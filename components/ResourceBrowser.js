import { useMemo, useState } from "react";
import { PRICING, topTags } from "@/lib/resources";
import { ResourceGrid } from "./ResourceCard";

const SORTS = {
  featured: { label: "Destacados", fn: (a, b) => a.order - b.order },
  new: { label: "Más recientes", fn: (a, b) => (b.addedAt || "").localeCompare(a.addedAt || "") || a.order - b.order },
  az: { label: "A–Z", fn: (a, b) => a.title.localeCompare(b.title) },
};

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
        active ? "bg-fg text-bg" : "bg-surface text-muted ring-1 ring-inset ring-line hover:text-fg hover:ring-line-strong"
      }`}
    >
      {children}
    </button>
  );
}

// Client-side filters (pricing, tag, sort) over a static list.
export default function ResourceBrowser({ resources, showCategory = false }) {
  const [pricing, setPricing] = useState("all");
  const [tag, setTag] = useState(null);
  const [sort, setSort] = useState("featured");

  const tags = useMemo(() => topTags(resources), [resources]);
  const pricingOptions = Object.keys(PRICING).filter((p) => resources.some((r) => r.pricing === p));

  const visible = useMemo(
    () =>
      resources
        .filter((r) => pricing === "all" || r.pricing === pricing)
        .filter((r) => !tag || r.tags.includes(tag))
        .sort(SORTS[sort].fn),
    [resources, pricing, tag, sort]
  );

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 border-b border-line pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por precio">
            <Chip active={pricing === "all"} onClick={() => setPricing("all")}>Todos</Chip>
            {pricingOptions.map((p) => (
              <Chip key={p} active={pricing === p} onClick={() => setPricing(p)}>
                {PRICING[p].label}
              </Chip>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-muted">
            Ordenar
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border border-line bg-surface px-3 py-1.5 text-fg"
            >
              {Object.entries(SORTS).map(([k, s]) => (
                <option key={k} value={k}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por etiqueta">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(tag === t ? null : t)}
                aria-pressed={tag === t}
                className={`rounded-md px-2 py-1 text-xs transition-colors ${
                  tag === t ? "bg-accent text-accent-ink" : "text-subtle hover:bg-surface hover:text-fg"
                }`}
              >
                #{t}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="mb-6 text-sm text-subtle" aria-live="polite">
        {visible.length} {visible.length === 1 ? "recurso" : "recursos"}
      </p>

      {visible.length ? (
        <ResourceGrid resources={visible} priorityCount={3} showCategory={showCategory} />
      ) : (
        <p className="py-20 text-center text-muted">Ningún recurso coincide con estos filtros.</p>
      )}
    </>
  );
}
