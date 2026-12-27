import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="bg-ink-900 py-24 sm:py-32">
        <Container>
          <p className="font-display text-7xl font-semibold text-accent-400 sm:text-8xl">404</p>
          <h1 className="mt-6 font-display text-3xl font-semibold text-sand-100 sm:text-4xl">
            No encontramos esta página
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-sand-100/75">
            Es posible que el enlace haya cambiado o esté mal escrito.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-sm bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-accent-600"
            >
              Volver al inicio
            </Link>
            <Link
              href="/#programas"
              className="rounded-sm border border-white/40 px-6 py-3 text-sm font-medium text-sand-100 transition-colors hover:border-white"
            >
              Ver nuestros shows
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
