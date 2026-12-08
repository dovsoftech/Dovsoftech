# 04 · Prompt : visite 3D du corridor (Kribi) et « Suivre un lot » (Terminal)

Le même composant, `ScrollTour`, sert à deux visites. L'ancienne version enchaînait des plans fixes, avec des textes collés au milieu de l'écran. La version réécrite suit la grammaire de l'ouverture.

## Placement

- **Kribi** (`src/app/[locale]/kribi/page.tsx`) : `<ChainJourney next="maillons" … />` (qui rend `<ScrollTour id="parcours" scene="journey" …>`), juste **avant** la section « Du gisement au navire » (`id="maillons"`).
- **Terminal** (`src/app/[locale]/terminal/page.tsx`) : `<ScrollTour scene="terminal" next="fonctions" … />`, sans repli statique (le composant gère lui-même l'absence de WebGL).

## Prompt à coller

```text
Réécris src/components/journey/ScrollTour.tsx (visite 3D pilotée par le défilement) pour la rendre immersive, dans la
même grammaire que l'ouverture de l'accueil. Utilise les compétences scroll-world-storytelling et
threejs-impl-react-three-fiber.

1. Caméra (src/components/journey/stage.tsx) :
   - stationPosition devient continu : pos = s − 0.4·sin(2πs)/(2π) (s = progression × nombre d'étapes) : la caméra
     ne s'arrête plus, elle ralentit au passage de chaque étape.
   - JourneyInput gagne un champ optionnel frame (−1 / +1) ; le Rig l'amortit (1 − exp(−dt·4)) et applique
     camera.setViewOffset(w, h, frame·w·0.13, 0, w, h) ; sur téléphone : pas de décalage horizontal mais h·0.17
     vers le haut, FOV 50 et caméra reculée ×1.3.
2. Composant :
   - SCROLL_PER_SHOT = 100 (svh) ; hauteur = (nombre de plans)·100svh + 100svh ; scène sticky.
   - sideOf(i) = i pair → gauche (−1), impair → droite (+1) ; input.frame = blendSide(p·(étapes + 1), sideOf).
   - Panneaux .scene-panel--night dans le flux, centrés à i·100svh + 55svh : un panneau d'ouverture, puis un par étape
     (numéro en contour cuivre, étiquette, titre, texte, note) et un panneau final avec le CTA ; revealPanel pour
     --k et pour trouver l'étape en cours.
   - Navigation verticale à droite (numéros + filet cuivre), aria-current="step", goTo par clic.
   - Lien « Passer la visite » vers #next ; badge « Visualisation » ; mêmes cas dégradés que l'ouverture (sans WebGL,
     économie de données, reduced-motion, perte de contexte).
3. Déplacements :
   - retirer ChainJourney de l'accueil ; l'insérer dans la page Kribi avant id="maillons" ;
   - sur la page Terminal : next="fonctions", et supprimer le repli statique.
Mention ferroviaire « tracé non arrêté » sur l'étape du transport.
[BLOC DE CONTRAINTES]
```

## Vérification

- Faire une planche de 12 images sur `/fr/kribi#parcours` et sur `/fr/terminal`. La caméra est toujours en mouvement et le sujet n'est jamais sous le panneau.
- Les textes alternent à gauche et à droite.
- En 390 px, le sujet est en haut et le panneau en bas.
