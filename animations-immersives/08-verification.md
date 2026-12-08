# 08 · Vérification

## 1. Planche d'images sur le vrai GPU

```bash
npm run dev    # ou : npm run build && npx next start -p 3001
playwright-cli open --config=docs/animations-immersives/scripts/pw-gpu.json http://localhost:3000/fr
playwright-cli run-code --filename=docs/animations-immersives/scripts/contact-sheet.js
# → frames/f00.png … f23.png, à regarder dans l'ordre (ou les assembler : montage, ImageMagick)
```

Le script fait défiler l'ouverture par paliers réguliers. Il attend que la caméra amortie arrive avant de prendre chaque image. Pour une autre animation, changer `SELECTOR`, par exemple `#parcours > div.relative` ou `#fonctions`.

**Ce qu'il faut regarder :**
- Entre deux images voisines, le monde a **avancé** : on ne doit voir ni le même plan, ni un saut.
- Un seul panneau est ouvert à la fois, et il est du côté opposé au sujet.
- Les objets ont une taille crédible : le navire remplit le cadre en scène 02, les camions sont lisibles en scène 03.
- À la fin, l'avion passe en grand, puis la brume monte, puis la section suivante apparaît dans la même couleur.

## 2. Cadence

```bash
playwright-cli run-code --filename=docs/animations-immersives/scripts/fps.js
```

Objectif : 35 fps ou plus sur Intel HD 520 en 1440×900, à toutes les positions.

## 3. Thèmes, mobile, accessibilité

```bash
playwright-cli set-color-scheme dark          # puis repasser la planche
playwright-cli resize 390 844
playwright-cli eval "document.documentElement.scrollWidth === innerWidth"   # doit renvoyer true
playwright-cli set-reduced-motion reduce      # plans fixes, panneaux sans rognage, aucune animation propre
playwright-cli console error                  # rien
```

Vérifier aussi sans WebGL : `chrome --disable-webgl` affiche le dégradé et les textes. En économie de données, le bouton « Charger la scène » doit apparaître.

## 4. Production

```bash
npm run typecheck
npm run build
npx next start -p 3001     # accueil, /kribi, /terminal en FR et en EN : aucune erreur
git check-ignore assets-src/references && echo "références bien ignorées"
grep -r "references" .next/static | head   # doit être vide : aucune image de référence dans le bundle
```
