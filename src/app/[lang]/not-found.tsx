"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { hasLocale, defaultLocale } from "@/lib/i18n/config";
import { notFoundCopy } from "@/lib/notFoundCopy";

export default function NotFound() {
  const first = usePathname().split("/")[1] ?? "";
  const lang = hasLocale(first) ? first : defaultLocale;
  const t = notFoundCopy[lang];
  return (
    <div className="container-page flex min-h-[60svh] flex-col items-center justify-center gap-6 py-24 text-center">
      <p className="font-heading text-6xl font-bold text-primary">404</p>
      <h1 className="font-heading text-2xl font-bold text-night dark:text-white">{t.title}</h1>
      <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">{t.text}</p>
      <Link href={`/${lang}`} className="btn-primary">
        {t.back}
      </Link>
    </div>
  );
}
