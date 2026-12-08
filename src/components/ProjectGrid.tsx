"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import TiltCard from "./TiltCard";
import Icon from "./Icon";
import { projects, categories, type Project } from "@/lib/data";

type CategoryKey = (typeof categories)[number]["key"];

export default function ProjectGrid() {
  const [filter, setFilter] = useState<CategoryKey>("tous");
  const reduced = useReducedMotion();

  const visible: Project[] =
    filter === "tous"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filtrer les réalisations par catégorie"
      >
        {categories.map((c) => {
          const active = filter === c.key;
          return (
            <button
              key={c.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(c.key)}
              className={`rounded-full px-4 py-2 font-heading text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? "bg-primary text-white shadow-card hover:bg-primary-dark"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.title}
              layout
              initial={reduced ? {} : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? {} : { opacity: 0, scale: 0.95 }}
              transition={{ duration: reduced ? 0 : 0.35, ease: "easeOut" }}
            >
              <TiltCard className="h-full">
                <article className="card h-full overflow-hidden">
                  {/* Emplacement image — à compléter avec vos visuels réels */}
                  <div
                    className="flex h-40 items-center justify-center border-b border-dashed border-slate-300 bg-slate-100 text-xs text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-500"
                    aria-hidden="true"
                  >
                    Image du projet — à compléter
                  </div>
                  <div className="p-6">
                    <span className="rounded-full bg-gold/15 px-3 py-1 font-heading text-[11px] font-semibold uppercase tracking-wider text-[#8a6b12] dark:text-gold">
                      À compléter
                    </span>
                    <h3 className="mt-3 font-heading text-base font-semibold text-night dark:text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {p.summary}
                    </p>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <p className="mt-8 flex items-start gap-2 rounded-xl border border-dashed border-gold/60 bg-gold/10 p-4 text-sm text-slate-700 dark:text-slate-300">
        <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6b12] dark:text-gold" />
        <span>Les réalisations présentées ci-dessus sont des emplacements
        réservés. Ajoutez vos projets réels dans le fichier{" "}
        <code className="rounded bg-slate-200/70 px-1 dark:bg-white/10">
          src/lib/data.ts
        </code>{" "}
        (tableau <code>projects</code>) pour les afficher sur le site.</span>
      </p>
    </div>
  );
}
