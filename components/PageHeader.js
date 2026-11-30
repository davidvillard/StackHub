import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Migas de pan" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-subtle">
        {items.map((item, i) => (
          <li key={item.href || item.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
            {item.href ? (
              <Link href={item.href} className="hover:text-fg">{item.label}</Link>
            ) : (
              <span aria-current="page" className="text-muted">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-[1600px] px-4 py-10 sm:px-8 md:py-14 lg:px-12 ${className}`}>{children}</div>;
}

export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <header className="mb-10">
      {eyebrow && <p className="mb-3 font-mono text-xs uppercase tracking-wider text-subtle">{eyebrow}</p>}
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
      {description && <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>}
      {children}
    </header>
  );
}
