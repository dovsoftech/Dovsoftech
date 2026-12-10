import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { hasProjects, serviceMeta } from "@/lib/content";
import { defaultLocale, localePath, locales } from "@/lib/i18n/config";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastUpdated);
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    ...serviceMeta.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    // « Réalisations » n'est listée qu'une fois de vrais projets ajoutés.
    ...(hasProjects ? [{ path: "/realisations", priority: 0.7 }] : []),
    { path: "/blog", priority: 0.7 },
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6 })),
    { path: "/a-propos", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
  ];

  // Une entrée par langue, chacune déclarant ses équivalents (hreflang).
  return pages.flatMap(({ path, priority }) => {
    const languages: Record<string, string> = Object.fromEntries(
      locales.map((l) => [l, `${site.url}${localePath(l, path)}`])
    );
    languages["x-default"] = `${site.url}${localePath(defaultLocale, path)}`;
    return locales.map((l) => ({
      url: `${site.url}${localePath(l, path)}`,
      lastModified,
      priority,
      alternates: { languages },
    }));
  });
}
