import type { Metadata } from "next";
import { programs, siteConfig } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Programs } from "@/components/sections/Programs";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Ficha del negocio para buscadores (schema.org): qué ofrece, dónde y cómo contactar.
const businessData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/programas/orquesta-tropical-1.jpg`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: siteConfig.address,
  areaServed: ["Bogotá", "Sabana de Bogotá", "Cota, Cundinamarca"],
  makesOffer: programs.map((program) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: `${program.name} en vivo para eventos`,
      url: `${siteConfig.url}/servicios/${program.slug}`,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
