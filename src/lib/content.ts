import type { Dictionary } from "./i18n";
import type { Locale } from "./i18n/config";

/** Services : identifiant (= URL) et icône, communs à toutes les langues. */
export const serviceMeta = [
  { slug: "developpement-web-mobile", icon: "laptop" },
  { slug: "maintenance-depannage", icon: "wrench" },
  { slug: "reseaux", icon: "network" },
  { slug: "videosurveillance", icon: "cctv" },
  { slug: "formation", icon: "graduation" },
  { slug: "vente-materiel", icon: "monitor" },
] as const;

export type ServiceSlug = (typeof serviceMeta)[number]["slug"];

export type Service = {
  slug: ServiceSlug;
  icon: string;
  title: string;
  short: string;
  description: string;
  items: string[];
};

export const isServiceSlug = (slug: string): slug is ServiceSlug =>
  serviceMeta.some((m) => m.slug === slug);

/** Liste des services dans la langue du dictionnaire. */
export function getServices(dict: Dictionary): Service[] {
  return serviceMeta.map((m) => ({ ...m, ...dict.services.items[m.slug] }));
}

/* ------------------------------ Réalisations ------------------------------ */

type Localized = Record<Locale, string>;

export type Project = {
  title: Localized;
  category: "web" | "mobile" | "reseaux" | "videosurveillance";
  summary: Localized;
  /** Chemin d'une image dans /public (ex. « /images/mon-projet.jpg »). */
  image?: string;
  /** Technologies ou matériels utilisés (facultatif). */
  tags?: string[];
};

export const projectCategories = [
  "tous",
  "web",
  "mobile",
  "reseaux",
  "videosurveillance",
] as const;

// Ajoutez ici vos réalisations RÉELLES (titre et résumé en français et en anglais,
// catégorie, image). Tant que ce tableau est vide, la page « Réalisations » reste
// hors du menu, hors du sitemap et non indexée : aucun faux projet n'est affiché.
export const projects: Project[] = [];

export const hasProjects = projects.length > 0;
