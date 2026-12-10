import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import ServiceVisual from "@/components/ServiceVisual";
import { getServices, serviceMeta } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localePath, locales } from "@/lib/i18n/config";
import { getLang } from "@/lib/i18n/params";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

type Params = { lang: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return locales.flatMap((lang) => serviceMeta.map((m) => ({ lang, slug: m.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const lang = await getLang(params);
  const { slug } = await params;
  const dict = getDictionary(lang);
  const service = getServices(dict).find((s) => s.slug === slug);
  if (!service) return {};
  const title = dict.services.detail.titleTpl.replace("{title}", service.title);
  return pageMetadata({
    lang,
    title,
    socialTitle: `${title} | DovSofTech`,
    description: service.description,
    path: `/services/${service.slug}`,
    ogAlt: dict.site.ogAlt,
  });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const lang = await getLang(params);
  const { slug } = await params;
  const dict = getDictionary(lang);
  const d = dict.services.detail;
  const services = getServices(dict);
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const to = (path: string) => localePath(lang, path);

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd(lang, service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.common.home, path: to("/") },
          { name: dict.nav.services, path: to("/services") },
          { name: service.title, path: to(`/services/${service.slug}`) },
        ])}
      />

      <PageHero
        eyebrow={d.eyebrow}
        title={service.title}
        text={service.description}
        crumbsLabel={dict.common.breadcrumb}
        crumbs={[
          { label: dict.common.home, href: to("/") },
          { label: dict.nav.services, href: to("/services") },
          { label: service.title },
        ]}
        visual={<ServiceVisual slug={service.slug} alt={service.title} priority sizes="(min-width: 1024px) 50vw, 100vw" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={to("/contact")} className="btn-primary">
            {dict.common.quote}
          </Link>
          <a
            href={whatsappLink(dict.whatsapp.service.replace("{service}", service.title))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Icon name="whatsapp" className="h-5 w-5" /> {dict.common.whatsapp}
          </a>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page">
          <Reveal>
            <SectionTitle eyebrow={d.includesEyebrow} title={d.includesTitle} />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.items.map((item, i) => (
              <li key={item}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 p-5 dark:border-white/10">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary dark:text-primary-light">
                      <Icon name="check-circle" className="h-5 w-5" />
                    </span>
                    <span className="pt-1 text-sm font-medium text-night dark:text-white">{item}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24 dark:bg-night">
        <div className="container-page">
          <Reveal>
            <SectionTitle eyebrow={d.stepsEyebrow} title={d.stepsTitle} />
          </Reveal>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {dict.services.steps.map((st, i) => (
              <li key={st.title}>
                <Reveal delay={i * 90}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-heading text-base font-semibold text-night dark:text-white">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {st.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 dark:bg-night-dark">
        <div className="container-page">
          <h2 className="font-heading text-xl font-bold text-night dark:text-white">
            {d.others}
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={to(`/services/${s.slug}`)}
                  className="flex h-full items-center gap-3 rounded-xl border border-slate-200 p-4 font-heading text-sm font-semibold text-night transition-colors hover:border-primary/50 hover:text-primary dark:border-white/10 dark:text-white dark:hover:text-primary-light"
                >
                  <Icon name={s.icon} className="h-5 w-5 shrink-0 text-primary dark:text-primary-light" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection lang={lang} />
    </>
  );
}
