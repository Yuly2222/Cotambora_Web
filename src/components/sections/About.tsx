import { aboutContent, recognitions } from "@/content/site";
import { Chevron } from "@/components/ui/Chevron";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="nosotros" className="bg-sand-100 py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <SiteImage
              src={aboutContent.image.src}
              alt={aboutContent.image.alt}
              variant="sand"
              className="aspect-[3/2] w-full rounded-sm border border-ink-100"
            />
          </Reveal>

          <Reveal delay={120}>
            <SectionHeading eyebrow={aboutContent.eyebrow} title={aboutContent.title} />

            <div className="mt-6 space-y-4">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink-100 pt-8 sm:grid-cols-4">
              {aboutContent.stats.map((stat) => (
                // <dt> debe ir antes que <dd>; flex-col-reverse muestra la cifra arriba.
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs leading-snug text-ink-400 sm:text-sm">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-3xl font-semibold text-brand sm:text-4xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <details className="group mt-12 rounded-sm border border-accent-500 bg-white sm:mt-16">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-accent-100 p-5 transition-colors hover:bg-accent-400 focus-visible:-outline-offset-2 sm:px-8 sm:py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink-900 sm:text-2xl">
              Reconocimientos y trayectoria
            </h3>
            <Chevron className="text-brand" />
          </summary>

          <div className="grid grid-cols-1 gap-10 border-t border-ink-100 p-5 sm:p-8 lg:grid-cols-2 lg:gap-16">
            {recognitions.map((group) => (
              <div key={group.heading}>
                <h4 className="text-sm font-medium uppercase tracking-[0.15em] text-brand">
                  {group.heading}
                </h4>
                <ul className="mt-5 space-y-4">
                  {group.items.map((item) => (
                    <li key={item.title} className="border-l-2 border-accent-500 pl-4">
                      <p className="font-medium leading-snug text-ink-900">{item.title}</p>
                      <p className="mt-1 text-sm leading-snug text-ink-600">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </Container>
    </section>
  );
}
