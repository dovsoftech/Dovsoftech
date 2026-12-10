import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { site, whatsappLink } from "@/lib/site";

/** Appel à l'action final : image sombre, deux boutons et les coordonnées directes. */
export default function CTASection({
  title = "Un projet, un besoin, une panne ?",
  text = "Décrivez-nous votre situation : nous revenons vers vous avec un devis gratuit et sans engagement.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#071a33] py-20 text-white sm:py-24">
      <Image
        src="/images/visuals/city-c.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#071a33] via-[#071a33]/70 to-[#071a33]" />
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Demander un devis
            </Link>
            <a
              href={whatsappLink("Bonjour DovSofTech, j'aimerais un devis.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Icon name="whatsapp" className="h-5 w-5" /> Écrire sur WhatsApp
            </a>
          </div>
        </div>
        <ul className="mt-14 grid gap-6 border-t border-white/15 pt-8 text-sm sm:grid-cols-3">
          <li>
            <a href={`tel:${site.phoneRaw}`} className="group flex items-center gap-3">
              <Icon name="phone" className="h-5 w-5 text-[#4ade9a]" />
              <span>
                <span className="block text-xs uppercase tracking-wider text-white/60">Téléphone</span>
                <span className="font-semibold group-hover:underline">{site.phoneDisplay}</span>
              </span>
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="group flex items-center gap-3">
              <Icon name="mail" className="h-5 w-5 text-[#4ade9a]" />
              <span>
                <span className="block text-xs uppercase tracking-wider text-white/60">E-mail</span>
                <span className="font-semibold group-hover:underline">{site.email}</span>
              </span>
            </a>
          </li>
          <li className="flex items-center gap-3">
            <Icon name="map-pin" className="h-5 w-5 text-[#4ade9a]" />
            <span>
              <span className="block text-xs uppercase tracking-wider text-white/60">Où nous trouver</span>
              <span className="font-semibold">{site.city}</span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
