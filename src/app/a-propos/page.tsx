import SectionTitle from "@/components/SectionTitle";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import { values } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "À propos",
  socialTitle: "À propos | DovSofTech",
  description:
    "DovSofTech, entreprise informatique basée à Yaoundé : notre mission et nos valeurs.",
  path: "/a-propos",
});

export default function AProposPage() {
  return (
    <>
      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            as={1}
            eyebrow="À propos"
            title="Notre mission"
            text="DovSofTech est née d'une conviction : chaque particulier et chaque entreprise mérite un accès simple et fiable aux technologies."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="card p-8">
            <h2 className="font-heading text-xl font-bold text-night dark:text-white">
              Qui sommes-nous ?
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <p>
                DovSofTech est une entreprise informatique basée à Yaoundé, au
                Cameroun. Nous accompagnons particuliers, commerces et
                entreprises dans leurs besoins numériques : création de sites
                web et d'applications, maintenance d'équipements, installation
                de réseaux et de vidéosurveillance, formation et fourniture de
                matériel.
              </p>
              <p>
                Notre ambition : rendre la technologie utile, accessible et
                durable pour tous.
              </p>
            </div>
          </div>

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
        </div>
      </section>

      <CTASection />
    </>
  );
}
