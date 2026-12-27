import { heroContent } from "@/content/site";
import { Portada } from "@/components/sections/Portada";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section id="inicio" className="bg-[#0C3827]">
      <Portada />

      <Container className="py-14 sm:py-20">
        <Reveal>
          <h1 className="font-display font-semibold tracking-tight text-sand-100">
            <span className="block text-sm font-medium uppercase tracking-[0.2em] text-accent-400">
              {heroContent.eyebrow} {heroContent.title}
            </span>{" "}
            <span className="mt-4 block max-w-4xl text-3xl leading-tight sm:text-5xl">
              {heroContent.subtitle}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={120} className="mt-8 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <p className="max-w-2xl text-base leading-relaxed text-sand-100/80 sm:text-lg">
            {heroContent.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={heroContent.primaryCta.href}
              className="inline-flex items-center justify-center rounded-sm bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-accent-600"
            >
              {heroContent.primaryCta.label}
            </a>
            <a
              href={heroContent.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-sm border border-white/30 px-6 py-3 text-sm font-medium text-sand-100 transition-colors hover:border-white/60"
            >
              {heroContent.secondaryCta.label}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
