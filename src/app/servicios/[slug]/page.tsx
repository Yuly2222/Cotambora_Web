import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { programs, siteConfig } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { youtubeId } from "@/lib/youtube";

/**
 * Plantilla única de las páginas de servicio (/servicios/rock, ...). Todo lo
 * que cambia entre grupos sale del arreglo `programs` de `content/site.ts`.
 */
type Props = { params: Promise<{ slug: string }> };

async function getProgram(params: Props["params"]) {
  const { slug } = await params;
  return programs.find((program) => program.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const program = await getProgram(params);
  const title = `${program.name} en vivo para eventos en Bogotá`;
  const url = `/servicios/${program.slug}`;

  return {
    title,
    description: program.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: program.description,
      url,
      siteName: siteConfig.name,
      locale: "es_CO",
      type: "website",
      // Definir openGraph aquí descarta la imagen heredada de app/opengraph-image.jpg.
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const program = await getProgram(params);
  const videoIds = program.videos.flatMap((url) => youtubeId(url) ?? []);

  return (
    <>
      <Header />
      <main>
        {/* Fija bajo el encabezado (h-16 / sm:h-20), visible al bajar por la página. */}
        <Link
          href="/#programas"
          aria-label="Regresar a todos los servicios"
          title="Regresar"
          className="fixed left-4 top-20 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-ink-100 bg-sand-100 text-ink-900 shadow-lg transition-colors hover:bg-accent-500 sm:top-24"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </Link>

        <section className="bg-ink-900 pb-14 pt-20 sm:py-20">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-16">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent-400">
                  {program.category}
                </p>
                <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-sand-100 sm:text-7xl lg:text-8xl">
                  {program.name}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-sand-100/75 sm:text-lg">
                  {program.description}
                </p>

                <div className="mt-8 border-t border-white/10 pt-8">
                  <p className="text-sm text-sand-100/70">Contrataciones desde</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-accent-400 sm:text-3xl">
                    {program.price}
                  </p>
                  <a
                    href="#contacto"
                    className="mt-6 inline-flex items-center justify-center rounded-sm bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-accent-600"
                  >
                    Cotiza tu evento
                  </a>
                </div>
              </div>

              <SiteImage
                src={`/images/programas/${program.slug}-1.jpg`}
                alt={program.imageAlts[0]}
                priority
                sizes="(min-width: 1024px) 430px, 100vw"
                className="aspect-[4/5] w-full rounded-sm"
              />
            </div>
          </Container>
        </section>

        <section className="bg-ink-800 py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow="En vivo" title="Videos" dark />
            {videoIds.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {videoIds.map((id, index) => (
                  <iframe
                    key={id}
                    src={`https://www.youtube-nocookie.com/embed/${id}`}
                    title={`${program.name} — video ${index + 1}`}
                    loading="lazy"
                    allow="encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="aspect-video w-full rounded-sm bg-ink-900"
                  />
                ))}
              </div>
            ) : (
              <a
                href={siteConfig.social.youtubePlaylists}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-400 underline-offset-4 hover:underline"
              >
                Mira nuestras presentaciones en YouTube <span aria-hidden="true">→</span>
              </a>
            )}
          </Container>
        </section>

        <Contact defaultMessage={`Hola, quiero cotizar ${program.name} para mi evento. `} />
      </main>
      <Footer />
    </>
  );
}
