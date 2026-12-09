import Link from "next/link";
import CTASection from "@/components/CTASection";
import SectionTitle from "@/components/SectionTitle";
import Icon from "@/components/Icon";
import { services } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services informatiques à Yaoundé",
  socialTitle: "Services informatiques à Yaoundé | DovSofTech",
  description:
    "Développement web et mobile, maintenance et dépannage, réseaux, vidéosurveillance, formation et vente de matériel informatique à Yaoundé.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            as={1}
            eyebrow="Services"
            title="Tout l'informatique, un seul partenaire"
            text="Des prestations adaptées aux particuliers, aux commerces et aux entreprises de la région de Yaoundé."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} className="card flex h-full flex-col p-6 sm:p-8">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-light"
                aria-hidden="true"
              >
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-heading text-xl font-bold text-night dark:text-white">
                <Link
                  href={`/services/${s.slug}`}
                  className="hover:text-primary dark:hover:text-primary-light"
                >
                  {s.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {s.description}
              </p>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700 dark:text-slate-300">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Icon
                      name="check-circle"
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-primary-light"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 pt-2">
                <Link href={`/services/${s.slug}`} className="btn-outline !py-2 !px-4">
                  Voir le détail
                </Link>
                <Link href="/contact" className="btn-primary !py-2 !px-4">
                  Demander un devis
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
