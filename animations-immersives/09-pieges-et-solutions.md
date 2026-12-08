# 09 · Pièges rencontrés et solutions

| Symptôme | Cause | Solution |
|---|---|---|
| « On a l'impression d'être sur une même section, comme une vidéo » | Scène épinglée avec une caméra qui va de plan fixe en plan fixe | Caméra **verrouillée au défilement** (formule de `camera.ts`) : le sol monte au rythme du texte. Le texte appartient à la page. |
| Transitions brusques | Fondus ou sauts entre plans | Un seul trajet continu (Catmull-Rom). Le rythme se règle avec `pacing`, jamais avec une coupure. |
| Textes qui se chevauchent (port / parc, départ / ciel) | Scènes proches sur le trajet | Table `pacing` : ralentir l'avance (×6,5, ×4,6) sur ces intervalles. |
| Objets minuscules, échelle incohérente | Monde en unités arbitraires | Tout en **mètres réels**, avec le repère de la visite × `WORLD_SCALE = 60`. |
| L'avion hors champ, ou trop loin à la fin | Décalages latéraux fixes | Points de l'avion relatifs à la pose finale `skyEnd` (distance, droite, haut). Passage final à 165 m puis 95 m. |
| 4,7 fps sur Intel HD 520 | Nuages dans le miroir, miroir plein écran, log depth buffer | Nuages sur le calque 1, exclus du miroir. Miroir réduit et coupé au-dessus de 500 m. Pas de `logarithmicDepthBuffer`. DPR adaptatif avec `PerformanceMonitor`. Résultat : 35 à 55 fps. |
| La côte et le terminal passent sous l'eau | Terrain trop bas | Hauteur du terrain bornée. Installations posées à `GROUND_Y = 2.5`. |
| Couleurs de l'eau délavées | Le shader du module n'applique ni tone mapping ni espace colorimétrique | `#include <tonemapping_fragment>` et `<colorspace_fragment>` en fin de shader. |
| Captures dans le désordre | `html { scroll-behavior: smooth }` | Mettre `scrollBehavior = 'auto'` dans les scripts de test. |
| Chromium sans tête bloqué, ou 1,3 fps | SwiftShader (rendu logiciel) | Chrome système avec le GPU : `scripts/pw-gpu.json`. |
| Erreur d'hydratation en dev | Rendu serveur périmé dans `.next/dev` | Arrêter le serveur, supprimer `.next/dev`, relancer. |
| Polices Google qui expirent (`fonts.gstatic.com`) | Réseau | Vérifier en production (`next build`), ou réessayer plus tard. Le code n'est pas en cause. |
| `pkill -f next` tue le terminal de Claude (code 144) | Le motif correspond à son propre shell | Arrêter par PID ou par l'identifiant de tâche. |
| `uvx mcp-for-blender install-addon` refusé | Le mode auto de Claude bloque l'installation | La lancer soi-même avec `! uvx …`. |
| Lien de partage ChatGPT illisible | Page rendue en JavaScript | Coller le contenu de la conversation directement dans le prompt. |
