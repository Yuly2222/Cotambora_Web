/**
 * Contenido y datos del sitio, centralizados en un solo lugar.
 *
 * Este archivo es el punto de partida para "adaptar la plantilla a la
 * marca": los textos, colores de marca (ver tailwind.config.ts) e imágenes
 * son de marcador de posición (placeholder) y deben reemplazarse por los
 * definitivos de la Corporación Cultural Cotambora.
 */

export const siteConfig = {
  name: "Cotambora",
  legalName: "Corporación Cultural Cotambora",
  tagline: "Cultura, memoria y tradición que se transmiten de generación en generación.",
  // Título y descripción que muestra Google en los resultados de búsqueda.
  seoTitle: "Shows y agrupaciones en vivo para eventos en Bogotá | Cotambora",
  description:
    "Agrupaciones y música en vivo para eventos empresariales y privados en Bogotá y la Sabana: orquesta, batucada, papayera, danza y teatro, con sonido y luces.",
  keywords: [
    "shows en vivo para eventos",
    "presentaciones en vivo",
    "eventos en vivo",
    "agrupaciones en vivo",
    "agrupaciones musicales para eventos",
    "música en vivo para eventos",
    "eventos empresariales",
    "contratar orquesta tropical",
    "contratar batucada",
    "contratar papayera",
    "grupo de carranga para eventos",
    "grupo de danza folclórica",
    "teatro para empresas",
    "sonido y luces para eventos",
    "indumentaria para eventos",
    "disfraces para eventos",
    "shows en vivo en Bogotá",
    "eventos empresariales en Bogotá",
    "eventos en la Sabana de Bogotá",
    "eventos en Cota Cundinamarca",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "corporacioncotambora@gmail.com",
  phone: "+57 314 348 4783",
  // Mensaje que llega precargado al abrir el chat desde el botón de WhatsApp.
  whatsappMessage: "Hola Cotambora, quiero cotizar un evento.",
  address: "Cra 2#4-45, Cota Cundinamarca, Colombia",
  social: {
    instagram: "https://instagram.com/cotambora",
    facebook: "https://facebook.com/cotambora",
    youtube: "https://youtube.com/@CorporacionCotambora",
    youtubePlaylists: "https://www.youtube.com/@CorporacionCotambora/playlists",
  },
} as const;

export const navLinks = [
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#programas", label: "Servicios" },
  { href: "/#galeria", label: "Galería" },
  { href: "/#contacto", label: "Contacto" },
] as const;

export const heroContent = {
  eyebrow: "Corporación Cultural",
  title: "Cotambora",
  // Parte del título principal (h1): es de lo que más pesa en Google.
  subtitle: "Agrupaciones y música en vivo para eventos en Bogotá y la Sabana",
  description:
    "Hacemos eventos en vivo para empresas, celebraciones privadas y festivales: música, danza y teatro, con sonido, luces e indumentaria para que tu evento lo tenga todo en un solo lugar.",
  primaryCta: { label: "Ver nuestros shows", href: "#programas" },
  secondaryCta: { label: "Cotiza tu evento", href: "#contacto" },
} as const;

export const aboutContent = {
  eyebrow: "Nosotros",
  title: "Creamos experiencias memorables",
  paragraphs: [
    "Somos una corporación cultural sin ánimo de lucro. Desde nuestra fundación trabajamos junto a artistas, gestores culturales y comunidades para mantener vivas las tradiciones que nos identifican: la música, el teatro, la danza y la oralidad.",
    "Creemos en la cultura como motor de desarrollo social: generamos espacios de formación y encuentro  que fortalecen el tejido comunitario y proyectan nuestro patrimonio inmaterial hacia nuevas generaciones.",
  ],
  stats: [
    { value: "+5", label: "años de trabajo cultural" },
    { value: "+100", label: "artistas y gestores acompañados" },
    { value: "+30", label: "eventos y encuentros realizados" },
    { value: "+20", label: "Reconocimientos a nivel nacional" },
  ],
  image: { src: "/images/nosotros.jpg", alt: "Encuentro cultural comunitario" },
} as const;

/** Lo que se ofrece, en el recuadro de "Nuestros servicios". El icono se define en `Programs.tsx`. */
export const services = [
  { icon: "shows", title: "Shows en vivo", text: "Música, danza y teatro para cada ocasión." },
  { icon: "sonido", title: "Sonido", text: "Amplificación para tu evento." },
  { icon: "luces", title: "Luces", text: "Iluminación que da ambiente al escenario." },
  { icon: "indumentaria", title: "Indumentaria", text: "Vestuario y disfraces para cada presentación." },
] as const;

export type CulturalGroup = {
  /** Define la dirección de su página (/servicios/{slug}) y el nombre de sus imágenes: ver README. */
  slug: string;
  name: string;
  category: string;
  description: string;
  /** Rango de precios, tal como se verá en su página. */
  price: string;
  /** Enlaces de YouTube, tal como se copian del navegador o del botón Compartir. */
  videos: string[];
};

/**
 * Grupos y agrupaciones culturales de la corporación.
 *
 * Para agregar un grupo nuevo, basta con añadir un objeto al final del
 * arreglo: el número de orden, los colores y la disposición de imágenes de
 * cada tarjeta se calculan automáticamente a partir de la posición en la
 * lista (ver `Programs.tsx`). Las fotos se buscan en
 * `/public/images/programas/{slug}-1.jpg` (principal) y `{slug}-2.jpg`
 * (acento) — ver README > "Inventario de imágenes".
 *
 * Cada grupo tiene su página en `/servicios/{slug}`. Para agregarle videos,
 * pega los enlaces entre comillas y separados por comas:
 *   videos: [
 *     "https://www.youtube.com/watch?v=...",
 *     "https://youtu.be/...",
 *   ],
 */
export const programs: CulturalGroup[] = [
  {
    slug: "orquesta-tropical",
    name: "Orquesta Tropical",
    category: "Música tropical",
    description:
      "Ensamble que fusiona ritmos del Caribe —salsa, merengue y tropical— en arreglos propios para escenarios, festivales, eventos corporativos y privados.",
    price: "$2'000.000 – $7'500.000",
    videos: [],
  },
  {
    slug: "batucada",
    name: "Batucada",
    category: "Percusión",
    description:
      "Percusión que contagia de ritmo cada calle, plaza y escenario que recorre.",
    price: "$2'000.000 – $7'500.000",
    videos: [],
  },
  {
    slug: "rock",
    name: "Rock",
    category: "Música",
    description:
      "Banda que explora el rock desde una mirada clásica, tendiendo puentes entre la tradición cultural y la escena contemporánea.",
    price: "$2'000.000 – $7'500.000",
    videos: [],
  },
  {
    slug: "carranga",
    name: "Carranga",
    category: "Música andina",
    description:
      "Agrupación que mantiene viva la carranga campesina, con tiple, guitarra, requinto y guacharaca, heredera de la tradición ancestral para escenarios, festivales, eventos corporativos y privados.",
    price: "$2'000.000 – $7'500.000",
    videos: [],
  },
  {
    slug: "teatro",
    name: "Teatro",
    category: "Artes escénicas",
    description:
      "Colectivo de teatro que crea puestas en escena a partir de la memoria, la oralidad y las historias del territorio. Lleva un espectáculo de alto nivel a tus invitados/ clientes",
    price: "$2'000.000 – $7'500.000",
    videos: [],
  },
  {
    slug: "danza",
    name: "Danza",
    category: "Danza folclórica",
    description:
      "Grupo de danza dedicado a la puesta en escena de bailes tradicionales de la región, para escenarios, festivales, eventos corporativos y privados",
    price: "$2'000.000 – $7'500.000",
    videos: [],
  },
  {
    slug: "papayera",
    name: "Papayera",
    category: "Música de vientos",
    description:
      "Banda de vientos tradicional, infaltable en fiestas, desfiles y celebraciones populares.",
    price: "$2'000.000 – $7'500.000",
    videos: [],
  },
];

/**
 * Fotos de la galería. Cada una se busca en
 * `/public/images/galeria/{slug}.jpg` — ver README > "Inventario de imágenes".
 */
export const galleryImages = [
  { id: 1, slug: "danza-tradicional", alt: "Presentación de danza tradicional" },
  { id: 2, slug: "percusion-vivo", alt: "Ensamble de percusión en vivo" },
  { id: 3, slug: "taller-formacion", alt: "Taller de formación artística" },
  { id: 4, slug: "festival-comunitario", alt: "Festival cultural comunitario" },
  { id: 5, slug: "instrumentos-tradicionales", alt: "Instrumentos tradicionales" },
  { id: 6, slug: "encuentro-agrupaciones", alt: "Encuentro de agrupaciones culturales" },
] as const;
