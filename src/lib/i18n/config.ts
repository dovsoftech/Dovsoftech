export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Nom de chaque langue, écrit dans sa propre langue (pour le sélecteur). */
export const localeLabels: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};

/** Code utilisé par Open Graph (og:locale). */
export const ogLocales: Record<Locale, string> = {
  fr: "fr_FR",
  en: "en_US",
};

/** Cookie qui mémorise le choix de langue du visiteur. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** « /services » + « en » → « /en/services » ; « / » + « fr » → « /fr ». */
export function localePath(lang: Locale, path: string): string {
  const clean = path === "/" || path === "" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${lang}${clean}`;
}

/** Remplace la langue d'un chemin déjà localisé : « /fr/blog » → « /en/blog ». */
export function switchLocalePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/");
  if (parts.length > 1 && hasLocale(parts[1])) {
    parts[1] = to;
    return parts.join("/") || `/${to}`;
  }
  return localePath(to, pathname);
}
