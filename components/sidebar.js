import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useRef } from "react";
import { Github, Heart, Home, Mail, Menu, MessageCircleQuestion, Plus, Search, X } from "lucide-react";
import { categories, categoryCounts, groups, REPO_URL, SUGGEST_URL } from "@/lib/resources";
import { useFavorites } from "@/lib/favorites";
import { SearchTrigger, useOpenSearch } from "./SearchDialog";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="StackHub, inicio">
      <Image src="/stackhub-3d.webp" alt="" width={30} height={32} priority />
      <span className="font-display text-xl font-semibold tracking-wide">StackHub</span>
    </Link>
  );
}

function NavItem({ href, icon: Icon, label, count, external = false }) {
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  const active = !external && (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-current={active ? "page" : undefined}
      className={`group flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-[13.5px] transition-colors ${
        active ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface hover:text-fg"
      }`}
    >
      <Icon size={16} strokeWidth={1.8} className={active ? "text-accent" : "text-subtle group-hover:text-fg"} />
      <span className="flex-1 truncate">{label}</span>
      {count != null && <span className="font-mono text-[11px] text-subtle">{count}</span>}
    </Link>
  );
}

function SidebarNav() {
  const { ids } = useFavorites();
  return (
    <div className="flex h-full flex-col">
      <div className="space-y-4 px-4 pb-3 pt-5">
        <Logo />
        <SearchTrigger />
      </div>

      <nav aria-label="Categorías" className="flex-1 overflow-y-auto px-2 pb-4 [scrollbar-width:thin]">
        <div className="space-y-0.5 px-1">
          <NavItem href="/" icon={Home} label="Inicio" />
          <NavItem href="/favoritos" icon={Heart} label="Favoritos" count={ids.length || null} />
        </div>
        {groups.map((g) => (
          <div key={g.id} className="mt-5 px-1">
            <p className="mb-1 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-subtle">{g.name}</p>
            <div className="space-y-0.5">
              {categories
                .filter((c) => c.group === g.id)
                .map((c) => (
                  <NavItem key={c.id} href={`/${c.id}`} icon={c.icon} label={c.name} count={categoryCounts[c.id]} />
                ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="space-y-0.5 border-t border-line px-3 py-3">
        <NavItem href={SUGGEST_URL} icon={Plus} label="Sugerir recurso" external />
        <NavItem href="/faq" icon={MessageCircleQuestion} label="Ayuda" />
        <NavItem href="/contacto" icon={Mail} label="Contacto" />
        <NavItem href={REPO_URL} icon={Github} label="GitHub" external />
      </div>
    </div>
  );
}

export default function Sidebar() {
  const drawerRef = useRef(null);
  const openSearch = useOpenSearch();
  const router = useRouter();

  useEffect(() => {
    const close = () => drawerRef.current?.close();
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);

  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-bg md:block">
        <SidebarNav />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-bg/85 px-4 backdrop-blur-md md:hidden">
        <Logo />
        <div className="flex gap-1">
          <button type="button" onClick={openSearch} aria-label="Buscar" className="flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-fg">
            <Search size={20} />
          </button>
          <button type="button" onClick={() => drawerRef.current?.showModal()} aria-label="Abrir menú" className="flex h-10 w-10 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-fg">
            <Menu size={20} />
          </button>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        aria-label="Menú"
        onClick={(e) => e.target === drawerRef.current && drawerRef.current.close()}
        className="m-0 h-full max-h-none w-72 max-w-[85vw] border-r border-line bg-bg p-0 text-fg"
      >
        <button
          type="button"
          onClick={() => drawerRef.current?.close()}
          aria-label="Cerrar menú"
          className="absolute right-3 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-fg"
        >
          <X size={18} />
        </button>
        <SidebarNav />
      </dialog>
    </>
  );
}
