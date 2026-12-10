import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ServiceVisual from "@/components/ServiceVisual";
import { formatDate, getPost, posts, sortedPosts } from "@/lib/blog";
import { getServices } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localePath, locales } from "@/lib/i18n/config";
import { getLang } from "@/lib/i18n/params";
import { blogPostJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Params = { lang: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return locales.flatMap((lang) => posts.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const lang = await getLang(params);
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const dict = getDictionary(lang);
  const t = post.text[lang];
  return pageMetadata({
    lang,
    title: t.title,
    socialTitle: `${t.title} | DovSofTech`,
    description: t.excerpt,
    path: `/blog/${post.slug}`,
    ogAlt: dict.site.ogAlt,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const lang = await getLang(params);
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const dict = getDictionary(lang);
  const b = dict.blog;
  const t = post.text[lang];
  const service = getServices(dict).find((s) => s.slug === post.service);
  const more = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const to = (path: string) => localePath(lang, path);

  return (
    <>
      <JsonLd data={blogPostJsonLd(lang, post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dict.common.home, path: to("/") },
          { name: dict.nav.blog, path: to("/blog") },
          { name: t.title, path: to(`/blog/${post.slug}`) },
        ])}
      />

      <PageHero
        eyebrow={`${b.eyebrow} · ${formatDate(post.date, lang)} · ${post.readMinutes} ${dict.common.minutes}`}
        title={t.title}
        text={t.excerpt}
        image="/images/visuals/city-b.jpg"
        crumbsLabel={dict.common.breadcrumb}
        crumbs={[
          { label: dict.common.home, href: to("/") },
          { label: dict.nav.blog, href: to("/blog") },
          { label: t.title },
        ]}
      />

      <section className="bg-white py-14 sm:py-20 dark:bg-night-dark">
        <div className="container-page">
          <article aria-label={b.articleAria} className="mx-auto max-w-2xl">
            {t.blocks.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={i}
                    className="mt-10 font-heading text-xl font-bold text-night first:mt-0 sm:text-2xl dark:text-white"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="mt-4 space-y-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Icon
                          name="check-circle"
                          className="mt-1 h-4 w-4 shrink-0 text-primary dark:text-primary-light"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="mt-4 text-base leading-[1.8] text-slate-700 first:mt-0 dark:text-slate-300">
                  {block.text}
                </p>
              );
            })}

            {service && (
              <aside className="mt-12 flex flex-col gap-5 rounded-2xl border border-slate-200 p-6 sm:flex-row sm:items-center dark:border-white/10">
                <div className="relative aspect-[8/5] w-full shrink-0 overflow-hidden rounded-xl sm:w-44">
                  <ServiceVisual slug={service.slug} alt="" sizes="176px" />
                </div>
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary-light">
                    {b.related}
                  </p>
                  <p className="mt-1 font-heading text-base font-semibold text-night dark:text-white">
                    {b.relatedText} « {service.title} »
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link href={to(`/services/${service.slug}`)} className="btn-outline !px-4 !py-2">
                      {dict.common.seeDetail}
                    </Link>
                    <Link href={to("/contact")} className="btn-primary !px-4 !py-2">
                      {dict.common.quote}
                    </Link>
                  </div>
                </div>
              </aside>
            )}

            <p className="mt-10">
              <Link
                href={to("/blog")}
                className="font-heading text-sm font-semibold text-primary underline-offset-4 hover:underline dark:text-primary-light"
              >
                ← {b.backToBlog}
              </Link>
            </p>
          </article>
        </div>
      </section>

      {more.length > 0 && (
        <section className="bg-slate-50 py-14 sm:py-20 dark:bg-night">
          <div className="container-page">
            <h2 className="font-heading text-xl font-bold text-night dark:text-white">{b.moreTitle}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={to(`/blog/${p.slug}`)}
                    className="block h-full rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-primary/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-primary-light/50"
                  >
                    <span className="block font-heading text-base font-semibold text-night dark:text-white">
                      {p.text[lang].title}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {p.text[lang].excerpt}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTASection lang={lang} title={b.ctaTitle} text={b.ctaText} />
    </>
  );
}
