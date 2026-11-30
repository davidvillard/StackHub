import SEO from "@/components/ui/Seo";
import ResourceBrowser from "@/components/ResourceBrowser";
import PageHeader, { Breadcrumbs, Container } from "@/components/PageHeader";
import { categories, getCategory, getCategoryResources, resourcePath, SITE_URL } from "@/lib/resources";

export default function CategoryPage({ categoryId }) {
  const category = getCategory(categoryId);
  const resources = getCategoryResources(categoryId);
  const description = `${category.description} ${resources.length} recursos seleccionados.`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${category.name} - Recursos para diseñadores y desarrolladores`,
      description,
      url: `${SITE_URL}/${category.id}`,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: resources.length,
        itemListElement: resources.map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}${resourcePath(r)}`,
          name: r.title,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: category.name, item: `${SITE_URL}/${category.id}` },
      ],
    },
  ];

  return (
    <>
      <SEO title={`${category.name} gratis para diseño y desarrollo web`} description={description} jsonLd={jsonLd} />
      <Container>
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: category.name }]} />
        <PageHeader eyebrow={`${resources.length} recursos`} title={category.name} description={category.description} />
        <ResourceBrowser resources={resources} />
      </Container>
    </>
  );
}

export function getStaticPaths() {
  return { paths: categories.map((c) => ({ params: { category: c.id } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { categoryId: params.category } };
}
