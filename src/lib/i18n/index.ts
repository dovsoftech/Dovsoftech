import { fr, type Dictionary } from "./fr";
import { en } from "./en";
import { frenchTypography } from "./typo";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { fr: frenchTypography(fr), en };

export type { Dictionary };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
