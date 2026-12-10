import Link from "next/link";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceVisual from "@/components/ServiceVisual";
import { formatDate, sortedPosts } from "@/lib/blog";
import { getServices } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import { getLang, type LangParams } from "@/lib/i18n/params";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  return pageMetadata({
    lang,
    title: dict.blog.meta.title,
    socialTitle: dict.blog.meta.socialTitle,
    description: dict.blog.meta.description,
    path: "/blog",
    ogAlt: dict.site.ogAlt,
  });
}

export default async function BlogPage({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  const b = dict.blog;
  const services = getServices(dict);
  const to = (path: string) => localePath(lang, path);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.common.home, path: to("/") },
          { name: dict.nav.blog, path: to("/blog") },
        ])}
      />
      <PageHero
        eyebrow={b.eyebrow}
        title={b.heroTitle}
        text={b.heroText}
        image="/images/visuals/city-b.jpg"
        crumbsLabel={dict.common.breadcrumb}
        crumbs={[{ label: dict.common.home, href: to("/") }, { label: dict.nav.blog }]}
      />

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sortedPosts.map((post, i) => {
              const t = post.text[lang];
              const service = services.find((s) => s.slug === post.service);
              return (
                <li key={post.slug}>
                  <Reveal delay={(i % 3) * 80} className="h-full">
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 dark:border-white/10 dark:hover:border-primary-light/50">
                      <div className="relative aspect-[8/5] overflow-hidden border-b border-slate-200 dark:border-white/10">
                        <ServiceVisual slug={post.service} alt="" />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        {service && (
                          <p className="font-heading text-xs font-semibold uppercase tracking-wider text-primary dark:text-primary-light">
                            {service.title}
                          </p>
                        )}
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
                          <span aria-hidden="true"> · </span>
                          {post.readMinutes} {dict.common.minutes}
                        </p>
                        <h2 className="mt-3 font-heading text-lg font-semibold leading-snug text-night dark:text-white">
                          <Link
                            href={to(`/blog/${post.slug}`)}
                            className="after:absolute after:inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                          >
                            {t.title}
                          </Link>
                        </h2>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {t.excerpt}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1 font-heading text-sm font-semibold text-primary transition-all duration-200 group-hover:gap-2 dark:text-primary-light">
                          {dict.common.readMore} →
                        </span>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTASection lang={lang} title={b.ctaTitle} text={b.ctaText} />
    </>
  );
}
