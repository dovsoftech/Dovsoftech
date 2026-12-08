import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import CTASection from "@/components/CTASection";
import SectionTitle from "@/components/SectionTitle";
import Icon from "@/components/Icon";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Développement web et mobile, maintenance et dépannage, réseaux, vidéosurveillance, formation et vente de matériel informatique à Yaoundé.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            eyebrow="Services"
            title="Tout l'informatique, un seul partenaire"
            text="Des prestations adaptées aux particuliers, aux commerces et aux entreprises de la région de Yaoundé."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-page space-y-14">
          {services.map((s) => (
            <Reveal key={s.slug} delay={0.05}>
              <article
                id={s.slug}
                className="card scroll-mt-24 p-6 sm:p-10"
              >
                <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
                  <div className="flex-1">
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-card dark:text-primary-light"
                      aria-hidden="true"
                    >
                      <Icon name={s.icon} className="h-7 w-7" />
                    </span>
                    <h2 className="mt-4 font-heading text-xl font-bold text-night sm:text-2xl dark:text-white">
                      {s.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {s.description}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {s.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <Icon
                            name="check-circle"
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-primary-light"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex shrink-0 flex-col gap-3 lg:w-56">
                    <Link href="/contact" className="btn-primary">
                      Demander un devis
                    </Link>
                    <a
                      href={`mailto:dovsoftech@gmail.com?subject=${encodeURIComponent(
                        `Demande — ${s.title}`
                      )}`}
                      className="btn-outline"
                    >
                      <Icon name="mail" className="h-4 w-4" /> Par e-mail
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
