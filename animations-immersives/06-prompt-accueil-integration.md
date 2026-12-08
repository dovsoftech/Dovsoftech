# 06 · Prompt : disposition de l'accueil, thèmes, responsive, commit

## Ordre de l'accueil (`src/app/[locale]/page.tsx`)

1. `OceanSkyJourney` avec `next="bestport"`. C'est l'ouverture ; elle se fond dans la section suivante.
2. `#bestport` : Qui est BESTPORT.
3. Les preuves.
4. `#chaine` : « Le terminal, en quatre fonctions ». C'est une **grille de 4 cartes numérotées** :
   - contenu : rail, pesage, stockage, chargeur, avec les textes de `media.story.items` ;
   - deux boutons : `story.ctaTerminal` vers `/terminal`, et `story.ctaCorridor` (« Parcourir le corridor en 3D ») vers `/kribi`.
5. Un séparateur, puis `#acces` (accès ouvert).
6. Kribi.
7. L'avancement.
8. Les engagements.
9. Le mot de l'Administrateur Général.
10. Les rôles.

## Prompt à coller

```text
Rends l'accueil cohérent maintenant que les deux séquences au défilement (visite 3D et quatre fonctions) sont parties
sur leurs pages (Kribi et Terminal) :
- Ordre des sections : voir docs/animations-immersives/06-prompt-accueil-integration.md.
- À la place de l'ancienne séquence, crée une section #chaine en grille de 4 cartes (1 colonne sur téléphone, 2 sur
  tablette, 4 sur grand écran), numérotées 01–04 en cuivre, avec deux liens vers /terminal et /kribi.
- Header.tsx : transparent au-dessus de [data-immersive] tant que
  scrollY < offsetTop + offsetHeight − innerHeight·1.4, puis fond normal.
- Mode sombre : vérifier chaque section, les panneaux --page, les cartes et les liens (contraste AA).
- Responsive : 390, 768, 1024 et 1440 px ; aucun débordement horizontal
  (document.documentElement.scrollWidth === innerWidth).
- Vérifie npm run typecheck et npm run build, puis teste en production (next start -p 3001) : accueil, Kribi et
  Terminal, en FR et en EN, sans erreur dans la console.
- Commit en français, sur la branche de travail ; avance rapide de main ; push sur main
  (Amplify déploie depuis main).
[BLOC DE CONTRAINTES]
```
