import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez DovSofTech à Yaoundé : formulaire de devis, téléphone, WhatsApp et e-mail. Réponse rapide garantie.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <SectionTitle
            eyebrow="Contact"
            title="Parlons de votre projet"
            text="Remplissez le formulaire ou contactez-nous directement. Devis gratuit et sans engagement."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <Reveal delay={0.1}>
              <div className="card p-6">
                <h2 className="font-heading text-base font-semibold text-night dark:text-white">
                  Coordonnées
                </h2>
                <ul className="mt-4 space-y-4 text-sm">
                  <li>
                    <a
                      href={`tel:${site.phoneRaw}`}
                      className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden="true">
                        <Icon name="phone" className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-night dark:text-white">{site.phoneDisplay}</span>
                        <span className="text-slate-500 dark:text-slate-400">Téléphone — cliquez pour appeler</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={whatsappLink("Bonjour DovSofTech,")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#1ebe5b]" aria-hidden="true">
                        <Icon name="whatsapp" className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-night dark:text-white">WhatsApp</span>
                        <span className="text-slate-500 dark:text-slate-400">Discussion instantanée</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-[#8a6b12] dark:text-gold" aria-hidden="true">
                        <Icon name="mail" className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-night dark:text-white">{site.email}</span>
                        <span className="text-slate-500 dark:text-slate-400">Écrivez-nous par e-mail</span>
                      </span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3 p-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral/15 text-coral" aria-hidden="true">
                      <Icon name="map-pin" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-night dark:text-white">Yaoundé</span>
                      <span className="text-slate-500 dark:text-slate-400">Cameroun</span>
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Carte de Yaoundé — OpenStreetMap, sans clé API */}
        <div className="container-page mt-14">
          <Reveal>
            <div className="card overflow-hidden">
              <h2 className="border-b border-slate-200/70 px-6 py-4 font-heading text-base font-semibold text-night dark:border-white/10 dark:text-white">
                Nous situer — Yaoundé
              </h2>
              <iframe
                title="Carte de Yaoundé (OpenStreetMap)"
                src="https://www.openstreetmap.org/export/embed.html?bbox=11.4435%2C3.8270%2C11.5835%2C3.9020&layer=mapnik"
                className="h-72 w-full border-0 sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
