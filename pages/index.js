import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Plus, Star } from "lucide-react";
import SEO from "@/components/ui/Seo";
import { Container } from "@/components/PageHeader";
import { ResourceGrid } from "@/components/ResourceCard";
import { SearchTrigger } from "@/components/SearchDialog";
import { categories, categoryCounts, getLatest, groups, REPO_URL, stats, SUGGEST_URL } from "@/lib/resources";

export default function Home({ stars }) {
  const latest = getLatest(8);

  return (
    <>
      <SEO
        description={`Directorio curado con ${stats.total} recursos para diseñadores y desarrolladores: iconos, ilustraciones, fuentes, colores, componentes, librerías y herramientas de IA.`}
      />
      <Container>
        {/* Hero */}
        <section className="relative grid items-center gap-10 pb-16 pt-4 md:pt-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {stats.total} recursos · {stats.categories} categorías
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
              Todo lo que necesitas para <span className="text-accent">diseñar y construir</span> webs.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
              Iconos, fuentes, colores, componentes, librerías y herramientas de IA. Seleccionados a mano, con precio
              claro y sin registro.
            </p>
            <SearchTrigger large className="mt-8 max-w-xl" />
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {[
                [stats.total, "recursos"],
                [stats.free, "100% gratis"],
                [stats.categories, "categorías"],
              ].map(([n, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-3xl font-semibold">{n}</dd>
                  <dd className="text-sm text-subtle">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Image
            src="/stackhub-3d.webp"
            alt=""
            width={300}
            height={324}
            priority
            className="animate-float hidden w-56 lg:block xl:w-72"
          />
        </section>

        {/* Latest */}
        {latest.length > 0 && (
          <section className="border-t border-line py-16">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-semibold">Recién añadidos</h2>
                <p className="mt-1 text-muted">Lo último que ha entrado en la colección.</p>
              </div>
              <Link href="/search" className="hidden text-sm text-muted hover:text-fg sm:block">Buscar todo →</Link>
            </div>
            <ResourceGrid resources={latest} showCategory />
          </section>
        )}

        {/* Categories */}
        <section className="border-t border-line py-16">
          <h2 className="font-display text-3xl font-semibold">Explora por categoría</h2>
          {groups.map((g) => (
            <div key={g.id} className="mt-10">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-subtle">{g.name}</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {categories
                  .filter((c) => c.group === g.id)
                  .map(({ id, name, description, icon: Icon }) => (
                    <Link
                      key={id}
                      href={`/${id}`}
                      className="group flex gap-4 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-2"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bg text-muted ring-1 ring-inset ring-line group-hover:text-accent">
                        <Icon size={20} strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-baseline gap-2">
                          <span className="font-medium text-fg">{name}</span>
                          <span className="font-mono text-xs text-subtle">{categoryCounts[id]}</span>
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{description}</span>
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </section>

        {/* Contribute */}
        <section className="mt-4 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-surface p-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">¿Echas algo en falta?</h2>
            <p className="mt-1 text-muted">StackHub es open source. Sugiere un recurso o deja una estrella en GitHub.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SUGGEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 font-semibold text-accent-ink hover:opacity-90"
            >
              <Plus size={18} /> Sugerir recurso
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-5 font-medium text-fg hover:border-line-strong"
            >
              <Github size={18} /> GitHub
              {stars != null && (
                <span className="flex items-center gap-1 border-l border-line pl-2 font-mono text-sm text-muted">
                  <Star size={14} className="fill-accent text-accent" /> {stars}
                </span>
              )}
              <ArrowRight size={16} className="text-subtle" />
            </a>
          </div>
        </section>
      </Container>
    </>
  );
}

export async function getStaticProps() {
  let stars = null;
  try {
    const res = await fetch("https://api.github.com/repos/davidvillard/StackHub", {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) stars = (await res.json()).stargazers_count ?? null;
  } catch {
    // Offline build or rate limit: the button just hides the count.
  }
  return { props: { stars }, revalidate: 86400 };
}
