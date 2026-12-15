const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const url = new URL('/preview/owner-motion', process.env.PREVIEW_URL || 'http://127.0.0.1:3000').href;

async function verifyPlayback(browser, width, revealFrame) {
  const page = await browser.newPage({ viewport: { width, height: 844 } });
  try {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    await page.waitForSelector('.board-viewport[data-ready]');
    const timing = await page.evaluate(async reveal => {
      const video = document.querySelector('video');
      const board = document.querySelector('[data-motion-frame]');
      let wraps = 0, previous = -1, decoded = 0, covered = 0, drift = 0;
      const start = performance.now();
      const initial = Number(board.dataset.motionFrame);
      return await new Promise(resolve => {
        function sample() {
          const frame = Number(board.dataset.motionFrame);
          if (frame < previous) wraps++;
          previous = frame;
          if (frame >= 202 && video.paused) covered++;
          if (frame > reveal + 5 && frame < 190 && !video.hidden && !video.seeking && !video.paused) {
            decoded++;
            drift = Math.max(drift, Math.abs(video.currentTime - (frame - reveal) / 30));
          }
          if ((wraps >= 2 && frame >= initial) || performance.now() - start > 30000) {
            resolve({ wraps, decoded, covered, drift });
          } else requestAnimationFrame(sample);
        }
        sample();
      });
    }, revealFrame);
    assert.ok(timing.wraps >= 2 && timing.decoded > 60 && timing.covered > 30, JSON.stringify(timing));
    assert.ok(timing.drift < 0.24, JSON.stringify(timing));
    await page.waitForFunction(() => !document.querySelector('video').hidden && !document.querySelector('video').paused);
    await page.getByRole('button', { name: 'Pause animation' }).click();
    const snapshot = () => page.evaluate(() => [
      document.querySelector('[data-motion-frame]').dataset.motionFrame, document.querySelector('video').currentTime,
    ]);
    const paused = await snapshot();
    await page.waitForTimeout(220);
    assert.deepEqual(await snapshot(), paused);
    await page.getByRole('button', { name: 'Play animation' }).click();
    await page.waitForFunction(() => !document.querySelector('video').paused);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}

async function verifyFallbacks(browser) {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 }, reducedMotion: 'reduce' });
  try {
    let requests = 0;
    await page.route('**/api-intro.mp4', route => { requests++; return route.abort(); });
    await page.goto(url);
    await page.waitForSelector('.board-viewport[data-ready]');
    await page.getByRole('button', { name: 'Play animation' }).waitFor();
    assert.equal(requests, 0);
    assert.equal(await page.locator('[data-motion-frame]').getAttribute('data-motion-frame'), '84');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.getByRole('button', { name: 'Play animation' }).click();
    await page.waitForFunction(() => document.querySelector('video').error);
    assert.ok(await page.locator('video').evaluate(video => video.hidden));
    assert.equal(await page.locator('.owner-media').evaluate(face => getComputedStyle(face).backgroundImage.includes('api-intro.jpg')), true);
  } finally { await page.close(); }
}

(async () => {
  const { FRAME_COUNT, sceneAt } = await import('../src/lib/motion/sequence.mjs');
  const reveal = Array.from({ length: FRAME_COUNT }, (_, i) => i).find(i => Math.cos(sceneAt(i).angle) >= 0);
  const browser = await chromium.launch();
  try {
    await Promise.all([verifyPlayback(browser, 1440, reveal), verifyPlayback(browser, 390, reveal), verifyFallbacks(browser)]);
    console.log('Owner preview passed two cycles, sync, pause/resume, responsive layout, reduced motion and failed media.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
