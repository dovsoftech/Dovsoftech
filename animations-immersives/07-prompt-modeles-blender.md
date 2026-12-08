# 07 · Prompt : modèles réalistes via Blender (À FAIRE)

Aujourd'hui, les vraquiers, les camions, les arbres, le terminal et l'avion sont **construits en code**. Cette étape les remplace par des modèles réalistes, importés de bibliothèques libres et préparés dans Blender.

## Préalables (à faire soi-même)

```bash
! uvx mcp-for-blender install-addon
! blender &
# Dans Blender : N → onglet BlenderMCP → Connect (+ clé API Sketchfab dans le panneau)
```

Contrôle dans Claude Code : l'outil `mcp__blender__get_addon_status` doit répondre et indiquer quelles bibliothèques sont actives.

## Sources et licences

| Source | Licence | Usage |
|---|---|---|
| Poly Haven | CC0 | Textures de sol, latérite, sable, béton, roche ; ciels HDRI ; quelques arbres |
| Sketchfab | CC-BY ou CC0 **uniquement**, téléchargeables | Vraquier, camion-benne, wagon minéralier, avion. **Sans marque ni livrée** |
| Kenney / Poly Pizza | CC0 | Arbres et petits éléments en repli |

Chaque modèle retenu est noté dans un fichier `public/models/CREDITS.md`, avec son titre, son auteur, sa licence et son URL. Le badge « Visualisation » reste affiché.

## Prompt à coller

```text
Utilise les compétences blender-mcp et threejs-agents-model-optimizer.
Remplace les modèles construits en code de l'ouverture (src/components/ocean/craft.tsx, logistics.tsx,
environment.tsx) par des modèles réalistes :
1. get_addon_status, puis get_scene_info.
2. search_assets, dans cet ordre : un vraquier (bulk carrier, ~190 m), un camion-benne (~10 m), un wagon minéralier,
   un avion de ligne bimoteur (~64 m), des arbres tropicaux (2 ou 3 variantes). Ne garder que les licences CC0 ou
   CC-BY, téléchargeables, SANS logo, nom de compagnie ni livrée identifiable (sinon repeindre en blanc / gris neutre
   dans Blender).
3. import_asset ; mettre à l'échelle réelle en mètres d'après world_bounding_box ; poser sur le sol ; étrave ou nez
   orientés selon la convention de craft.tsx (navire : étrave vers −z local ; avion : nez vers +x local).
4. Nettoyer : appliquer les transformations, fusionner les matériaux, ≤ 60 k triangles par navire, ≤ 15 k par camion,
   ≤ 3 k par arbre ; textures ≤ 1024 px ; regarder le résultat avec look.
5. Exporter en GLB dans public/models/ocean/ ; optimiser :
   npx @gltf-transform/cli optimize in.glb out.glb --compress draco --texture-compress webp --texture-size 1024
6. Charger avec useGLTF (drei) dans Suspense, en gardant la version en code comme repli ; arbres et camions en
   instances (InstancedMesh ou <Instances>). Garder le calque du miroir (useReflected) pour ce qui touche l'eau.
7. Écrire public/models/CREDITS.md (titre, auteur, licence, URL).
8. Vérifier la cadence : 35 fps ou plus sur Intel HD 520 (scripts/fps.js) et la taille totale téléchargée (< 8 Mo).
[BLOC DE CONTRAINTES]
```
