"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Icon from "./Icon";
import { whatsappLink } from "@/lib/site";

type Scene = {
  key: string;
  num: string;
  label: string;
  title: string;
  text: string;
  side: "left" | "right";
  image: string;
  alt: string;
  icon: string;
  focal?: string; // point focal de l'image
};

const SCENES: Scene[] = [
  {
    key: "circuit",
    num: "01",
    label: "Matériel",
    title: "Au cœur de vos outils",
    text: "Tout commence par le matériel : ordinateurs, accessoires, composants. DovSofTech vous conseille, fournit et entretient des équipements adaptés à votre usage et à votre budget.",
    side: "left",
    image: "/images/circuit-board.jpg",
    alt: "Circuit imprimé vu en macro (visualisation)",
    icon: "laptop",
  },
  {
    key: "reseau",
    num: "02",
    label: "Réseaux",
    title: "Relier vos espaces",
    text: "Câblage structuré, Wi-Fi professionnel, configuration de routeurs : vos bureaux, écoles et commerces communiquent de façon fiable et sécurisée.",
    side: "right",
    image: "/images/fiber-optic.jpg",
    alt: "Câbles de fibre optique (visualisation)",
    icon: "network",
    focal: "center",
  },
  {
    key: "code",
    num: "03",
    label: "Développement",
    title: "Des logiciels pensés pour vous",
    text: "Sites vitrines, boutiques en ligne, applications web et mobiles : chaque écran est conçu pour vos visiteurs, rapide même sur une connexion modeste.",
    side: "left",
    image: "/images/code-screen.jpg",
    alt: "Code source sur un écran (visualisation)",
    icon: "monitor",
  },
  {
    key: "donnees",
    num: "04",
    label: "Maintenance",
    title: "Vos données, entre de bonnes mains",
    text: "Sauvegardes, nettoyage, réparations, récupération de données : nous maintenons vos équipements en condition et intervenons vite en cas de panne.",
    side: "right",
    image: "/images/server-room.jpg",
    alt: "Salle de serveurs (visualisation)",
    icon: "check-circle",
  },
  {
    key: "surveillance",
    num: "05",
    label: "Vidéosurveillance",
    title: "Garder un œil, partout",
    text: "Installation de caméras HD consultables à distance depuis votre téléphone. Étude d'implantation, mise en service et suivi, du premier conseil à la maintenance.",
    side: "left",
    image: "/images/cctv.jpg",
    alt: "Caméra de vidéosurveillance (visualisation)",
    icon: "cctv",
  },
  {
    key: "ville",
    num: "06",
    label: "Yaoundé",
    title: "Une entreprise d'ici, pour ici",
    text: "Basée à Yaoundé, DovSofTech travaille au plus près de ses clients : particuliers, commerces, écoles et PME de la capitale et de sa région.",
    side: "right",
    image: "/images/yaounde.jpg",
    alt: "Vue de Yaoundé (visualisation)",
    icon: "map-pin",
  },
];

const sceneVh = [0.9, 1, 1, 1, 1, 1.35]; // en écrans

function SceneLayer({
  i,
  progress,
  total,
  scene,
  reduced,
}: {
  i: number;
  progress: MotionValue<number>;
  total: number;
  scene: Scene;
  reduced: boolean;
}) {
  // Fenêtre d'activité de la scène sur [start, end] du voyage.
  const start = i / total;
  const end = (i + 1) / total;
  const fade = 1 / (total * 3);

  const opacity = useTransform(
    progress,
    [start - fade, start + fade, end - fade, end + fade],
    [0, 1, 1, 0]
  );
  const scale = useTransform(progress, [start, end], [1.12, 1.02]);
  const y = useTransform(progress, [start, end], ["-3%", "3%"]);

  if (reduced && i > 0) return null;

  return (
    <motion.div
      className="absolute inset-0"
      style={{ opacity: reduced ? 1 : opacity }}
      aria-hidden={i > 0}
    >
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { scale, y }}
      >
        <Image
          src={scene.image}
          alt={i === 0 ? scene.alt : ""}
          fill
          priority={i === 0}
          loading={i === 0 ? undefined : "lazy"}
          sizes="100vw"
          className="object-cover"
          style={i === 0 ? { objectPosition: "center 40%" } : undefined}
        />
      </motion.div>
      {/* Teinte bleu nuit pour la lisibilité des panneaux */}
      <div className="absolute inset-0 bg-gradient-to-b from-night/80 via-night/55 to-night/85" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 20% 20%, rgb(15 157 88 / 0.18), transparent 55%)",
        }}
      />
    </motion.div>
  );
}

function ScenePanel({ scene, i }: { scene: Scene; i: number }) {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.div
      className={`flex h-[100svh] items-center px-4 sm:px-10 ${
        scene.side === "right" ? "justify-end" : "justify-start"
      }`}
      initial={
        reduced
          ? { opacity: 0 }
          : { opacity: 0, clipPath: "inset(0 100% 0 0)" }
      }
      whileInView={
        reduced ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0% 0 0)" }
      }
      viewport={{ once: false, amount: 0.5 }}
      transition={{ duration: reduced ? 0.2 : 0.45, ease: "easeOut" }}
    >
      <article className="scene-panel" data-side={scene.side}>
        <p className="flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">
          <span
            className="-webkit-text-stroke"
            style={{ WebkitTextStroke: "1px #4ade9a", color: "transparent" }}
          >
            {scene.num}
          </span>
          {scene.label}
        </p>
        <h2 className="mt-3 flex items-center gap-3 font-heading text-2xl font-bold text-white">
          <Icon name={scene.icon} className="h-6 w-6 shrink-0 text-primary-light" />
          {scene.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-200">
          {scene.text}
        </p>
        {i === SCENES.length - 1 && (
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/services" className="btn-primary !py-2 !px-4">
              Découvrir nos services
            </Link>
            <a
              href={whatsappLink("Bonjour DovSofTech, j'aimerais un devis.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp !py-2 !px-4"
            >
              <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        )}
      </article>
    </motion.div>
  );
}

export default function ImmersiveJourney() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Titre d'ouverture : s'efface quand le voyage commence.
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], ["0%", "-40%"]);
  const fogOpacity = useTransform(scrollYProgress, [0.88, 0.99], [0, 1]);

  const totalVh = sceneVh.reduce((a, b) => a + b, 0);
  const totalScreens = reduced ? 0 : SCENES.length;

  return (
    <section
      ref={ref}
      data-immersive
      aria-label="Voyage immersif : l'univers numérique de DovSofTech"
      className="relative bg-night"
      style={{
        height: reduced ? "auto" : `calc(${totalVh * 100}svh + 0px)`,
      }}
    >
      {/* Scène collante */}
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {SCENES.map((s, i) => (
          <SceneLayer
            key={s.key}
            i={i}
            scene={s}
            progress={scrollYProgress}
            total={totalScreens || 1}
            reduced={reduced}
          />
        ))}

        {/* Titre d'ouverture, par-dessus la première scène */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center"
          style={reduced ? undefined : { opacity: heroOpacity, y: heroY }}
        >
          <p className="flex items-center gap-2 rounded-full border border-primary/40 bg-night/60 px-4 py-1.5 font-heading text-xs font-semibold uppercase tracking-wider text-primary-light backdrop-blur">
            <Icon name="map-pin" className="h-4 w-4" /> Yaoundé, Cameroun
          </p>
          <h1 className="scene-hero mt-6 max-w-3xl font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Plongez dans{" "}
            <span className="bg-gradient-to-r from-primary-light to-gold bg-clip-text text-transparent">
              l'univers DovSofTech
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Défiler, c'est voyager : du circuit imprimé à la ville connectée,
            découvrez comment nous équipons, relions, développons et protégeons
            votre monde numérique.
          </p>
          {reduced && (
            <div className="pointer-events-auto mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Demander un devis
              </Link>
              <a
                href={whatsappLink("Bonjour DovSofTech,")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
              </a>
            </div>
          )}
        </motion.div>

        {/* Indicateur de progression (écrans larges) */}
        {!reduced && (
          <div
            className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2 md:flex"
            aria-hidden="true"
          >
            {SCENES.map((s, i) => (
              <ProgressDot
                key={s.key}
                progress={scrollYProgress}
                index={i}
                label={s.label}
              />
            ))}
          </div>
        )}

        {/* Brume de sortie : le voyage se fond dans la page */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-30 bg-slate-50 dark:bg-night-dark"
          style={{ opacity: reduced ? 0 : fogOpacity }}
          aria-hidden="true"
        />
      </div>

      {/* Panneaux : le texte défile avec la page */}
      {!reduced && (
        <div className="relative z-10">
          {SCENES.map((s, i) => (
            <div key={s.key} style={{ height: `${sceneVh[i] * 100}svh` }}>
              <ScenePanel scene={s} i={i} />
            </div>
          ))}
        </div>
      )}

      {/* Repli statique (réduction d'animations) : panneaux simples */}
      {reduced && (
        <div className="relative z-10 grid gap-6 px-4 py-20 sm:grid-cols-2">
          {SCENES.map((s) => (
            <article key={s.key} className="card p-6">
              <p className="flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-widest text-primary dark:text-primary-light">
                <Icon
                  name={s.icon}
                  className="h-5 w-5"
                />
                {s.num} · {s.label}
              </p>
              <h2 className="mt-2 font-heading text-lg font-bold text-night dark:text-white">
                {s.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {s.text}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* Badge Visualisation (tout visuel non réel) */}
      <span className="absolute left-4 top-4 z-20 rounded-full bg-night/70 px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-widest text-slate-300 backdrop-blur">
        Visualisation
      </span>
    </section>
  );
}

function ProgressDot({
  progress,
  index,
  label,
}: {
  progress: MotionValue<number>;
  index: number;
  label: string;
}) {
  const total = SCENES.length;
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(
    progress,
    [start - 0.05, start + 0.04, end, end + 0.05],
    [0.25, 1, 1, 0.25]
  );
  const scale = useTransform(
    progress,
    [start, start + 0.04],
    [1, 1.6]
  );
  return (
    <motion.div
      style={{ opacity, scale }}
      className="flex items-center justify-end gap-2"
    >
      <span className="font-heading text-[10px] uppercase tracking-widest text-slate-300">
        {label}
      </span>
      <span className="h-2 w-2 rounded-full bg-primary-light" />
    </motion.div>
  );
}
