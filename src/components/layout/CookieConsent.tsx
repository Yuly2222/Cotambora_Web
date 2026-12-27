"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";

// ID de medición de Google Analytics (G-XXXXXXXXXX). Vacío = sin analítica ni aviso.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const STORAGE_KEY = "cookie-consent";
const CHANGE_EVENT = "cookie-consent-change";

type Choice = "granted" | "denied" | null;

function readChoice(): Choice {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return "denied"; // Sin almacenamiento no se puede recordar la elección: no se mide.
  }
}

function saveChoice(choice: Choice) {
  if (choice) localStorage.setItem(STORAGE_KEY, choice);
  else localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function loadAnalytics(id: string) {
  if (document.getElementById("ga-script")) return;
  const w = window as typeof window & { dataLayer?: unknown[] };
  const dataLayer = (w.dataLayer ??= []);
  // gtag.js exige el objeto `arguments`, no un arreglo.
  function gtag(..._args: unknown[]) {
    dataLayer.push(arguments);
  }
  // Solo estadísticas: nada de publicidad.
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", id);

  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
}

/** Borra las cookies de Analytics (_ga, _ga_XXXX) en el dominio actual y sus superiores. */
function clearAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0]!;
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

function reject() {
  saveChoice("denied");
  clearAnalyticsCookies();
  // Si Analytics ya estaba cargado, recargar es la forma segura de detenerlo.
  if (document.getElementById("ga-script")) location.reload();
}

/** Aviso de cookies. Google Analytics solo se descarga si la persona acepta. */
export function CookieConsent() {
  const choice = useSyncExternalStore<Choice | "server">(subscribe, readChoice, () => "server");

  useEffect(() => {
    if (GA_ID && choice === "granted") loadAnalytics(GA_ID);
  }, [choice]);

  if (!GA_ID || choice !== null) return null;

  const button =
    "flex-1 rounded-sm border border-ink-900 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-accent-100 focus-visible:outline-brand sm:flex-none";

  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink-400 bg-white p-4 shadow-lg sm:p-5"
    >
      <div className="mx-auto flex max-w-container flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-ink-600">
          Con tu permiso, usamos cookies de Google Analytics para saber cómo se usa el sitio y
          mejorarlo. Puedes cambiar de opinión cuando quieras.{" "}
          <Link href="/privacidad" className="font-medium text-brand underline">
            Más información
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={reject} className={button}>
            Rechazar
          </button>
          <button type="button" onClick={() => saveChoice("granted")} className={button}>
            Aceptar
          </button>
        </div>
      </div>
    </section>
  );
}

/** Enlace del pie de página para volver a abrir el aviso. */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" onClick={() => saveChoice(null)} className={className}>
      Configurar cookies
    </button>
  );
}
