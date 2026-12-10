import Image from "next/image";
import Link from "next/link";

type Crumb = { label: string; href?: string };

/**
 * Bandeau d'ouverture des pages intérieures : image sombre, titre H1 et, si besoin,
 * un visuel à droite. L'en-tête du site devient transparent par-dessus.
 */
export default function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  crumbsLabel,
  image = "/images/visuals/city-a.jpg",
  visual,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  crumbs?: Crumb[];
  /** Libellé accessible du fil d'Ariane (dans la langue de la page). */
  crumbsLabel?: string;
  image?: string;
  visual?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section
      data-immersive
      className="relative isolate -mt-16 overflow-hidden bg-[#071a33] pt-16 text-white"
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071a33] via-[#071a33]/80 to-[#071a33]/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-[#071a33] to-transparent" />

      <div
        className={`container-page py-16 sm:py-20 ${
          visual ? "grid items-center gap-10 lg:grid-cols-2" : ""
        }`}
      >
        <div className="max-w-2xl">
          {crumbs && (
            <nav aria-label={crumbsLabel ?? "Breadcrumb"} className="mb-6 text-sm text-white/60">
              {crumbs.map((c, i) => (
                <span key={c.label}>
                  {i > 0 && <span aria-hidden="true"> / </span>}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#4ade9a]">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {text && (
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {text}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {visual && (
          <div className="relative aspect-[8/5] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}
