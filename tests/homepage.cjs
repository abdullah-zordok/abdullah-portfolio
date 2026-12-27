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
    const checkWhatsApp = async p => {
      for (const area of ['.v8-actions', '#contact']) {
        const link = p.locator(area).getByRole('link', { name: /واتساب|WhatsApp/ });
        assert.equal(await link.getAttribute('href'), 'https://wa.me/966544069689');
        assert.equal(await link.getAttribute('data-metric'), 'contact');
      }
    };
    // Desktop, English
    const page = await open({ width: 1440, height: 900 });
    const checkPortrait = async p => {
      const portrait = await p.locator('.v8-photo img').evaluate(async img => {
        await img.decode();
        return {
          path: new URL(img.currentSrc).pathname,
          count: performance.getEntriesByType('resource').filter(r => r.name === img.currentSrc).length,
          priority: img.fetchPriority,
        };
      });
      assert.match(portrait.path, /\.webp$/);
      assert.equal(portrait.count, 1, 'Load the selected portrait only once');
      assert.equal(portrait.priority, 'high');
    };
    const response = await page.goto(base + '/', { waitUntil: 'networkidle' });
    await checkPortrait(page);
    await checkWhatsApp(page);
    assert.equal(response.status(), 200, 'Homepage must serve');
    await page.getByRole('heading', { level: 1, name: /abdullah.*zordok/i }).waitFor();
    for (const id of ['work', 'feedback', 'services', 'contact']) assert.equal(await page.locator('#' + id).count(), 1, 'Missing section: ' + id);
    assert.equal(await page.locator('video, iframe, audio').count(), 6);
    assert.deepEqual(await page.locator('#feedback video[preload="none"]:not([autoplay])').evaluateAll(
      videos => videos.map(video => video.getAttribute('src'))
    ), ['/reviews/ai-recommendation.mp4', '/reviews/expense-ai.mp4', '/reviews/dashboard-original.mp4', '/reviews/speed.mp4', '/reviews/marketing.mp4', '/reviews/delivery.mp4']);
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
    await checkPortrait(phone);
    assert.equal(await phone.evaluate(() => performance.getEntriesByType('resource')
      .filter(entry => decodeURIComponent(entry.name).includes('/desktop.jpg')).length), 0);
    const trigger = phone.locator('.v8-menu-btn');
    await trigger.tap();
    const behind = await phone.locator('.v8-actions a').first().boundingBox();
    await phone.touchscreen.tap(behind.x + 20, behind.y + 15);
    await phone.locator('#v8-mobile-menu').waitFor({ state: 'hidden' });
    assert.deepEqual(await phone.evaluate(() => [location.hash, scrollY]), ['', 0], 'Dismiss without activating the page underneath');
    await phone.setViewportSize({ width: 667, height: 320 });
    await trigger.tap();
    await phone.locator('#v8-mobile-menu a').last().scrollIntoViewIfNeeded();
    assert.ok(await phone.locator('#v8-mobile-menu a').last().evaluate(link => link.getBoundingClientRect().bottom <= innerHeight));
    await phone.keyboard.press('Escape');
    await phone.setViewportSize({ width: 390, height: 844 });
    await phone.locator('.v8-btn--primary[href="#work"]').tap();
    await phone.waitForURL(/#work$/);
    await phone.waitForFunction(() => document.getElementById('work').getBoundingClientRect().top < 120);
    const firstRow = await phone.locator('.v8-grid li').first().evaluate(el => el.getBoundingClientRect().bottom);
    assert.ok(firstRow <= 844, 'First project row must be visible at 390x844 (bottom ' + firstRow + ')');
    const peek = phone.locator('.v8-grid .peek');
    await peek.first().tap();
    await phone.waitForFunction(() => getComputedStyle(document.querySelector('#project-masarifi .v8-preview')).opacity === '1');
    await peek.nth(1).tap();
    assert.equal(await peek.first().getAttribute('aria-pressed'), 'false');
    assert.equal(await peek.nth(1).getAttribute('aria-pressed'), 'true');
    await peek.nth(1).tap();
    assert.equal(await phone.locator('.peek[aria-pressed=true]').count(), 0);
    assert.ok(phone.url().endsWith('#work'), 'Previewing a card must stay on the homepage');
    await phone.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
    await trigger.click();
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true');
    assert.equal(await phone.locator('#v8-mobile-menu a[href="#services"]').count(), 1, 'Services must be in the phone menu');
    await phone.keyboard.press('Escape');
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false', 'Escape must close the menu');
    assert.ok(await trigger.evaluate(el => el === document.activeElement), 'Focus must return to the menu button');

    // Arabic
    const ar = await open({ width: 390, height: 844 });
    assert.equal((await ar.goto(base + '/ar', { waitUntil: 'networkidle' })).status(), 200);
    await checkWhatsApp(ar);
    assert.equal(await ar.locator('.v8').getAttribute('dir'), 'rtl');
    assert.equal((await ar.goto(base + '/ar/work/atlas', { waitUntil: 'networkidle' })).status(), 200);
    assert.ok(await ar.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Arabic project page overflows');
    for (const width of [320, 390]) {
      await ar.setViewportSize({ width, height: 844 });
      const tabs = ar.locator('.gallery-tabs');
      const top = () => tabs.evaluate(el => Math.round(el.getBoundingClientRect().top + scrollY));
      const initial = await top();
      for (const i of [2, 0, 1]) {
        await tabs.locator('button').nth(i).click();
        assert.equal(await top(), initial, 'Changing the artwork must not move the tabs');
      }
      const opener = ar.locator('.window-rail button');
      await opener.click();
      const viewport = ar.locator('dialog[open] .v8-gallery-viewport');
      await viewport.locator('img').evaluate(img => img.decode());
      assert.ok(await viewport.evaluate(el => el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight));
      await ar.locator('.gallery-zoom').click();
      assert.ok(await viewport.evaluate(el => el.scrollWidth > el.clientWidth));
      await ar.keyboard.press('ArrowLeft');
      await ar.locator('figure[data-view=mobile] dialog[open] img').evaluate(img => img.decode());
      assert.equal(await viewport.getAttribute('data-zoomed'), 'false');
      await ar.keyboard.press('Escape');
      await ar.waitForFunction(() => document.activeElement === document.querySelector('.window-rail button'));
    }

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
