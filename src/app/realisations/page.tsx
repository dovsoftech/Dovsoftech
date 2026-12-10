import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import CTASection from "@/components/CTASection";
import { hasProjects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

// Tant qu'aucun projet réel n'est renseigné (src/lib/data.ts), la page n'est pas indexée.
export const metadata = pageMetadata({
  title: "Réalisations",
  socialTitle: "Réalisations | DovSofTech",
  description:
    "Les réalisations de DovSofTech : projets web, applications mobiles, réseaux et installations de vidéosurveillance.",
  path: "/realisations",
  index: hasProjects,
});

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Nos travaux"
        text={
          hasProjects
            ? "Une sélection de nos interventions et projets. Filtrez par domaine pour explorer."
            : "Nos premières réalisations seront présentées ici prochainement."
        }
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Réalisations" }]}
      />

      <section className="py-16">
        <div className="container-page">
          {hasProjects ? (
            <ProjectGrid />
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              En attendant, décrivez-nous votre besoin :{" "}
              <Link
                href="/contact"
                className="font-semibold text-primary underline-offset-4 hover:underline dark:text-primary-light"
              >
                demander un devis gratuit
              </Link>
              .
            </p>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
