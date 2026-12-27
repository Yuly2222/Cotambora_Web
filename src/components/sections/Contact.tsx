"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact({ defaultMessage }: { defaultMessage?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent,
      company: String(formData.get("company") ?? ""), // honeypot
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
          details?: Record<string, string[] | undefined>;
        } | null;
        const fieldMessages = Object.values(data?.details ?? {})
          .flat()
          .filter((message): message is string => Boolean(message));
        setErrorMessage(
          fieldMessages.length > 0
            ? fieldMessages.join(" ")
            : (data?.error ?? "No se pudo enviar el mensaje. Intenta más tarde."),
        );
        setStatus("error");
        return;
      }

      form.reset();
      setConsent(false);
      setStatus("success");
    } catch {
      setErrorMessage("No se pudo enviar el mensaje. Revisa tu conexión e intenta de nuevo.");
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="scroll-mt-12 bg-sand-100 py-20 sm:scroll-mt-0 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="Hablemos" title="Cotiza tu evento" />
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-600">
              Cuéntanos la fecha, el lugar y el tipo de evento, y qué show te interesa. Atendemos en
              Bogotá y toda la Sabana. También puedes escribirnos para proponer una alianza. Te responderemos lo antes posible.
            </p>

            <div className="mt-8 space-y-2 text-sm text-ink-600">
              <p>
                <a href={`mailto:${siteConfig.email}`} className="font-medium hover:text-brand">
                  {siteConfig.email}
                </a>
              </p>
              <p>{siteConfig.phone}</p>
              <p>{siteConfig.address}</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink-900">
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  className="w-full rounded-sm border border-ink-400 bg-white px-4 py-2.5 text-base text-ink-900 outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink-900">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  className="w-full rounded-sm border border-ink-400 bg-white px-4 py-2.5 text-base text-ink-900 outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-900">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  defaultValue={defaultMessage}
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  className="w-full resize-none rounded-sm border border-ink-400 bg-white px-4 py-2.5 text-base text-ink-900 outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              {/* Honeypot anti-spam: oculto para personas, visible para bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Empresa</label>
                <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-brand focus-visible:outline-brand"
                />
                <label htmlFor="consent" className="text-sm leading-relaxed text-ink-600">
                  Autorizo a la {siteConfig.legalName} a tratar mis datos para responder mi solicitud,
                  según la{" "}
                  <Link href="/privacidad" target="_blank" className="font-medium text-brand underline">
                    política de privacidad
                  </Link>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={!consent || status === "submitting"}
                className="inline-flex w-full items-center justify-center rounded-sm bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-accent-600 disabled:cursor-not-allowed disabled:bg-ink-100 disabled:text-ink-400 sm:w-auto"
              >
                {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
              </button>

              <div role="status" aria-live="polite">
                {status === "success" ? (
                  <p className="text-sm font-medium text-brand">
                    ¡Gracias! Tu mensaje fue enviado correctamente.
                  </p>
                ) : null}
                {status === "error" ? (
                  <p className="text-sm font-medium text-red-700">{errorMessage}</p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
