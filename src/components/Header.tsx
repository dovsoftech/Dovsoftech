"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { localePath, type Locale } from "@/lib/i18n/config";

type Labels = {
  home: string;
  services: string;
  projects: string;
  about: string;
  blog: string;
  contact: string;
  quote: string;
  main: string;
  mobile: string;
  openMenu: string;
  closeMenu: string;
  homeAria: string;
  logoAlt: string;
  themeToLight: string;
  themeToDark: string;
  language: string;
  switchTo: string;
};

export default function Header({
  lang,
  hasProjects,
  labels: t,
}: {
  lang: Locale;
  hasProjects: boolean;
  labels: Labels;
}) {
  const rawPath = usePathname();
  // Chemin sans la langue : « /fr/services/reseaux » → « /services/reseaux ».
  const pathname = rawPath.replace(new RegExp(`^/${lang}(?=/|$)`), "") || "/";
  const links = [
    { href: "/", label: t.home },
    { href: "/services", label: t.services },
    // La page Réalisations n'apparaît qu'une fois de vrais projets ajoutés.
    ...(hasProjects ? [{ href: "/realisations", label: t.projects }] : []),
    { href: "/blog", label: t.blog },
    { href: "/a-propos", label: t.about },
    { href: "/contact", label: t.contact },
  ];
  const to = (href: string) => localePath(lang, href);
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const reduced = useReducedMotion();
  const dur = reduced ? 0 : 0.25;

  // Au-dessus de l'ouverture immersive, l'en-tête est transparent et clair.
  useEffect(() => {
    const check = () => {
      const hero = document.querySelector("[data-immersive]");
      if (!hero) return setOverHero(false);
      const r = hero.getBoundingClientRect();
      setOverHero(r.top <= 72 && r.bottom > window.innerHeight * 0.35);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  // « Services » reste actif sur les pages de détail (/services/…).
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur transition-colors duration-300 ${
        overHero
          ? "border-transparent bg-[#071a33]/35 [&_a]:text-white"
          : "border-slate-200/60 bg-white/90 dark:border-white/10 dark:bg-night/90"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href={to("/")}
          className="flex items-center gap-2"
          aria-label={t.homeAria}
        >
          <Image
            src="/logo.png"
            alt={t.logoAlt}
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-lg"
          />
          <span className={`font-heading text-lg font-bold tracking-tight ${overHero ? "text-white" : "text-night dark:text-white"}`}>
            Dov<span className={overHero ? "text-[#4ade9a]" : "text-primary dark:text-primary-light"}>Sof</span>Tech
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.main}>
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={to(link.href)}
                className={`whitespace-nowrap rounded-lg px-2.5 py-2 font-heading text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  active
                    ? "bg-primary/10 text-primary-dark dark:text-primary-light"
                    : "text-slate-600 hover:bg-slate-100 hover:text-night dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="ml-1 flex items-center gap-2">
            <LanguageSwitcher lang={lang} label={t.language} switchTo={t.switchTo} />
            <ThemeToggle toLight={t.themeToLight} toDark={t.themeToDark} />
          </div>
          <Link href={to("/contact")} className="btn-primary ml-2 whitespace-nowrap !py-2 !px-4">
            {t.quote}
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher lang={lang} label={t.language} switchTo={t.switchTo} />
          <ThemeToggle toLight={t.themeToLight} toDark={t.themeToDark} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.closeMenu : t.openMenu}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: dur }}
              className="block h-0.5 w-5 bg-night dark:bg-white"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: dur }}
              className="block h-0.5 w-5 bg-night dark:bg-white"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: dur }}
              className="block h-0.5 w-5 bg-night dark:bg-white"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label={t.mobile}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: dur, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-200/60 bg-white lg:hidden dark:border-white/10 dark:bg-night"
          >
            <ul className="container-page flex flex-col gap-1 py-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={to(link.href)}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-4 py-3 font-heading text-base font-medium transition-colors ${
                      isActive(link.href)
                        ? "bg-primary/10 text-primary-dark dark:text-primary-light"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2">
                <Link
                  href={to("/contact")}
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  {t.quote}
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
