import Reveal from "./Reveal";

export default function SectionTitle({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : undefined}>
      <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-primary dark:text-primary-light">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-heading text-2xl font-bold text-night sm:text-3xl dark:text-white">
        {title}
      </h2>
      {text && (
        <p
          className={`mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 ${
            center ? "mx-auto" : ""
          }`}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
