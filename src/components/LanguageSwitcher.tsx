"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LOCALE_COOKIE,
  localeLabels,
  locales,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n/config";

/** Bascule FR / EN en gardant la même page, et mémorise le choix dans un cookie. */
export default function LanguageSwitcher({
  lang,
  label,
  switchTo,
}: {
  lang: Locale;
  label: string;
  switchTo: string;
}) {
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center rounded-xl border border-slate-200 p-0.5 font-heading text-xs font-semibold dark:border-white/15"
    >
      {locales.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            href={switchLocalePath(pathname, l)}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            aria-label={active ? localeLabels[l] : `${switchTo} ${localeLabels[l]}`}
            onClick={() => {
              document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={`rounded-lg px-2.5 py-2 uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              active
                ? "bg-primary text-white"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}
