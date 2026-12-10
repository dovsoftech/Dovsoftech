/**
 * Textes du site en français. La version anglaise (en.ts) doit avoir exactement
 * la même structure : TypeScript signale toute clé oubliée.
 */
export const fr = {
  site: {
    tagline: "La technologie au service de votre réussite",
    description:
      "DovSofTech, entreprise informatique : développement web et mobile, maintenance, réseaux, vidéosurveillance, formation et vente de matériel, pour des clients dans le monde entier.",
    homeTitle: "DovSofTech — Développement web, réseaux et maintenance informatique",
    homeSocialTitle: "DovSofTech — Entreprise informatique, partout dans le monde",
    ogAlt: "DovSofTech — services informatiques dans le monde entier",
    ogEyebrow: "Dans le monde entier",
    ogLine: "Développement web et mobile, réseaux, maintenance et vidéosurveillance",
  },

  common: {
    skip: "Aller au contenu",
    quote: "Demander un devis",
    whatsapp: "WhatsApp",
    writeWhatsapp: "Écrire sur WhatsApp",
    discover: "Découvrir",
    seeDetail: "Voir le détail",
    home: "Accueil",
    breadcrumb: "Fil d'Ariane",
    visual: "Visualisation",
    logoAlt: "Logo DovSofTech",
    readMore: "Lire l'article",
    minutes: "min de lecture",
  },

  nav: {
    home: "Accueil",
    services: "Services",
    projects: "Réalisations",
    about: "À propos",
    blog: "Blog",
    contact: "Contact",
    main: "Navigation principale",
    mobile: "Navigation mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    homeAria: "DovSofTech — retour à l'accueil",
    themeToLight: "Passer en mode clair",
    themeToDark: "Passer en mode sombre",
    language: "Langue",
    switchTo: "Passer le site en",
  },

  footer: {
    about: "Entreprise informatique au service de clients dans le monde entier.",
    services: "Services",
    servicesAria: "Nos services (pied de page)",
    links: "Liens",
    linksAria: "Liens (pied de page)",
    contact: "Contact",
    zone: "Dans le monde entier",
    rights: "Tous droits réservés.",
  },

  whatsapp: {
    aria: "Discuter sur WhatsApp",
    hello: "Bonjour DovSofTech,",
    info: "Bonjour DovSofTech, j'aimerais un renseignement.",
    quote: "Bonjour DovSofTech, j'aimerais un devis.",
    question: "Bonjour DovSofTech, j'ai une question :",
    service: "Bonjour DovSofTech, je souhaite un devis : {service}.",
  },

  hero: {
    aria: "Présentation de DovSofTech",
    scroll: "Faites défiler",
    scenes: [
      {
        label: "Entreprise informatique · Dans le monde entier",
        title: "Développement web et mobile, réseaux et maintenance informatique, où que vous soyez",
        text: "DovSofTech conçoit vos sites et applications, installe et sécurise vos réseaux, et entretient vos équipements. Un interlocuteur unique, du premier échange au suivi.",
        cta: "",
      },
      {
        label: "Développement",
        title: "Des logiciels conçus pour vous",
        text: "Sites vitrines, boutiques en ligne, applications web et mobiles : chaque écran est pensé pour vos visiteurs et reste rapide, même sur une connexion modeste.",
        cta: "Voir le développement",
      },
      {
        label: "Réseaux",
        title: "Vos espaces, reliés et protégés",
        text: "Câblage structuré, Wi-Fi professionnel, configuration des routeurs et sécurisation des accès pour bureaux, écoles et commerces.",
        cta: "Voir les réseaux",
      },
      {
        label: "Surveillance et maintenance",
        title: "Garder un œil, intervenir vite",
        text: "Caméras HD consultables à distance depuis votre téléphone, dépannage et entretien de vos équipements, à distance ou sur place selon votre zone.",
        cta: "Voir la vidéosurveillance",
      },
      {
        label: "Dans le monde entier",
        title: "Un partenaire, où que vous soyez",
        text: "Particuliers, commerces, écoles et PME : nous travaillons avec des clients du monde entier, par visioconférence, WhatsApp ou e-mail. Décrivez-nous votre besoin, le devis est gratuit.",
        cta: "",
      },
    ],
  },

  services: {
    items: {
      "developpement-web-mobile": {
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
      },
      "maintenance-depannage": {
        title: "Maintenance & dépannage",
        short: "Diagnostic, réparation et entretien de vos équipements.",
        description:
          "Maintenance préventive et corrective de vos ordinateurs et logiciels, avec un dépannage rapide à distance ou sur place.",
        items: [
          "Diagnostic et réparation matérielle",
          "Nettoyage et optimisation système",
          "Récupération de données",
          "Installation de logiciels et systèmes",
        ],
      },
      reseaux: {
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
      },
      videosurveillance: {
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
      },
      formation: {
        title: "Formation",
        short: "Montée en compétences en informatique.",
        description:
          "Sessions de formation pratiques, en ligne ou en présentiel, en individuel ou en groupe, pour maîtriser les outils numériques du quotidien et du travail.",
        items: [
          "Bureautique (Word, Excel, PowerPoint)",
          "Initiation à l'informatique",
          "Création de contenu et réseaux sociaux",
          "Programmes sur mesure pour entreprises",
        ],
      },
      "vente-materiel": {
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
      },
    },
    list: {
      title: "Services informatiques",
      socialTitle: "Services informatiques | DovSofTech",
      description:
        "Développement web et mobile, maintenance et dépannage, réseaux, vidéosurveillance, formation et vente de matériel informatique, pour particuliers et entreprises dans le monde entier.",
      eyebrow: "Services",
      heroTitle: "Tout l'informatique, un seul partenaire",
      heroText:
        "Des prestations adaptées aux particuliers, aux commerces, aux écoles et aux entreprises, où qu'ils se trouvent.",
    },
    detail: {
      titleTpl: "{title} : services informatiques",
      eyebrow: "Service",
      includesEyebrow: "Au programme",
      includesTitle: "Ce que comprend ce service",
      stepsEyebrow: "Comment ça se passe",
      stepsTitle: "De votre demande à la livraison",
      others: "Nos autres services",
    },
    steps: [
      {
        title: "Vous nous écrivez",
        text: "Par le formulaire, WhatsApp ou téléphone : décrivez votre besoin en quelques lignes.",
      },
      {
        title: "Vous recevez un devis",
        text: "Clair, détaillé, gratuit et sans engagement. Vous décidez ensuite.",
      },
      {
        title: "Nous réalisons et suivons",
        text: "La prestation est menée avec un point d'avancement, puis un suivi après livraison.",
      },
    ],
  },

  strengths: [
    {
      title: "Joignables où que vous soyez",
      text: "Un échange direct par téléphone, WhatsApp, e-mail ou visioconférence.",
      icon: "globe",
    },
    {
      title: "Réactivité",
      text: "Des réponses et des interventions rapides pour vos dépannages et urgences.",
      icon: "zap",
    },
    {
      title: "Solutions abordables",
      text: "Des prestations adaptées aux budgets des particuliers et des PME.",
      icon: "wallet",
    },
    {
      title: "Travail soigné",
      text: "Un accompagnement complet, de l'étude à la mise en service.",
      icon: "check-circle",
    },
  ],

  home: {
    meta: {
      title: "DovSofTech — Développement web, réseaux et maintenance informatique",
      socialTitle: "DovSofTech — Entreprise informatique, partout dans le monde",
      description:
        "Développement web et mobile, maintenance, réseaux, vidéosurveillance, formation et vente de matériel. DovSofTech accompagne particuliers et entreprises dans le monde entier. Devis gratuit.",
    },
    trust: [
      { icon: "wallet", title: "Devis gratuit", text: "Sans engagement, adapté à votre budget." },
      {
        icon: "globe",
        title: "Dans le monde entier",
        text: "Travail à distance, intervention sur place étudiée selon votre zone.",
      },
      {
        icon: "whatsapp",
        title: "Joignables sur WhatsApp",
        text: "Un message suffit pour démarrer.",
      },
      {
        icon: "handshake",
        title: "Un seul interlocuteur",
        text: "Du premier échange jusqu'au suivi.",
      },
    ],
    services: {
      eyebrow: "Nos services",
      title: "Six domaines, un seul interlocuteur",
      text: "Du site web à la caméra de surveillance, une seule équipe prend en charge l'ensemble de vos besoins informatiques.",
    },
    audiences: {
      eyebrow: "Pour qui ?",
      title: "Des solutions pour chaque type de client",
      text: "Particulier, commerçant, école ou entreprise : nous adaptons la solution à votre usage et à votre budget.",
      items: [
        {
          title: "Particuliers",
          text: "Un ordinateur lent, une panne, un achat à conseiller ou une première prise en main : nous vous guidons, à distance ou sur place selon votre zone.",
          services: ["maintenance-depannage", "vente-materiel", "formation"],
        },
        {
          title: "Commerces et boutiques",
          text: "Un site pour être trouvé, un réseau fiable et des caméras pour surveiller le point de vente à distance.",
          services: ["developpement-web-mobile", "reseaux", "videosurveillance"],
        },
        {
          title: "Écoles et centres de formation",
          text: "Des salles équipées, un réseau stable pour tous les postes, et des sessions pour former élèves et personnel.",
          services: ["reseaux", "formation", "vente-materiel"],
        },
        {
          title: "PME et entreprises",
          text: "Des applications adaptées à votre activité, un parc informatique entretenu et des accès sécurisés.",
          services: ["developpement-web-mobile", "maintenance-depannage", "reseaux"],
        },
      ],
    },
    method: {
      eyebrow: "Notre méthode",
      title: "Quatre étapes, sans surprise",
      text: "Un processus simple et transparent, du premier échange jusqu'au suivi après livraison.",
      steps: [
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
      ],
    },
    commitments: {
      eyebrow: "Nos engagements",
      title: "Ce que vous pouvez attendre de nous",
      imageAlt: "Visualisation d'une ville connectée, de nuit",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions fréquentes",
      text: "Les réponses aux questions que l'on nous pose le plus souvent.",
      another: "Une autre question ?",
      onWhatsapp: "Posez-la sur WhatsApp",
      or: "ou",
      viaForm: "via le formulaire",
      items: [
        {
          q: "Comment obtenir un devis ?",
          a: "Remplissez le formulaire de la page Contact, écrivez-nous un e-mail ou un message WhatsApp. Après un court échange sur votre besoin, vous recevez un devis détaillé, gratuit et sans engagement.",
        },
        {
          q: "Travaillez-vous avec des clients à l'étranger ?",
          a: "Oui, nous travaillons avec des clients dans le monde entier. Le développement, la maintenance à distance, la formation en ligne et le conseil se font par visioconférence, WhatsApp et e-mail. Pour une installation sur place (câblage, caméras) ou une livraison de matériel, nous étudions la faisabilité selon votre zone : contactez-nous.",
        },
        {
          q: "Dans quelles langues travaillez-vous ?",
          a: "Nous travaillons en français et en anglais, à l'oral comme à l'écrit.",
        },
        {
          q: "Comment se passe un dépannage ?",
          a: "Selon la panne, le diagnostic peut se faire à distance ou sur place selon votre zone ; certaines réparations matérielles nécessitent un passage en atelier. Nous vous informons du mode d'intervention dès le diagnostic.",
        },
        {
          q: "Proposez-vous un suivi après la livraison d'un site web ?",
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
      ],
    },
  },

  about: {
    meta: {
      title: "À propos",
      socialTitle: "À propos | DovSofTech",
      description:
        "DovSofTech, entreprise informatique : notre mission, nos valeurs et notre façon de travailler avec des clients du monde entier.",
    },
    eyebrow: "À propos",
    heroTitle: "Rendre la technologie utile et accessible",
    heroText:
      "DovSofTech est née d'une conviction : chaque particulier et chaque entreprise mérite un accès simple et fiable aux technologies.",
    who: {
      eyebrow: "Qui sommes-nous ?",
      title: "Une entreprise informatique qui travaille avec le monde entier",
      p1: "DovSofTech accompagne particuliers, commerces, écoles et entreprises dans leurs besoins numériques : création de sites web et d'applications, maintenance d'équipements, installation de réseaux et de vidéosurveillance, formation et fourniture de matériel.",
      p2: "Notre ambition : rendre la technologie utile, accessible et durable pour tous, avec un interlocuteur unique du premier échange jusqu'au suivi.",
      imageAlt: "Visualisation d'une ville numérique, de nuit",
    },
    values: {
      eyebrow: "Nos valeurs",
      title: "Ce qui guide notre travail",
      items: [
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
      ],
    },
    commitments: {
      eyebrow: "Nos engagements",
      title: "Ce que vous pouvez attendre de nous",
    },
  },

  contact: {
    meta: {
      title: "Contact et devis gratuit",
      socialTitle: "Contact et devis gratuit | DovSofTech",
      description:
        "Contactez DovSofTech : formulaire de devis, téléphone, WhatsApp et e-mail. Devis gratuit et sans engagement, pour des clients dans le monde entier.",
    },
    eyebrow: "Contact",
    heroTitle: "Parlons de votre projet",
    heroText:
      "Décrivez votre besoin : devis gratuit et sans engagement. Vous pouvez aussi nous joindre directement par téléphone ou WhatsApp.",
    details: {
      title: "Coordonnées",
      phoneHint: "Téléphone — cliquez pour appeler",
      whatsappHint: "Discussion instantanée",
      emailHint: "Écrivez-nous par e-mail",
      zoneTitle: "Dans le monde entier",
      zoneText: "Visioconférence, WhatsApp et e-mail",
    },
    form: {
      name: "Nom complet",
      phone: "Téléphone",
      email: "E-mail",
      service: "Service concerné",
      choose: "— Choisir un service —",
      other: "Autre",
      message: "Message",
      honeypot: "Site web",
      send: "Envoyer le message",
      sending: "Envoi en cours…",
      success: "Message envoyé ! Nous vous répondrons dans les meilleurs délais.",
      fail: "L'envoi a échoué. Réessayez ou contactez-nous par WhatsApp.",
      errName: "Veuillez indiquer votre nom (2 caractères minimum).",
      errPhone: "Numéro de téléphone invalide.",
      errEmail: "Adresse e-mail invalide.",
      errMessage: "Votre message doit contenir au moins 10 caractères.",
    },
  },

  projects: {
    meta: {
      title: "Réalisations",
      socialTitle: "Réalisations | DovSofTech",
      description:
        "Les réalisations de DovSofTech : projets web, applications mobiles, réseaux et installations de vidéosurveillance.",
    },
    eyebrow: "Réalisations",
    heroTitle: "Nos travaux",
    heroTextFilled: "Une sélection de nos interventions et projets. Filtrez par domaine pour explorer.",
    heroTextEmpty: "Nos premières réalisations seront présentées ici prochainement.",
    emptyHelp: "En attendant, décrivez-nous votre besoin :",
    emptyLink: "demander un devis gratuit",
    filterAria: "Filtrer les réalisations par catégorie",
    categories: {
      tous: "Tous",
      web: "Web",
      mobile: "Mobile",
      reseaux: "Réseaux",
      videosurveillance: "Vidéosurveillance",
    },
  },

  blog: {
    meta: {
      title: "Blog informatique : conseils et guides",
      socialTitle: "Blog | DovSofTech",
      description:
        "Conseils pratiques de DovSofTech : choisir son site ou son application, sécuriser ses données, bien installer des caméras de surveillance.",
    },
    eyebrow: "Blog",
    heroTitle: "Conseils et guides pratiques",
    heroText:
      "Des explications simples pour décider, sécuriser et bien équiper votre activité numérique.",
    publishedOn: "Publié le",
    backToBlog: "Retour au blog",
    related: "Pour aller plus loin",
    relatedText: "Cet article est lié à notre service",
    moreTitle: "À lire aussi",
    articleAria: "Article",
    ctaTitle: "Un besoin précis ? Parlons-en.",
    ctaText:
      "Décrivez-nous votre situation : nous revenons vers vous avec des conseils adaptés et un devis gratuit.",
  },

  cta: {
    title: "Un projet, un besoin, une panne ?",
    text: "Décrivez-nous votre situation : nous revenons vers vous avec un devis gratuit et sans engagement.",
    phone: "Téléphone",
    email: "E-mail",
    zone: "Zone d'intervention",
    zoneValue: "Dans le monde entier",
  },

  notFound: {
    title: "Page introuvable",
    text: "La page que vous cherchez n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
};

export type Dictionary = typeof fr;
