import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import ServiceVisual from "@/components/ServiceVisual";
import { serviceSteps, services } from "@/lib/data";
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

      <PageHero
        eyebrow="Service"
        title={`${service.title} à Yaoundé`}
        text={service.description}
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        visual={<ServiceVisual slug={service.slug} alt={service.title} priority sizes="(min-width: 1024px) 50vw, 100vw" />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Demander un devis
          </Link>
          <a
            href={whatsappLink(`Bonjour DovSofTech, je souhaite un devis : ${service.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="bg-white py-16 sm:py-24 dark:bg-night-dark">
        <div className="container-page">
          <Reveal>
            <SectionTitle eyebrow="Au programme" title="Ce que comprend ce service" />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.items.map((item, i) => (
              <li key={item}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 p-5 dark:border-white/10">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary dark:text-primary-light">
                      <Icon name="check-circle" className="h-5 w-5" />
                    </span>
                    <span className="pt-1 text-sm font-medium text-night dark:text-white">{item}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24 dark:bg-night">
        <div className="container-page">
          <Reveal>
            <SectionTitle eyebrow="Comment ça se passe" title="De votre demande à la livraison" />
          </Reveal>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {serviceSteps.map((st, i) => (
              <li key={st.title}>
                <Reveal delay={i * 90}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-heading text-base font-semibold text-night dark:text-white">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {st.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 dark:bg-night-dark">
        <div className="container-page">
          <h2 className="font-heading text-xl font-bold text-night dark:text-white">
            Nos autres services
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="flex h-full items-center gap-3 rounded-xl border border-slate-200 p-4 font-heading text-sm font-semibold text-night transition-colors hover:border-primary/50 hover:text-primary dark:border-white/10 dark:text-white dark:hover:text-primary-light"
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
