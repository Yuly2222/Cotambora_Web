import { faqs } from "@/content/site";
import { Chevron } from "@/components/ui/Chevron";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Faq() {
  return (
    <section id="preguntas" className="bg-sand-100 py-14 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Preguntas frecuentes" title="Lo que debes saber antes de contratar" />
        </Reveal>
        <Reveal delay={120} className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-sm border border-ink-100 bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 transition-colors hover:bg-accent-100 focus-visible:-outline-offset-2 sm:px-8 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-base font-semibold text-ink-900 sm:text-lg">
                  {faq.question}
                </h3>
                <Chevron className="text-brand" />
              </summary>
              <p className="max-w-3xl px-5 pb-6 pt-1 text-sm leading-relaxed text-ink-600 sm:px-8 sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
