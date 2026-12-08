# 01 · Règles du DG, charte et liste rouge

Le PDF des réponses du DG prime sur tout, y compris sur le brief ChatGPT « Ocean & Sky ». Si une demande contredit le PDF, on **isole le conflit**. On le note dans `charterNotes` (`src/content/oceanSky.ts`) et on le signale ; on ne le tranche pas soi-même.

## Bloc de contraintes, à coller à la fin de CHAQUE prompt

```text
CONTRAINTES BESTPORT (non négociables)
- BESTPORT est une société de concession d'un terminal minéralier à Kribi : logistique, transport maritime, stockage.
  Ne JAMAIS écrire que BESTPORT est « exportateur ».
- Aucun superlatif (« world-class », « leader », « le plus… », « Moving the world », « without boundaries »).
- Textes au présent, jamais au futur : « est conçu pour », « relie », « reçoit ». Présenter l'entreprise avant ses preuves.
- Toute image non réelle porte la mention « Visualisation » (badge visible).
- Aucune image, aucun modèle, aucune marque de tiers : ni navire, ni port, ni mine, ni compagnie identifiables.
  Tout est construit en code ou importé sous licence libre (CC0 / CC-BY avec attribution) et sans marque.
- Voie ferrée : toujours accompagnée de la mention « tracé non arrêté ». Ne jamais laisser croire qu'il est décidé.
- Charte : cuivre #C2731F (accent), nuit #262524, papier #FBFAF7. Les bleus d'océan ne servent qu'aux voiles
  et au fond de repli de l'ouverture.
- Les images de référence ChatGPT (assets-src/references/, ignoré par git) servent d'inspiration uniquement : ne
  jamais les afficher, les copier dans public/, les importer, les mettre dans le bundle ni les committer.
- Textes en FR et EN dans messages/fr.json et messages/en.json, jamais en dur dans les composants.
- Mode sombre, téléphone (390 px, sans débordement horizontal), « réduire les animations », économie de données
  et absence de WebGL sont tous gérés.
- Lire node_modules/next/dist/docs/ avant d'écrire du code Next.js (version 16, API modifiées).
```

## Conflits ouverts (à faire valider par le DG)

Ils sont repris de `charterNotes` :

1. **8.9 · Ouvertures sombres.** L'ouverture est en ciel de jour. Pour s'en rapprocher, une ambiance de fin de journée existe déjà : `oceanMood.mood = 'dusk'`.
2. **6.0 · Charte.** Les bleus du brief ne servent qu'aux voiles et au fond de repli.
3. **B.4 · Superlatifs.** Ceux du brief sont écartés.
4. **8.7 · Vocabulaire.** On emploie « terminal minéralier ».
5. **8.10 · Rail.** La mention « tracé non arrêté » est présente ; le DG doit la valider.
6. **8.10 · Tiers.** Tout est construit en code.
7. **Camions.** La phrase sur l'arrivée du minerai par la route doit être validée.

## Mention à afficher

Le badge « Visualisation » se place en haut à gauche de chaque scène 3D ou générée. Clé i18n : `home.ocean.badgeTag` et `badge`.
