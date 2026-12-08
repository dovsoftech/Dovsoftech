# 03 · Prompt : ouverture « Océan & Ciel » (accueil)

C'est le plus gros morceau. On le lance en **6 prompts successifs**, un par étape, en vérifiant chaque étape avec une planche d'images (voir `08-verification.md`) avant de passer à la suivante.

## Le récit (7 scènes et un épilogue)

Chaque scène a son côté de texte et son point sur le trajet de la caméra :

| # | Clé | Côté du texte | Ce que voit la caméra | Point du trajet |
|---|---|---|---|---|
| 01 | `open` | titre en bas à gauche | le large au ras de l'eau ; la côte de Kribi à l'horizon | 0 |
| 02 | `sea` | droite | derrière le vraquier qui arrive, qui avance avec la page vers la côte | 2 |
| 03 | `land` | gauche | la route, où les camions montent vers le terminal ; la voie ferrée (« tracé non arrêté ») | 7,4 |
| 04 | `port` | droite | le terminal vu d'en haut, avec le culbuteur | 9 |
| 05 | `storage` | gauche | le parc de stockage, au ras des tas | 10 |
| 06 | `departure` | droite | derrière le vraquier chargé qui prend le large | 12 |
| 07 | `sky` | gauche | la montée à travers les nuages, puis le regard levé vers l'horizon | 14 |
| — | épilogue (1,15 écran) | — | l'avion passe tout près, en grand, et sort par la gauche ; brume, puis couleur de la page suivante | — |

## Réglages de référence

Ce sont les valeurs actuelles, qui fonctionnent.

```text
Unités : 1 unité = 1 mètre, échelle réelle. Vraquier 186 m × 31 m (3.1 × 60, 0.52 × 60), camion 10 m, avion 64 m,
terminal ≈ 350 m. Le repère de la visite (content/journey.ts) est agrandi de WORLD_SCALE = 60. Le rivage est à x ≈ 267 m.
Sol des installations : GROUND_Y = 2.5 m (au-dessus de la houle).

Caméra : FOV 38° (52° si largeur/hauteur < 0.9), near 1, far 60000, pas de logarithmicDepthBuffer.
Trajet au sol (x, z, h = hauteur, a = inclinaison vers le bas en degrés) :
 0 (3050,-760, 9, 3)    1 (2650,-720, 30, 9)    2 (2150,-640, 70,15)   3 (1300,-420,140,19)
 4 ( 420, 560,190,23)   5 (-620, 640,170,25)    6 (-1080,400,130,25)   7 (-760, 250, 70,21)
 8 (-230,  60, 90,25)   9 (  60, -10,170,32)   10 ( 210, -20, 60,24)  11 ( 410,  50, 70,19)
12 ( 920, -40, 90,13)  13 (1450,-140,650,24)   14 (1900,-230,1250,-5)
Courbe CatmullRom « centripetal » sur (x, 0, z) ; h et a interpolés en Catmull-Rom 1D.
Recul de la caméra = min(h / tan(a), 340), dans le sens inverse de la marche ; Euler YXZ (−a, atan2(−tx, −tz), 0).

Verrouillage au défilement (le cœur du « on se déplace avec la page ») :
  vh += ds · sin²(max(a, 26°)) / (2 · max(h, 30) · tan(FOV/2) · K) · pace(i)      K = OCEAN_GROUND_SPEED = 2.7
  pace : ×1.7 sur les indices [7.4, 9], ×6.5 sur [9, 10.2], ×4.6 sur [12, 14] (scènes proches : chacune garde son écran)
Table de 3000 échantillons → OCEAN_TOTAL_VH ≈ 11.3 écrans ; recherche par dichotomie sur vh, i ou s.
Amorti caméra : 1 − exp(−dt·7). Pointeur souris : ±0.015 / 0.025 rad.
Décalage du cadre : camera.setViewOffset(w, h, frameSide(u) · w · 0.11, 0, w, h) (pas sur téléphone).

Navires : arrivant s + lerp(1250 → 70) jusqu'au mouillage (indice 3) ; partant max(quai, s + 90).
Sillage et écume sur le navire suivi (bascule à l'indice 9.5).
Avion : Catmull-Rom « centripetal » depuis la pose finale (dist, droite, haut) : (950,470,60) → (430,110,18) → (165,−8,−6) → (95,−150,−14).
  t = smooth((u − 5.2)/0.8) · 0.36 + outro^0.8 · 0.64. Roulis 0.06 + outro·0.12.
Épilogue (o = 0 → 1 sur 1.15 écran) : brume = smooth((o − 0.68)/0.24) · 0.9 ; fond page = smooth((o − 0.84)/0.16).
Ambiance jour : soleil élévation 11°, azimut 156°, turbidité 5, rayleigh 1.4, exposition 0.62, brouillard #C4DAE8 (exp2 0.00012).
Performances : nuages sur le calque 1 (exclus du miroir), miroir sur le calque 2, miroir coupé au-dessus de 500 m,
  pas d'antialias, PerformanceMonitor bornes [40, 58] → dpr de 0.6 à 1.4 (1.15 sur téléphone), ombres coupées sur téléphone.
```

---

## Étape 1 — L'océan et le ciel

```text
Utilise les compétences 3d-ultra-realistic-water et scroll-world-storytelling.
Dans src/components/ocean/, crée la base d'une scène R3F à l'échelle réelle (1 unité = 1 m) pour l'ouverture de l'accueil :
- vendor/ocean.js : le module d'océan de la compétence (licence MIT, garder l'en-tête), avec ocean.d.ts pour les
  types utilisés ; ajouter #include <tonemapping_fragment> et <colorspace_fragment> en fin de shader de l'eau.
- environment.tsx : Sky.js cuit en cubemap (useSkyCube), soleil (Sunlight, ombres sauf sur téléphone),
  useOcean(light, skyCube, longueurNavire, largeurNavire) qui crée les vagues, le détail, la géométrie, le sillage,
  le miroir planaire (calque 2) et l'océan, avec un shader de brume (hazeGLSL) qui échantillonne la cubemap du ciel
  pour fondre l'eau dans l'horizon.
- OceanScene.tsx : Canvas (fov 38, near 1, far 60000, antialias false, powerPreference high-performance),
  PerformanceMonitor pour la définition, OceanTick en tête d'image (vagues), OceanPass en fin d'image (océan, sillage, miroir).
- Réglages d'ambiance dans src/content/oceanSky.ts (oceanMood jour / crépuscule, oceanUi pour les voiles).
Cible : 35 fps ou plus sur une Intel HD 520. Pas de logarithmicDepthBuffer.
[BLOC DE CONTRAINTES]
```

## Étape 2 — La côte, la forêt, les nuages, les installations

```text
Ajoute à la scène de l'ouverture (src/components/ocean/environment.tsx et logistics.tsx) :
- Coast : terrain en couleurs de sommets (sable, latérite, forêt), dont la hauteur est bornée pour ne jamais passer sous l'eau.
- Forest : arbres instanciés (icosaèdres), écartés du corridor route et rail (corridorDistance).
- SkyClouds : bancs de nuages en mètres, MeshBasicMaterial, sur le calque 1 (exclus du miroir).
- Road : ruban de route en shader le long de roadPath (oceanSky.ts) ; TruckHopper (trémie de réception) ;
  TruckConvoy : 7 camions-bennes de 10 m, espacés de 55 m, à 11 m/s, visibles seulement quand u est dans [1.1, 4.3].
- Terminal et train : réutiliser MineralTerminal et OreTrain (components/journey/terminal) à l'échelle 60, posés à
  GROUND_Y = 2.5 ; avance du train : 1 + 2·clamp((u − 1.5)/1.6).
- Tout ce qui est près de l'eau active le calque du miroir (useReflected).
Aucun modèle de tiers ; les formes sont construites en code.
[BLOC DE CONTRAINTES]
```

## Étape 3 — La caméra verrouillée au défilement

```text
Crée src/components/ocean/camera.ts : la caméra suit un trajet au sol (15 points, tableau dans 03-prompt, section
« Réglages de référence ») et AVANCE AU RYTHME DE LA PAGE, au lieu d'être un plan fixe derrière la page.
Je veux qu'au défilement on ait l'impression de se déplacer de section en section, avec le monde qui monte avec la page,
pas une vidéo épinglée. Recherches de référence : « scroll-based animation » (Three.js Journey), Codrops.
- Table de 3000 échantillons : position au sol, tangente, h, a, abscisse s (m) et défilement cumulé vh calculé par
  vh += ds·sin²(max(a,26°)) / (2·max(h,30)·tan(fov/2)·2.7) · pace(i).
- Exports : OCEAN_TOTAL_VH, oceanSceneVh (scène → vh), sceneCoord(vh) (0 → 6), groundS(vh), sceneS, trackS(i),
  groundAt(s, out, dir), cameraAt(vh, pos, quat), skyEnd (pose finale), frameSide(u) (−1 / +1 lissé).
- Dans OceanScene : OceanCamera, avec goal = progress·(TOTAL + OUTRO), amorti 1 − exp(−dt·7) ; elle publie s, u et
  outro dans des refs ; setViewOffset selon frameSide ; légère parallaxe au pointeur de souris.
- Aucune coupure : jamais de saut de plan ni de fondu entre plans.
[BLOC DE CONTRAINTES]
```

## Étape 4 — Les mobiles : navires et avion

```text
Crée src/components/ocean/paths.ts et craft.tsx :
- BulkCarrier (vraquier sans marque, 7 cales, en unités, agrandi par le parent ×60) : un navire arrive (il part loin
  devant la caméra, puis la caméra le rattrape au-dessus du large) jusqu'au mouillage ; un navire chargé part du quai
  devant la caméra. Les deux sont posés sur la houle (waves.height × 0.6), l'étrave dans le sens de la marche ; le
  navire suivi porte le sillage et l'écume de coque.
- Airliner détaillé, 64 m, sans livrée : hublots, winglets, entrées d'air, traînées. Il entre dans le ciel final à droite
  du texte, PUIS l'épilogue le fait passer TOUT PRÈS et EN GRAND devant la caméra avant de sortir par la gauche :
  c'est lui qui ferme la présentation et ouvre la section suivante. Courbe et formule de t : voir « Réglages de référence ».
[BLOC DE CONTRAINTES]
```

## Étape 5 — La page : textes, navigation, épilogue, cas dégradés

```text
Crée src/components/ocean/OceanSkyJourney.tsx (header[data-immersive], client) :
- Enveloppe de hauteur (OCEAN_TOTAL_VH + OCEAN_OUTRO_VH)·100svh + 100svh ; scène sticky top-0 h-[100svh], chargée
  par next/dynamic sans SSR.
- Textes = contenu de la page par-dessus la scène : titre d'ouverture (.scene-hero, lignes qui montent : keyframes
  opening-rise) en bas du premier écran ; puis un .scene-panel par scène, data-side = oceanTextSide, centré à
  oceanSceneVh[s]·100svh + 56svh ; numéro en contour cuivre, étiquette, titre serif, texte ; CTA « /terminal » sur le
  dernier. Ouverture et fermeture avec revealPanel (02-prompt-panneaux-texte).
- Voiles légers en haut (en-tête) et en bas (titre) ; badge « Visualisation » ; navigation verticale à droite
  (numéros, nom de la scène en cours, filet cuivre qui se remplit), masquée en dessous de md.
- Épilogue : un calque de brume blanche puis un calque bg-page dont les opacités suivent le défilement (formules
  ci-dessus) : la page suivante (id passé en prop next) commence exactement dans la couleur où l'image se termine.
- Lien d'évitement « Passer l'ouverture » vers #next.
- Cas dégradés : sans WebGL 2 ou en cas d'erreur (ErrorBoundary), un dégradé ciel / mer ; économie de données :
  bouton « Charger la scène » ; perte de contexte WebGL : remonter la scène ; prefers-reduced-motion :
  frameloop 'demand' et rendu au défilement seulement ; IntersectionObserver : frameloop 'never' hors écran.
- Header.tsx : l'en-tête reste transparent tant que [data-immersive] occupe l'écran.
- Textes dans messages/{fr,en}.json, sous home.ocean (kicker, title avec des « | » pour les lignes, lead, scenes.*).
[BLOC DE CONTRAINTES]
```

## Étape 6 — Réglage fin

```text
Fais une planche de 24 images de l'ouverture sur le vrai GPU (docs/animations-immersives/scripts/contact-sheet.js),
puis corrige :
- les panneaux qui se chevauchent : ajuster la table pacing ;
- le sujet caché sous le texte : ajuster frameSide et le décalage de 0.11·w ;
- les objets trop petits ou hors champ, l'avion hors cadre à la fin : décalages latéraux relatifs à la distance ;
- toute coupure ou tout saut visible entre deux images voisines.
Mesure la cadence (scripts/fps.js) : il faut 35 fps ou plus.
[BLOC DE CONTRAINTES]
```
