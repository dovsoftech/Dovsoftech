import type { Metadata } from "next";
import { faq, services, type Service } from "./data";
import { site } from "./site";

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} — services informatiques à Yaoundé`,
};

type PageMeta = {
  /** Titre pour la balise <title> (le gabarit « … | DovSofTech » est appliqué). */
  title: Metadata["title"];
  /** Titre affiché lors d'un partage (Facebook, WhatsApp, LinkedIn…). */
  socialTitle: string;
  description: string;
  /** Chemin de la page, ex. « /services ». */
  path: string;
  /** false = la page n'est pas proposée aux moteurs de recherche. */
  index?: boolean;
};

/** Métadonnées complètes d'une page : titre, description, canonical, Open Graph, Twitter. */
export function pageMetadata({
  title,
  socialTitle,
  description,
  path,
  index = true,
}: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      title: socialTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

export const organizationId = `${site.url}/#organization`;

/** Fiche entreprise (schema.org) : aide Google à comprendre qui vous êtes et où. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": organizationId,
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/logo.png`,
    description: site.description,
    email: site.email,
    telephone: site.phoneRaw,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    areaServed: { "@type": "City", name: "Yaoundé" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services informatiques",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: `${site.url}/services/${s.slug}`,
        },
      })),
    },
  };
}

export function serviceJsonLd(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    url: `${site.url}/services/${s.slug}`,
    serviceType: s.title,
    provider: { "@id": organizationId },
    areaServed: { "@type": "City", name: "Yaoundé" },
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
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
