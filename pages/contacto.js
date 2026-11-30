import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import SEO from "@/components/ui/Seo";
import PageHeader, { Container } from "@/components/PageHeader";
import { SUGGEST_URL } from "@/lib/resources";

// Web3Forms relays submissions to the inbox tied to this key; keys are meant to be public.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const fieldClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-fg placeholder:text-subtle outline-none transition-[border-color,background-color,box-shadow] duration-200 hover:border-line-strong hover:bg-surface-2 focus:border-accent/60 focus:bg-surface-2 focus:shadow-[0_0_0_4px_rgb(255_234_0/0.12)]";

export default function ContactPage() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      if (!ACCESS_KEY) throw new Error("El formulario no está configurado todavía.");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: ACCESS_KEY,
          subject: `StackHub · Mensaje de ${data.name}`,
          from_name: "StackHub",
          replyto: data.email,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || "No se pudo enviar el mensaje.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  return (
    <>
      <SEO title="Contacto" description="Escribe al equipo de StackHub: dudas, sugerencias, colaboraciones o errores en algún recurso." />
      <Container className="max-w-2xl">
        <PageHeader
          eyebrow="Contacto"
          title="Escríbenos"
          description="Dudas, colaboraciones o un enlace roto. Respondemos al email que indiques."
        />

        {status === "sent" ? (
          <div role="status" className="rounded-2xl border border-line bg-surface p-8 text-center">
            <CheckCircle2 size={32} className="mx-auto mb-4 text-accent" />
            <p className="text-lg font-medium">Mensaje enviado</p>
            <p className="mt-2 text-muted">Gracias por escribir. Te contestaremos lo antes posible.</p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm text-fg hover:text-accent">
              Enviar otro mensaje →
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-muted">Nombre</span>
                <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-muted">Email</span>
                <input name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm text-muted">Mensaje</span>
              <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={`${fieldClass} resize-y`} />
            </label>
            {/* Honeypot: hidden from people, bots fill it and Web3Forms drops the submission. */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            {status === "error" && (
              <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {error} Inténtalo de nuevo en un rato.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 font-semibold text-accent-ink transition-[transform,box-shadow,opacity] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-6px_rgb(255_234_0/0.45)] active:translate-y-0 active:shadow-none disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
              >
                <Send size={18} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-disabled:translate-x-0 group-disabled:translate-y-0" />
                {status === "sending" ? "Enviando…" : "Enviar mensaje"}
              </button>
              <p className="text-sm text-subtle">
                ¿Quieres proponer un recurso?{" "}
                <a
                  href={SUGGEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-medium text-fg underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Sugerir recurso
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </a>
              </p>
            </div>
          </form>
        )}
      </Container>
    </>
  );
}
