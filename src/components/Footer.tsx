import Link from "next/link";
import Image from "next/image";
import Icon from "./Icon";
import { getServices, hasProjects } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { localePath, type Locale } from "@/lib/i18n/config";
import { site, whatsappLink } from "@/lib/site";

export default function Footer({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.footer;
  const services = getServices(dict);
  const to = (path: string) => localePath(lang, path);
  return (
    <footer className="border-t border-white/10 bg-[#040d1c] text-slate-300">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt={dict.common.logoAlt}
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg"
            />
            <span className="font-heading text-lg font-bold text-white">
              Dov<span className="text-primary-light">Sof</span>Tech
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {t.about} {dict.site.tagline}.
          </p>
        </div>

        <nav aria-label={t.servicesAria}>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            {t.services}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={to(`/services/${s.slug}`)}
                  className="transition-colors hover:text-primary-light"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.linksAria}>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            {t.links}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href={to("/")} className="transition-colors hover:text-primary-light">
                {dict.nav.home}
              </Link>
            </li>
            {hasProjects && (
              <li>
                <Link href={to("/realisations")} className="transition-colors hover:text-primary-light">
                  {dict.nav.projects}
                </Link>
              </li>
            )}
            <li>
              <Link href={to("/blog")} className="transition-colors hover:text-primary-light">
                {dict.nav.blog}
              </Link>
            </li>
            <li>
              <Link href={to("/a-propos")} className="transition-colors hover:text-primary-light">
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link href={to("/contact")} className="transition-colors hover:text-primary-light">
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            {t.contact}
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-primary-light"
            >
              <Icon name="mail" className="h-4 w-4 shrink-0" />
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={`tel:${site.phoneRaw}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-primary-light"
            >
              <Icon name="phone" className="h-4 w-4 shrink-0" />
              {site.phoneDisplay}
            </a>
          </li>
          <li>
            <a
              href={whatsappLink(dict.whatsapp.hello)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary-light"
            >
              <Icon name="whatsapp" className="h-4 w-4 shrink-0" />
              WhatsApp
            </a>
          </li>
          <li className="inline-flex items-center gap-2">
            <Icon name="globe" className="h-4 w-4 shrink-0" />
            {t.zone}
          </li>
        </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4">
        <p className="container-page text-center text-xs text-slate-500">
          © {new Date().getFullYear()} DovSofTech — {t.rights}
        </p>
      </div>
    </footer>
  );
}
