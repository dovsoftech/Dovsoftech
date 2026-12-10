import Link from "next/link";
import ImmersiveHero from "@/components/immersive/ImmersiveHero";
import CTASection from "@/components/CTASection";
import FaqAccordion from "@/components/FaqAccordion";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import ServiceVisual from "@/components/ServiceVisual";
import Image from "next/image";
import { getServices } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import { getLang, type LangParams } from "@/lib/i18n/params";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

export async function generateMetadata({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  return pageMetadata({
    lang,
    title: { absolute: dict.home.meta.title },
    socialTitle: dict.home.meta.socialTitle,
    description: dict.home.meta.description,
    path: "/",
    ogAlt: dict.site.ogAlt,
  });
}

export default async function HomePage({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  const h = dict.home;
  const services = getServices(dict);
  const to = (path: string) => localePath(lang, path);
  const titleOf = (slug: string) => services.find((s) => s.slug === slug)?.title ?? slug;

  return (
    <>
      <JsonLd data={faqJsonLd(h.faq.items)} />
      <ImmersiveHero
        lang={lang}
        copy={{
          aria: dict.hero.aria,
          scroll: dict.hero.scroll,
          visual: dict.common.visual,
          quote: dict.common.quote,
          whatsapp: dict.common.whatsapp,
          whatsappMessage: dict.whatsapp.quote,
          scenes: dict.hero.scenes,
        }}
      />

      {/* Réassurance : prolonge la fin de l'ouverture */}
      <section className="bg-[#071a33] pb-4 text-white">
        <div className="container-page">
          <ul className="grid gap-x-8 gap-y-6 border-y border-white/10 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {h.trust.map((t) => (
              <li key={t.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#4ade9a]/40 text-[#4ade9a]">
                  <Icon name={t.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-heading text-sm font-semibold">{t.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-300">{t.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#071a33] pb-28 pt-20 text-white sm:pt-24">
        <div className="container-page">
          <Reveal>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#4ade9a]">
              {h.services.eyebrow}
            </p>
            <h2 className="mt-2 max-w-2xl font-heading text-3xl font-bold sm:text-4xl">
              {h.services.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              {h.services.text}
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <Link
                    href={to(`/services/${s.slug}`)}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-[#4ade9a]/50 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ade9a]"
                  >
                    <div className="relative aspect-[8/5] overflow-hidden border-b border-white/10 transition-transform duration-500 [&>*]:transition-transform [&>*]:duration-500 group-hover:[&>*]:scale-[1.04]">
                      <ServiceVisual slug={s.slug} alt={s.title} />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-heading text-lg font-semibold">{s.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                        {s.short}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1 font-heading text-sm font-semibold text-[#4ade9a] transition-all duration-200 group-hover:gap-2">
                        {dict.common.discover} <Icon name="arrow" className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pour qui : transition douce du bleu nuit vers le clair */}
      <section className="relative bg-white py-20 sm:py-28 dark:bg-night-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#071a33] via-[#071a33]/40 to-transparent"
        />
        <div className="container-page relative">
          <Reveal>
            <SectionTitle
              eyebrow={h.audiences.eyebrow}
              title={h.audiences.title}
              text={h.audiences.text}
            />
          </Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {h.audiences.items.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 70} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 p-6 dark:border-white/10">
                    <h3 className="font-heading text-lg font-semibold text-night dark:text-white">
                      {a.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {a.text}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {a.services.map((slug) => (
                        <li key={slug}>
                          <Link
                            href={to(`/services/${slug}`)}
                            className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary-dark transition-colors hover:bg-primary/20 dark:text-primary-light"
                          >
                            {titleOf(slug)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Méthode */}
      <section className="bg-slate-50 py-20 sm:py-28 dark:bg-night">
        <div className="container-page">
          <Reveal>
            <SectionTitle
              eyebrow={h.method.eyebrow}
              title={h.method.title}
              text={h.method.text}
            />
          </Reveal>
          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-5 hidden border-t border-dashed border-primary/40 lg:block"
            />
            {h.method.steps.map((m, i) => (
              <li key={m.step} className="relative">
                <Reveal delay={i * 90}>
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-white ring-8 ring-slate-50 dark:ring-night">
                    {m.step}
                  </span>
                  <h3 className="mt-5 font-heading text-base font-semibold text-night dark:text-white">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {m.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Engagements, avec visuel */}
      <section className="bg-white py-20 sm:py-28 dark:bg-night-dark">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[8/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/visuals/city-b.jpg"
                alt={h.commitments.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <p className="absolute left-3 top-3 rounded border border-white/25 bg-black/30 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-white/80">
                {dict.common.visual}
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionTitle
              eyebrow={h.commitments.eyebrow}
              title={h.commitments.title}
            />
            <ul className="mt-8 space-y-6">
              {dict.strengths.map((st) => (
                <li key={st.title} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:text-primary-light">
                    <Icon name={st.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-heading text-base font-semibold text-night dark:text-white">
                      {st.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {st.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20 sm:py-28 dark:bg-night">
        <div className="container-page">
          <Reveal>
            <SectionTitle
              center
              eyebrow={h.faq.eyebrow}
              title={h.faq.title}
              text={h.faq.text}
            />
          </Reveal>
          <div className="mt-12">
            <FaqAccordion items={h.faq.items} />
          </div>
          <p className="mt-10 text-center text-sm text-slate-600 dark:text-slate-400">
            {h.faq.another}{" "}
            <a
              href={whatsappLink(dict.whatsapp.question)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline-offset-4 hover:underline dark:text-primary-light"
            >
              {h.faq.onWhatsapp}
            </a>{" "}
            {h.faq.or}{" "}
            <Link
              href={to("/contact")}
              className="font-semibold text-primary underline-offset-4 hover:underline dark:text-primary-light"
            >
              {h.faq.viaForm}
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection lang={lang} />
    </>
  );
}
