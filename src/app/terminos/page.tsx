import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso del sitio y de contratación de los shows y servicios de Cotambora.",
  alternates: { canonical: "/terminos" },
};

const sections: LegalSection[] = [
  {
    title: "Quiénes somos",
    paragraphs: [
      `Este sitio pertenece a la ${siteConfig.legalName}, con domicilio en ${siteConfig.address}. Contacto: ${siteConfig.email} y ${siteConfig.phone}.`,
      "Estos términos aplican al uso del sitio y a la contratación de nuestros shows y servicios.",
    ],
  },
  {
    title: "Precios y cotizaciones",
    paragraphs: [
      "Los precios publicados están en pesos colombianos y son de referencia. El valor final se confirma en la cotización, según el lugar, la fecha y el tipo de evento.",
      "Enviar el formulario o escribirnos no reserva la fecha ni te obliga a contratar.",
    ],
  },
  {
    title: "Reserva y pagos",
    paragraphs: [
      "La fecha se separa con el 50 % del valor acordado. El 50 % restante se paga el día del evento.",
    ],
  },
  {
    title: "Qué incluye el servicio",
    paragraphs: [
      "La cotización indica la duración, el sonido, las luces y los demás elementos incluidos. El transporte depende del lugar del evento y también se confirma allí.",
    ],
  },
  {
    title: "Cambios y cancelaciones",
    paragraphs: [
      "Las condiciones para cambiar la fecha, cancelar o devolver el anticipo se acuerdan por escrito antes del pago. Si necesitas hacer un cambio, avísanos lo antes posible.",
      "Nada de lo anterior limita los derechos que te da la ley colombiana como consumidor, incluidos el retracto y la reversión del pago cuando apliquen.",
    ],
  },
  {
    title: "Contenido del sitio",
    paragraphs: [
      "Los textos, fotos, videos y marcas del sitio pertenecen a la corporación o se usan con autorización. No los reproduzcas con fines comerciales sin nuestro permiso escrito.",
      "El sitio enlaza a servicios de terceros, como YouTube, WhatsApp y redes sociales, que tienen sus propias condiciones.",
    ],
  },
  {
    title: "Datos personales",
    paragraphs: ["Tratamos tus datos según nuestra política de privacidad, disponible en el pie de página."],
  },
  {
    title: "Ley aplicable",
    paragraphs: [
      "Estos términos se rigen por las leyes de Colombia. Si surge una diferencia, buscaremos primero resolverla directamente contigo.",
      "Podemos actualizar estos términos. A cada contratación le aplican los que estaban publicados al confirmarla.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Términos y condiciones" updated="26 de diciembre de 2026" sections={sections} />;
}
