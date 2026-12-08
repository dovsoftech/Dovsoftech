/**
 * Système de « panneaux de scène », adapté du kit animations-immersives.
 * Chaque panneau ouvre (--k : 0 → 1) en entrant dans l'écran et se referme
 * en sortant. La valeur est posée en variable CSS, jamais via React par image.
 */

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Interpolation douce (smoothstep). */
export const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

/**
 * Calcule l'ouverture d'un panneau à partir de sa position à l'écran.
 * @param el le panneau (.scene-panel)
 * @returns le |y - 0,45| (écart au centre), 0 en bas, 1 en haut via y.
 */
export function revealPanel(el: HTMLElement, viewportH: number): number {
  const rect = el.getBoundingClientRect();
  const center = rect.top + rect.height / 2;
  const y = 1 - center / viewportH; // 0 en bas de l'écran, 1 en haut
  const openIn = smooth(clamp01((y - 0.04) / 0.3));
  const closeOut = 1 - smooth(clamp01((y - 0.66) / 0.24));
  const k = openIn * closeOut;
  el.style.setProperty("--k", k.toFixed(3));
  return Math.abs(y - 0.45);
}
