// Render thumbnail concepts to 1280x720 PNG. usage: node shoot.cjs <outdir> a b c
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [out, ...names] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  for (const n of names) {
    await p.goto('file://' + path.resolve(`${n}.html`)); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, `thumb_${n}.png`) });
  }
  await b.close();
})();
