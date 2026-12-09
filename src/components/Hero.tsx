import Link from "next/link";
import Icon from "./Icon";
import { whatsappLink } from "@/lib/site";

const assurances = [
  "Devis clair, gratuit et sans engagement",
  "Interventions à Yaoundé et environs",
  "Joignable par téléphone et WhatsApp",
];

/** Première section de l'accueil : un message clair et une action, sans animation. */
export default function Hero() {
  return (
    <section className="border-b border-slate-200/70 bg-slate-50 py-16 sm:py-24 dark:border-white/10 dark:bg-night-dark/60">
      <div className="container-page max-w-4xl">
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary-light">
          Entreprise informatique · Yaoundé, Cameroun
        </p>
        <h1 className="mt-4 font-heading text-3xl font-bold leading-tight text-night sm:text-4xl lg:text-5xl dark:text-white">
          Développement web et mobile, réseaux et maintenance informatique à
          Yaoundé
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          DovSofTech conçoit vos sites et applications, installe et sécurise
          vos réseaux, et entretient vos équipements. Un interlocuteur unique,
          du premier échange au suivi.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Demander un devis
          </Link>
          <a
            href={whatsappLink("Bonjour DovSofTech, j'aimerais un devis.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Icon name="whatsapp" className="h-5 w-5" /> Écrire sur WhatsApp
          </a>
        </div>
        <ul className="mt-8 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-6 dark:text-slate-400">
          {assurances.map((a) => (
            <li key={a} className="flex items-center gap-2">
              <Icon
                name="check-circle"
                className="h-4 w-4 shrink-0 text-primary dark:text-primary-light"
              />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
