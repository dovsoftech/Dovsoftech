import Link from "next/link";
import Icon from "./Icon";
import { whatsappLink } from "@/lib/site";

export default function CTASection() {
  return (
    <section className="bg-night py-16 text-white">
      <div className="container-page">
        <div className="flex flex-col items-start gap-8 rounded-3xl bg-gradient-to-br from-primary/95 via-primary-dark to-night p-8 shadow-card-dark sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Un projet, un besoin, une panne ?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              Parlons-en dès maintenant. Devis gratuit et sans engagement, par
              e-mail ou WhatsApp.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="btn-whatsapp !bg-white !text-primary-dark hover:!bg-slate-100"
            >
              Demander un devis
            </Link>
            <a
              href={whatsappLink("Bonjour DovSofTech, j'aimerais un devis.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
