const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function check() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.setDefaultTimeout(5000);
    for (const lang of ['ar', 'en']) {
      const prefix = lang === 'ar' ? '/ar' : '';
      await page.goto(base + prefix + '/');
      await page.waitForSelector('[data-sketch=on]');
      assert.equal(await page.locator('.pm-star,.pm-dot,.pm-plus').count(), 0);
      assert.equal(await page.locator('.v8-tile .art-box img').count(), 6);
      for (const width of [390, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        const backgrounds = await page.locator('.art-box').evaluateAll(async tiles => Promise.all(tiles.map(async tile => {
          const logo = tile.querySelector('img');
          await logo.decode();
          if (!logo.naturalWidth || logo.clientHeight > tile.clientHeight) throw Error('Invalid project logo');
          return getComputedStyle(tile).backgroundColor;
        })));
        assert.equal(new Set(backgrounds).size, 6);
      }
      await page.click('#project-roast');
      await page.waitForSelector('.v8-gallery[data-sketch=on]');
      for (const i of [1, 2, 0]) {
        const tab = page.locator('.gallery-tabs button').nth(i);
        await tab.click();
        assert.equal(await tab.getAttribute('aria-pressed'), 'true');
        await page.click('.v8-gallery > .v8-gallery-art');
        await page.waitForSelector('dialog[open]');
        assert.equal(await page.locator('dialog[open] img').count(), 1);
        await page.keyboard.press('Escape');
        await page.waitForSelector('dialog', { state: 'hidden' });
      }
      await page.click('.v8-nav a[href="' + prefix + '/cv"]');
      await page.waitForSelector('.cv-identity[data-sketch=on]');
      assert.equal(await page.locator('.cv-entry:visible').count(), 4);
      const cv = await page.locator('main').textContent();
      assert.match(cv, /FoxMind Tech Ltd/);
      assert.match(cv, lang === 'ar' ? /عبدالله محمود زردق/ : /Abdullah Mahmoud Zordok/);
      assert.doesNotMatch(cv, /sample|placeholder|نموذج مؤقت|سنة وسبعة شهور|1 year and 7 months/i);
      const ids = ['masarifi', 'storepilot', 'flowdesk', 'daar'];
      assert.deepEqual(await page.locator('.cv-case:visible').evaluateAll(links => links.map(a => a.pathname)),
        ids.map(id => prefix + '/work/' + id));
      assert.equal(await page.locator('.cv-links a[href*="linkedin.com/in/abdullah-zordok"]').count(), 1);
      for (const width of [320, 390, 768, 820, 1024, 1440]) {
        await page.setViewportSize({width, height:844});
        assert.ok(await page.evaluate(() =>
          document.documentElement.scrollWidth === innerWidth && ['.v8-bar','.cv-filters','.cv-title','.cv-entry','.cv-identity > div'].every(s =>
            [...document.querySelectorAll(s)].every(el => el.scrollWidth <= el.clientWidth + 1))));
      }
      const download = page.waitForEvent('download');
      await page.click('.cv-actions [download]');
      const file = await download;
      assert.equal(file.suggestedFilename(), 'abdullah-zordok-cv-' + lang + '.pdf');
      const buf = await fs.readFile(await file.path());
      assert.equal(buf.toString('ascii', 0, 5), '%PDF-');
      assert.ok(buf.equals(await fs.readFile(path.resolve(__dirname, '../public/cv', file.suggestedFilename()))));
      const buttons = page.locator('.cv-filters button');
      for (const i of [1,2,3,4]) {
        await buttons.nth(i).click();
        assert.equal(await page.locator('.cv-entry:visible').count(), 1);
        assert.equal(await buttons.nth(i).getAttribute('aria-pressed'), 'true');
      }
      const toggle = page.locator('.cv-entry:visible button');
      await toggle.click();
      assert.ok(await page.locator('#cv-education').isVisible());
      await toggle.click();
      assert.ok(!await page.locator('#cv-education').isVisible());
      await page.emulateMedia({media:'print'});
      assert.equal(await page.locator('.cv-entry:visible').count(), 4);
      assert.equal(await page.locator('.cv-case:visible').count(), 0);
      assert.equal(await page.locator('.cv-live:visible').count(), ids.length);
      assert.equal(await page.locator('.cv-extra:visible').count(), 2);
      await page.emulateMedia({media:'screen'});
    }
    assert.deepEqual(errors, []);
    console.log('Gallery, CV navigation, sections, print and both downloads passed.');
  } finally { await browser.close(); }
}

check().catch(err => { console.error(err); process.exitCode = 1; });

