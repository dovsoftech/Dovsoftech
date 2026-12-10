import Link from "next/link";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceVisual from "@/components/ServiceVisual";
import { getServices } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import { getLang, type LangParams } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  const l = dict.services.list;
  return pageMetadata({
    lang,
    title: l.title,
    socialTitle: l.socialTitle,
    description: l.description,
    path: "/services",
    ogAlt: dict.site.ogAlt,
  });
}

export default async function ServicesPage({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  const l = dict.services.list;
  const services = getServices(dict);
  const to = (path: string) => localePath(lang, path);

  return (
    <>
      <PageHero
        eyebrow={l.eyebrow}
        title={l.heroTitle}
        text={l.heroText}
        crumbsLabel={dict.common.breadcrumb}
        crumbs={[{ label: dict.common.home, href: to("/") }, { label: dict.nav.services }]}
      />

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page space-y-20 sm:space-y-28">
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={s.slug}>
                <article
                  id={s.slug}
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
                >
                  <div
                    className={`relative aspect-[8/5] overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 ${
                      flip ? "lg:order-2" : ""
                    }`}
                  >
                    <ServiceVisual slug={s.slug} alt={s.title} />
                  </div>
                  <div>
                    <p className="flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary-light">
                      <Icon name={s.icon} className="h-4 w-4" />
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-night sm:text-3xl dark:text-white">
                      {s.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {s.description}
                    </p>
                    <ul className="mt-5 grid gap-2 text-sm text-slate-700 dark:text-slate-300">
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
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link href={to(`/services/${s.slug}`)} className="btn-outline !py-2.5 !px-5">
                        {dict.common.seeDetail}
                      </Link>
                      <Link href={to("/contact")} className="btn-primary !py-2.5 !px-5">
                        {dict.common.quote}
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CTASection lang={lang} />
    </>
  );
}
