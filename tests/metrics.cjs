const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function verify() {
  const browser = await chromium.launch();
  try {
    for (const [prefix, width, device] of [['/ar', 390, 'mobile'], ['', 1440, 'desktop']]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      page.setDefaultTimeout(8000);
      await page.addInitScript(() => {
        window.readings = [];
        window.addEventListener('portfolio:metric', ({ detail }) => window.readings.push(detail));
        // Keep each sample on the current document. Never open an external site or mail client.
        document.addEventListener('click', event => {
          if (event.target.closest('a')) event.preventDefault();
        }, true);
      });
      const actions = () => page.evaluate(() => window.readings.filter(r => r.type === 'action'));
      await page.goto(base + prefix + '/?test=private', { waitUntil: 'networkidle' });
      await page.locator('.v8-lang').click();
      await page.locator('.v8-actions [href="#work"]').click();
      assert.deepEqual(await actions(), []);
      await page.locator('.v8-tile .v8-tile-name').first().click();
      assert.deepEqual(await actions(), [{ type: 'action', name: 'open_project', device }]);
      await page.waitForFunction(() => window.readings.some(r => r.name === 'LCP'));
      for (const r of await page.evaluate(() => window.readings.filter(r => r.type !== 'action'))) {
        assert.deepEqual(Object.keys(r).sort(), ['device', 'name', 'type', 'value']);
        assert.equal(r.type, 'vital');
        assert.ok(['LCP', 'CLS', 'INP'].includes(r.name));
        assert.equal(r.device, device);
        assert.ok(Number.isFinite(r.value) && r.value >= 0);
      }

      await page.goto(base + prefix + '/work/veloce', { waitUntil: 'networkidle' });
      await page.locator('.v8-project-links a[href*="github.com"]').click();
      await page.locator('.gallery-tabs button').last().click();
      assert.deepEqual(await actions(), []);
      await page.locator('.v8-project-links .v8-btn--primary').click();
      const contact = page.locator('.v8-project-links a[href^="mailto:"]');
      if (!(await contact.count())) {
        // Exercise the allowlist without adding an address to the portfolio preview.
        await page.evaluate(() => {
          const link = document.createElement('a');
          link.setAttribute('href', 'mailto:');
          link.dataset.metric = 'contact';
          document.querySelector('.v8-project-links').appendChild(link);
        });
      }
      await contact.evaluate(link => link.click());
      await page.locator('.v8-pager a').first().click();
      assert.deepEqual(await actions(), ['live_demo', 'contact', 'open_project'].map(name => ({
        type: 'action', name, device,
      })));
      await page.close();
    }
  } finally { await browser.close(); }
  console.log('Local Web Vitals, project, demo and contact event shapes passed.');
}

verify().catch(error => { console.error(error); process.exitCode = 1; });
