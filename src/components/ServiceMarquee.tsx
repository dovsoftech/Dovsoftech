import { services } from "@/lib/data";
import Icon from "./Icon";

/** Bandeau défilant des services (pause au survol, stop si animation réduite). */
export default function ServiceMarquee() {
  const items = [...services, ...services];
  return (
    <div
      className="group overflow-hidden border-y border-white/10 bg-night py-4"
      aria-label="Nos domaines d'intervention"
    >
      <div className="marquee-track group-hover:[animation-play-state:paused]">
        {items.map((s, i) => (
          <span
            key={`${s.slug}-${i}`}
            className="mx-6 flex items-center gap-2 whitespace-nowrap font-heading text-sm font-medium text-slate-300"
          >
            <Icon name={s.icon} className="h-4 w-4 text-primary-light" />
            {s.title}
          </span>
        ))}
      </div>
    </div>
  );
}
