import Head from "next/head";
import { useRouter } from "next/router";
import { REPO_URL, SITE_URL } from "@/lib/resources";

const DEFAULT_TITLE = "StackHub - Recursos gratuitos para diseño y desarrollo web";
const DEFAULT_DESCRIPTION =
  "Directorio curado de recursos para diseñadores y desarrolladores: iconos, ilustraciones, fuentes, colores, componentes, librerías y herramientas de IA.";

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "StackHub",
  url: SITE_URL,
  inLanguage: "es-ES",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
  publisher: {
    "@type": "Organization",
    name: "StackHub",
    url: SITE_URL,
    logo: `${SITE_URL}/web-app-manifest-512x512.png`,
    sameAs: [REPO_URL],
  },
};

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  image = "/og-image.jpg",
  imageWidth = 1200,
  imageHeight = 630,
  type = "website",
  noindex = false,
  jsonLd = [],
}) {
  const { asPath } = useRouter();
  const path = asPath.split(/[?#]/)[0];
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`;
  const fullTitle = title ? `${title} | StackHub` : DEFAULT_TITLE;
  const ogImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large"} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content={String(imageWidth)} />
      <meta property="og:image:height" content={String(imageHeight)} />
      <meta property="og:site_name" content="StackHub" />
      <meta property="og:locale" content="es_ES" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {[siteJsonLd, ...jsonLd].map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          // JSON.stringify output is safe except for "</script>"; escape "<".
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
      ))}
    </Head>
  );
}
