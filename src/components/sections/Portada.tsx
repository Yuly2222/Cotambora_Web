"use client";

import Image from "next/image";
import { Anton, Montserrat } from "next/font/google";
import { useEffect, useRef, type CSSProperties } from "react";
import { siteConfig } from "@/content/site";
import styles from "./Portada.module.css";

const titulo = Anton({ subsets: ["latin"], weight: "400", variable: "--font-portada-titulo" });
const texto = Montserrat({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-portada-texto" });

type Vars = CSSProperties & Record<`--${string}`, string | number>;

type Figura = {
  /** Archivo en public/images/portada/{file}.webp (fondo transparente) y su tamaño real. */
  file: string;
  size: [number, number];
  /** Letrero que aparece al pasar el mouse o tocar. */
  tag: string;
  /** En pantalla ancha: distancia al centro, altura desde abajo y alto de la figura. */
  pc: [x: number, b: number, h: number];
  /** Lo mismo en celular; sin este dato la figura solo sale en computador. */
  movil?: [x: number, b: number, h: number];
  /** Entrada: segundos de espera, desde dónde llega (x, y) y giro inicial. */
  entra: [d: number, dx: number, dy: number, r: number];
  /** Balanceo: grados y segundos. */
  vaiven: [s: number, t: number];
};

// De atrás hacia adelante: el orden define quién tapa a quién.
const figuras: Figura[] = [
  { file: "hada", size: [584, 1078], tag: "Comparsa", pc: [60, 45, 33], movil: [11, 46.5, 17.5], entra: [2.5, 60, -30, 35], vaiven: [2, 4.4] },
  { file: "carranga", size: [959, 864], tag: "Carranga", pc: [-63, 36, 26], movil: [-11.5, 43, 14], entra: [1.25, -40, 10, -18], vaiven: [1, 3] },
  { file: "comparsa-capa", size: [479, 775], tag: "Comparsa", pc: [-45, 24, 36], movil: [-13, 32, 19], entra: [1, 0, 60, 14], vaiven: [1.1, 3.55] },
  { file: "teatro-ruana", size: [725, 1010], tag: "Teatro", pc: [-11, 24, 39], movil: [-0.5, 41, 20], entra: [1.6, 0, 60, -12], vaiven: [1.4, 4.1] },
  { file: "comparsa-amarilla", size: [478, 768], tag: "Comparsa", pc: [50, 21, 37], movil: [14.5, 32, 19], entra: [1.15, 50, 20, 22], vaiven: [1.8, 4.65] },
  { file: "teatro-diablo", size: [575, 870], tag: "Teatro", pc: [-26, 22, 38], movil: [-6, 31, 21], entra: [1.3, -10, 60, -20], vaiven: [1.2, 3] },
  { file: "teatro-muerte", size: [562, 775], tag: "Teatro", pc: [31, 23, 36], movil: [7.5, 32, 19], entra: [1.45, 10, 60, 18], vaiven: [1, 3.55] },
  { file: "orquesta-coristas", size: [965, 973], tag: "Orquesta", pc: [5, 13.4, 42], movil: [1.6, 24.5, 22], entra: [1.75, 0, 60, 8], vaiven: [0.8, 4.1] },
  { file: "orquesta-vientos", size: [935, 912], tag: "Orquesta", pc: [-61, 13, 33], entra: [1.55, -50, 20, -24], vaiven: [0.8, 4.65] },
  { file: "danza-retrato", size: [518, 853], tag: "Danza", pc: [63.5, 13, 36], entra: [1.65, 50, 10, 16], vaiven: [0.7, 3] },
  { file: "batucada", size: [440, 752], tag: "Batucada", pc: [-40, 13, 37], movil: [-14.2, 21, 19.5], entra: [1.9, -20, 60, -16], vaiven: [1.2, 3.55] },
  { file: "rock", size: [511, 804], tag: "Boration · Rock", pc: [43, 13, 35], movil: [15, 21, 18], entra: [2, 30, 50, 20], vaiven: [1.3, 4.1] },
  { file: "danza-faldas", size: [589, 483], tag: "Danza", pc: [-17, 12, 31], movil: [-5.5, 20.5, 15.5], entra: [2.15, -20, 55, -14], vaiven: [1.5, 4.65] },
  { file: "papayera", size: [1059, 846], tag: "Papayera", pc: [18, 12.5, 29], movil: [6.5, 20.5, 14.5], entra: [2.3, 20, 55, 14], vaiven: [1, 3] },
];

const abejas = [
  { file: "abeja-1", size: [204, 144], vars: { "--x": 34, "--b": 57, "--mx": 3, "--mb": 61, "--d": "3.3s", "--t": "7s", "--e": 1 } },
  { file: "abeja-2", size: [174, 180], vars: { "--x": -55, "--b": 60, "--mx": -17, "--mb": 59, "--d": "3.6s", "--t": "8.5s", "--e": 0.85 } },
  { file: "abeja-1", size: [204, 144], vars: { "--x": -2, "--b": 16, "--mx": -8, "--mb": 38, "--d": "3.9s", "--t": "9s", "--e": 0.8 } },
] as const;

// [posición, color, duración, espera]
const confeti = [
  ["6%", "#B32418", 11, 3],
  ["17%", "#DBA829", 14, 5.5],
  ["29%", "#6B3FA0", 12, 8],
  ["41%", "#1C7A76", 15, 4],
  ["53%", "#B32418", 13, 7],
  ["64%", "#DBA829", 11, 9.5],
  ["76%", "#6B3FA0", 14, 3.5],
  ["88%", "#B32418", 12, 6],
] as const;

function Foto({
  file,
  size: [width, height],
  alt = "",
  sizes,
  className,
  style,
  lazy = false,
}: {
  file: string;
  size: readonly [number, number];
  alt?: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  lazy?: boolean;
}) {
  return (
    <Image
      src={`/images/portada/${file}.webp`}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      loading={lazy ? "lazy" : "eager"}
      draggable={false}
      className={className}
      style={style}
    />
  );
}

/** Ancho aproximado que ocupa una figura, para que el navegador baje la foto del tamaño justo. */
function anchos(pc: number, movil: number) {
  return `(max-aspect-ratio: 9/10) ${Math.ceil(movil / 0.39)}vw, ${Math.ceil(pc / 1.44)}vw`;
}

/** Movimiento con el mouse, letreros y saltos. Devuelve la función que lo desconecta todo. */
function activar(root: HTMLElement) {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)");
  const tag = root.querySelector<HTMLElement>(`.${styles.tag}`)!;
  const controller = new AbortController();
  const { signal } = controller;
  let ocultarId = 0;
  let raf = 0;
  let tx = 0;
  let ty = 0;
  let x = 0;
  let y = 0;

  const figura = (event: Event) => (event.target as Element).closest<HTMLElement>(`.${styles.fig}`);

  function mover() {
    x += (tx - x) * 0.09;
    y += (ty - y) * 0.09;
    root.style.setProperty("--px", x.toFixed(2));
    root.style.setProperty("--py", y.toFixed(2));
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.05 ? requestAnimationFrame(mover) : 0;
  }

  function mostrar(fig: HTMLElement) {
    clearTimeout(ocultarId);
    const a = root.getBoundingClientRect();
    const c = fig.getBoundingClientRect();
    tag.textContent = fig.dataset.tag ?? "";
    const medio = tag.offsetWidth / 2 + 8;
    tag.style.left = `${Math.max(medio, Math.min(a.width - medio, c.left - a.left + c.width / 2))}px`;
    tag.style.top = `${Math.max(tag.offsetHeight + 8, c.top - a.top + c.height * 0.1)}px`;
    tag.classList.add(styles.ver!);
  }

  const ocultar = () => tag.classList.remove(styles.ver!);

  root.addEventListener("pointermove", (event) => {
    if (reducido.matches || event.pointerType !== "mouse") return;
    const a = root.getBoundingClientRect();
    tx = (0.5 - (event.clientX - a.left) / a.width) * 26;
    ty = (0.5 - (event.clientY - a.top) / a.height) * 20;
    if (!raf) raf = requestAnimationFrame(mover);
  }, { signal });

  root.addEventListener("pointerover", (event) => {
    if (event.pointerType !== "mouse") return;
    const fig = figura(event);
    if (fig) mostrar(fig);
    else ocultar();
  }, { signal });

  root.addEventListener("pointerleave", () => {
    ocultar();
    tx = ty = 0;
    if (!raf && !reducido.matches) raf = requestAnimationFrame(mover);
  }, { signal });

  root.addEventListener("focusin", (event) => {
    const fig = figura(event);
    if (fig?.matches(":focus-visible")) mostrar(fig);
  }, { signal });
  root.addEventListener("focusout", ocultar, { signal });

  root.addEventListener("click", (event) => {
    if ((event.target as Element).closest(`.${styles.logo}`)) {
      if (reducido.matches) return;
      for (const animation of root.getAnimations({ subtree: true })) {
        animation.currentTime = 0;
        animation.play();
      }
      return;
    }

    const fig = figura(event);
    if (!fig) return;
    mostrar(fig);
    ocultarId = window.setTimeout(ocultar, 1800);
    if (reducido.matches) return;
    fig.querySelector(`.${styles.vaiven}`)?.animate(
      [
        { transform: "none" },
        { transform: "translateY(3%) scale(1.05,.94)", offset: 0.15 },
        { transform: "translateY(-17%) rotate(-5deg) scale(.98,1.04)", offset: 0.45 },
        { transform: "translateY(0) rotate(3deg) scale(1.04,.96)", offset: 0.78 },
        { transform: "none" },
      ],
      { duration: 750, easing: "ease-out" },
    );
  }, { signal });

  return () => {
    controller.abort();
    cancelAnimationFrame(raf);
    clearTimeout(ocultarId);
  };
}

/** Portada interactiva: collage con fotos reales de los shows. */
export function Portada() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => activar(ref.current!), []);

  const whatsapp = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

  return (
    <div ref={ref} className={`${styles.ct} ${titulo.variable} ${texto.variable}`}>
      <div className={`${styles.capa} ${styles.ancho} ${styles.papel}`} aria-hidden="true">
        <Foto file="papel" size={[2000, 700]} sizes="106vw" />
      </div>
      <div className={`${styles.capa} ${styles.sol}`} aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <g className={styles.rayos} fill="#DBA829">
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                d={i % 2 ? "M100 100 199.8 93.7V106.3Z" : "M100 100 190.8 94.3V105.7Z"}
                transform={`rotate(${i * 15} 100 100)`}
              />
            ))}
          </g>
          <circle cx="100" cy="100" r="76" fill="#FAF6EC" />
          <circle cx="100" cy="100" r="73.5" fill="#E3B23A" />
        </svg>
      </div>
      <div className={`${styles.capa} ${styles.casas}`} aria-hidden="true">
        <Foto file="casas" size={[1100, 426]} sizes={anchos(60, 30)} />
      </div>
      <div className={`${styles.capa} ${styles.ancho} ${styles.cerros}`} aria-hidden="true">
        <Foto file="cerros" size={[2000, 700]} sizes="106vw" />
      </div>

      {/* El título principal (h1) va debajo, en Hero: este es parte del dibujo. */}
      <p className={styles.tit} aria-hidden="true">
        {[..."COTAMBORA"].map((letra, i) => (
          <span key={i} style={{ animationDelay: `${(1 + i * 0.09).toFixed(2)}s` }}>
            {letra}
          </span>
        ))}
      </p>

      <button type="button" className={styles.logo} aria-label="Repetir la animación">
        <Foto file="logo" size={[360, 360]} sizes={anchos(11, 8)} />
      </button>

      {figuras.map(({ file, size, tag, pc, movil, entra, vaiven }, i) => {
        const [mx, mb, mh] = movil ?? [99, 0, 0];
        const aspecto = size[0] / size[1];
        const vars: Vars = {
          "--x": pc[0], "--b": pc[1], "--h": pc[2],
          "--mx": mx, "--mb": mb, "--mh": mh,
          "--a": aspecto.toFixed(4),
          "--d": `${entra[0]}s`, "--dx": entra[1], "--dy": entra[2], "--r": `${entra[3]}deg`,
          "--s": `${vaiven[0]}deg`, "--t": `${vaiven[1]}s`,
          // Las de adelante se mueven más con el mouse; el hada, que vuela, más que todas.
          "--k": file === "hada" ? 1.3 : (0.19 + i * 0.06).toFixed(2),
          zIndex: 9 + i,
        };
        const ancho = (escala: number) => anchos(pc[2] * aspecto * escala, mh * aspecto * escala);

        return (
          <button
            key={file}
            type="button"
            data-tag={tag}
            aria-label={tag}
            className={`${styles.fig} ${file === "hada" ? styles.hada : ""} ${movil ? "" : styles["solo-pc"]}`}
            style={vars}
          >
            <span className={styles.in}>
              <span className={`${styles.vaiven} ${file === "hada" ? styles.vuela : ""}`}>
                {file === "hada" ? (
                  <>
                    <Foto file="hada-ala-izquierda" size={[495, 585]} sizes={ancho(0.85)} className={`${styles.ala} ${styles.izq}`} style={{ left: "-38.01%", top: "18.18%", width: "84.76%" }} />
                    <Foto file="hada-ala-derecha" size={[545, 595]} sizes={ancho(0.93)} className={`${styles.ala} ${styles.der}`} style={{ left: "69.01%", top: "28.39%", width: "93.32%" }} />
                  </>
                ) : null}
                <Foto file={file} size={size} sizes={ancho(1)} style={{ position: "relative" }} lazy={!movil} />
              </span>
            </span>
          </button>
        );
      })}

      <div className={`${styles.capa} ${styles.ancho} ${styles.piso}`} aria-hidden="true">
        <Foto file="piso" size={[2000, 466]} sizes="106vw" />
      </div>

      {abejas.map(({ file, size, vars }, i) => (
        <span key={i} className={styles.abj} style={vars as Vars} aria-hidden="true">
          <span className={styles.orb}>
            <i className={styles.w1} />
            <i className={styles.w2} />
            <Foto file={file} size={size} sizes="64px" />
          </span>
        </span>
      ))}

      {confeti.map(([left, background, duracion, espera]) => (
        <span
          key={left}
          className={styles.cf}
          style={{ left, background, animationDuration: `${duracion}s`, animationDelay: `${espera}s` }}
          aria-hidden="true"
        />
      ))}

      <div className={styles.pie}>
        <p>Orquesta, rock, carranga, papayera, batucada, comparsa, danza y teatro. Todo en vivo.</p>
        <a className={styles.cta} href={whatsapp} target="_blank" rel="noopener noreferrer">
          Cotiza tu show
        </a>
      </div>
      <div className={styles.tag} aria-hidden="true" />
    </div>
  );
}
