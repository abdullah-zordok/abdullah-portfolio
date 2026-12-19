// Desktop browser simulations only. Supply WEBKIT_EXECUTABLE for a custom Playwright cache.
const { chromium, webkit, devices } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function verify(engine, device, options) {
  const browser = await engine.launch(options);
  const errors = [];
  try {
    const page = await browser.newPage({ ...devices[device], reducedMotion: 'reduce' });
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(9000);
    console.log(engine.name(), browser.version(), device);
    for (const prefix of ['', '/ar']) {
      const home = prefix || '/';
      await page.goto(base + home, { waitUntil:'networkidle' });
      assert.match(await page.locator('body').ariaSnapshot(), prefix ? /المحتوى/ : /Skip to content/);
      const menu = page.locator('.v8-menu-btn');
      await menu.tap();
      await page.locator('#v8-mobile-menu').waitFor();
      await page.keyboard.press('Escape');
      await page.waitForSelector('#v8-mobile-menu',{state:'hidden'});
      assert(await menu.evaluate(el=>el === document.activeElement));
      await page.locator('.v8-lang').tap();
      await page.waitForURL(url => url.pathname === (prefix ? '/' : '/ar'));
      await page.waitForLoadState('networkidle');
      await page.locator(prefix ? 'html[lang="en"] .v8[lang="en"]' : 'html[lang="ar"] .v8[lang="ar"]').waitFor();
      for (const path of [home, prefix+'/work', prefix+'/cv', prefix+'/work/veloce']) {
        await page.goto(base + path, {waitUntil:'networkidle'});
        await page.evaluate(()=>document.fonts.ready);
        const main=page.locator('main');
        assert.equal(await main.getByRole('heading',{level:1}).count(),1);
        const unnamed = await page.locator('button:visible, a:visible').evaluateAll(nodes =>
          nodes.filter(n=> !n.innerText.trim() && !n.getAttribute('aria-label') && !n.querySelector('img[alt]:not([alt=""])')).map(n=>n.className));
        assert.deepEqual(unnamed, [], path);
        for(const width of [320,390,640]){
          await page.setViewportSize({width,height:width===640?450:844});
          const overflow = await page.evaluate(()=> document.documentElement.scrollWidth - innerWidth);
          assert(overflow<=1,path+' horizontal overflow '+width+' '+overflow);
        }
        if(path.endsWith('veloce')){
          const opener = page.locator('.window-rail button');
          await opener.tap();
          const dialog = page.getByRole('dialog',{name:/VÉLOCE/i});
          await dialog.waitFor();
          assert.equal(await dialog.getByRole('button').count(),4);
          await page.keyboard.press('Escape');
          await page.waitForFunction(()=>document.activeElement===document.querySelector('.window-rail button'));
        }
        await page.setViewportSize(devices[device].viewport);
        await page.waitForLoadState('networkidle');
      }
    }
    if (engine===chromium) {
      // Same CSS viewport and density as a 1280 x 900 desktop at 200% zoom.
      const desktop = await browser.newPage({viewport:{width:640,height:450},deviceScaleFactor:2,reducedMotion:'reduce'});
      for(const prefix of ['', '/ar']) for(const route of ['/','/work','/work/aura','/cv']){
        await desktop.goto(base+(prefix+route || '/'),{waitUntil:'networkidle'});
        await desktop.keyboard.press('Tab');
        assert(await desktop.locator('.skip-link').evaluate(el=>el===document.activeElement));
        await desktop.keyboard.press('Enter');
        await desktop.keyboard.press('Tab');
        assert(await desktop.evaluate(()=>document.querySelector('main').contains(document.activeElement)));
        assert(await desktop.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      }
    }
    assert.deepEqual(errors,[]);
    console.log('Passed bilingual touch navigation, accessibility tree, focus and reflow.');
  } finally {await browser.close();}
}

(async()=>{
  await verify(chromium, 'Pixel 7', { channel:process.env.CHROME_CHANNEL });
  await verify(webkit, 'iPhone 13', { executablePath:process.env.WEBKIT_EXECUTABLE });
})().catch(error=>{console.error(error);process.exitCode=1});
