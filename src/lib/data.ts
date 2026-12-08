export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  items: string[];
  icon: string; // nom d'icône du composant <Icon />
};

export const services: Service[] = [
  {
    slug: "developpement-web-mobile",
    title: "Développement web & mobile",
    short: "Sites vitrines, applications web et mobiles sur mesure.",
    description:
      "Conception et développement de sites web modernes, applications web et applications mobiles adaptées à vos besoins et à votre budget.",
    items: [
      "Sites vitrines et boutiques en ligne",
      "Applications web métier",
      "Applications mobiles Android",
      "Refonte et modernisation de sites",
    ],
    icon: "laptop",
  },
  {
    slug: "maintenance-depannage",
    title: "Maintenance & dépannage",
    short: "Diagnostic, réparation et entretien de vos équipements.",
    description:
      "Maintenance préventive et corrective de vos ordinateurs et logiciels, dépannage rapide à domicile ou en atelier.",
    items: [
      "Diagnostic et réparation matérielle",
      "Nettoyage et optimisation système",
      "Récupération de données",
      "Installation de logiciels et systèmes",
    ],
    icon: "wrench",
  },
  {
    slug: "reseaux",
    title: "Réseaux informatiques",
    short: "Installation et configuration de réseaux d'entreprise.",
    description:
      "Conception, câblage et sécurisation de réseaux informatiques pour bureaux, écoles et entreprises.",
    items: [
      "Câblage structuré (RJ45, fibre)",
      "Configuration de routeurs et commutateurs",
      "Wi-Fi professionnel",
      "Sécurisation des accès",
    ],
    icon: "network",
  },
  {
    slug: "videosurveillance",
    title: "Vidéosurveillance",
    short: "Caméras de surveillance accessibles à distance.",
    description:
      "Installation de systèmes de vidéosurveillance avec consultation à distance sur smartphone ou ordinateur.",
    items: [
      "Étude et plan d'implantation",
      "Installation de caméras HD/4G",
      "Accès distant sur mobile",
      "Maintenance du parc de caméras",
    ],
    icon: "cctv",
  },
  {
    slug: "formation",
    title: "Formation",
    short: "Montée en compétences en informatique.",
    description:
      "Sessions de formation pratiques, en individuel ou en groupe, pour maîtriser les outils numériques du quotidien et du travail.",
    items: [
      "Bureautique (Word, Excel, PowerPoint)",
      "Initiation à l'informatique",
      "Création de contenu et réseaux sociaux",
      "Programmes sur mesure pour entreprises",
    ],
    icon: "graduation",
  },
  {
    slug: "vente-materiel",
    title: "Vente de matériel",
    short: "Équipements informatiques et accessoires.",
    description:
      "Fourniture de matériel informatique neuf ou d'occasion contrôlé, avec conseils personnalisés selon vos besoins.",
    items: [
      "Ordinateurs de bureau et portables",
      "Accessoires et périphériques",
      "Onduleurs et matériel réseau",
      "Conseil avant achat",
    ],
    icon: "monitor",
  },
];

export const strengths = [
  {
    title: "Proximité",
    text: "Une entreprise locale, joignable directement par téléphone et WhatsApp.",
    icon: "map-pin",
  },
  {
    title: "Réactivité",
    text: "Des interventions rapides pour vos dépannages et urgences.",
    icon: "zap",
  },
  {
    title: "Solutions abordables",
    text: "Des prestations adaptées aux budgets des particuliers et PME.",
    icon: "wallet",
  },
  {
    title: "Travail soigné",
    text: "Un accompagnement complet, de l'étude à la mise en service.",
    icon: "check-circle",
  },
];

export const method = [
  {
    step: "01",
    title: "Écoute & analyse",
    text: "Nous discutons de vos besoins pour comprendre votre contexte et vos objectifs.",
  },
  {
    step: "02",
    title: "Proposition",
    text: "Vous recevez un devis clair et détaillé, sans engagement.",
  },
  {
    step: "03",
    title: "Réalisation",
    text: "Nous réalisons la prestation en vous tenant informé de l'avancement.",
  },
  {
    step: "04",
    title: "Suivi",
    text: "Après la livraison, nous restons disponibles pour l'assistance.",
  },
];

export type Project = {
  title: string;
  category: "web" | "mobile" | "reseaux" | "videosurveillance";
  summary: string;
  status: "a-completer";
};

export const categories = [
  { key: "tous", label: "Tous" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
  { key: "reseaux", label: "Réseaux" },
  { key: "videosurveillance", label: "Vidéosurveillance" },
] as const;

// ATTENTION — EMPLACEMENTS « À COMPLÉTER » — aucun projet réel n'est inventé.
// Ajoutez ici vos réalisations réelles : titre, catégorie, résumé, image.
export const projects: Project[] = [
  {
    title: "Projet à compléter — site web",
    category: "web",
    summary: "Emplacement réservé : décrivez ici une réalisation web réelle.",
    status: "a-completer",
  },
  {
    title: "Projet à compléter — application mobile",
    category: "mobile",
    summary: "Emplacement réservé : décrivez ici une application mobile réelle.",
    status: "a-completer",
  },
  {
    title: "Projet à compléter — réseau d'entreprise",
    category: "reseaux",
    summary: "Emplacement réservé : décrivez ici une installation réseau réelle.",
    status: "a-completer",
  },
  {
    title: "Projet à compléter — vidéosurveillance",
    category: "videosurveillance",
    summary:
      "Emplacement réservé : décrivez ici une installation de vidéosurveillance réelle.",
    status: "a-completer",
  },
];

export const teamSlots = [
  { role: "Fondateur / Gérant", name: "À compléter" },
  { role: "Développeur", name: "À compléter" },
  { role: "Technicien réseau", name: "À compléter" },
];

export const values = [
  {
    title: "Intégrité",
    text: "Des recommandations honnêtes et des prix transparents.",
    icon: "handshake",
  },
  {
    title: "Qualité",
    text: "Du matériel fiable et un travail réalisé dans les règles de l'art.",
    icon: "award",
  },
  {
    title: "Service client",
    text: "Votre satisfaction est la priorité, avant, pendant et après la prestation.",
    icon: "chat",
  },
  {
    title: "Accessibilité",
    text: "La technologie rendue accessible à tous, à prix juste.",
    icon: "sprout",
  },
];

export const audiences = [
  {
    title: "Particuliers",
    text: "Dépannage, installation, formation et matériel : une informatique simple et accessible à la maison.",
    icon: "laptop",
  },
  {
    title: "Commerces & PME",
    text: "Site web, caisse, réseau, vidéosurveillance : des outils fiables pour vendre et travailler sereinement.",
    icon: "monitor",
  },
  {
    title: "Écoles & formations",
    text: "Salle informatique, réseau, formation des utilisateurs : l'outillage complet des établissements.",
    icon: "graduation",
  },
  {
    title: "Ong & associations",
    text: "Présence en ligne, équipements et suivi technique adaptés aux budgets des structures à but non lucratif.",
    icon: "heart",
  },
];

export const engagements = [
  {
    title: "Devis clair et gratuit",
    text: "Chaque prestation commence par un devis détaillé, sans engagement ni frais cachés.",
    icon: "check-circle",
  },
  {
    title: "Interventions rapides",
    text: "Pour les pannes, nous vous répondons par téléphone ou WhatsApp et convenons d'un délai.",
    icon: "zap",
  },
  {
    title: "Matériel conseillé",
    text: "Nous ne vendons que ce dont vous avez besoin, avec un avis honnête sur chaque équipement.",
    icon: "wallet",
  },
  {
    title: "Suivi après prestation",
    text: "Une question après une installation ou une livraison ? Nous restons joignables.",
    icon: "chat",
  },
];

export const faq = [
  {
    q: "Comment obtenir un devis ?",
    a: "Remplissez le formulaire de la page Contact, écrivez-nous un e-mail ou un message WhatsApp. Après un court échange sur votre besoin, vous recevez un devis détaillé, gratuit et sans engagement.",
  },
  {
    q: "Intervenez-vous en dehors de Yaoundé ?",
    a: "Nous sommes basés à Yaoundé et intervenons en priorité dans la ville et ses environs. Pour une mission ailleurs au Cameroun, contactez-nous : nous étudions la faisabilité au cas par cas.",
  },
  {
    q: "Le dépannage se fait sur place ou en atelier ?",
    a: "Selon la panne, le diagnostic peut se faire à domicile ou au bureau ; certaines réparations nécessitent un passage en atelier. Nous vous informons du mode d'intervention dès le diagnostic.",
  },
  {
    q: "Proposez-vous un suivi après l'installation d'un site web ?",
    a: "Oui. Une fois le site livré, nous restons disponibles pour les mises à jour, les corrections et les évolutions que vous souhaitez apporter.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Les modalités (acompte, solde, échéancier pour les projets étalés) sont précisées dans le devis, convenues ensemble avant le début de la prestation.",
  },
  {
    q: "La formation est-elle possible en groupe ?",
    a: "Oui, les formations se font en individuel ou en groupe, sur des programmes standards ou sur mesure. Décrivez votre besoin et nous vous proposerons un format adapté.",
  },
];

export const zones = [
  "Yaoundé (tous quartiers)",
  "Environs immédiats de Yaoundé",
  "Autres villes du Cameroun : sur étude de faisabilité",
];
