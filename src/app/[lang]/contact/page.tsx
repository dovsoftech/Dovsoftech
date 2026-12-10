import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { getServices } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import { getLang, type LangParams } from "@/lib/i18n/params";
import { pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export async function generateMetadata({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  return pageMetadata({
    lang,
    title: dict.contact.meta.title,
    socialTitle: dict.contact.meta.socialTitle,
    description: dict.contact.meta.description,
    path: "/contact",
    ogAlt: dict.site.ogAlt,
  });
}

export default async function ContactPage({ params }: LangParams) {
  const lang = await getLang(params);
  const dict = getDictionary(lang);
  const c = dict.contact;
  const serviceTitles = getServices(dict).map((s) => s.title);

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.heroTitle}
        text={c.heroText}
        image="/images/visuals/city-c.jpg"
        crumbsLabel={dict.common.breadcrumb}
        crumbs={[{ label: dict.common.home, href: localePath(lang, "/") }, { label: dict.nav.contact }]}
      />

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Reveal>
              <ContactForm lang={lang} labels={c.form} serviceTitles={serviceTitles} />
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-2">
              <div className="card p-6">
                <h2 className="font-heading text-base font-semibold text-night dark:text-white">
                  {c.details.title}
                </h2>
                <ul className="mt-4 space-y-4 text-sm">
                  <li>
                    <a
                      href={`tel:${site.phoneRaw}`}
                      className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden="true">
                        <Icon name="phone" className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-night dark:text-white">{site.phoneDisplay}</span>
                        <span className="text-slate-500 dark:text-slate-400">{c.details.phoneHint}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappLink(dict.whatsapp.hello)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#1ebe5b]" aria-hidden="true">
                        <Icon name="whatsapp" className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-night dark:text-white">{dict.common.whatsapp}</span>
                        <span className="text-slate-500 dark:text-slate-400">{c.details.whatsappHint}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-[#8a6b12] dark:text-gold" aria-hidden="true">
                        <Icon name="mail" className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-night dark:text-white">{site.email}</span>
                        <span className="text-slate-500 dark:text-slate-400">{c.details.emailHint}</span>
                      </span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3 p-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral/15 text-coral" aria-hidden="true">
                      <Icon name="globe" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-night dark:text-white">{c.details.zoneTitle}</span>
                      <span className="text-slate-500 dark:text-slate-400">{c.details.zoneText}</span>
                    </span>
                  </li>
                </ul>
              </div>
          </div>
        </div>
      </section>
    </>
  );
}
