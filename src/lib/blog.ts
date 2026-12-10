import type { Locale } from "./i18n/config";
import type { ServiceSlug } from "./content";
import { frenchTypography } from "./i18n/typo";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

type PostText = {
  title: string;
  excerpt: string;
  blocks: Block[];
};

export type Post = {
  /** Même identifiant dans toutes les langues : /fr/blog/<slug> et /en/blog/<slug>. */
  slug: string;
  /** Date de publication (AAAA-MM-JJ). */
  date: string;
  readMinutes: number;
  /** Service DovSofTech auquel l'article se rattache (illustration et lien). */
  service: ServiceSlug;
  text: Record<Locale, PostText>;
};

export const posts: Post[] = [
  {
    slug: "site-ou-application",
    date: "2026-12-10",
    readMinutes: 4,
    service: "developpement-web-mobile",
    text: {
      fr: {
        title: "Site vitrine, application web ou application mobile : que choisir ?",
        excerpt:
          "Trois solutions, trois usages. Un repère simple pour choisir selon votre objectif, votre budget et vos utilisateurs.",
        blocks: [
          {
            type: "p",
            text: "Beaucoup de projets numériques démarrent par la même question : faut-il un simple site, une application web ou une application mobile ? La bonne réponse dépend moins de la technologie que de ce que vos visiteurs doivent pouvoir faire.",
          },
          { type: "h2", text: "Le site vitrine : être trouvé et rassurer" },
          {
            type: "p",
            text: "Un site vitrine présente votre activité, vos services et vos coordonnées. Il convient quand l'objectif est d'être trouvé sur Google, d'inspirer confiance et de recevoir des demandes de contact ou de devis. C'est la solution la plus rapide à mettre en place et la plus économique à maintenir.",
          },
          { type: "h2", text: "L'application web : un outil en ligne" },
          {
            type: "p",
            text: "Une application web s'utilise dans le navigateur, sans installation : espace client, tableau de bord, réservation, gestion de stock, facturation. Elle est pertinente quand vos utilisateurs doivent se connecter, saisir ou consulter des données.",
          },
          { type: "h2", text: "L'application mobile : un usage quotidien sur téléphone" },
          {
            type: "p",
            text: "Une application mobile s'installe sur le téléphone. Elle se justifie quand vous avez besoin de fonctions du téléphone (appareil photo, notifications, mode hors connexion) ou d'un usage très fréquent. Elle coûte plus cher à créer et à maintenir, car il faut la publier et la mettre à jour dans les boutiques d'applications.",
          },
          { type: "h2", text: "Trois questions pour décider" },
          {
            type: "ul",
            items: [
              "Vos utilisateurs doivent-ils se connecter ou saisir des données ? Si non, un site vitrine suffit probablement.",
              "Ont-ils besoin du téléphone (notifications, photo, mode hors connexion) ? Si oui, pensez à l'application mobile.",
              "Quels sont votre budget et votre délai ? Commencer petit puis évoluer est souvent plus sûr qu'un gros projet d'emblée.",
            ],
          },
          {
            type: "p",
            text: "Notre conseil : partez du besoin le plus simple, validez-le avec de vrais utilisateurs, puis ajoutez des fonctions. Une application web bien conçue fonctionne aussi très bien sur mobile et peut précéder une application dédiée.",
          },
        ],
      },
      en: {
        title: "Showcase site, web app or mobile app: which one to choose?",
        excerpt:
          "Three solutions, three uses. A simple guide to choosing based on your goal, your budget and your users.",
        blocks: [
          {
            type: "p",
            text: "Many digital projects start with the same question: do you need a simple website, a web application or a mobile app? The right answer depends less on the technology than on what your visitors need to be able to do.",
          },
          { type: "h2", text: "The showcase site: be found and build trust" },
          {
            type: "p",
            text: "A showcase site presents your business, your services and your contact details. It fits when the goal is to be found on Google, inspire confidence and receive enquiries or quote requests. It is the fastest solution to put in place and the cheapest to maintain.",
          },
          { type: "h2", text: "The web app: an online tool" },
          {
            type: "p",
            text: "A web application runs in the browser with nothing to install: customer area, dashboard, bookings, stock management, invoicing. It makes sense when your users need to log in, enter or look up data.",
          },
          { type: "h2", text: "The mobile app: everyday use on a phone" },
          {
            type: "p",
            text: "A mobile app is installed on the phone. It is justified when you need phone features (camera, notifications, offline mode) or very frequent use. It costs more to build and maintain, because it has to be published and updated in the app stores.",
          },
          { type: "h2", text: "Three questions to decide" },
          {
            type: "ul",
            items: [
              "Do your users need to log in or enter data? If not, a showcase site is probably enough.",
              "Do they need phone features (notifications, photos, offline mode)? If so, consider a mobile app.",
              "What are your budget and your deadline? Starting small and growing is often safer than a big project from day one.",
            ],
          },
          {
            type: "p",
            text: "Our advice: start from the simplest need, validate it with real users, then add features. A well-built web app also works very well on mobile and can come before a dedicated app.",
          },
        ],
      },
    },
  },
  {
    slug: "checklist-videosurveillance",
    date: "2026-12-10",
    readMinutes: 4,
    service: "videosurveillance",
    text: {
      fr: {
        title: "Vidéosurveillance : 6 points à vérifier avant d'installer des caméras",
        excerpt:
          "Objectif, emplacements, vision de nuit, stockage, accès à distance, réglementation : la checklist avant de choisir un système.",
        blocks: [
          {
            type: "p",
            text: "Installer des caméras ne se résume pas à acheter un kit. Un système mal pensé laisse des angles morts, produit des images inutilisables la nuit ou sature le réseau. Voici les points à vérifier avant de vous lancer.",
          },
          { type: "h2", text: "1. Définir l'objectif" },
          {
            type: "p",
            text: "Dissuader, identifier une personne, surveiller un stock ? L'objectif détermine le nombre de caméras, leur résolution et leur emplacement.",
          },
          { type: "h2", text: "2. Choisir les emplacements" },
          {
            type: "p",
            text: "Repérez les accès (portes, portails), les zones de passage et les angles morts. Évitez les contre-jours et protégez les caméras extérieures de la pluie et des chocs.",
          },
          { type: "h2", text: "3. Vérifier la vision de nuit" },
          {
            type: "p",
            text: "Regardez la portée infrarouge annoncée et jugez la qualité d'image dans l'obscurité réelle du lieu, pas seulement en plein jour.",
          },
          { type: "h2", text: "4. Dimensionner le stockage" },
          {
            type: "p",
            text: "La durée de conservation dépend du nombre de caméras, de la résolution et du mode d'enregistrement (continu ou sur détection de mouvement). Calculez la capacité du disque avant l'achat.",
          },
          { type: "h2", text: "5. Prévoir l'accès à distance et le réseau" },
          {
            type: "p",
            text: "Pour consulter les caméras sur téléphone, il faut une connexion internet stable et une configuration sécurisée : mots de passe uniques, mises à jour régulières, aucun accès ouvert sans protection.",
          },
          { type: "h2", text: "6. Respecter la réglementation" },
          {
            type: "p",
            text: "Les règles sur la vidéosurveillance et la vie privée varient selon les pays. Informez les personnes filmées, évitez de filmer les espaces privés d'autrui et renseignez-vous sur la législation locale.",
          },
          {
            type: "p",
            text: "Un petit repérage sur place, ou à partir d'un plan, évite la plupart des erreurs. C'est l'étude que nous proposons avant toute installation.",
          },
        ],
      },
      en: {
        title: "CCTV: 6 things to check before installing cameras",
        excerpt:
          "Goal, placement, night vision, storage, remote access, regulations: the checklist before choosing a system.",
        blocks: [
          {
            type: "p",
            text: "Installing cameras is more than buying a kit. A poorly planned system leaves blind spots, produces footage that is useless at night or overloads the network. Here is what to check before you start.",
          },
          { type: "h2", text: "1. Define the goal" },
          {
            type: "p",
            text: "Deter, identify a person, monitor stock? The goal determines the number of cameras, their resolution and where they go.",
          },
          { type: "h2", text: "2. Choose the locations" },
          {
            type: "p",
            text: "Mark the entrances (doors, gates), the walkways and the blind spots. Avoid backlit angles and protect outdoor cameras from rain and impacts.",
          },
          { type: "h2", text: "3. Check night vision" },
          {
            type: "p",
            text: "Look at the advertised infrared range and judge image quality in the real darkness of the site, not just in daylight.",
          },
          { type: "h2", text: "4. Size the storage" },
          {
            type: "p",
            text: "Retention time depends on the number of cameras, the resolution and the recording mode (continuous or motion-triggered). Work out the disk capacity before buying.",
          },
          { type: "h2", text: "5. Plan for remote access and the network" },
          {
            type: "p",
            text: "To watch the cameras on a phone, you need a stable internet connection and a secure setup: unique passwords, regular updates, no unprotected open access.",
          },
          { type: "h2", text: "6. Follow the regulations" },
          {
            type: "p",
            text: "Rules on CCTV and privacy vary from country to country. Inform the people being filmed, avoid filming other people's private spaces and check the local legislation.",
          },
          {
            type: "p",
            text: "A short survey on site, or from a floor plan, avoids most mistakes. It is the study we offer before any installation.",
          },
        ],
      },
    },
  },
  {
    slug: "sauvegarde-3-2-1",
    date: "2026-12-10",
    readMinutes: 3,
    service: "maintenance-depannage",
    text: {
      fr: {
        title: "La règle de sauvegarde 3‑2‑1, expliquée simplement",
        excerpt:
          "Trois copies, deux supports, une copie hors site : une méthode simple pour ne plus perdre vos données.",
        blocks: [
          {
            type: "p",
            text: "Un disque qui tombe en panne, un virus, un ordinateur volé : tôt ou tard, un appareil perd ses données. Une sauvegarde régulière est la seule vraie protection, et une règle simple aide à la construire : la règle 3-2-1.",
          },
          { type: "h2", text: "Le principe" },
          {
            type: "ul",
            items: [
              "3 copies de vos données : l'original et deux sauvegardes.",
              "2 supports différents : par exemple le disque de l'ordinateur et un disque externe.",
              "1 copie hors site : dans le cloud ou chez un proche, pour survivre à un incendie, une inondation ou un vol.",
            ],
          },
          { type: "h2", text: "Un exemple concret" },
          {
            type: "p",
            text: "Vos documents sont sur votre ordinateur (copie 1). Chaque semaine, vous les copiez sur un disque externe (copie 2, autre support). En parallèle, un service de stockage en ligne les synchronise automatiquement (copie 3, hors site).",
          },
          { type: "h2", text: "Les erreurs fréquentes" },
          {
            type: "ul",
            items: [
              "Ne jamais tester la restauration : une sauvegarde qu'on ne sait pas restaurer ne sert à rien.",
              "Laisser le disque de sauvegarde branché en permanence : un virus peut le chiffrer lui aussi.",
              "Confondre synchronisation et sauvegarde : un fichier supprimé par erreur disparaît aussi du dossier synchronisé, sauf si l'historique des versions est activé.",
            ],
          },
          {
            type: "p",
            text: "Automatisez autant que possible et testez la restauration deux fois par an. Pour mettre en place un système adapté à votre situation, ou récupérer des données perdues, c'est une prestation que nous réalisons.",
          },
        ],
      },
      en: {
        title: "The 3‑2‑1 backup rule, explained simply",
        excerpt:
          "Three copies, two media, one off-site copy: a simple method to stop losing your data.",
        blocks: [
          {
            type: "p",
            text: "A failed drive, a virus, a stolen computer: sooner or later a device loses its data. Regular backups are the only real protection, and a simple rule helps you build them: the 3-2-1 rule.",
          },
          { type: "h2", text: "The principle" },
          {
            type: "ul",
            items: [
              "3 copies of your data: the original and two backups.",
              "2 different media: for example the computer's drive and an external drive.",
              "1 off-site copy: in the cloud or at a relative's, to survive a fire, a flood or a theft.",
            ],
          },
          { type: "h2", text: "A concrete example" },
          {
            type: "p",
            text: "Your documents are on your computer (copy 1). Every week you copy them to an external drive (copy 2, different medium). Meanwhile an online storage service syncs them automatically (copy 3, off-site).",
          },
          { type: "h2", text: "Common mistakes" },
          {
            type: "ul",
            items: [
              "Never testing a restore: a backup you cannot restore is worthless.",
              "Leaving the backup drive plugged in all the time: a virus can encrypt it too.",
              "Confusing syncing with backing up: a file deleted by mistake also disappears from the synced folder, unless version history is turned on.",
            ],
          },
          {
            type: "p",
            text: "Automate as much as you can and test a restore twice a year. If you want help setting up a system that suits your situation, or recovering lost data, this is a service we provide.",
          },
        ],
      },
    },
  },
];

// Typographie française appliquée une fois pour toutes aux articles.
for (const p of posts) p.text.fr = frenchTypography(p.text.fr);

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Du plus récent au plus ancien. */
export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(date: string, lang: Locale): string {
  return new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
