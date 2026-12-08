# 00 · Outils et installation

## Pile du site (déjà dans `package.json`)

| Outil | Version | Rôle |
|---|---|---|
| Next.js (Turbopack) | 16.4 | Cadre du site. **Attention** : les API diffèrent des versions connues. Lire `node_modules/next/dist/docs/` avant de coder (voir `AGENTS.md`). |
| React | 19 | |
| next-intl | 4.14 | Textes FR / EN dans `messages/fr.json` et `messages/en.json` |
| three | 0.186 | Moteur 3D |
| @react-three/fiber | 9.8 | Three.js en React (`Canvas`, `useFrame`) |
| @react-three/drei | 10.7 | `PerformanceMonitor` (définition adaptative), `Environment` |
| Tailwind CSS | 4.3 | Styles ; jetons de charte dans `globals.css` |

Aucune bibliothèque d'animation n'est nécessaire. Le défilement se lit en JavaScript pur : `scroll` puis `requestAnimationFrame`, avec `getBoundingClientRect`. Les valeurs sont posées en variables CSS (`--k`, `--o`, `--z`, `--y`). GSAP / ScrollTrigger reste une option, mais il n'est pas utilisé.

## Modules embarqués

- **Océan** : `src/components/ocean/vendor/ocean.js` et ses types `ocean.d.ts`.
  - Origine : le module de MengTo/Skills, sous licence MIT, issu de la compétence `3d-ultra-realistic-water`.
  - Contenu : vagues de Gerstner, reflets ciel et miroir, écume, sillage de Kelvin, écume de coque.
  - Deux correctifs locaux : `#include <tonemapping_fragment>` et `#include <colorspace_fragment>` en fin de shader.
- **Ciel** : `three/examples/jsm/objects/Sky.js`, cuit dans une cubemap par `useSkyCube` (`environment.tsx`).

## Compétences Claude Code (dans `~/.claude/skills/`)

Les trois compétences installées pour ce travail :

```bash
# déjà installées ; pour une autre machine, copier ces dossiers dans ~/.claude/skills/
3d-ultra-realistic-water     # l'océan (module vendor/ocean.js + démo)
scroll-world-storytelling    # récit au défilement dans un monde Three.js
scroll-experience            # parallaxe, révélations, rythme du défilement
```

Autres compétences utiles, déjà présentes : `threejs-impl-react-three-fiber`, `threejs-errors-performance`, `threejs-core-math`, `threejs-agents-model-optimizer` (gltf-transform), `blender-mcp`, `playwright-cli` et `frontend-design`.

Dans un prompt, on les appelle par leur nom : « utilise la compétence `scroll-world-storytelling` ».

## Vérification visuelle

- **playwright-cli**, en global : `npm i -g @playwright/cli@latest`.
- **Chrome système avec le GPU.** Le Chromium sans tête de Playwright tombe sur SwiftShader : 1 image/s, inutilisable pour juger la 3D. Il faut ouvrir avec la configuration `scripts/pw-gpu.json` :

  ```bash
  playwright-cli open --config=docs/animations-immersives/scripts/pw-gpu.json http://localhost:3000/fr
  ```

## Blender (pour les modèles réalistes, étape 07)

```bash
blender --version                    # Blender est déjà installé
! uvx mcp-for-blender install-addon  # à lancer SOI-MÊME (le mode auto de Claude refuse cette commande)
! blender &
# Dans Blender : touche N → onglet « BlenderMCP » → Connect
# Sketchfab : créer une clé API (compte Sketchfab → Settings → Password & API) et la saisir dans le panneau
```

L'outil MCP `blender` apparaît alors dans Claude Code. Il offre `get_addon_status`, `search_assets`, `import_asset`, `execute_blender_code` et `look`.

Pour optimiser les modèles :

```bash
npx @gltf-transform/cli optimize in.glb out.glb --compress draco --texture-compress webp --texture-size 1024
```

## Commandes du projet

```bash
npm run dev          # http://localhost:3000. Si l'hydratation casse : arrêter, supprimer .next/dev, relancer
npm run typecheck
npm run build && npx next start -p 3001   # vérification finale en production
```
