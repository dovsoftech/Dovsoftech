import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import ServiceIllustration from "./ServiceIllustration";

/**
 * Visuel d'un service : une vraie photo si `public/images/services/<slug>.jpg`
 * existe, sinon l'illustration d'origine.
 */
export default function ServiceVisual({
  slug,
  alt,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: {
  slug: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}) {
  const src = `/images/services/${slug}.jpg`;
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", src));
  if (hasPhoto) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }
  return <ServiceIllustration slug={slug} />;
}
