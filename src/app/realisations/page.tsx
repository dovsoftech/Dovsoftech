import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ProjectGrid from "@/components/ProjectGrid";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Découvrez les réalisations de DovSofTech : projets web, applications mobiles, réseaux et installations de vidéosurveillance.",
};

export default function RealisationsPage() {
  return (
    <>
      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            eyebrow="Réalisations"
            title="Nos travaux"
            text="Une sélection de nos interventions et projets. Filtrez par domaine pour explorer."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <ProjectGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
