import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { Search } from "lucide-react";
import SEO from "@/components/ui/Seo";
import PageHeader, { Container } from "@/components/PageHeader";
import { ResourceGrid } from "@/components/ResourceCard";
import { allResources } from "@/lib/resources";
import { searchResources } from "@/lib/search";

export default function SearchPage() {
  const router = useRouter();
  // The URL seeds the query (known once the router is ready on a static page);
  // after the first keystroke the local draft wins so typing never waits on the router.
  const [draft, setDraft] = useState(null);
  const urlQuery = router.isReady && typeof router.query.q === "string" ? router.query.q : "";
  const query = draft ?? urlQuery;

  const results = useMemo(() => searchResources(allResources, query), [query]);

  const onChange = (value) => {
    setDraft(value);
    router.replace({ pathname: "/search", query: value ? { q: value } : {} }, undefined, { shallow: true, scroll: false });
  };

  return (
    <>
      <SEO title="Buscar recursos" noindex />
      <Container>
        <PageHeader title="Buscar" />
        <label className="mb-10 flex h-14 max-w-2xl items-center gap-3 rounded-xl border border-line bg-surface px-5 focus-within:border-line-strong">
          <Search size={20} className="text-subtle" />
          <input
            type="search"
            value={query}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Iconos, tailwind, animación…"
            aria-label="Buscar recursos"
            className="w-full bg-transparent text-base outline-none placeholder:text-subtle"
            autoFocus
          />
        </label>
        {query.trim() && (
          <p className="mb-6 text-sm text-subtle" aria-live="polite">
            {results.length} {results.length === 1 ? "resultado" : "resultados"} para “{query.trim()}”
          </p>
        )}
        {results.length > 0 && <ResourceGrid resources={results} showCategory />}
      </Container>
    </>
  );
}
