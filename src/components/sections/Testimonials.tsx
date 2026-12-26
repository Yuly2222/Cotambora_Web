import { testimonials } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  // Los espacios sin llenar solo se ven en desarrollo, nunca en el sitio publicado.
  const visible = testimonials.filter(
    (testimonial) => testimonial.quote || process.env.NODE_ENV === "development",
  );
  if (visible.length === 0) return null;

  return (
    <section id="testimonios" className="bg-sand-100 py-14 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Testimonios" title="Lo que dicen nuestros clientes" />
        </Reveal>
        <Reveal delay={120}>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {visible.map((testimonial, index) => (
              <li key={index}>
                <figure className="flex h-full flex-col rounded-sm border border-ink-100 bg-white p-6">
                  <span aria-hidden="true" className="font-display text-5xl leading-none text-accent-500">
                    “
                  </span>
                  <blockquote className="flex-1 text-sm leading-relaxed text-ink-600 sm:text-base">
                    {testimonial.quote || "Aquí va la opinión de tu cliente."}
                  </blockquote>
                  <figcaption className="mt-5">
                    <p className="font-display font-semibold text-ink-900">
                      {testimonial.name || "Nombre del cliente"}
                    </p>
                    <p className="text-xs text-ink-600 sm:text-sm">
                      {testimonial.event || "Tipo de evento · Lugar"}
                    </p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
