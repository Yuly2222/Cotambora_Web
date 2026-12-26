import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";

export type LegalSection = { title: string; paragraphs?: string[]; items?: string[] };

/** Plantilla de las páginas legales (/privacidad y /terminos). */
export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Header />
      <main className="bg-sand-100 py-14 sm:py-20">
        <Container>
          <article className="max-w-3xl">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-sm text-ink-600">Vigente desde el {updated}</p>

            {sections.map((section, index) => (
              <section key={section.title} className="mt-10 space-y-3 text-base leading-relaxed text-ink-600">
                <h2 className="font-display text-xl font-semibold text-ink-900 sm:text-2xl">
                  {index + 1}. {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items ? (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}
