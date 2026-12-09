# Cotambora Web

Sitio web de la **Corporación Cultural Cotambora**, construido con [Next.js](https://nextjs.org) (App Router), TypeScript y Tailwind CSS. Pensado para desplegarse en [Vercel](https://vercel.com).

La estructura visual (header con hero grande, secciones numeradas, galería y logos de aliados) está inspirada en el template [Linas](https://builder.hostinger.com/templates?preview=linas) de Hostinger, ya adaptada a la paleta oficial de Cotambora. Los textos y las fotografías siguen siendo **contenido de marcador de posición** listos para reemplazarse por los definitivos — ver [Inventario de imágenes](#inventario-de-imágenes) más abajo.

## Stack

- **Next.js 16** (App Router, React Server Components)
- **TypeScript** en modo estricto
- **Tailwind CSS** para estilos
- **Zod** para validación de formularios
- Despliegue recomendado: **Vercel**

## Primeros pasos

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Scripts disponibles

| Script | Descripción |
| --- | --- |
| `npm run dev` | Entorno de desarrollo con recarga en caliente |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | Linter (ESLint + reglas de Next.js) |
| `npm run typecheck` | Verificación de tipos de TypeScript |
| `npm run smoke -- <url>` | Smoke test contra un despliegue (local, dev, test o prod) |

## Estructura del proyecto

```
src/
  app/                  Rutas (App Router), layout, metadata, API routes
    api/contact/        Endpoint del formulario de contacto
  components/
    layout/             Header y Footer
    sections/           Secciones de la página (Hero, Nosotros, Programas, ...)
    ui/                 Componentes reutilizables (Container, SectionHeading, ...)
  content/site.ts        Todo el contenido/copy y datos del sitio, centralizados
  lib/                   Validaciones (zod) y utilidades (rate limit)
middleware.ts             Content-Security-Policy con nonce por solicitud
```

### Cómo adaptar la plantilla a la marca

1. **Contenido y datos**: edita [`src/content/site.ts`](src/content/site.ts) (nombre, textos, programas, redes sociales, datos de contacto).
2. **Colores de marca**: ya aplicados — ver [Paleta de marca](#paleta-de-marca). Para ajustarlos, edita los tokens `ink`, `accent`, `sand` y `brand` en [`tailwind.config.ts`](tailwind.config.ts); todos los componentes los consumen desde ahí.
3. **Tipografías**: cambia las fuentes de Google Fonts en [`src/app/layout.tsx`](src/app/layout.tsx).
4. **Imágenes**: agrega los archivos con el nombre exacto indicado en [Inventario de imágenes](#inventario-de-imágenes) dentro de `public/images/`. El componente `SiteImage` ya referencia esas rutas — en cuanto el archivo existe, se muestra automáticamente (antes de eso, se ve el bloque de color de repuesto, sin romper el diseño).
5. **Logo**: agrega el logo real (`public/images/logo.svg`) en el `Header` y el ícono del sitio (`src/app/icon.png`, convención de Next.js).

## Paleta de marca

Definida en [`tailwind.config.ts`](tailwind.config.ts) y aplicada en todo el sitio:

| Token Tailwind | Color | HEX | Uso principal |
| --- | --- | --- | --- |
| `brand` | 🟢 Verde Cotambora | `#176B45` | Header, footer, textos destacados ("eyebrow") y enlaces sobre fondo claro |
| `accent` | 🟡 Amarillo Tambor | `#F5B82E` | Botones de llamado a la acción, enlaces y numerales sobre fondo oscuro |
| `ink` | ⚫ Negro Escenario | `#171717` | Hero, tarjetas oscuras de "Programas", texto principal |
| `sand` | 🤍 Marfil Sabana | `#FFF8E8` | Fondo de las secciones claras (Nosotros, Galería, Contacto) |
| — | ⚪ Blanco | `#FFFFFF` | Fondos de tarjetas, inputs del formulario |

Por accesibilidad, el amarillo solo se usa como fondo sólido (con texto `ink-900` encima) o como texto sobre fondos oscuros — nunca como texto sobre fondo claro, donde el contraste es insuficiente.

## Inventario de imágenes

Todas las fotos van dentro de `public/images/` con el nombre exacto de esta tabla (formato `.jpg`, aunque `.png`/`.webp` también funcionan si ajustas la extensión en `src/content/site.ts`). No hace falta redimensionar con precisión: `next/image` las recorta y optimiza automáticamente; solo procura que la orientación (vertical/cuadrada) coincida con lo indicado.

| Sección | Archivo | Orientación recomendada | Tamaño mínimo sugerido |
| --- | --- | --- | --- |
| Nosotros | `public/images/nosotros.jpg` | Vertical (4:5) | 900×1125 px |
| Programas — Orquesta Tropical | `public/images/programas/orquesta-tropical-1.jpg` / `-2.jpg` | `-1` vertical (4:5), `-2` cuadrada | 1000×1250 px / 700×700 px |
| Programas — Carranga | `public/images/programas/carranga-1.jpg` / `-2.jpg` | igual que arriba | igual que arriba |
| Programas — Teatro | `public/images/programas/teatro-1.jpg` / `-2.jpg` | igual que arriba | igual que arriba |
| Programas — Rock | `public/images/programas/rock-1.jpg` / `-2.jpg` | igual que arriba | igual que arriba |
| Programas — Danza | `public/images/programas/danza-1.jpg` / `-2.jpg` | igual que arriba | igual que arriba |
| Programas — Batucada | `public/images/programas/batucada-1.jpg` / `-2.jpg` | igual que arriba | igual que arriba |
| Programas — Papayera | `public/images/programas/papayera-1.jpg` / `-2.jpg` | igual que arriba | igual que arriba |
| Galería | `public/images/galeria/danza-tradicional.jpg` | Cuadrada o apaisada | 1200×1200 px |
| Galería | `public/images/galeria/percusion-vivo.jpg` | Cuadrada o apaisada | 1200×1200 px |
| Galería | `public/images/galeria/taller-formacion.jpg` | Cuadrada o apaisada | 1200×1200 px |
| Galería | `public/images/galeria/festival-comunitario.jpg` | Cuadrada o apaisada | 1200×1200 px |
| Galería | `public/images/galeria/instrumentos-tradicionales.jpg` | Cuadrada o apaisada | 1200×1200 px |
| Galería | `public/images/galeria/encuentro-agrupaciones.jpg` | Cuadrada o apaisada | 1200×1200 px |
| Ícono del sitio (favicon) | `src/app/icon.png` (no va en `public/images`) | Cuadrada | 512×512 px |

**Para agregar un grupo cultural nuevo** (más allá de los 7 actuales): añade su objeto en el arreglo `programs` de [`src/content/site.ts`](src/content/site.ts) con un `slug` propio (p. ej. `"champeta"`), y sube sus fotos como `public/images/programas/champeta-1.jpg` y `champeta-2.jpg` — el número, el color y el diseño de la tarjeta se calculan solos.

**Para agregar una foto nueva a la galería**: añade un objeto `{ id, slug, alt }` al arreglo `galleryImages`, y sube `public/images/galeria/{slug}.jpg`.

**Inicio (Hero)**: el carrusel muestra las fotos de `public/images/eventos/`. Para agregar o quitar una, sube/borra el archivo ahí y actualiza el arreglo `eventPhotos` en [`Hero.tsx`](src/components/sections/Hero.tsx) (requiere deploy). Si el arreglo queda vacío, usa como respaldo las fotos de `public/images/programas/`.

> Antes estas fotos vivían en Vercel Blob y se listaban en cada visita; eso agotó la cuota gratuita de operaciones de Blob y pausó el proyecto. Por eso ahora son archivos estáticos.

## Formulario de contacto

El endpoint `POST /api/contact` (`src/app/api/contact/route.ts`) incluye:

- Validación de datos con **Zod** (nombre, correo, mensaje).
- Campo **honeypot** anti-spam (invisible para personas).
- **Rate limiting** básico por IP (5 solicitudes/minuto) para mitigar abuso.
- Envío de correo opcional vía [Resend](https://resend.com): configura `RESEND_API_KEY` y `CONTACT_EMAIL_TO` en las variables de entorno. Sin esas variables, el endpoint valida y registra el mensaje en el log del servidor (útil en desarrollo).

> **Nota de escalabilidad**: el rate limiter actual vive en memoria del proceso, por lo que en un despliegue serverless con múltiples instancias el límite no se comparte globalmente. Para tráfico alto en producción, sustituir `src/lib/rate-limit.ts` por un almacén compartido como Upstash Redis (`@upstash/ratelimit`), manteniendo la misma firma de función.

## Seguridad

- **Cabeceras de seguridad** (`next.config.mjs`): `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`.
- **Content-Security-Policy estricta con nonce** (`middleware.ts`), siguiendo el patrón recomendado por Next.js: `default-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, sin dominios externos de script.
- **Validación de entradas** con Zod en el servidor (nunca solo en el cliente).
- **Sin secretos en el repositorio**: `.env.local` está en `.gitignore`; usa `.env.example` como referencia y configura las variables reales en Vercel (Project Settings → Environment Variables).
- **TypeScript estricto** y ESLint (`next/core-web-vitals`) para detectar errores antes de producción.

Antes de publicar el sitio, revisa también:

- Reemplazar los datos de contacto de ejemplo (`src/content/site.ts`) por los reales.
- Configurar un dominio propio y forzar HTTPS (Vercel lo hace automáticamente).
- Si se agregan imágenes externas (CMS, CDN), añadir el dominio a `images.remotePatterns` en `next.config.mjs` en lugar de desactivar la optimización de imágenes.

## Ambientes y despliegue

Un solo proyecto de Vercel, un ambiente por rama:

| Ambiente | Rama | Vercel | Dominio (ejemplo) | Indexable |
| --- | --- | --- | --- | --- |
| **dev** | `dev` | Preview | `dev-cotambora.vercel.app` | No |
| **test** | `test` | Preview | `test-cotambora.vercel.app` | No |
| **prod** | `main` | Production (staged + canary) | dominio real | Sí |

Flujo de un cambio: rama de trabajo → PR a `dev` → PR `dev` → `test` (se valida ahí) → PR `test` → `main`. Cada PR y cada push pasan por CI (`.github/workflows/ci.yml`: lint, build, tipos y smoke test local).

`robots.txt` bloquea a los buscadores fuera de producción (`VERCEL_ENV !== "production"`), así dev y test no compiten con el sitio real en Google.

### Canary en producción

`.github/workflows/deploy.yml` se ejecuta cuando Vercel termina un despliegue:

1. **dev / test / PRs**: corre `scripts/smoke.mjs` contra la URL del despliegue.
2. **main**: Vercel crea el despliegue de producción *staged* (con variables de prod, pero sin tráfico). Se le corre el smoke test; si pasa, se promueve con `vercel promote`, se verifica el dominio real (`/api/health` debe reportar el commit nuevo) y, si algo falla después de promover, se hace `vercel rollback` automático a la versión anterior.

En el plan Hobby esto es un canary "todo o nada" (la versión nueva se prueba en producción antes de recibir tráfico). Para enviar un porcentaje gradual de usuarios (10% → 50% → 100%) hace falta el plan Pro: activa **Settings → Rolling Releases** y la promoción de este mismo workflow arranca el rollout gradual.

Prueba local del smoke test: `npm run build && npm start` y en otra terminal `npm run smoke -- http://localhost:3000`.

### Configuración (una sola vez)

En **Vercel** (proyecto `cotambora`):

1. **Settings → Domains**: agrega `dev-cotambora.vercel.app` asignado a la rama `dev` y `test-cotambora.vercel.app` a la rama `test` (o subdominios propios, p. ej. `dev.tudominio.org`).
2. **Settings → Environment Variables**: define las de `.env.example` para *Production* y para *Preview* limitadas a la rama `test` y a la rama `dev`. En dev/test, `CONTACT_EMAIL_TO` debe ser un buzón de pruebas.
3. **Settings → Deployment Protection → Protection Bypass for Automation**: genera el secreto (lo usa el smoke test para entrar a URLs protegidas).
4. **Settings → Environments → Production**: desactiva *Auto-assign Custom Production Domains* (esto hace que `main` quede *staged* hasta que el canary lo promueva).
5. **Account Settings → Tokens**: crea un token para GitHub Actions.

En **GitHub** (Settings → Secrets and variables → Actions):

- Secretos: `VERCEL_TOKEN` y `VERCEL_AUTOMATION_BYPASS_SECRET`.
- Variables: `PRODUCTION_URL` (p. ej. `https://cotambora.org`, sin `/` final; **definirla activa el pipeline**) y, si el proyecto está en un equipo de Vercel, `VERCEL_SCOPE` con el slug del equipo.
- Recomendado: Settings → Branches → proteger `main` y `test` exigiendo el check *Lint, build y typecheck*.

Rollback manual en cualquier momento: Vercel → Deployments → *Instant Rollback*, o `npx vercel rollback`.

## Escalabilidad

- Arquitectura por secciones/componentes: agregar una página nueva es crear una carpeta bajo `src/app/` (App Router habilita rutas anidadas, layouts y carga progresiva sin configuración extra).
- Contenido centralizado en `src/content/`, listo para migrarse a un CMS headless (Sanity, Contentful, etc.) sin tocar los componentes visuales.
- Imágenes optimizadas automáticamente vía `next/image` cuando se reemplacen los placeholders.
- `sitemap.ts` y `robots.ts` generan SEO técnico automáticamente; al agregar páginas nuevas, súmalas al arreglo de `sitemap.ts`.
