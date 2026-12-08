import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import SectionTitle from "@/components/SectionTitle";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import { values, teamSlots } from "@/lib/data";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "DovSofTech, entreprise informatique basée à Yaoundé : notre mission, nos valeurs et notre équipe.",
};

export default function AProposPage() {
  return (
    <>
      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            eyebrow="À propos"
            title="Notre mission"
            text="DovSofTech est née d'une conviction : chaque particulier et chaque entreprise mérite un accès simple et fiable aux technologies."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="card p-8">
              <h2 className="font-heading text-xl font-bold text-night dark:text-white">
                Qui sommes-nous ?
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <p>
                  DovSofTech est une entreprise informatique basée à Yaoundé,
                  au Cameroun. Nous accompagnons particuliers, commerces et
                  entreprises dans leurs besoins numériques : création de sites
                  web et d'applications, maintenance d'équipements,
                  installation de réseaux et de vidéosurveillance, formation
                  et fourniture de matériel.
                </p>
                <p>
                  Notre ambition : rendre la technologie utile, accessible et
                  durable pour tous.
                </p>
                {/* TODO: compléter l'historique de l'entreprise
                (année de création, parcours, etc.). */}
                <p className="flex items-start gap-2 rounded-xl border border-dashed border-gold/60 bg-gold/10 p-3 text-slate-700 dark:text-slate-300">
                  <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6b12] dark:text-gold" />
                  <span>Emplacement « à compléter » : historique et détails de
                  l'entreprise (année de création, parcours…).</span>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-8">
              <h2 className="font-heading text-xl font-bold text-night dark:text-white">
                Nos valeurs
              </h2>
              <ul className="mt-4 space-y-4">
                {values.map((v) => (
                  <li key={v.title} className="flex items-start gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-light"
                      aria-hidden="true"
                    >
                      <Icon name={v.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-night dark:text-white">
                        {v.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {v.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="Équipe"
            title="Les visages de DovSofTech"
            text="Aucun membre d'équipe n'est inventé ici : chaque fiche est un emplacement à compléter avec une vraie personne."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamSlots.map((member, i) => (
              <Reveal key={member.role} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <article className="card h-full p-6 text-center">
                    <div
                      className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-slate-300 bg-slate-100 text-slate-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-500"
                      aria-hidden="true"
                    >
                      <Icon name="camera" className="h-8 w-8" />
                    </div>
                    <h3 className="mt-4 font-heading text-base font-semibold text-night dark:text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {member.role}
                    </p>
                    <p className="mt-3 rounded-full bg-gold/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8a6b12] dark:text-gold">
                      À compléter
                    </p>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
