import Link from "next/link";
import Hero from "@/components/Hero";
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
      <Hero />

      {/* Services */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="Nos services"
            title="Des solutions informatiques complètes"
            text="Six pôles d'expertise pour couvrir l'ensemble de vos besoins numériques, du site web à la caméra de surveillance."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.slug} className="card h-full p-6">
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
                  href={`/services/${s.slug}`}
                  className="mt-4 inline-flex items-center gap-1 font-heading text-sm font-semibold text-primary transition-all duration-200 hover:gap-2 dark:text-primary-light"
                >
                  En savoir plus <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="Pourquoi nous choisir"
            title="Nos points forts"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((st) => (
              <div key={st.title} className="card h-full p-6 text-center">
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
            ))}
          </div>
        </div>
      </section>

      {/* Méthode */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle
            eyebrow="Notre méthode"
            title="Comment nous travaillons"
            text="Un processus simple et transparent, du premier échange jusqu'au suivi après livraison."
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((m) => (
              <li key={m.step} className="card relative h-full p-6 pt-8">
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
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-night-dark/60">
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
