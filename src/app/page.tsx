import Link from "next/link";
import ImmersiveHero from "@/components/immersive/ImmersiveHero";
import SectionTitle from "@/components/SectionTitle";
import CTASection from "@/components/CTASection";
import FaqAccordion from "@/components/FaqAccordion";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { services, strengths, method } from "@/lib/data";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

export const metadata = pageMetadata({
  title: {
    absolute: "DovSofTech — Développement web, réseaux et maintenance à Yaoundé",
  },
  socialTitle: "DovSofTech — Entreprise informatique à Yaoundé",
  description:
    "Développement web et mobile, maintenance, réseaux, vidéosurveillance, formation et vente de matériel. Contactez DovSofTech à Yaoundé, Cameroun.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <ImmersiveHero />

      {/* Services */}
      <section className="bg-white py-20 sm:py-28 dark:bg-night-dark">
        <div className="container-page">
          <SectionTitle
            eyebrow="Nos services"
            title="Six domaines, un seul interlocuteur"
            text="Du site web à la caméra de surveillance, une équipe locale prend en charge l'ensemble de vos besoins informatiques."
          />
          <ul className="mt-14 grid border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-white/10">
            {services.map((s, i) => (
              <li
                key={s.slug}
                className="border-b border-slate-200 py-8 sm:px-6 sm:odd:pl-0 lg:px-8 lg:odd:px-8 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 dark:border-white/10"
              >
                <p className="font-heading text-xs font-semibold tracking-widest text-primary dark:text-primary-light">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-heading text-lg font-semibold text-night dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {s.short}
                </p>
                <Link
                  href={`/services/${s.slug}`}
                  className="mt-4 inline-flex items-center gap-1 font-heading text-sm font-semibold text-primary transition-all duration-200 hover:gap-2 dark:text-primary-light"
                >
                  En savoir plus <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Points forts */}
      <section className="bg-slate-50 py-20 sm:py-28 dark:bg-night">
        <div className="container-page">
          <SectionTitle eyebrow="Pourquoi nous choisir" title="Ce que vous pouvez attendre de nous" />
          <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((st) => (
              <li key={st.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary dark:text-primary-light">
                  <Icon name={st.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold text-night dark:text-white">
                  {st.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {st.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Méthode */}
      <section className="bg-white py-20 sm:py-28 dark:bg-night-dark">
        <div className="container-page">
          <SectionTitle
            eyebrow="Notre méthode"
            title="Quatre étapes, sans surprise"
            text="Un processus simple et transparent, du premier échange jusqu'au suivi après livraison."
          />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((m) => (
              <li key={m.step} className="border-t-2 border-primary pt-5 dark:border-primary-light">
                <p className="font-heading text-sm font-bold text-primary dark:text-primary-light">
                  {m.step}
                </p>
                <h3 className="mt-2 font-heading text-base font-semibold text-night dark:text-white">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {m.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20 sm:py-28 dark:bg-night">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="FAQ"
            title="Questions fréquentes"
            text="Les réponses aux questions que l'on nous pose le plus souvent."
          />
          <div className="mt-12">
            <FaqAccordion />
          </div>
          <p className="mt-10 text-center text-sm text-slate-600 dark:text-slate-400">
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
        </div>
      </section>

      <CTASection />
    </>
  );
}
