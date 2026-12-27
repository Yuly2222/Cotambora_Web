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
    { value: "+15", label: "Reconocimientos a nivel nacional" },
  ],
  image: { src: "/images/nosotros.jpg", alt: "Integrantes de Cotambora con sus reconocimientos en un escenario" },
} as const;

/**
 * Reconocimientos y trayectoria (desplegable de "Nosotros"). Para agregar uno,
 * añade una línea { title, detail } al grupo que corresponda.
 */
export const recognitions = [
  {
    heading: "Convocatorias y estímulos ganados",
    items: [
      { title: "Portafolio Municipal de Estímulos 2026", detail: "Ganadores · Categoría formación en teatro y batucada" },
      { title: "“A la diestra de Dios Padre”", detail: "Convocatoria LEP Circulación local · II Festival La Hortaliza 2026" },
      { title: "“Tras Lomita”", detail: "Convocatoria LEP Novenas navideñas 2026" },
      { title: "“Por una vaca”", detail: "Convocatoria LEP Novenas navideñas 2026" },
      { title: "“Guardianes de la vida, la danza del polen”", detail: "Convocatoria LEP Cultura Renaciente 2026" },
      { title: "“Latidos de la esmeralda de la Sabana”", detail: "Convocatoria LEP Cultura Renaciente 2025" },
      { title: "“Una mudanza en Navidad”", detail: "Convocatoria Viva la escena LEP QUOTA 2025 · Novena de aguinaldos" },
      { title: "Aguinaldo Paipano 2025", detail: "Convocatoria Viva la escena LEP QUOTA 2025 · Circulación nacional" },
    ],
  },
  {
    heading: "Festivales y desfiles",
    items: [
      { title: "Cotambora Fest 2026", detail: "Primera edición de nuestro festival" },
      { title: "II Festival La Hortaliza 2026", detail: "Presentación de la orquesta" },
      { title: "Festival Luna Roja 2026", detail: "Presentación de teatro · “El diablo de la sabana, la malicia del pueblo”" },
      { title: "Mes cultural 2026", detail: "Seleccionados para presentación con Danzas y Batucada" },
      { title: "III Festival Internacional de Percusión de Calle BogoTAM TAM", detail: "Invitados 2025" },
      { title: "XXVII Festival Departamental de Teatro de Tenjo", detail: "Seleccionados para el desfile inaugural 2025" },
      { title: "XXVIII Concurso Nacional de Bandas Musicales “Pedro Ignacio Castro Perilla”, Anapoima", detail: "Seleccionados para el desfile de comparsas 2025" },
      { title: "1.er Festival Nacional de Comparsas “Girardot, Carnaval del Río y la Cultura”", detail: "Seleccionados para participar 2025" },
    ],
  },
] as const;

/** Lo que se ofrece, en el recuadro de "Nuestros servicios". El icono se define en `Programs.tsx`. */
export const services = [
  { icon: "shows", title: "Shows en vivo", text: "Música, danza y teatro para cada ocasión." },
  { icon: "sonido", title: "Sonido", text: "Amplificación para tu evento." },
  { icon: "luces", title: "Luces", text: "Iluminación que da ambiente al escenario." },
  { icon: "indumentaria", title: "Disfraces y escenario", text: "Vestuario y escenografía para cada presentación." },
] as const;

export type CulturalGroup = {
  /** Define la dirección de su página (/servicios/{slug}) y el nombre de sus imágenes: ver README. */
  slug: string;
  name: string;
  category: string;
  description: string;
  /** Descripción de las fotos `{slug}-1.jpg` y `{slug}-2.jpg`, para lectores de pantalla y Google. */
  imageAlts: [string, string];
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
    imageAlts: [
      "Percusionistas de la orquesta tropical en un escenario con luces rojas",
      "Integrantes de la orquesta tropical Cotambora con sus instrumentos",
    ],
    name: "Orquesta Tropical",
    category: "Música tropical",
    description:
      "Ensamble que fusiona ritmos del Caribe —salsa, merengue y tropical— en arreglos propios para escenarios, festivales, eventos corporativos y privados.",
    price: "$2'000.000 COP – $7'500.000 COP",
    videos: [
      "https://youtu.be/oKyQzIVQWAY?si=4vMyzs6q_VUGYk4z",
      "https://youtu.be/uCL8eSNAACs?si=7H8db-6pjx1q3F0a",
      "https://youtu.be/1HXBbGPiIWI?si=vbPbSoH838Ajnkhy",
      "https://youtu.be/EDw6MeY_EHk?si=-uq3Z8gVjXnlCfEI",
      "https://youtu.be/PL6EUFhnrJI?si=BuCKb0UoX0hxHwe2",
    ],
  },
  {
    slug: "batucada",
    imageAlts: [
      "Músico de la batucada con traje dorado tocando el tambor en un desfile",
      "Grupo de batucada y comparsa con trajes amarillos y negros",
    ],
    name: "Batucada",
    category: "Percusión",
    description:
      "Percusión que contagia de ritmo cada calle, plaza y escenario que recorre.",
    price: "$1'500.000 COP – $2'000.000 COP",
    videos: [
      "https://youtu.be/n9iCc06b_1I?si=-li_srxAlDKP6Juj",
      "https://youtube.com/shorts/PPgBhzuKL_Y?si=s5rloHhF2bdE3gGA",
      "https://youtube.com/shorts/qCG2BdPJX-w?si=BrEObqQT1H6ByZj9",
      "https://youtube.com/shorts/kjU6AUh2eIU?si=6YxTqsFb7B6oXv43",
    ],
  },
  {
    slug: "rock",
    imageAlts: [
      "Banda de rock en un escenario con luces verdes y pantalla",
      "Integrantes de la banda de rock con guitarras frente al público",
    ],
    name: "Rock",
    category: "Música",
    description:
      "Banda que explora el rock desde una mirada clásica, tendiendo puentes entre la tradición cultural y la escena contemporánea.",
    price: "$1'500.000 COP",
    videos: [
      "https://youtu.be/UdZklst9w2k?si=JekEmrrEZ-ErPGQ4",
      "https://youtu.be/nkB8tCTfp_Q?si=x8lZe-7rosIfNZUS",
      "https://youtu.be/dLsU1ZB9y6I?si=pCllBcUNFMhnXRSV",
    ],
  },
  {
    slug: "carranga",
    imageAlts: [
      "Grupo de carranga con ruana tocando en un balcón",
      "Cuatro músicos de carranga con ruana tocando en un jardín",
    ],
    name: "Carranga",
    category: "Música andina",
    description:
      "Agrupación que mantiene viva la carranga campesina, con tiple, guitarra, requinto y guacharaca, heredera de la tradición ancestral para escenarios, festivales, eventos corporativos y privados.",
    price: "$850.000 COP",
    videos: [
      "https://youtu.be/35tQpzzlstc?si=CouTop-Z81oxn8xD",
      "https://youtu.be/erNc7by8XyE?si=ickK7VcOOyyQN0nz",
      "https://youtube.com/shorts/X6MAq51H5Rk?si=0wJ7Px1IuijDhEGZ",
      "https://youtube.com/shorts/DrznAKLVY3U?si=QCTd-h-yy6uugyen",
    ],
  },
  {
    slug: "teatro",
    imageAlts: [
      "Obra de teatro al aire libre frente a un público de estudiantes",
      "Elenco de teatro con vestuario de época y guitarras",
    ],
    name: "Teatro",
    category: "Artes escénicas",
    description:
      "Colectivo de teatro que crea puestas en escena a partir de la memoria, la oralidad y las historias del territorio. Lleva un espectáculo de alto nivel a tus invitados/ clientes",
    price: "$3'000.000 COP – $5'000.000 COP",
    videos: [
      "https://youtu.be/St-PDIm2usY?si=j6mQ_YbvRkVjLzR9",
      "https://youtu.be/VdVOYWH5pPc?si=uh9AhaGmO1-_CyRr",
    ],
  },
  {
    slug: "danza",
    imageAlts: [
      "Bailarinas con faldas amarillas en una presentación de danza folclórica",
      "Grupo de danza folclórica con trajes típicos en una cancha de noche",
    ],
    name: "Danza",
    category: "Danza folclórica",
    description:
      "Grupo de danza dedicado a la puesta en escena de bailes tradicionales de la región, para escenarios, festivales, eventos corporativos y privados",
    price: "$2'000.000 COP",
    videos: [
      "https://youtu.be/n9iCc06b_1I?si=gM-nGT9vhw3zTnQn",
      "https://youtube.com/shorts/Y2Boc8YZEnk?si=PELULF3icNYx_Scv",
    ],
  },
  {
    slug: "papayera",
    imageAlts: [
      "Papayera tocando instrumentos de viento en una plaza",
      "Tres músicos de la papayera con sombrero vueltiao y trombones",
    ],
    name: "Banda Fiestera",
    category: "Música de vientos y percusión",
    description:
      "Banda de vientos tradicional, infaltable en fiestas, desfiles y celebraciones populares. Formato pequeño (6 Músicos) y grande (20 Músicos) ",
    price: "$850.000 COP – $5'000.000 COP",
    videos: [
      "https://youtube.com/shorts/V69TPDHiQR4?si=2hVa5BF3AuLpAK4Z",
      "https://youtube.com/shorts/Y2Boc8YZEnk?si=PELULF3icNYx_Scv",
    ],
  },
];

/**
 * Fotos de la galería. Cada una se busca en
 * `/public/images/galeria/{slug}.jpg` — ver README > "Inventario de imágenes".
 */
export const galleryImages = [
  { id: 1, slug: "danza-tradicional", alt: "Grupo de danza con faldas y trajes tradicionales colombianos" },
  { id: 2, slug: "percusion-vivo", alt: "Batucada con trajes navideños rojos y tambores en la calle" },
  { id: 3, slug: "taller-formacion", alt: "Comparsa con trajes de aves y alas de plumas" },
  { id: 4, slug: "festival-comunitario", alt: "Obra de teatro frente a estudiantes en una cancha cubierta" },
  { id: 5, slug: "instrumentos-tradicionales", alt: "Músicos con ruana tocando en vivo en un salón" },
  { id: 6, slug: "encuentro-agrupaciones", alt: "Agrupaciones de Cotambora reunidas en un escenario de noche" },
] as const;

/**
 * Testimonios de clientes reales. Un testimonio con `quote` vacío no sale en
 * la página publicada; en tu computador se ve como espacio por llenar.
 *
 *   quote: lo que dijo el cliente, con sus palabras.
 *   name:  quién lo dijo.
 *   event: tipo de evento y lugar, ej. "Fiesta empresarial · Chía".
 */
export const testimonials: { quote: string; name: string; event: string }[] = [
  { quote: "Gracias por su liderazgo y acompañamiento constante, por impulsar este proyecto y hacerlo realidad. Sin ustedes, nada de esto habría sido posible. Me llena de alegría haber compartido esta experiencia con Cotambora. ¡Que vengan muchos más proyectos y experiencias inolvidables!", name: "Fernando Rodríguez", event: "Orquesta en Cotambora fest" },
  { quote: "Una puesta en escena maravillosa, con una interpretación impecable, una gran conexión con el público y un mensaje que logra transmitir emociones. Cada detalle, desde la escenografía y el maquillaje hasta la dirección artística, refleja el talento y compromiso del equipo.", name: "Beatriz Suarez", event: "Obra de teatro Por una Vaca" },
  { quote: "Gracias por la dedicación y el compromiso que han hecho posible tantos proyectos maravillosos. Me siento profundamente agradecida por la oportunidad de conocer y compartir experiencias tan bonitas con Cotambora.", name: "María González", event: "Batucada y Danza II Festival de la hortaliza" },
];

/**
 * Preguntas frecuentes. Google y los asistentes de IA leen estas respuestas:
 * cada una debe entenderse sola, empezar con el dato y nombrar a Cotambora.
 * Los precios salen de `programs`, así que se actualizan solos.
 */
export const faqs: { question: string; answer: string }[] = [
  {
    question: "¿Qué agrupaciones y shows en vivo puedo contratar para mi evento en Bogotá?",
    answer: `Con Cotambora puedes contratar ${programs.length} tipos de show en vivo: ${programs.map((program) => program.name).join(", ")}. Nos presentamos en eventos empresariales, celebraciones privadas, festivales y desfiles en Bogotá y la Sabana.`,
  },
  {
    question: "¿Cuánto cuesta contratar un show o una agrupación en vivo?",
    answer: `Los precios de Cotambora por presentación son: ${programs.map((program) => `${program.name}, ${program.price}`).join("; ")}. El valor final se confirma en la cotización, según el lugar y el tipo de evento.`,
  },
  {
    question: "¿El precio incluye sonido y luces?",
    answer:
      "Depende del show. Rock, Danza, Papayera y Carranga incluyen sonido y luces, y el precio es el mismo aunque el lugar ya tenga equipos. Orquesta Tropical y Teatro incluyen luces básicas y sonido para eventos de hasta 100 personas; para un público mayor, lo confirmamos en la cotización. Batucada no incluye sonido ni luces, pero puedes contratarlos por separado.",
  },
  {
    question: "¿Cuánto dura una presentación?",
    answer:
      "Las presentaciones musicales de Cotambora duran entre 40 y 45 minutos, y las obras de teatro entre 30 y 45 minutos.",
  },
  {
    question: "¿Con cuánta anticipación debo reservar?",
    answer:
      "Recomendamos reservar mínimo 1 semana antes del evento. Si ya tienes la fecha, escríbenos cuanto antes para confirmar disponibilidad.",
  },
  {
    question: "¿Cómo se paga y cómo separo la fecha?",
    answer:
      "La fecha se separa con el 50 % del valor y el 50 % restante se paga el día del evento.",
  },
  {
    question: "¿En qué lugares se presentan y el transporte está incluido?",
    answer:
      "Cotambora tiene su sede en Cota, Cundinamarca, y se presenta en Bogotá, en la Sabana y en todo Colombia. El transporte depende del lugar del evento y se confirma en la cotización; fuera de Bogotá y la Sabana se cotiza aparte.",
  },
  {
    question: "¿Puedo alquilar disfraces, sonido o luces sin contratar un show?",
    answer:
      "Sí. En Cotambora puedes contratar por separado el alquiler de disfraces e indumentaria, el sonido o las luces para tu evento, sin necesidad de contratar una presentación.",
  },
  {
    question: "¿Entregan factura y documentos para eventos empresariales?",
    answer:
      "Sí. La Corporación Cultural Cotambora entrega factura electrónica o cuenta de cobro, además de RUT y Cámara de Comercio, para que tu empresa pueda hacer la contratación.",
  },
  {
    question: "¿Cómo pido una cotización?",
    answer: `Escríbenos por WhatsApp al ${siteConfig.phone}, al correo ${siteConfig.email} o en el formulario de esta página. Cuéntanos la fecha, el lugar, el tipo de evento, cuántas personas asistirán y qué show te interesa.`,
  },
];
