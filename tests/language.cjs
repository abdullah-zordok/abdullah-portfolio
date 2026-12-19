const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

async function checkLanguage(page, lang) {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  await page.locator(`html[lang="${lang}"][dir="${dir}"] .v8[lang="${lang}"][dir="${dir}"]`).waitFor();
  const skip = page.locator('.skip-link');
  assert.equal(await skip.getAttribute('href'), '#main');
  assert.equal(await page.locator('main#main').count(), 1);
  assert.match(await skip.textContent(), lang === 'ar' ? /المحتوى/ : /skip to (?:main )?content/i);
  await settle(page);
}

async function switchAt(page, selector, destination) {
  const target = page.locator(selector);
  await target.evaluate(el => scrollTo({ top: scrollY + el.getBoundingClientRect().top - 155, behavior: 'instant' }));
  await settle(page);
  // The sticky header hides on downward scroll. Bring it back before measuring or clicking.
  await page.evaluate(() => scrollBy({ top: -18, behavior: 'instant' }));
  await page.waitForFunction(() => {
    const link = document.querySelector('.v8-lang');
    const rect = link.getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= innerHeight &&
      link.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
  });
  const position = () => target.evaluate(el => {
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top,
      remaining: document.documentElement.scrollHeight - innerHeight - scrollY,
      visible: rect.bottom > 0 && rect.top < innerHeight,
    };
  });
  const before = await position();
  assert(before.visible, selector + ' should be in view before switching');
  await page.locator('.v8-lang').click();
  await page.waitForURL(url => url.pathname === destination);
  await checkLanguage(page, destination.startsWith('/ar') ? 'ar' : 'en');
  const after = await position();
  const nearEnd = before.remaining <= 48 && after.remaining <= 48;
  assert(after.visible && (Math.abs(before.top - after.top) <= 40 || nearEnd),
    `${destination} at ${page.viewportSize().width}px lost ${selector}: ${JSON.stringify({ before, after })}`);
}

async function verify() {
  const browser = await chromium.launch();
  const failures = [];
  try {
    for (const width of [390, 1440, 320, 820]) {
      const mobile = width < 820;
      const page = await browser.newPage({
        viewport: { width, height: mobile ? 844 : 900 },
        isMobile: mobile, hasTouch: mobile, reducedMotion: width === 320 || width === 820 ? 'no-preference' : 'reduce',
      });
      page.setDefaultTimeout(12000);
      page.on('pageerror', error => failures.push(error.message));

      await page.goto(base + '/');
      await checkLanguage(page, 'en');
      const tiles = page.locator('.v8-grid .v8-tile');
      assert.equal(await tiles.count(), 6);
      assert.equal(await page.locator('.v8-archive-link').getAttribute('href'), '/work');
      await page.locator('.v8-all-work').click();
      await switchAt(page, '#project-aura', '/ar');
      assert.equal(await tiles.count(), 11);
      assert.equal(new URL(page.url()).searchParams.get('projects'), 'all');
      assert.equal(await page.locator('.v8-all-work').getAttribute('aria-expanded'), 'true');
      assert.equal(await page.locator('.v8-archive-link').getAttribute('href'), '/ar/work');
      await page.locator('#project-aura').click();
      await page.waitForURL(url => url.pathname === '/ar/work/aura');
      await page.locator('.v8-lang').click();
      await page.waitForURL(url => url.pathname === '/work/aura');
      await page.locator('.v8-back').click();
      await page.waitForFunction(() => document.activeElement?.id === 'project-aura');
      assert.equal(await tiles.count(), 11);
      await switchAt(page, '#project-aura', '/ar');
      await switchAt(page, '.v8-fb:nth-child(2)', '/');
      assert.equal(await tiles.count(), 11);
      await switchAt(page, '.v8-svc:nth-child(2)', '/ar');
      await switchAt(page, '.v8-svc:nth-child(2)', '/');
      await switchAt(page, '#contact', '/ar');

      await page.goto(base + '/ar/work');
      await checkLanguage(page, 'ar');
      await switchAt(page, '#project-khatt', '/work');
      assert.equal(await tiles.count(), 11);

      await page.goto(base + '/work/veloce?from=work');
      await checkLanguage(page, 'en');
      const mobileTab = page.locator('.gallery-tabs button').nth(2);
      await mobileTab.click();
      await switchAt(page, '.v8-gallery', '/ar/work/veloce');
      assert.equal(new URL(page.url()).searchParams.get('from'), 'work');
      assert.equal(await mobileTab.getAttribute('aria-pressed'), 'true');
      const selectedImage = await page.locator('figure > .v8-gallery-art img').evaluate(async img => {
        await img.decode();
        const url = new URL(img.currentSrc);
        return url.searchParams.get('url') || url.pathname;
      });
      assert.equal(selectedImage, '/work/veloce/mobile.jpg');
      await page.locator('.v8-back').click();
      await page.waitForURL(url => url.pathname === '/ar/work');

      await page.goto(base + '/ar/cv');
      await checkLanguage(page, 'ar');
      const education = page.locator('.cv-filters [data-filter="education"]');
      const toggle = page.locator('button[aria-controls="cv-education"]');
      await education.click();
      await toggle.click();
      await switchAt(page, '#cv-education', '/cv');
      assert.equal(await education.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('.cv-entry:visible').count(), 1);
      assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
      assert(await page.locator('#cv-education').isVisible());
      await page.locator('.cv-filters [data-filter="skills"]').click();
      await switchAt(page, '.cv-skills:first-of-type', '/ar/cv');
      assert.equal(new URL(page.url()).searchParams.get('filter'), 'skills');
      await page.reload();
      await page.waitForSelector('.cv-filters [data-filter="skills"][aria-pressed=true]');
      assert.equal(await page.locator('.cv-entry:visible').count(), 1);
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('.cv-entry:visible').count(), 4);

      console.log(width, 'language, position and page state OK');
      await page.close();
    }
    assert.deepEqual(failures, []);
  } finally { await browser.close(); }
}

verify().catch(error => { console.error(error); process.exitCode = 1; });
