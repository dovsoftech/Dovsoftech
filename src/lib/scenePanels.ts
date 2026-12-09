/**
 * Panneaux de scène : chaque texte s'ouvre depuis son bord en entrant par le bas
 * de l'écran, reste ouvert au milieu, puis se referme en sortant par le haut.
 * La valeur --k (0 → 1) est posée directement en variable CSS : aucun rendu React par image.
 */

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Interpolation douce (smoothstep). */
export const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

/**
 * Règle l'ouverture d'un panneau selon sa position à l'écran.
 * @param first titre d'ouverture : il est déjà ouvert au chargement.
 * @returns l'écart au centre de l'écran (sert à repérer la scène en cours).
 */
export function revealPanel(
  el: HTMLElement,
  viewportH: number,
  first = false
): number {
  const rect = el.getBoundingClientRect();
  const center = rect.top + rect.height / 2;
  const y = 1 - center / viewportH; // 0 en bas de l'écran, 1 en haut
  const k = first
    ? 1 - smooth(clamp01((y - 0.6) / 0.3))
    : smooth(clamp01((y - 0.04) / 0.3)) *
      (1 - smooth(clamp01((y - 0.66) / 0.24)));
  el.style.setProperty("--k", k.toFixed(3));
  return Math.abs(y - 0.45);
}
