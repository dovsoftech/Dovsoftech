import type { MetadataRoute } from "next";
import { hasProjects, services } from "@/lib/data";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastUpdated);
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    // « Réalisations » n'est listée qu'une fois de vrais projets ajoutés.
    ...(hasProjects ? [{ path: "/realisations", priority: 0.7 }] : []),
    { path: "/a-propos", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
  ];
  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    lastModified,
    priority,
  }));
}
