# 02 · Prompt : panneaux de texte qui s'ouvrent et se ferment au défilement

C'est la brique partagée par les trois animations. Il faut la faire en premier.

## Résultat attendu

Chaque texte de scène est un **panneau** posé dans le flux de la page, à gauche ou à droite selon la scène :

- il monte du bas de l'écran vers le haut avec le défilement ;
- il **s'ouvre depuis son bord** (rognage `clip-path`) en entrant par le bas ;
- il reste ouvert au milieu de l'écran ;
- il **se referme** vers son bord en sortant par le haut ;
- son contenu glisse un peu et apparaît en fondu, en décalé.

La caméra 3D, de son côté, décale le sujet du côté opposé au texte. Ce décalage passe d'un côté à l'autre en douceur entre deux scènes.

## Prompt à coller

```text
Crée un système de « panneaux de scène » réutilisable pour des récits au défilement (Next.js 16, React 19, Tailwind 4).
Utilise la compétence scroll-experience.

1. src/lib/scenePanels.ts
   - revealPanel(el, viewportHeight, first = false) :
     y = 1 − (centre vertical du panneau / hauteur d'écran)   // 0 en bas de l'écran, 1 en haut
     k = smooth(clamp01((y − 0.04) / 0.3)) × (1 − smooth(clamp01((y − 0.66) / 0.24)))
     si first (titre d'ouverture, ouvert dès le départ) : k = 1 − smooth(clamp01((y − 0.6) / 0.3))
     poser --k sur l'élément (toFixed(3)) et renvoyer |y − 0.45|, qui sert à trouver la scène en cours.
     smooth(x) = x²(3 − 2x).
   - blendSide(pos, sideOf) : côté du cadre (−1 texte à gauche, +1 texte à droite) pour une position continue
     entre étapes ; il reste fixe sur [0, 0.25] et [0.75, 1] de chaque intervalle, avec une bascule lissée (smooth) entre les deux.

2. globals.css
   - .scene-panel : max-width 34rem, padding 1.6rem 1.9rem 1.9rem, radius 3px, texte papier,
     fond linear-gradient(135deg, rgba(6,59,96,.66), rgba(6,59,96,.4)), backdrop-filter blur(14px) saturate(1.15),
     ombre 0 30px 80px -30px rgba(0,20,40,.55), filet cuivre 2px sur le bord gauche,
     clip-path: inset(0 calc((1 − var(--k,1)) × 100%) 0 0), --dx: −28px.
   - .scene-panel[data-side="right"] : margin-left auto, rognage depuis la gauche, filet à droite, --dx: 28px.
   - .scene-panel > * : opacity calc(var(--k) × 1.5 − 0.5), translate3d(calc((1 − k) × var(--dx)), 0, 0).
   - Variantes : --night (fond nuit translucide, pour les scènes sombres) et --page (fond = couleur de page à 82 %,
     texte = couleur du thème : il suit le mode clair ou sombre).
   - .scene-hero : rognage vers la gauche et fondu, pour le titre d'ouverture.
   - ≤ 767 px : pleine largeur, padding réduit, plus de décalage à droite.
   - prefers-reduced-motion : pas de clip-path ni de translation (le texte reste lisible).

3. Lecture du défilement : un seul écouteur scroll/resize passif → requestAnimationFrame → update(). Aucun rendu
   React par image : les styles sont posés directement sur les éléments, setState n'est appelé que pour la scène
   en cours (barre de navigation, aria-current="step").

[coller ici le BLOC DE CONTRAINTES de 01-regles-dg-charte.md]
```

## Vérification

- Faire défiler lentement. Un panneau se déplie depuis son bord, tient au centre, puis se replie. On ne doit voir **aucune apparition brutale**.
- Mode sombre : les panneaux `--page` passent du fond papier au fond nuit.
- 390 px : les panneaux occupent toute la largeur et rien ne déborde.
