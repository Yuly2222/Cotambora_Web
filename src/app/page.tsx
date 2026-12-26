import type { Metadata } from "next";
import { faqs, programs, siteConfig } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Programs } from "@/components/sections/Programs";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Ficha del negocio para buscadores (schema.org): qué ofrece, dónde y cómo contactar.
const businessData = {
  "@type": "LocalBusiness",
  name: siteConfig.legalName,
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/programas/orquesta-tropical-1.jpg`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  // Perfiles oficiales: ayudan a Google y a las IA a reconocer que son la misma organización.
  sameAs: [siteConfig.social.instagram, siteConfig.social.facebook, siteConfig.social.youtube],
  address: siteConfig.address,
  areaServed: ["Bogotá", "Sabana de Bogotá", "Cota, Cundinamarca", "Colombia"],
  makesOffer: programs.map((program) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: `${program.name} en vivo para eventos`,
      description: `${program.description} Precio: ${program.price}.`,
      url: `${siteConfig.url}/servicios/${program.slug}`,
    },
  })),
};

const faqData = {
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const structuredData = { "@context": "https://schema.org", "@graph": [businessData, faqData] };

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Gallery />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
