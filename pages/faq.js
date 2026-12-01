import Link from "next/link";
import { Plus } from "lucide-react";
import SEO from "@/components/ui/Seo";
import PageHeader, { Container } from "@/components/PageHeader";
import { SUGGEST_URL } from "@/lib/resources";

const faqs = [
  {
    question: "¿Cómo funciona StackHub?",
    answer:
      "Es un directorio de recursos para diseño y desarrollo web, organizado por categorías. Navega desde el menú lateral, filtra por precio o etiqueta, o busca con Ctrl K (⌘K en Mac).",
  },
  {
    question: "¿Todos los recursos son gratis?",
    answer:
      "La mayoría sí. Cada recurso lleva una etiqueta: «Gratis» (sin coste), «Freemium» (plan gratuito con funciones de pago) o «De pago». Puedes filtrar por ella en cada categoría.",
  },
  {
    question: "¿Puedo sugerir un recurso?",
    answer:
      "Sí. Usa «Sugerir recurso» en el menú: abre un formulario en GitHub donde indicas nombre, enlace y categoría. También puedes enviar un pull request al repositorio.",
  },
  {
    question: "¿Dónde se guardan mis favoritos?",
    answer:
      "En tu navegador (localStorage). No hace falta cuenta, pero no se sincronizan entre dispositivos y se pierden si borras los datos del sitio.",
  },
  {
    question: "¿Puedo usar estos recursos en proyectos comerciales?",
    answer:
      "Depende de la licencia de cada recurso. La mayoría lo permiten, pero revisa siempre la licencia en la web original antes de usarlo.",
  },
  {
    question: "¿Con qué frecuencia se actualiza?",
    answer:
      "Se añaden recursos de forma continua; los más recientes aparecen con la etiqueta «Nuevo». Una comprobación automática revisa cada semana que los enlaces sigan funcionando.",
  },
  {
    question: "¿Cómo contacto?",
    answer: "Desde la página de contacto (stackhub-app.vercel.app/contacto) o abriendo un issue en el repositorio de GitHub.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FAQPage() {
  return (
    <>
      <SEO
        title="Preguntas frecuentes"
        description="Cómo funciona StackHub, qué significan las etiquetas de precio, cómo sugerir recursos y dónde se guardan tus favoritos."
        jsonLd={[faqJsonLd]}
      />
      <Container className="max-w-3xl">
        <PageHeader eyebrow="Centro de ayuda" title="Preguntas frecuentes" />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-muted transition-colors hover:text-fg group-open:text-fg [&::-webkit-details-marker]:hidden">
                {f.question}
                <Plus size={20} className="shrink-0 text-subtle transition-transform group-open:rotate-45" />
              </summary>
              <p className="pr-8 pt-3 leading-relaxed text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-6 text-sm">
          <Link href="/contacto" className="text-fg transition-colors hover:text-muted">Contacto →</Link>
          <a href={SUGGEST_URL} target="_blank" rel="noopener noreferrer" className="text-fg transition-colors hover:text-muted">Sugerir recurso →</a>
        </div>
      </Container>
    </>
  );
}
