const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';
const ids = ['veloce', 'daar', 'atlas', 'roast', 'khatt', 'orbit', 'zurqa', 'aura', 'forma-studio', 'storepilot', 'flowdesk'];

async function verify() {
  const browser = await chromium.launch();
  const failures = [];
  try {
    for (const lang of ['en', 'ar']) {
      const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: lang === 'ar' ? 390 : 1440, height: 900 } });
      page.setDefaultTimeout(12000);
      page.on('pageerror', err => failures.push(err.message));
      const prefix = lang === 'ar' ? '/ar' : '';
      const grid = async count => {
        const tiles = page.locator('.v8-grid .v8-tile');
        assert.deepEqual(await tiles.evaluateAll(els => els.map(el => el.id)), ids.slice(0, count).map(id => 'project-' + id));
        assert.equal(await tiles.locator('.art-box img').count(), count);
      };
      const fit = async () => {
        for (const width of [320, 390, 768, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url() + ' overflow at ' + width);
        }
        if (lang === 'ar') await page.setViewportSize({ width: 390, height: 844 });
      };
      await page.goto(base + prefix + '/');
      await grid(6);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      const tile = page.locator('#project-veloce');
      await tile.hover();
      await page.waitForFunction(() => getComputedStyle(document.querySelector('#project-veloce .v8-preview')).opacity === '1');
      assert.notEqual(await tile.evaluate(el => getComputedStyle(el).transform), 'none');
      await page.mouse.move(0, 0);
      await page.waitForFunction(() => getComputedStyle(document.querySelector('#project-veloce .v8-preview')).opacity === '0');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.locator('.v8-all-work').click();
      await grid(ids.length);
      assert.equal(await page.locator('.v8-work-heading small').innerText(), '11 / 11');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'project-zurqa');
      await page.locator('#project-aura').click();
      await page.waitForURL(/work\/aura$/);
      await page.locator('.v8-back').click();
      await page.locator('#project-aura').waitFor();
      await page.waitForFunction(() => {
        const rect = document.getElementById('project-aura').getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= innerHeight;
      });
      await page.locator('.v8-all-work').click();
      await grid(6);
      assert.equal(await page.locator('.v8-work-heading small').innerText(), '06 / 11');
      const preview = page.locator('#project-veloce .v8-preview');
      await page.mouse.move(0, 0);
      await preview.evaluate(img => img.decode());
      assert.equal(await preview.evaluate(img => getComputedStyle(img).opacity), '0');
      await page.keyboard.press('Tab');
      assert.equal(await preview.evaluate(img => getComputedStyle(img).opacity), '1');
      assert.equal(await preview.evaluate(img => getComputedStyle(img).transform), 'none');
      await page.goto(base + prefix + '/work');
      await grid(ids.length);
      await fit();
      await page.locator('#project-daar').click();
      await page.waitForURL(/daar\?from=work$/);
      await page.locator('.v8-lang').click();
      await page.waitForURL(base + (prefix ? '' : '/ar') + '/work/daar?from=work');
      await page.locator('.v8-lang').click();
      await page.waitForURL(base + prefix + '/work/daar?from=work');
      await page.locator('.v8-back').click();
      await page.waitForURL(base + prefix + '/work#project-daar');
      for (const id of ids) {
        const res = await page.goto(base + prefix + '/work/' + id);
        assert.equal(res.status(), 200);
        assert.equal(await page.locator('h1').count(), 1);
        const links = await page.locator('.v8-project-links a').evaluateAll(els => els.map(el => el.href));
        assert(links.includes('https://github.com/abdullah-zordok/' + id), id);
        assert(links.some(link => /^https:\/\/[^/]+\.vercel\.app\/$/.test(link)), id);
        assert.equal(await page.locator('.v8-pager a').count(), 2);
        await fit();
        for (const i of [0, 1, 2]) {
          await page.locator('.gallery-tabs button').nth(i).click();
          const art = page.locator('figure > .v8-gallery-art');
          const source = await art.locator('img').evaluate(async img => {
            await img.decode();
            return img.getAttribute('src');
          });
          assert.equal(source, '/work/' + id + '/' + ['logo.svg', 'desktop.jpg', 'mobile.jpg'][i]);
          await art.click();
          await page.locator('dialog[open] img').evaluate(img => img.decode());
          await page.keyboard.press('Escape');
          await page.locator('dialog[open]').waitFor({state:'hidden'});
        }
        console.log(lang, id, 'OK');
      }
      assert.equal((await page.goto(base + prefix + '/work/not-a-project')).status(), 404);
      await page.close();
    }
    assert.deepEqual(failures, []);
  } finally { await browser.close(); }
}
verify().catch(error => { console.error(error); process.exitCode = 1; });
