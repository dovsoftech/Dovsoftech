export const site = {
  name: "DovSofTech",
  tagline: "La technologie au service de votre réussite",
  description:
    "DovSofTech, entreprise informatique à Yaoundé (Cameroun) : développement web et mobile, maintenance, réseaux, vidéosurveillance, formation et vente de matériel informatique.",
  // URL publique. À remplacer par votre vrai domaine via NEXT_PUBLIC_SITE_URL
  // dès qu'il existe (sitemap, canonical, Open Graph et données structurées l'utilisent).
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dovsoftech.onrender.com"
  ).replace(/\/$/, ""),
  email: "dovsoftech@gmail.com",
  phoneDisplay: "+237 690 55 90 28",
  phoneRaw: "+237690559028",
  whatsapp: "237690559028",
  city: "Yaoundé, Cameroun",
  address: "Yaoundé, Cameroun",
  // Date de dernière mise à jour du contenu (utilisée par le sitemap).
  lastUpdated: "2026-12-09",
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;
