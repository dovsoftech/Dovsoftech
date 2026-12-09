"use client";

import { useState } from "react";
import Image from "next/image";
import { projects, categories, type Project } from "@/lib/data";

type CategoryKey = (typeof categories)[number]["key"];

export default function ProjectGrid() {
  const [filter, setFilter] = useState<CategoryKey>("tous");

  const visible: Project[] =
    filter === "tous"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrer les réalisations par catégorie"
      >
        {categories.map((c) => {
          const active = filter === c.key;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c.key)}
              className={`rounded-full px-4 py-2 font-heading text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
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
        {visible.map((p) => (
          <article key={p.title} className="card h-full overflow-hidden">
            {p.image && (
              <div className="relative h-44 w-full">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-6">
              <h3 className="font-heading text-base font-semibold text-night dark:text-white">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {p.summary}
              </p>
              {p.tags && p.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary-dark dark:text-primary-light"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
