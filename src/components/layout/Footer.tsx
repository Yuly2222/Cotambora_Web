import Link from "next/link";
import { navLinks, siteConfig } from "@/content/site";
import { CookieSettingsButton } from "@/components/layout/CookieConsent";
import { Container } from "@/components/ui/Container";

export function Footer() {
  // Mínimo 2027; de ahí en adelante cambia solo cada año.
  const year = Math.max(2027, new Date().getFullYear());

  return (
    <footer className="bg-brand text-sand-100">
      <Container className="flex flex-col gap-10 py-14 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-xl font-semibold">{siteConfig.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-sand-100/90">
            {siteConfig.description}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-sand-100/90">
          <p className="mb-1 font-medium uppercase tracking-wide text-sand-100/80">
            Navegación
          </p>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-accent-100">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2 text-sm text-sand-100/90">
          <p className="mb-1 font-medium uppercase tracking-wide text-sand-100/80">
            Contacto
          </p>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-accent-100">
            {siteConfig.email}
          </a>
          <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-accent-100">
            {siteConfig.phone}
          </a>
          <div className="mt-2 flex gap-4">
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent-100">
              Instagram
            </a>
            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent-100">
              Facebook
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-100"
              aria-label="YouTube"
            >
              YouTube
            </a>
          </div>
        </div>
      </Container>

      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 py-6 text-xs text-sand-100/90">
          <p>
            © {year} {siteConfig.legalName}. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacidad" className="py-1 hover:text-accent-100">
              Política de privacidad
            </Link>
            <Link href="/terminos" className="py-1 hover:text-accent-100">
              Términos y condiciones
            </Link>
            <CookieSettingsButton className="py-1 hover:text-accent-100" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
