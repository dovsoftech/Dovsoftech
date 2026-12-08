"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [overImmersive, setOverImmersive] = useState(false);
  const reduced = useReducedMotion();
  const dur = reduced ? 0 : 0.25;

  // L'en-tête se fond dans les sections immersives (fond nuit).
  useEffect(() => {
    const immersive = document.querySelector("[data-immersive]");
    if (!immersive) {
      setOverImmersive(false);
      return;
    }
    const update = () => {
      const rect = immersive.getBoundingClientRect();
      setOverImmersive(rect.top <= 1 && rect.bottom >= 80);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const headerBg = overImmersive
    ? "border-transparent bg-night/40 text-white backdrop-blur"
    : "border-slate-200/60 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-night/90";

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur transition-colors duration-300 ${headerBg}`}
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
          <span
            className={`font-heading text-lg font-bold tracking-tight ${
              overImmersive
                ? "text-white"
                : "text-night dark:text-white"
            }`}
          >
            Dov<span className="text-primary dark:text-primary-light">Sof</span>Tech
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 font-heading text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  active
                    ? "bg-primary/10 text-primary-dark dark:text-primary-light"
                    : overImmersive
                    ? "text-slate-200 hover:bg-white/10 hover:text-white"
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
            className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border ${
              overImmersive
                ? "border-white/25"
                : "border-slate-200 dark:border-white/15"
            }`}
          >
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: dur }}
              className={`block h-0.5 w-5 ${
                overImmersive ? "bg-white" : "bg-night dark:bg-white"
              }`}
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: dur }}
              className={`block h-0.5 w-5 ${
                overImmersive ? "bg-white" : "bg-night dark:bg-white"
              }`}
            />
            <motion.span
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: dur }}
              className={`block h-0.5 w-5 ${
                overImmersive ? "bg-white" : "bg-night dark:bg-white"
              }`}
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
                      pathname === link.href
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
