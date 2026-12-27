import { galleryImages } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { Reveal } from "@/components/ui/Reveal";
import type { PlaceholderVariant } from "@/components/ui/PlaceholderImage";

const variants: PlaceholderVariant[] = ["accent", "ink", "sand"];

export function Gallery() {
  return (
    <section id="galeria" className="bg-sand-100 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Momentos" title="Galería" />
        </Reveal>

        <Reveal delay={120} className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {galleryImages.map((image, index) => {
            // En celular (2 columnas) la primera y la última ocupan todo el ancho.
            const wide = index === 0 || index === galleryImages.length - 1;
            return (
              <SiteImage
                key={image.id}
                src={`/images/galeria/${image.slug}.jpg`}
                alt={image.alt}
                variant={variants[index % variants.length]}
                sizes={`(min-width: 768px) 33vw, ${wide ? "100vw" : "50vw"}`}
                className={`aspect-square rounded-sm ${wide ? "col-span-2 md:col-span-1" : ""}`}
              />
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
