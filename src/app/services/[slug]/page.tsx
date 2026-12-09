import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/data";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.title} à Yaoundé`,
    socialTitle: `${service.title} à Yaoundé | DovSofTech`,
    description: `${service.description} DovSofTech, Yaoundé.`,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      <section className="bg-slate-50 py-16 dark:bg-night-dark/60">
        <div className="container-page">
          <nav aria-label="Fil d'Ariane" className="text-sm text-slate-500 dark:text-slate-400">
            <Link href="/" className="hover:text-primary">Accueil</Link>
            {" / "}
            <Link href="/services" className="hover:text-primary">Services</Link>
            {" / "}
            <span aria-current="page">{service.title}</span>
          </nav>
          <span
            className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:text-primary-light"
            aria-hidden="true"
          >
            <Icon name={service.icon} className="h-7 w-7" />
          </span>
          <h1 className="mt-4 font-heading text-2xl font-bold text-night sm:text-4xl dark:text-white">
            {service.title} à Yaoundé
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {service.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Demander un devis
            </Link>
            <a
              href={whatsappLink(`Bonjour DovSofTech, je souhaite un devis : ${service.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <h2 className="font-heading text-xl font-bold text-night dark:text-white">
            Ce que comprend ce service
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.items.map((item) => (
              <li
                key={item}
                className="card flex items-start gap-3 p-4 text-sm text-slate-700 dark:text-slate-300"
              >
                <Icon
                  name="check-circle"
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary dark:text-primary-light"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200/70 py-16 dark:border-white/10">
        <div className="container-page">
          <h2 className="font-heading text-xl font-bold text-night dark:text-white">
            Autres services
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card flex items-center gap-3 p-4 font-heading text-sm font-semibold text-night transition-colors hover:text-primary dark:text-white dark:hover:text-primary-light"
                >
                  <Icon name={s.icon} className="h-5 w-5 shrink-0 text-primary dark:text-primary-light" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
