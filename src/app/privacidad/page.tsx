import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo Cotambora recoge, usa y protege tus datos personales, y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacidad" },
};

const sections: LegalSection[] = [
  {
    title: "Quién es responsable de tus datos",
    paragraphs: [
      `${siteConfig.legalName}, con domicilio en ${siteConfig.address}. Correo: ${siteConfig.email}. Teléfono: ${siteConfig.phone}.`,
      "Esta política se rige por la Ley 1581 de 2012 de Colombia y las normas que la reglamentan.",
    ],
  },
  {
    title: "Qué datos recogemos",
    items: [
      "Formulario de contacto: tu nombre, tu correo electrónico y lo que escribas en el mensaje. No incluyas datos sensibles, como información de salud.",
      "WhatsApp, correo o teléfono: los datos que nos compartas al escribirnos o llamarnos.",
      "Datos técnicos: la dirección IP, que usamos para limitar envíos abusivos del formulario, y, solo si aceptas las cookies, estadísticas de uso del sitio.",
    ],
  },
  {
    title: "Para qué los usamos",
    items: [
      "Responder tu mensaje y preparar tu cotización.",
      "Coordinar, prestar y facturar el servicio si nos contratas.",
      "Proteger el sitio contra spam y entender de forma general cómo se usa.",
    ],
    paragraphs: ["No vendemos tus datos ni los usamos para enviarte publicidad sin tu autorización."],
  },
  {
    title: "Con quién los compartimos",
    paragraphs: [
      "Usamos proveedores que tratan datos por encargo nuestro: Vercel (alojamiento del sitio), Resend (envío de los mensajes del formulario) y Google (correo electrónico y, si aceptas las cookies, estadísticas con Google Analytics). Pueden procesar la información en servidores fuera de Colombia, incluido Estados Unidos.",
      "Si nos escribes por WhatsApp o reproduces un video de YouTube, también aplican las políticas de privacidad de esas plataformas. También podemos entregar información cuando una autoridad competente lo exija.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "Solo si las aceptas en el aviso, usamos cookies de Google Analytics (_ga y las que empiezan por _ga_) para saber, por ejemplo, qué páginas se visitan y desde qué tipo de dispositivo. Pueden durar hasta 2 años. No usamos cookies de publicidad.",
      "Si las rechazas, Google Analytics no se carga y el sitio funciona igual. Puedes cambiar tu elección en “Configurar cookies”, en el pie de página. Tu elección se guarda en tu navegador.",
      "Los videos se insertan con el modo de privacidad mejorada de YouTube, pero YouTube puede guardar información en tu dispositivo cuando los reproduces.",
    ],
  },
  {
    title: "Tus derechos",
    items: [
      "Conocer, actualizar y corregir tus datos.",
      "Pedir prueba de la autorización que nos diste.",
      "Saber qué uso les hemos dado.",
      "Revocar la autorización o pedir que los eliminemos, salvo que exista un deber legal o contractual de conservarlos.",
      "Consultar tus datos de forma gratuita.",
      "Presentar quejas ante la Superintendencia de Industria y Comercio (SIC), después de haber agotado el trámite con nosotros.",
    ],
  },
  {
    title: "Cómo ejercerlos",
    paragraphs: [
      `Escribe a ${siteConfig.email} con tu nombre, un medio de contacto y tu solicitud. La corporación atiende las peticiones, consultas y reclamos por ese correo.`,
      "Respondemos las consultas en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles. Si necesitamos más tiempo, te avisaremos el motivo y la nueva fecha, dentro de los plazos que permite la ley.",
    ],
  },
  {
    title: "Cuánto tiempo los conservamos",
    paragraphs: [
      "Conservamos tus datos mientras sean necesarios para atender tu solicitud, prestar el servicio y cumplir obligaciones legales, contables o tributarias. Después los eliminamos.",
    ],
  },
  {
    title: "Cambios a esta política",
    paragraphs: ["Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha."],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Política de privacidad" updated="27 de diciembre de 2026" sections={sections} />;
}
