import Link from "next/link";
import { Heart } from "lucide-react";
import SEO from "@/components/ui/Seo";
import PageHeader, { Container } from "@/components/PageHeader";
import { ResourceGrid } from "@/components/ResourceCard";
import { getResourceById } from "@/lib/resources";
import { useFavorites } from "@/lib/favorites";

export default function FavoritesPage() {
  const { ids } = useFavorites();
  const favorites = ids.map(getResourceById).filter(Boolean);

  return (
    <>
      <SEO title="Tus favoritos" noindex />
      <Container>
        <PageHeader
          title="Favoritos"
          description="Los recursos que guardas se quedan en este navegador. No necesitas cuenta."
        />
        {favorites.length ? (
          <ResourceGrid resources={favorites} showCategory />
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-20 text-center">
            <Heart size={28} className="mb-4 text-subtle" />
            <p className="text-muted">Aún no tienes favoritos.</p>
            <p className="mt-1 text-sm text-subtle">Pulsa el corazón de cualquier recurso para guardarlo aquí.</p>
            <Link href="/" className="mt-6 rounded-xl bg-fg px-4 py-2 text-sm font-medium text-bg hover:opacity-90">
              Explorar recursos
            </Link>
          </div>
        )}
      </Container>
    </>
  );
}
