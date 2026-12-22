import Link from "next/link";
import { programs, services } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { Reveal } from "@/components/ui/Reveal";
import type { PlaceholderVariant } from "@/components/ui/PlaceholderImage";

// Combinaciones de color que se van repitiendo por tarjeta mientras no hay
// foto real en esa posición (ver SiteImage). Al llegar todas las fotos,
// este arreglo deja de tener efecto visible.
const imagePairs: Array<{ main: PlaceholderVariant; secondary: PlaceholderVariant }> = [
  { main: "ink", secondary: "accent" },
  { main: "accent", secondary: "sand" },
  { main: "accent", secondary: "ink" },
  { main: "sand", secondary: "accent" },
];

// Trazos de los iconos de `services` (viewBox 24x24).
const serviceIcons: Record<(typeof services)[number]["icon"], string> = {
  // Micrófono
  shows: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8",
  // Altavoz con ondas
  sonido: "M11 5 6 9H3v6h3l5 4V5ZM15 9a4 4 0 0 1 0 6M18 6a8.5 8.5 0 0 1 0 12",
  // Bombilla
  luces: "M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2V18h-5v-1.5c0-.8-.4-1.5-1-2Z",
  // Camiseta
  indumentaria: "M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3a4 4 0 0 1-8 0Z",
};

export function Programs() {
  return (
    <section id="programas">
      <div className="bg-ink-900 py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="Nuestros servicios" title="Agrupaciones y shows en vivo" dark />
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-sand-100/70 sm:text-base">
              Elige la agrupación ideal para tu evento empresarial, celebración privada o festival.
              Atendemos en Bogotá y toda la Sabana.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10">
              {services.map((service) => (
                <li key={service.title}>
                  <a
                    href="#contacto"
                    className="flex h-full flex-col items-center bg-ink-900 p-4 text-center transition-colors hover:bg-ink-800 focus-visible:-outline-offset-2 active:bg-ink-600 sm:p-6"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-7 w-7 text-accent-400"
                    >
                      <path d={serviceIcons[service.icon]} />
                    </svg>
                    <p className="mt-3 font-display text-base font-semibold text-sand-100">
                      {service.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-sand-100/70 sm:text-sm">
                      {service.text}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </div>

      {programs.map((program, index) => {
        // El número, el color y la disposición de cada tarjeta se derivan
        // del índice: agregar un grupo nuevo a `content/site.ts` no
        // requiere tocar este componente.
        const number = String(index + 1).padStart(2, "0");
        const isDark = index % 2 === 1;
        const reversed = index % 4 >= 2;
        const { main, secondary } = imagePairs[index % imagePairs.length]!;
        const mainSrc = `/images/programas/${program.slug}-1.jpg`;
        const secondarySrc = `/images/programas/${program.slug}-2.jpg`;

        return (
          // <details> nativo: accesible por teclado y sin JavaScript.
          <details
            key={program.name}
            className={`group ${isDark ? "bg-ink-800 text-sand-100" : "bg-sand-100 text-ink-900"}`}
          >
            <summary className="cursor-pointer list-none py-6 focus-visible:-outline-offset-2 sm:py-8 [&::-webkit-details-marker]:hidden">
              <Container className="flex items-center gap-4 sm:gap-8">
                <span className="w-12 shrink-0 font-display text-3xl font-medium sm:w-20 sm:text-5xl">
                  {number}
                </span>
                <h3 className="min-w-0 flex-1 font-display text-2xl font-semibold tracking-tight sm:text-4xl">
                  {program.name}
                </h3>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-7 w-7 shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none ${
                    isDark ? "text-accent-400" : "text-brand"
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </Container>
            </summary>

            <Container className="pb-16 pt-4 sm:pb-24">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
                {isDark ? (
                  <Reveal className={`grid grid-cols-5 gap-3 sm:gap-4 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
                    <SiteImage
                      src={mainSrc}
                      alt={program.name}
                      variant={main}
                      sizes="(min-width: 1024px) 220px, 40vw"
                      className="col-span-2 mt-8 aspect-[3/4] w-full rounded-sm sm:mt-10"
                    />
                    <SiteImage
                      src={secondarySrc}
                      alt={`${program.name} — ${program.category}`}
                      variant={secondary}
                      sizes="(min-width: 1024px) 330px, 60vw"
                      className="col-span-3 aspect-[4/5] w-full rounded-sm"
                    />
                  </Reveal>
                ) : (
                  <Reveal className={reversed ? "lg:order-2" : "lg:order-1"}>
                    <SiteImage
                      src={mainSrc}
                      alt={program.name}
                      variant={main}
                      sizes="(min-width: 1024px) 530px, 100vw"
                      className="aspect-[4/5] w-full rounded-sm border border-ink-100"
                    />
                  </Reveal>
                )}

                <Reveal
                  delay={120}
                  className={`flex flex-col items-start ${reversed ? "lg:order-1" : "lg:order-2"}`}
                >
                  <p
                    className={`text-xs font-medium uppercase tracking-[0.2em] ${
                      isDark ? "text-accent-400" : "text-brand"
                    }`}
                  >
                    {program.category}
                  </p>
                  <p
                    className={`mt-4 max-w-md text-base leading-relaxed ${
                      isDark ? "text-sand-100/70" : "text-ink-600"
                    }`}
                  >
                    {program.description}
                  </p>

                  {!isDark ? (
                    <SiteImage
                      src={secondarySrc}
                      alt={`${program.name} — ${program.category}`}
                      variant={secondary}
                      sizes="384px"
                      className="mt-6 aspect-[16/10] w-full max-w-sm rounded-sm border border-ink-100"
                    />
                  ) : null}

                  <Link
                    href={`/servicios/${program.slug}`}
                    className="group/cta mt-8 inline-flex w-full items-center justify-center gap-3 rounded-sm bg-accent-500 px-8 py-4 text-base font-semibold text-ink-900 shadow-lg transition-colors hover:bg-accent-600 focus-visible:outline-brand sm:w-auto"
                  >
                    Ver videos y precios<span className="sr-only"> de {program.name}</span>{" "}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover/cta:translate-x-1 motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </Link>
                </Reveal>
              </div>
            </Container>
          </details>
        );
      })}
    </section>
  );
}
