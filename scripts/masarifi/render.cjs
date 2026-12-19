// Capture the actual interactive views, including navigation, in their initial state.
const path = require('node:path');
const { chromium } = require('playwright');
const sharp = require('sharp');

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';
const directory = path.resolve(__dirname, '../../public/work/masarifi/screens');

async function render(browser, locale) {
  const page = await browser.newPage({
    viewport: {width: 1300, height: 1050}, deviceScaleFactor: 2, reducedMotion: 'reduce',
  });
  await page.goto(base + (locale === 'ar' ? '/ar' : '') + '/work/masarifi', {waitUntil: 'networkidle'});
  await page.addStyleTag({content: `
    .mas-viewer .mas-device {width:390px!important; border-radius:0; outline:none; box-shadow:none}
  `});
  await page.locator('.mas-gallery-heading button').click();
  const phone = page.locator('.mas-viewer .mas-device');
  const thumbnails = await page.locator('.mas-cover img').evaluateAll(images =>
    images.map(img => img.getAttribute('src').split('/').pop()));
  if (new Set(thumbnails).size !== 10) throw Error('Expected ten distinct screens');
  for (const file of thumbnails) {
    const id = file.split('-')[0];
    if (file !== id+'-'+locale+'-sm.webp') throw Error('Unexpected thumbnail path');
    await page.locator('.mas-viewer .mas-device[data-step="'+id+'"]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    const png = await phone.screenshot({animations:'disabled'});
    await sharp(png).resize(390).webp({quality:88,smartSubsample:true}).toFile(path.join(directory,file));
    await page.locator('.mas-controls button').last().click();
  }
  await page.close();
  console.log(locale, thumbnails.length, 'interactive previews rendered');
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const locale of ['ar','en']) await render(browser,locale);
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode=1});
