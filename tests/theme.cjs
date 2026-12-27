const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function verify() {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ colorScheme: 'dark', reducedMotion: 'reduce' });
    const errors = [];
    context.on('page', p => p.on('pageerror', error => errors.push(error.message)));
    const page = await context.newPage();
    const toggle = page.locator('.theme-toggle');
    const theme = async (p, dark) => {
      await p.waitForFunction(expected => document.documentElement.dataset.theme === expected &&
        document.querySelector('.theme-toggle')?.getAttribute('aria-pressed') === String(expected === 'dark'),
        dark ? 'dark' : 'light', { timeout: 5000 });
      assert.equal(await p.evaluate(() => getComputedStyle(document.documentElement).colorScheme), dark ? 'dark' : 'light');
    };
    await page.goto(base + '/ar');
    await theme(page, true);
    assert.equal(await toggle.getAttribute('aria-label'), 'الوضع الداكن');
    const covers = page.locator('.art-box');
    const coverColors = () => covers.evaluateAll(items => items.map(el => getComputedStyle(el).backgroundColor));
    const darkCovers = await coverColors();
    assert.equal(new Set(darkCovers).size, 7);
    for (const color of darkCovers) {
      const [r, g, b] = color.match(/\d+/g).map(Number);
      assert(0.2126*r + 0.7152*g + 0.0722*b < 100, 'Bright cover in dark mode: ' + color);
    }
    await page.emulateMedia({ colorScheme: 'light' });
    await theme(page, false);
    const lightCovers = await coverColors();
    assert.notDeepEqual(lightCovers, darkCovers);
    await toggle.focus();
    await page.keyboard.press('Enter');
    await theme(page, true);
    assert.deepEqual(await coverColors(), darkCovers);
    await page.reload();
    await theme(page, true);
    await page.locator('.v8-lang').click();
    await page.waitForURL(base + '/');
    await theme(page, true);
    assert.equal(await toggle.getAttribute('aria-label'), 'Dark mode');
    const other = await context.newPage();
    await other.goto(base + '/ar/work');
    await theme(other, true);
    await other.locator('.theme-toggle').click();
    await theme(page, false);
    await page.emulateMedia({ colorScheme: 'dark' });
    await theme(page, false);
    assert.deepEqual(await coverColors(), lightCovers);
    await toggle.click();
    await theme(other, true);
    await other.close();

    for (const locale of ['', '/ar']) {
      await page.goto(base + locale + '/');
      await theme(page, true);
      for (const width of [320, 360, 390, 440, 441, 768, 819, 820, 960, 991, 1024, 1440]) {
        await page.setViewportSize({width, height: 844});
        const fits = await page.evaluate(() => {
          const bar = document.querySelector('.v8-bar');
          const rects = [...bar.children].map(el => el.getBoundingClientRect()).filter(r => r.width).sort((a,b) => a.x-b.x);
          return document.documentElement.scrollWidth <= innerWidth && bar.scrollWidth <= bar.clientWidth &&
            rects.every((r,i) => !i || r.x >= rects[i-1].right - 1);
        });
        assert(fits, locale + ' header at ' + width);
      }
      for (const route of ['/services', '/work', '/work/veloce', '/cv']) {
        await page.goto(base + locale + route);
        await theme(page, true);
        assert.equal(await page.locator('.v8').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(22, 24, 27)');
        if (route === '/services') {
          const card = page.locator('.offer-details .offer').first();
          const color = () => card.locator('.sk-fill').evaluate(el => getComputedStyle(el).fill);
          const darkColor = await color();
          await toggle.click();
          await theme(page, false);
          assert.notEqual(await color(), darkColor);
          await page.reload();
          await theme(page, false);
          await toggle.click();
          await theme(page, true);
          assert.equal(await color(), darkColor);
        }
        if (route === '/work/veloce') {
          const art = page.locator('figure > .v8-gallery-art');
          assert.notEqual(await art.locator('img').evaluate(el => getComputedStyle(el).filter), 'none');
          await art.click();
          assert.equal(await page.locator('dialog[open] img').evaluate(el => getComputedStyle(el).filter), 'none');
          await page.keyboard.press('Escape');
        }
      }
      await page.emulateMedia({ media:'print' });
      assert.equal(await page.locator('.cv-page').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(255, 255, 255)');
      assert.equal(await toggle.isVisible(), false);
      await page.emulateMedia({ media:'screen' });
    }
    for (const route of ['/preview/owner-motion', '/work/not-a-project']) {
      await page.goto(base + route);
      await theme(page, true);
      await toggle.click();
      await theme(page, false);
      await toggle.click();
      await theme(page, true);
    }
    const blocked = await browser.newPage({ colorScheme:'dark' });
    await blocked.addInitScript(() => Object.defineProperty(window, 'localStorage', {get(){ throw new Error('disabled'); }}));
    await blocked.goto(base + '/');
    await theme(blocked, true);
    await blocked.locator('.theme-toggle').click();
    await theme(blocked, false);
    assert.deepEqual(errors, []);
    console.log('System preference, keyboard, storage, language, tabs, header fit, routes, print and blocked storage passed.');
  } finally { await browser.close(); }
}
verify().catch(error => { console.error(error); process.exitCode = 1; });
