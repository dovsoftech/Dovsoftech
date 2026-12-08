// Cadence de l'ouverture à plusieurs positions (playwright-cli run-code --filename=…).
// Objectif : ≥ 35 fps sur Intel HD 520 en 1440×900.
async (page) => {
  const SELECTOR = 'header[data-immersive] > div.relative';
  const out = [];
  await page.evaluate(() => (document.documentElement.style.scrollBehavior = 'auto'));
  for (const p of [0.05, 0.3, 0.5, 0.7, 0.85, 0.98]) {
    await page.evaluate(
      ({ sel, p }) => {
        const h = document.querySelector(sel);
        const range = h.offsetHeight - innerHeight;
        scrollTo({ top: h.getBoundingClientRect().top + scrollY + p * range, behavior: 'instant' });
      },
      { sel: SELECTOR, p }
    );
    await page.waitForTimeout(3500);
    const fps = await page.evaluate(
      () =>
        new Promise((r) => {
          let n = 0;
          const t0 = performance.now();
          const step = () => (++n, performance.now() - t0 < 2500 ? requestAnimationFrame(step) : r(n / 2.5));
          step();
        })
    );
    out.push(`${p}:${fps.toFixed(1)}fps`);
  }
  return out.join(' ');
};
