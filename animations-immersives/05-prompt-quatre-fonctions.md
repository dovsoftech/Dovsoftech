# 05 · Prompt : les quatre fonctions du terminal (page Terminal)

`ScrollStory` montre quatre schémas vidéo signalés « Visualisation » : rail, pesage, stockage et chargeur de navire. Les clips viennent de `content/media.ts` (`homeStory`) et existent en version claire et en version sombre.

Avant la réécriture, les chapitres changeaient d'un coup et une barre segmentée occupait le bas. Après la réécriture, les schémas **se fondent l'un dans l'autre au rythme du défilement**, avec un léger zoom, et les textes sont des panneaux qui alternent de côté.

## Placement

Page Terminal : `<section id="fonctions">` avec `SectionHeading` (clés `home.story`), puis `<ScrollStory next="normes" />`. La section se place juste après la visite « Suivre un lot ».

## Prompt à coller

```text
Réécris src/components/video/ScrollStory.tsx (séquence plein écran pilotée par le défilement, 4 chapitres vidéo)
pour qu'elle soit immersive et cohérente avec l'ouverture de l'accueil. Utilise la compétence scroll-experience.

- Hauteur : total·100svh + 100svh ; vidéo sticky.
- Chaque chapitre est un calque dont le style est piloté par des variables CSS posées au défilement :
    pos = p·total ; d = pos − (i + 0.5)
    --o (opacité) = 1 pour le premier avant son milieu et pour le dernier après le sien, sinon clamp(1.6 − |d|·2.2, 0, 1)
    --z (zoom)    = 1.04 + clamp(d + 0.5, 0, 1.5)·0.05
    --y           = (−d·3) %
  En mode reduced-motion : --z = 1 et --y = 0 (fondus seulement).
  Le clip n'est monté qu'à l'approche (chapitre actif ou voisin), puis gardé ; seule la vidéo active joue ;
  bouton pause (WCAG 2.2.2).
- Panneaux .scene-panel--page (ils suivent le thème clair ou sombre) dans le flux, centrés à (i + 0.5)·100svh + 50svh,
  alternant gauche / droite (sur grand écran, ceux de droite laissent de la place à la navigation) ; revealPanel.
- Supprimer la barre segmentée et la liste sr-only en double ; garder la navigation verticale (goTo vers (i + 0.5)/total).
- Thème clair : versions « papier » des schémas ; thème sombre : versions « nuit » (useDarkTheme).
- Badge « Visualisation » et lien « Passer la séquence » vers #next.
- Retirer ScrollStory de l'accueil ; le placer sur la page Terminal dans <section id="fonctions"> après la visite.
[BLOC DE CONTRAINTES]
```
