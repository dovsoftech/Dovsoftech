import type { Metadata } from "next";
import type { Service } from "./content";
import type { Post } from "./blog";
import { locales, localePath, ogLocales, defaultLocale, type Locale } from "./i18n/config";
import type { Dictionary } from "./i18n";
import { site } from "./site";

type PageMeta = {
  lang: Locale;
  /** Titre pour la balise <title> (le gabarit « … | DovSofTech » est appliqué). */
  title: Metadata["title"];
  /** Titre affiché lors d'un partage (Facebook, WhatsApp, LinkedIn…). */
  socialTitle: string;
  description: string;
  /** Chemin de la page SANS la langue, ex. « /services ». */
  path: string;
  /** Texte alternatif de l'image de partage. */
  ogAlt: string;
  /** false = la page n'est pas proposée aux moteurs de recherche. */
  index?: boolean;
  type?: "website" | "article";
};

/** Métadonnées complètes d'une page : titre, canonical, versions linguistiques, Open Graph, Twitter. */
export function pageMetadata({
  lang,
  title,
  socialTitle,
  description,
  path,
  ogAlt,
  index = true,
  type = "website",
}: PageMeta): Metadata {
  const url = localePath(lang, path);
  const image = {
    url: `/${lang}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: ogAlt,
  };
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, localePath(l, path)])
  );
  languages["x-default"] = localePath(defaultLocale, path);

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type,
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
      siteName: site.name,
      title: socialTitle,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.url],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

export const organizationId = `${site.url}/#organization`;

/** Fiche entreprise (schema.org) : aide Google à comprendre qui vous êtes et ce que vous proposez. */
export function organizationJsonLd(lang: Locale, dict: Dictionary, services: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": organizationId,
    name: site.name,
    url: `${site.url}${localePath(lang, "/")}`,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/logo.png`,
    description: dict.site.description,
    email: site.email,
    telephone: site.phoneRaw,
    areaServed: "Worldwide",
    availableLanguage: ["French", "English"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.services.list.title,
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: `${site.url}${localePath(lang, `/services/${s.slug}`)}`,
        },
      })),
    },
  };
}

export function serviceJsonLd(lang: Locale, s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    url: `${site.url}${localePath(lang, `/services/${s.slug}`)}`,
    serviceType: s.title,
    provider: { "@id": organizationId },
    areaServed: "Worldwide",
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function blogPostJsonLd(lang: Locale, post: Post) {
  const t = post.text[lang];
  const url = `${site.url}${localePath(lang, `/blog/${post.slug}`)}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: t.title,
    description: t.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: lang,
    mainEntityOfPage: url,
    url,
    image: `${site.url}${localePath(lang, "/opengraph-image")}`,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}
