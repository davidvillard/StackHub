import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flag } from "lucide-react";
import SEO from "@/components/ui/Seo";
import { Breadcrumbs, Container } from "@/components/PageHeader";
import { FavoriteButton, ResourceGrid, trackVisit } from "@/components/ResourceCard";
import { allResources, getCategory, getRelated, getResource, PRICING, REPO_URL, resourcePath, SITE_URL } from "@/lib/resources";

export default function ResourcePage({ categoryId, id }) {
  const resource = getResource(categoryId, id);
  const category = getCategory(categoryId);
  const related = getRelated(resource, 4);
  const url = `${SITE_URL}${resourcePath(resource)}`;
  const reportUrl = `${REPO_URL}/issues/new?title=${encodeURIComponent(`Problema con ${resource.title}`)}&body=${encodeURIComponent(`Recurso: ${url}\n\n`)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: resource.title,
      description: resource.description,
      url: resource.url,
      image: `${SITE_URL}${resource.image}`,
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      keywords: resource.tags.join(", "),
      ...(resource.pricing === "free" && { offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: category.name, item: `${SITE_URL}/${category.id}` },
        { "@type": "ListItem", position: 3, name: resource.title, item: url },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={`${resource.title} — ${category.name}`}
        description={resource.description.slice(0, 160)}
        image={resource.image}
        imageHeight={900}
        jsonLd={jsonLd}
      />
      <Container>
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: category.name, href: `/${category.id}` },
            { label: resource.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackVisit(resource, "detail-image")}
            className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong"
            aria-label={`Abrir ${resource.title}`}
          >
            <Image
              src={resource.image}
              alt={`Captura de ${resource.title}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-top"
            />
          </a>

          <div className="flex flex-col">
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{resource.title}</h1>
            <p className="mt-2 font-mono text-sm text-subtle">
              {resource.domain}
              {resource.isNew && " · añadido recientemente"}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted">{resource.description}</p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-6 text-sm">
              <div>
                <dt className="text-subtle">Categoría</dt>
                <dd className="mt-1">
                  <Link href={`/${category.id}`} className="text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg">{category.name}</Link>
                </dd>
              </div>
              <div>
                <dt className="text-subtle">Precio</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-fg">
                  <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${PRICING[resource.pricing].dot}`} />
                  {PRICING[resource.pricing].label}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-subtle">Etiquetas</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {resource.tags.map((t) => (
                    <span key={t} className="rounded-md bg-surface px-2 py-1 text-xs text-muted ring-1 ring-inset ring-line">#{t}</span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackVisit(resource, "detail-button")}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 font-medium text-accent-ink transition-[background-color,transform] duration-150 hover:bg-accent/90 active:scale-[0.98]"
              >
                Visitar {resource.title}
                <ArrowUpRight size={18} />
              </a>
              <FavoriteButton id={resource.id} className="h-11 w-11 border border-line text-muted hover:border-line-strong hover:text-fg" />
            </div>
            <a href={reportUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-xs text-subtle hover:text-muted">
              <Flag size={12} /> ¿Enlace roto o información incorrecta? Avísanos
            </a>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold">Más en {category.name}</h2>
              <Link href={`/${category.id}`} className="text-sm text-muted hover:text-fg">Ver todos →</Link>
            </div>
            <ResourceGrid resources={related} />
          </section>
        )}
      </Container>
    </>
  );
}

export function getStaticPaths() {
  return {
    paths: allResources.map((r) => ({ params: { category: r.category, id: r.id } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { categoryId: params.category, id: params.id } };
}
