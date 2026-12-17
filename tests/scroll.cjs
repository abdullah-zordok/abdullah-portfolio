const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function check() {
  const browser = await chromium.launch();
  try {
    for (const mobile of [true, false]) {
      const page = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 800 },
        isMobile: mobile, hasTouch: mobile, reducedMotion: 'no-preference',
      });
      page.setDefaultTimeout(5000);
      await page.addInitScript(() => {
        window.reveals = [];
        window.heroAnimations = [];
        document.addEventListener('animationstart', event => {
          if (event.target.closest('.v8-hero')) window.heroAnimations.push(event.animationName);
          if (event.animationName === 'section-arrival') {
            window.reveals.push(event.target.querySelector('.v8-tile')?.id || event.target.className);
          }
        });
      });
      const prefix = mobile ? '/ar' : '';
      await page.goto(base + prefix + '/');
      await page.waitForSelector('[data-sketch=on]');
      const portrait = page.locator('.v8-photo');
      await portrait.evaluate(el => el.querySelector('img').decode());
      const initial = await portrait.boundingBox();
      const idleAnimations = () => page.evaluate(() => document.getAnimations()
        .filter(a => a instanceof CSSAnimation && a.playState !== 'finished').map(a => a.animationName));
      // The opening drawing plays once. Scrolling must never restart it.
      await page.waitForFunction(() => window.heroAnimations.includes('ray-in') &&
        window.heroAnimations.includes('ink-in') &&
        document.querySelector('.v8-hero').getAnimations({subtree:true}).every(a => a.playState === 'finished'));
      const intro = await page.evaluate(() => window.heroAnimations);
      assert.deepEqual([...new Set(intro)].sort(), ['ink-in', 'ray-in']);
      assert.deepEqual(await idleAnimations(), [], 'Homepage should be still at rest');
      assert.deepEqual(await page.evaluate(() => window.reveals), []);
      if (mobile) {
        const session = await page.context().newCDPSession(page);
        const touch = (type, y) => session.send('Input.dispatchTouchEvent', {
          type, touchPoints: y ? [{ x: 190, y }] : []
        });
        await touch('touchStart', 680);
        for (let y = 640; y >= 320; y -= 40) await touch('touchMove', y);
        await touch('touchEnd');
      } else {
        await page.mouse.wheel(0, 440);
      }
      // Check a row that starts below the initial viewport.
      const next = mobile ? 'project-khatt' : 'project-roast';
      await page.waitForFunction(id => window.reveals.includes(id), next);
      const delays = await page.locator('.v8-grid li').evaluateAll(items => items.map(el => {
        const value = getComputedStyle(el).getPropertyValue('--reveal-delay').trim();
        return value ? parseFloat(value) * (value.endsWith('ms') ? 1 : 1000) : 0;
      }));
      assert.deepEqual(delays.slice(0, 3), [0, 90, mobile ? 0 : 180]);
      const jump = top => page.evaluate(y => window.scrollTo({top: y, behavior: 'instant'}), top);
      await page.waitForFunction(() => !document.querySelector('.section-entered'));
      assert.equal(await page.evaluate(id => window.reveals.filter(item => item === id).length, next), 1);
      await jump(0);
      await page.waitForFunction(id => document.getElementById(id).closest('li').classList.contains('section-waiting'), next);
      assert.deepEqual(await portrait.boundingBox(), initial);
      assert.deepEqual(await page.evaluate(() => window.heroAnimations), intro);
      assert.deepEqual(await idleAnimations(), []);
      await jump(440);
      await page.waitForFunction(id => window.reveals.filter(item => item === id).length === 2, next);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await jump(10000);
      await page.waitForFunction(() => document.querySelector('#contact').getBoundingClientRect().top < innerHeight);
      await page.waitForFunction(() => !document.querySelector('.section-entered, .section-waiting'));
      assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
      await page.close();
    }
    console.log('Touch, wheel, row timing, static portrait, replay and reduced motion passed.');
  } finally { await browser.close(); }
}

check().catch(error => { console.error(error); process.exitCode = 1; });
