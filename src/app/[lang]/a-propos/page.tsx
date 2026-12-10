import Image from "next/image";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { getDictionary } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import { getLang, type LangParams } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  return pageMetadata({
    lang,
    title: dict.about.meta.title,
    socialTitle: dict.about.meta.socialTitle,
    description: dict.about.meta.description,
    path: "/a-propos",
    ogAlt: dict.site.ogAlt,
  });
}

export default async function AProposPage({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  const a = dict.about;

  return (
    <>
      <PageHero
        eyebrow={a.eyebrow}
        title={a.heroTitle}
        text={a.heroText}
        image="/images/visuals/city-b.jpg"
        crumbsLabel={dict.common.breadcrumb}
        crumbs={[{ label: dict.common.home, href: localePath(lang, "/") }, { label: dict.nav.about }]}
      />

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrow={a.who.eyebrow} title={a.who.title} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <p>{a.who.p1}</p>
              <p>{a.who.p2}</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[8/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/visuals/city-a.jpg"
                alt={a.who.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <p className="absolute left-3 top-3 rounded border border-white/25 bg-black/30 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-white/80">
                {dict.common.visual}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24 dark:bg-night">
        <div className="container-page">
          <Reveal>
            <SectionTitle eyebrow={a.values.eyebrow} title={a.values.title} />
          </Reveal>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.items.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 70}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:text-primary-light">
                    <Icon name={v.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-semibold text-night dark:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {v.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page">
          <Reveal>
            <SectionTitle eyebrow={a.commitments.eyebrow} title={a.commitments.title} />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {dict.strengths.map((st, i) => (
              <li key={st.title}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 p-5 dark:border-white/10">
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
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection lang={lang} />
    </>
  );
}
