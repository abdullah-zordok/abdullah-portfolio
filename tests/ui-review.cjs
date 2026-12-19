const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function run() {
  const browser = await chromium.launch();
  const errors = [];
  try {
    const page = await browser.newPage({reducedMotion:'reduce'});
    page.on('pageerror', error => errors.push(String(error)));
    page.setDefaultTimeout(6000);
    for (const prefix of ['', '/ar']) {
      await page.goto(base + (prefix || '/'));
      await page.waitForSelector('[data-sketch=on]');
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320, 360, 375, 390, 600, 768, 819, 820, 900, 1040, 1280, 1920]) {
        await page.setViewportSize({width, height:width === 320 ? 720 : 844});
        const bounds = await page.evaluate(() => {
          const rect = s => document.querySelector(s).getBoundingClientRect();
          return {
            fits: document.documentElement.scrollWidth <= innerWidth,
            bottom: rect('#project-veloce .v8-cover').bottom,
            columns: getComputedStyle(document.querySelector('.v8-grid')).gridTemplateColumns.split(' ').length,
            centered: Math.abs(rect('.v8-bio').x + rect('.v8-bio').width / 2 - innerWidth / 2) < 1,
            visible: rect('.v8-lang').height > 0,
            heading: rect('#work-title').height,
          };
        });
        assert.ok(bounds.fits && bounds.visible, prefix + ' ' + width);
        assert.equal(bounds.columns, width < 820 ? 2 : 3);
        if (width < 820) assert.ok(bounds.centered && bounds.heading < 60);
        if (width === 320 || width === 390) assert.ok(bounds.bottom <= (width === 320 ? 720 : 844) - 4, JSON.stringify(bounds));
      }
      await page.setViewportSize({width:390,height:844});
      const menu = page.locator('.v8-menu-btn');
      await menu.click();
      await page.locator('#v8-mobile-menu a').nth(1).click();
      await page.waitForURL(/#feedback$/);
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
      await page.goto(base + prefix + '/work/flowdesk');
      await page.locator('.v8-pager a').last().click();
      await page.waitForURL(base + prefix + '/work/masarifi');
      await page.locator('.v8-pager a').first().click();
      await page.waitForURL(base + prefix + '/work/flowdesk');
      await page.locator('.v8-lang').click();
      await page.waitForURL(base + (prefix ? '' : '/ar') + '/work/flowdesk');
      const invalid = await page.goto(base + prefix + '/work/missing');
      assert.equal(invalid.status(),404);
      assert.equal(await page.locator('.v8-missing a').count(),2);
    }
    assert.deepEqual(errors,[]);
    console.log('Passed 12 widths in both languages, compact layout, menu, project navigation, language switch and 404.');
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode=1; });
