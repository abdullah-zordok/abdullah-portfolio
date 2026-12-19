// Generate both downloads from the CV page, including sections collapsed on screen.
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs/promises');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function render() {
  const browser = await chromium.launch();
  try {
    const folder = path.resolve(__dirname, '../public/cv');
    await fs.mkdir(folder, { recursive: true });
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.emulateMedia({ media: 'print' });
    for (const lang of ['ar', 'en']) {
      await page.goto(new URL(lang === 'ar' ? '/ar/cv' : '/cv', base).href);
      await page.waitForSelector('.cv-identity[data-sketch=on]', { timeout: 8000 });
      await page.evaluate(() => document.fonts.ready);
      if (await page.locator('.cv-entry:visible').count() !== 4 ||
          await page.locator('.cv-extra:visible').count() !== 2 ||
          await page.locator('.cv-live:visible').count() !== 4) throw new Error('Incomplete CV');
      const pdf = await page.pdf({ format:'A4', printBackground:true, preferCSSPageSize:true, tagged:true });
      if (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length !== 1) throw new Error('Expected one A4 page');
      if (/https?:\/\/(localhost|127\.0\.0\.1)/.test(pdf.toString('latin1'))) throw new Error('Local link in CV');
      await fs.writeFile(path.join(folder, 'abdullah-zordok-cv-' + lang + '.pdf'), pdf);
      console.log(lang, pdf.length, 'bytes');
    }
  } finally { await browser.close(); }
}

render().catch(err => { console.error(err); process.exitCode = 1; });
