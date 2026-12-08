import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import TiltCard from "@/components/TiltCard";
import CTASection from "@/components/CTASection";
import ServiceMarquee from "@/components/ServiceMarquee";
import FaqAccordion from "@/components/FaqAccordion";
import ImmersiveJourney from "@/components/ImmersiveJourney";
import Icon from "@/components/Icon";
import {
  services,
  strengths,
  method,
  audiences,
  engagements,
  zones,
} from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "DovSofTech — Entreprise informatique à Yaoundé",
  description:
    "Développement web et mobile, maintenance, réseaux, vidéosurveillance, formation et vente de matériel. Contactez DovSofTech à Yaoundé, Cameroun.",
};

export default function HomePage() {
  return (
    <>
      {/* Ouverture immersive : voyage au défilement dans l'univers DovSofTech */}
      <ImmersiveJourney />

      {/* Bandeau défilant des domaines */}
      <ServiceMarquee />

      {/* Aperçu des services */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="Nos services"
            title="Des solutions informatiques complètes"
            text="Six pôles d'expertise pour couvrir l'ensemble de vos besoins numériques, du site web à la caméra de surveillance."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <article className="card h-full p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-light">
                      <Icon name={s.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-night dark:text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {s.short}
                    </p>
                    <Link
                      href={`/services#${s.slug}`}
                      className="mt-4 inline-flex items-center gap-1 font-heading text-sm font-semibold text-primary transition-transform duration-200 hover:gap-2 dark:text-primary-light"
                    >
                      En savoir plus <Icon name="arrow" className="h-4 w-4" />
                    </Link>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pour qui ? */}
      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="Pour qui ?"
            title="Des clients de tous profils"
            text="Chaque profil a ses besoins : voici comment nous adaptons nos prestations."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <div className="card h-full p-6 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-[#8a6b12] dark:text-gold">
                      <Icon name={a.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-3 font-heading text-base font-semibold text-night dark:text-white">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {a.text}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="Pourquoi nous choisir"
            title="Nos points forts"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((st, i) => (
              <Reveal key={st.title} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <div className="card h-full p-6 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-light">
                      <Icon name={st.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-3 font-heading text-base font-semibold text-night dark:text-white">
                      {st.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {st.text}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Méthode de travail */}
      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            eyebrow="Notre méthode"
            title="Comment nous travaillons"
            text="Un processus simple et transparent, du premier échange jusqu'au suivi après livraison."
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((m, i) => (
              <Reveal key={m.step} delay={i * 0.08}>
                <li className="card relative h-full p-6 pt-8">
                  <span
                    aria-hidden="true"
                    className="absolute -top-4 left-6 rounded-xl bg-gold px-3 py-1 font-heading text-sm font-bold text-night shadow-card"
                  >
                    {m.step}
                  </span>
                  <h3 className="font-heading text-base font-semibold text-night dark:text-white">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {m.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Engagements */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            eyebrow="Nos engagements"
            title="Ce à quoi vous pouvez vous attendre"
            text="Des promesses simples, tenues à chaque prestation."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {engagements.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08}>
                <div className="flex h-full flex-col gap-2 rounded-2xl border-l-4 border-primary bg-primary/5 p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon name={e.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-sm font-semibold text-night dark:text-white">
                    {e.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {e.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Zones d'intervention */}
      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="Zone d'intervention"
            title="Où nous trouver"
            text="Une entreprise locale, au plus près de ses clients."
          />
          <Reveal className="mt-10">
            <ul className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              {zones.map((z) => (
                <li
                  key={z}
                  className="flex items-center gap-2 rounded-full border border-primary/30 bg-white px-4 py-2 text-sm font-medium text-night shadow-card dark:bg-white/5 dark:text-slate-200"
                >
                  <Icon name="map-pin" className="h-4 w-4 text-primary" />
                  {z}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Adresse précise : {site.city} — contactez-nous pour convenir d'un
              rendez-vous.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="FAQ"
            title="Questions fréquentes"
            text="Les réponses aux questions que l'on nous pose le plus souvent."
          />
          <Reveal className="mt-12">
            <FaqAccordion />
          </Reveal>
          <Reveal className="mt-10 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Une autre question ?{" "}
              <a
                href={whatsappLink("Bonjour DovSofTech, j'ai une question :")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline-offset-4 hover:underline dark:text-primary-light"
              >
                Posez-la sur WhatsApp
              </a>{" "}
              ou{" "}
              <Link
                href="/contact"
                className="font-semibold text-primary underline-offset-4 hover:underline dark:text-primary-light"
              >
                via le formulaire
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
