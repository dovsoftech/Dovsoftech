import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

export type LangParams = { params: Promise<{ lang: string }> };

/** Lit et valide la langue de l'URL (404 si elle n'existe pas). */
export async function getLang(params: LangParams["params"]): Promise<Locale> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return lang;
}
