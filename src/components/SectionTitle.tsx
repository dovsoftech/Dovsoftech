export default function SectionTitle({
  eyebrow,
  title,
  text,
  center = false,
  as = 2,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  /** Niveau de titre : 1 pour le titre principal de la page (un seul par page), 2 sinon. */
  as?: 1 | 2;
}) {
  const Heading = as === 1 ? "h1" : "h2";
  return (
    <div className={center ? "text-center" : undefined}>
      <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary-light">
        {eyebrow}
      </p>
      <Heading className="mt-2 font-heading text-2xl font-bold text-night sm:text-3xl dark:text-white">
        {title}
      </Heading>
      {text && (
        <p
          className={`mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 ${
            center ? "mx-auto" : ""
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
