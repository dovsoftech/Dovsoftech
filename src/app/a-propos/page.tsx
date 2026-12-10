import Image from "next/image";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { strengths, values } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "À propos",
  socialTitle: "À propos | DovSofTech",
  description:
    "DovSofTech, entreprise informatique basée à Yaoundé : notre mission, nos valeurs et notre façon de travailler.",
  path: "/a-propos",
});

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Rendre la technologie utile et accessible"
        text="DovSofTech est née d'une conviction : chaque particulier et chaque entreprise mérite un accès simple et fiable aux technologies."
        image="/images/visuals/city-b.jpg"
        crumbs={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
      />

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrow="Qui sommes-nous ?" title="Une entreprise informatique de Yaoundé" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                DovSofTech accompagne particuliers, commerces, écoles et entreprises dans leurs
                besoins numériques : création de sites web et d'applications, maintenance
                d'équipements, installation de réseaux et de vidéosurveillance, formation et
                fourniture de matériel.
              </p>
              <p>
                Notre ambition : rendre la technologie utile, accessible et durable pour tous, avec
                un interlocuteur unique du premier échange jusqu'au suivi.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[8/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/visuals/city-a.jpg"
                alt="Visualisation d'une ville numérique, de nuit"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <p className="absolute left-3 top-3 rounded border border-white/25 bg-black/30 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-white/80">
                Visualisation
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24 dark:bg-night">
        <div className="container-page">
          <Reveal>
            <SectionTitle eyebrow="Nos valeurs" title="Ce qui guide notre travail" />
          </Reveal>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 70}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-light">
                    <Icon name={v.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-semibold text-night dark:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {v.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page">
          <Reveal>
            <SectionTitle eyebrow="Nos engagements" title="Ce que vous pouvez attendre de nous" />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {strengths.map((st, i) => (
              <li key={st.title}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 p-5 dark:border-white/10">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:text-primary-light">
                      <Icon name={st.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-heading text-base font-semibold text-night dark:text-white">
                        {st.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {st.text}
                      </span>
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
