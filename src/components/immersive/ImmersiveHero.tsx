"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { revealPanel, smooth } from "@/lib/scenePanels";
import { whatsappLink } from "@/lib/site";
import type { Keyframe, World } from "./world";

type Scene = {
  key: string;
  side: "left" | "right";
  /** Hauteur de la scène, en écrans. */
  vh: number;
  label: string;
  title: string;
  text: string;
  cta?: "devis" | { href: string; label: string };
};

const scenes: Scene[] = [
  {
    key: "open",
    side: "left",
    vh: 1.1,
    label: "Entreprise informatique · Yaoundé, Cameroun",
    title:
      "Développement web et mobile, réseaux et maintenance informatique à Yaoundé",
    text: "DovSofTech conçoit vos sites et applications, installe et sécurise vos réseaux, et entretient vos équipements. Un interlocuteur unique, du premier échange au suivi.",
    cta: "devis",
  },
  {
    key: "dev",
    side: "right",
    vh: 1,
    label: "Développement",
    title: "Des logiciels conçus pour vous",
    text: "Sites vitrines, boutiques en ligne, applications web et mobiles : chaque écran est pensé pour vos visiteurs et reste rapide, même sur une connexion modeste.",
    cta: { href: "/services/developpement-web-mobile", label: "Voir le développement" },
  },
  {
    key: "net",
    side: "left",
    vh: 1,
    label: "Réseaux",
    title: "Vos espaces, reliés et protégés",
    text: "Câblage structuré, Wi-Fi professionnel, configuration des routeurs et sécurisation des accès pour bureaux, écoles et commerces.",
    cta: { href: "/services/reseaux", label: "Voir les réseaux" },
  },
  {
    key: "watch",
    side: "right",
    vh: 1,
    label: "Surveillance et maintenance",
    title: "Garder un œil, intervenir vite",
    text: "Caméras HD consultables à distance depuis votre téléphone, dépannage et entretien de vos équipements sur place ou en atelier.",
    cta: { href: "/services/videosurveillance", label: "Voir la vidéosurveillance" },
  },
  {
    key: "local",
    side: "left",
    vh: 1,
    label: "Yaoundé",
    title: "Une entreprise d'ici, pour ici",
    text: "Basée à Yaoundé, DovSofTech travaille au plus près de ses clients : particuliers, commerces, écoles et PME. Décrivez-nous votre besoin, le devis est gratuit.",
    cta: "devis",
  },
];

/** Écrans de défilement après la dernière scène : le monde se fond dans la page. */
const EPILOGUE_VH = 0.8;
const TOTAL_VH = scenes.reduce((s, c) => s + c.vh, 0) + EPILOGUE_VH;

// Progression (0 → 1) à laquelle chaque panneau est centré à l'écran.
const stops = (() => {
  let cum = 0;
  const out = scenes.map((s) => {
    const center = cum + s.vh / 2;
    cum += s.vh;
    return Math.max(0, (center - 0.5) / (TOTAL_VH - 1));
  });
  out.push(1);
  return out;
})();

// Un point clé de caméra par scène, puis l'envol vers le ciel.
const keyframes: Keyframe[] = [
  { pos: [0, 6, 70], look: [0, 12, -140] },
  { pos: [-7, 9, -120], look: [16, 16, -250] },
  { pos: [5, 26, -260], look: [0, 38, -400] },
  { pos: [0, 10, -380], look: [-18, 9, -500] },
  { pos: [0, 58, -560], look: [0, 42, -720] },
  { pos: [0, 190, -690], look: [0, 380, -1000] },
];

const sides = scenes.map((s) => (s.side === "left" ? -1 : 1));

function sideAt(p: number) {
  const pos = p * (scenes.length - 1) * 1.0;
  const i = Math.min(scenes.length - 1, Math.max(0, Math.floor(pos)));
  const f = pos - i;
  const next = sides[Math.min(scenes.length - 1, i + 1)];
  return sides[i] + (next - sides[i]) * smooth((f - 0.25) / 0.5);
}

export default function ImmersiveHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [isStatic, setStatic] = useState(false);
  const [noWebgl, setNoWebgl] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStatic(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isStatic) return;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    let world: World | null = null;
    let raf = 0;
    let visible = true;
    let disposed = false;
    let lastActive = 0;
    let slow = 0;
    let frames = 0;
    let quality = 1;
    let last = performance.now();
    const mobile = window.matchMedia("(max-width: 767px)").matches;

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
      },
      { rootMargin: "100px" }
    );
    io.observe(section);

    const size = () => world?.resize(canvas.clientWidth, canvas.clientHeight);
    const onPointer = (e: PointerEvent) =>
      world?.setPointer(
        (e.clientX / window.innerWidth - 0.5) * 2,
        (e.clientY / window.innerHeight - 0.5) * 2
      );

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      const vh = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const range = Math.max(1, rect.height - vh);
      const p = Math.min(1, Math.max(0, -rect.top / range));

      let best = 0;
      let bestD = Infinity;
      panelRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = revealPanel(el, vh, i === 0);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      if (best !== lastActive) {
        lastActive = best;
        setActive(best);
      }

      if (fogRef.current) {
        fogRef.current.style.opacity = smooth((p - 0.9) / 0.1).toFixed(3);
      }

      if (world) {
        world.setProgress(p, sideAt(Math.min(1, p / stops[stops.length - 2])));
        world.render(performance.now() / 1000);

        // Définition adaptative : on baisse la résolution si l'appareil peine.
        const now = performance.now();
        const dt = now - last;
        last = now;
        frames++;
        if (dt > 34) slow++;
        if (frames >= 45) {
          if (slow > 20 && quality > 0.6) {
            quality = Math.max(0.6, quality - 0.2);
            world.setQuality(quality);
          }
          frames = 0;
          slow = 0;
        }
      }
    };

    import("./world").then(({ createWorld }) => {
      if (disposed) return;
      world = createWorld(canvas, { mobile, stops, keyframes });
      if (!world) {
        setNoWebgl(true);
        return;
      }
      size();
    });

    window.addEventListener("resize", size, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onPointer);
      world?.dispose();
    };
  }, [isStatic]);

  const actions = (cta: Scene["cta"]) => {
    if (!cta) return null;
    if (cta === "devis") {
      return (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Demander un devis
          </Link>
          <a
            href={whatsappLink("Bonjour DovSofTech, j'aimerais un devis.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
          </a>
        </div>
      );
    }
    return (
      <Link
        href={cta.href}
        className="mt-5 inline-flex items-center gap-1 font-heading text-sm font-semibold text-[#4ade9a] transition-all duration-200 hover:gap-2"
      >
        {cta.label} <Icon name="arrow" className="h-4 w-4" />
      </Link>
    );
  };

  return (
    <section
      ref={sectionRef}
      data-immersive
      aria-label="Présentation de DovSofTech"
      className={`relative -mt-16 bg-[#0c3350] ${isStatic ? "scene-static" : ""}`}
      style={isStatic ? undefined : { height: `${TOTAL_VH * 100}svh` }}
    >
      {/* Scène 3D, épinglée pendant tout le défilement */}
      <div
        aria-hidden="true"
        className={
          isStatic
            ? "absolute inset-0 bg-gradient-to-b from-[#071a33] via-[#0b2d4a] to-[#0c3350]"
            : "sticky top-0 h-svh w-full overflow-hidden bg-gradient-to-b from-[#071a33] via-[#0b2d4a] to-[#0c3350]"
        }
      >
        {!isStatic && (
          <>
            <canvas
              ref={canvasRef}
              className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
                noWebgl ? "opacity-0" : "opacity-100"
              }`}
            />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#071a33]/70 to-transparent" />
            <div
              ref={fogRef}
              className="absolute inset-0 bg-white opacity-0 dark:bg-night-dark"
            />
            <p className="absolute left-4 top-20 rounded border border-white/20 bg-black/20 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-white/70 sm:left-6">
              Visualisation
            </p>
            <ol className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
              {scenes.map((s, i) => (
                <li key={s.key}>
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      active === i ? "w-6 bg-[#4ade9a]" : "w-2 bg-white/35"
                    }`}
                  />
                </li>
              ))}
            </ol>
          </>
        )}
      </div>

      {/* Textes : ils appartiennent à la page et défilent avec elle */}
      <div
        className={
          isStatic
            ? "container-page relative z-10 grid gap-6 py-24"
            : "relative z-10 -mt-[100svh]"
        }
      >
        {scenes.map((s, i) => {
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <div
              key={s.key}
              style={isStatic ? undefined : { height: `${s.vh * 100}svh` }}
              className={
                isStatic
                  ? ""
                  : "flex items-end pb-24 md:items-center md:pb-0"
              }
            >
              <div className={isStatic ? "w-full" : "container-page flex"}>
                <article
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  data-side={s.side}
                  className={`scene-panel ${i === 0 ? "scene-panel--hero" : ""}`}
                >
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#4ade9a]">
                    {s.label}
                  </p>
                  <Heading
                    className={`mt-3 font-heading font-bold leading-tight text-white ${
                      i === 0
                        ? "text-3xl sm:text-4xl lg:text-[2.6rem]"
                        : "text-2xl sm:text-3xl"
                    }`}
                  >
                    {s.title}
                  </Heading>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {s.text}
                  </p>
                  {actions(s.cta)}
                  {i === 0 && !isStatic && (
                    <p className="mt-6 flex items-center gap-2 text-xs uppercase tracking-widest text-white/60">
                      <span className="inline-block h-6 w-px animate-pulse bg-white/50" />
                      Faites défiler
                    </p>
                  )}
                </article>
              </div>
            </div>
          );
        })}
        {!isStatic && <div style={{ height: `${EPILOGUE_VH * 100}svh` }} />}
      </div>
    </section>
  );
}
