import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { CornerDownLeft, Search } from "lucide-react";
import { allResources, resourcePath } from "@/lib/resources";
import { searchResources } from "@/lib/search";

const SearchContext = createContext(() => {});
export const useOpenSearch = () => useContext(SearchContext);

const MAX_RESULTS = 8;
const noopSubscribe = () => () => {};

export function SearchProvider({ children }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => searchResources(allResources, query).slice(0, MAX_RESULTS), [query]);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    inputRef.current?.select();
  }, []);
  const close = () => dialogRef.current?.close();

  // ⌘K / Ctrl+K and "/" open the dialog from anywhere.
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onRoute = () => close();
    router.events.on("routeChangeStart", onRoute);
    return () => router.events.off("routeChangeStart", onRoute);
  }, [router.events]);

  const go = (href) => {
    close();
    router.push(href);
  };
  const allResultsHref = `/search?q=${encodeURIComponent(query.trim())}`;

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && query.trim()) {
      e.preventDefault();
      go(results[active] ? resourcePath(results[active]) : allResultsHref);
    }
  };

  return (
    <SearchContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label="Buscar recursos"
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} className="shrink-0 text-subtle" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Buscar iconos, fuentes, librerías…"
            aria-label="Buscar"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${results[active].id}` : undefined}
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-subtle"
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-subtle sm:block">Esc</kbd>
        </div>

        {query.trim() ? (
          results.length ? (
            <ul id="search-results" role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
              {results.map((r, i) => (
                <li key={r.id} id={`sr-${r.id}`} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseMove={() => setActive(i)}
                    onClick={() => go(resourcePath(r))}
                    className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left ${i === active ? "bg-surface-2" : ""}`}
                  >
                    <span className="relative h-10 w-14 shrink-0 overflow-hidden rounded-md border border-line bg-bg">
                      <Image src={r.image} alt="" fill sizes="56px" className="object-cover object-top" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{r.title}</span>
                      <span className="block truncate text-xs text-subtle">
                        {r.categoryName} · {r.domain}
                      </span>
                    </span>
                    {i === active && <CornerDownLeft size={14} className="shrink-0 text-subtle" />}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => go(allResultsHref)}
                  className="mt-1 w-full rounded-lg px-2 py-2 text-left text-sm text-muted hover:bg-surface-2 hover:text-fg"
                >
                  Ver todos los resultados de “{query.trim()}”
                </button>
              </li>
            </ul>
          ) : (
            <p className="px-4 py-10 text-center text-sm text-muted">Sin resultados para “{query.trim()}”.</p>
          )
        ) : (
          <p className="px-4 py-6 text-sm text-subtle">
            Busca por nombre, etiqueta o categoría. Usa ↑ ↓ para moverte y Enter para abrir.
          </p>
        )}
      </dialog>
    </SearchContext.Provider>
  );
}

export function SearchTrigger({ className = "", large = false }) {
  const open = useOpenSearch();
  // Server render can't know the OS; the client snapshot corrects it after hydration.
  const isMac = useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false
  );
  const shortcut = isMac ? "⌘K" : "Ctrl K";
  return (
    <button
      type="button"
      onClick={open}
      className={`flex w-full items-center gap-3 rounded-xl border border-line bg-surface text-left text-subtle transition-colors hover:border-line-strong hover:text-muted ${
        large ? "h-14 px-5 text-base" : "h-10 px-3 text-sm"
      } ${className}`}
    >
      <Search size={large ? 20 : 16} className="shrink-0" />
      <span className="flex-1 truncate">{large ? "Busca entre todos los recursos…" : "Buscar…"}</span>
      <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px]">{shortcut}</kbd>
    </button>
  );
}
