import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { track } from "@vercel/analytics";
import { PRICING, resourcePath } from "@/lib/resources";
import { useFavorites } from "@/lib/favorites";

const IMAGE_SIZES = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw";

export function PricingBadge({ pricing }) {
  const p = PRICING[pricing];
  if (!p) return null;
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${p.className}`}>
      {p.label}
    </span>
  );
}

export function NewBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-ink">
      Nuevo
    </span>
  );
}

export function FavoriteButton({ id, className = "" }) {
  const { has, toggle } = useFavorites();
  const active = has(id);
  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={active}
      aria-label={active ? "Quitar de favoritos" : "Añadir a favoritos"}
      className={`inline-flex items-center justify-center rounded-full transition-colors ${className}`}
    >
      <Heart size={16} strokeWidth={2} className={active ? "fill-accent text-accent" : ""} />
    </button>
  );
}

export function trackVisit(resource, source) {
  track("visit_resource", { id: resource.id, category: resource.category, source });
}

export default function ResourceCard({ resource, priority = false, showCategory = false }) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface">
        <Image
          src={resource.image}
          alt=""
          fill
          sizes={IMAGE_SIZES}
          priority={priority}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 z-10 flex gap-1.5">
          {resource.isNew && <NewBadge />}
        </div>
        <FavoriteButton
          id={resource.id}
          className="absolute right-3 top-3 z-10 h-8 w-8 bg-black/55 text-white backdrop-blur-sm hover:bg-black/75"
        />
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-fg">
            <Link href={resourcePath(resource)} className="after:absolute after:inset-0 after:content-['']">
              {resource.title}
            </Link>
          </h3>
          <p className="truncate font-mono text-xs text-subtle">
            {showCategory ? `${resource.categoryName} · ` : ""}
            {resource.domain}
          </p>
        </div>
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackVisit(resource, "card")}
          aria-label={`Abrir ${resource.title} en una pestaña nueva`}
          className="relative z-10 -mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-subtle transition-colors hover:bg-surface-2 hover:text-fg"
        >
          <ArrowUpRight size={18} />
        </a>
      </div>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{resource.description}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <PricingBadge pricing={resource.pricing} />
        {resource.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="text-xs text-subtle">
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export function ResourceGrid({ resources, priorityCount = 0, showCategory = false }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {resources.map((r, i) => (
        <ResourceCard key={r.id} resource={r} priority={i < priorityCount} showCategory={showCategory} />
      ))}
    </div>
  );
}
