"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { hasProjects } from "@/lib/data";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  // La page Réalisations n'apparaît qu'une fois de vrais projets ajoutés.
  ...(hasProjects ? [{ href: "/realisations", label: "Réalisations" }] : []),
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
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
          href="/"
          className="flex items-center gap-2"
          aria-label="DovSofTech — retour à l'accueil"
        >
          <Image
            src="/logo.png"
            alt="Logo DovSofTech"
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-lg"
          />
          <span className={`font-heading text-lg font-bold tracking-tight ${overHero ? "text-white" : "text-night dark:text-white"}`}>
            Dov<span className={overHero ? "text-[#4ade9a]" : "text-primary dark:text-primary-light"}>Sof</span>Tech
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 font-heading text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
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
          <ThemeToggle />
          <Link href="/contact" className="btn-primary ml-2 !py-2 !px-4">
            Demander un devis
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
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
            aria-label="Navigation mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: dur, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-200/60 bg-white md:hidden dark:border-white/10 dark:bg-night"
          >
            <ul className="container-page flex flex-col gap-1 py-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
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
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  Demander un devis
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
