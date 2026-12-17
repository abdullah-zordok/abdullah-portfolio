const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function verifyHomepage() {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const open = async (viewport, options = {}) => {
    const page = await browser.newPage({ viewport, ...options });
    page.on('pageerror', error => errors.push(error.message));
    return page;
  };
  try {
    // Desktop, English
    const page = await open({ width: 1440, height: 900 });
    const response = await page.goto(base + '/', { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200, 'Homepage must serve');
    await page.getByRole('heading', { level: 1, name: /first name.*last name/i }).waitFor();
    for (const id of ['work', 'feedback', 'services', 'contact']) assert.equal(await page.locator('#' + id).count(), 1, 'Missing section: ' + id);
    assert.equal(await page.locator('video, iframe, audio').count(), 0, 'No media players until real files exist');
    const primary = page.locator('.v8-btn--primary[href="#work"]');
    assert.equal(await primary.evaluate(el => getComputedStyle(el).color), 'rgb(255, 255, 255)', 'Primary button text must be visible');
    assert.equal(await page.locator('.v8-nav a[href="#services"]').count(), 1, 'Services must be in the header');
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal overflow at ' + width);
    }

    // Open a project and come back to the same tile
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('#project-atlas').click();
    await page.waitForURL(/\/work\/atlas$/);
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.locator('.v8-back').click();
    await page.waitForURL(/\/#project-atlas$/);
    await page.waitForTimeout(300);
    assert.ok(await page.locator('#project-atlas').evaluate(el => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }), 'Back must return to the same tile');

    // Phone: first project row above the fold, menu behaviour
    const phone = await open({ width: 390, height: 844 }, { hasTouch: true, isMobile: true });
    await phone.goto(base + '/', { waitUntil: 'networkidle' });
    await phone.locator('.v8-btn--primary[href="#work"]').tap();
    await phone.waitForURL(/#work$/);
    await phone.waitForFunction(() => document.getElementById('work').getBoundingClientRect().top < 120);
    const firstRow = await phone.locator('.v8-grid li').first().evaluate(el => el.getBoundingClientRect().bottom);
    assert.ok(firstRow <= 844, 'First project row must be visible at 390x844 (bottom ' + firstRow + ')');
    const peek = phone.locator('.v8-grid .peek');
    await peek.first().tap();
    await phone.waitForFunction(() => getComputedStyle(document.querySelector('#project-veloce .v8-preview')).opacity === '1');
    await peek.nth(1).tap();
    assert.equal(await peek.first().getAttribute('aria-pressed'), 'false');
    assert.equal(await peek.nth(1).getAttribute('aria-pressed'), 'true');
    await peek.nth(1).tap();
    assert.equal(await phone.locator('.peek[aria-pressed=true]').count(), 0);
    assert.ok(phone.url().endsWith('#work'), 'Previewing a card must stay on the homepage');
    await phone.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
    const trigger = phone.locator('.v8-menu-btn');
    await trigger.click();
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true');
    assert.equal(await phone.locator('#v8-mobile-menu a[href="#services"]').count(), 1, 'Services must be in the phone menu');
    await phone.keyboard.press('Escape');
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false', 'Escape must close the menu');
    assert.ok(await trigger.evaluate(el => el === document.activeElement), 'Focus must return to the menu button');

    // Arabic
    const ar = await open({ width: 390, height: 844 });
    assert.equal((await ar.goto(base + '/ar', { waitUntil: 'networkidle' })).status(), 200);
    assert.equal(await ar.locator('.v8').getAttribute('dir'), 'rtl');
    assert.equal((await ar.goto(base + '/ar/work/atlas', { waitUntil: 'networkidle' })).status(), 200);
    assert.ok(await ar.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Arabic project page overflows');

    // Old preview address redirects
    await ar.goto(base + '/preview/v8/work/b');
    assert.ok(ar.url().endsWith('/work/daar'), 'Old preview links must redirect');

    // Reduced motion
    const calm = await open({ width: 1440, height: 900 }, { reducedMotion: 'reduce' });
    await calm.goto(base + '/', { waitUntil: 'networkidle' });
    assert.equal(await calm.locator('.v8-disc').evaluate(el => getComputedStyle(el).animationName), 'none', 'Reduced motion must not animate');
    assert.equal(await calm.locator('.v8-hero').evaluate(el => el.getAnimations({subtree:true}).length), 0);

    assert.deepEqual(errors, [], 'Page errors: ' + errors.join(' | '));
    console.log('homepage v8.3: all checks passed');
  } finally {
    await browser.close();
  }
}

verifyHomepage().catch(error => { console.error(error); process.exit(1); });

