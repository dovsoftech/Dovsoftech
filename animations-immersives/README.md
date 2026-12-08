# Animations immersives BESTPORT : prompts, étapes et outils

Ce dossier rassemble ce qu'il faut pour **refaire, modifier ou prolonger** les trois animations immersives du site.
On peut les refaire dans ce dépôt, dans une branche neuve ou dans un autre projet.

| Animation | Page | Composant |
|---|---|---|
| Ouverture « Océan & Ciel » (du large au ciel, l'avion qui ferme) | Accueil `/` | `src/components/ocean/*` |
| Visite 3D du corridor (carrière → rail → terminal → navire) | Kribi `/kribi#parcours` | `src/components/journey/ScrollTour.tsx` + `ChainJourney.tsx` |
| Visite 3D « Suivre un lot » | Terminal `/terminal` | `ScrollTour.tsx` (`scene="terminal"`) |
| Les quatre fonctions du terminal (schémas qui se fondent) | Terminal `/terminal#fonctions` | `src/components/video/ScrollStory.tsx` |

Les trois animations partagent un même système de **panneaux de texte**, dans `src/lib/scenePanels.ts` et `.scene-panel` dans `globals.css`.

## Mode d'emploi

1. Installer les outils : [`00-outils.md`](00-outils.md).
2. Lire les règles du DG et de la charte : [`01-regles-dg-charte.md`](01-regles-dg-charte.md). Le **bloc de contraintes** qu'il contient se colle à la fin de chaque prompt.
3. Lancer les prompts **dans l'ordre**, un par session Claude Code, en vérifiant chaque étape avant de passer à la suivante :

| # | Fichier | Ce qu'il produit |
|---|---|---|
| 1 | [`02-prompt-panneaux-texte.md`](02-prompt-panneaux-texte.md) | Le système de panneaux gauche / droite qui s'ouvrent et se ferment au défilement |
| 2 | [`03-prompt-ouverture-ocean-ciel.md`](03-prompt-ouverture-ocean-ciel.md) | L'ouverture 3D de l'accueil. C'est le gros morceau : il se fait en 6 étapes |
| 3 | [`04-prompt-visite-corridor.md`](04-prompt-visite-corridor.md) | La visite 3D réécrite (Kribi et Terminal) |
| 4 | [`05-prompt-quatre-fonctions.md`](05-prompt-quatre-fonctions.md) | La séquence des quatre fonctions (Terminal) |
| 5 | [`06-prompt-accueil-integration.md`](06-prompt-accueil-integration.md) | La disposition de l'accueil, le mode sombre, le responsive, le commit |
| 6 | [`07-prompt-modeles-blender.md`](07-prompt-modeles-blender.md) | **À faire** : remplacer les modèles construits en code par des modèles réalistes |

4. Vérifier : [`08-verification.md`](08-verification.md). Il couvre les planches d'images sur le vrai GPU, la cadence, le mode sombre, le mobile et la compilation de production. Les scripts sont dans [`scripts/`](scripts/).
5. En cas de problème, consulter [`09-pieges-et-solutions.md`](09-pieges-et-solutions.md), qui recense ce qui a déjà cassé et comment on l'a réparé.

## Les principes à garder

- **Le monde bouge avec la page.** On ne fait pas une vidéo épinglée. La caméra avance au sol d'une distance calculée pour que le sol monte à l'écran au rythme du texte. On a l'impression de passer **de section en section**, et non de regarder un film derrière la page.
- **Aucune coupure.** Pas de plans fixes reliés par des fondus. Le trajet de caméra est continu ; il ralentit simplement là où une scène se tient.
- **Le texte appartient à la page.** Les panneaux défilent du bas vers le haut avec le contenu. Ils s'ouvrent depuis leur bord en entrant, puis se referment en sortant, et alternent à gauche et à droite. Le cadre de la caméra glisse pour que le sujet reste du côté opposé au texte.
- **Une fin qui ouvre la suite.** L'avion passe tout près et en grand, puis la brume blanchit l'image, puis la couleur de la section suivante la recouvre. La page reprend sans rupture.
- **Le site reste lisible pour tous.**
  - Sans WebGL : un dégradé ciel / mer, et les textes restent.
  - En économie de données : la 3D attend un clic.
  - Avec « réduire les animations » : des plans fixes, rendus seulement au défilement.
  - Partout : mode sombre, téléphone en 390 px sans débordement horizontal.

## Ne jamais faire

- Afficher, copier dans `public/`, importer ou committer les **images de référence ChatGPT**. Elles restent dans `assets-src/references/`, qui est ignoré par git.
- Montrer un navire, un port, une mine ou une marque d'un tiers.
- Laisser croire que le tracé ferroviaire est arrêté.
- Voir [`01-regles-dg-charte.md`](01-regles-dg-charte.md) pour la liste complète.
