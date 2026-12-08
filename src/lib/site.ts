export const site = {
  name: "DovSofTech",
  tagline: "La technologie au service de votre réussite",
  description:
    "DovSofTech, entreprise informatique à Yaoundé (Cameroun) : développement web et mobile, maintenance, réseaux, vidéosurveillance, formation et vente de matériel informatique.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "dovsoftech@gmail.com",
  phoneDisplay: "+237 690 55 90 28",
  phoneRaw: "+237690559028",
  whatsapp: "237690559028",
  city: "Yaoundé, Cameroun",
  address: "Yaoundé, Cameroun",
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;
