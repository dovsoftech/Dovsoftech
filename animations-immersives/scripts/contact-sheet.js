// Planche d'images d'une séquence au défilement (playwright-cli run-code --filename=…).
// Fait défiler la séquence par paliers réguliers et enregistre frames/fNN.png.
// SELECTOR : l'enveloppe haute de la séquence (celle qui contient la scène sticky).
async (page) => {
  const SELECTOR = 'header[data-immersive] > div.relative'; // accueil ; Kribi : '#parcours div.relative', Terminal : '#fonctions div.relative'
  const COUNT = 24;
  const WAIT = 2600; // ms : laisser la caméra amortie arriver
  const log = [];
  await page.evaluate(() => (document.documentElement.style.scrollBehavior = 'auto'));
  for (let i = 0; i < COUNT; i++) {
    const p = i / (COUNT - 1);
    await page.evaluate(
      ({ sel, p }) => {
        const h = document.querySelector(sel);
        const range = h.offsetHeight - innerHeight;
        scrollTo({ top: h.getBoundingClientRect().top + scrollY + p * range, behavior: 'instant' });
      },
      { sel: SELECTOR, p }
    );
    await page.waitForTimeout(WAIT);
    await page.screenshot({ path: `frames/f${String(i).padStart(2, '0')}.png`, timeout: 30000 });
    log.push(`${p.toFixed(3)}:${await page.evaluate(() => document.querySelector('[aria-current=step]')?.textContent ?? '-')}`);
  }
  return log.join(' ');
};
