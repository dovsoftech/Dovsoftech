import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProjectGrid from "@/components/ProjectGrid";
import CTASection from "@/components/CTASection";
import { hasProjects } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import { getLang, type LangParams } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/seo";

// Tant qu'aucun projet réel n'est renseigné (src/lib/content.ts), la page n'est pas indexée.
export async function generateMetadata({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  return pageMetadata({
    lang,
    title: dict.projects.meta.title,
    socialTitle: dict.projects.meta.socialTitle,
    description: dict.projects.meta.description,
    path: "/realisations",
    ogAlt: dict.site.ogAlt,
    index: hasProjects,
  });
}

export default async function RealisationsPage({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  const p = dict.projects;

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.heroTitle}
        text={hasProjects ? p.heroTextFilled : p.heroTextEmpty}
        crumbsLabel={dict.common.breadcrumb}
        crumbs={[{ label: dict.common.home, href: localePath(lang, "/") }, { label: dict.nav.projects }]}
      />

      <section className="py-16">
        <div className="container-page">
          {hasProjects ? (
            <ProjectGrid lang={lang} labels={p.categories} filterAria={p.filterAria} />
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {p.emptyHelp}{" "}
              <Link
                href={localePath(lang, "/contact")}
                className="font-semibold text-primary underline-offset-4 hover:underline dark:text-primary-light"
              >
                {p.emptyLink}
              </Link>
              .
            </p>
          )}
        </div>
      </section>

      <CTASection lang={lang} />
    </>
  );
}
