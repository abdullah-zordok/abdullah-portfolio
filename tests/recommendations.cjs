const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL('search/dashboard.html').href);
    const header = fs.readFileSync('search/observations.csv','utf8').trim();
    const data = [
      header,
      '2026-12-21,offline,test,automation,ar,example,1,1,1,,,"answer, quoted",,',
      '2026-12-21,offline,test,web,en,sample,1,1,0,,,=formula,,',
      '2026-12-21,offline,test,brand,en,identity,1,1,1,,,test,1,',
      '2026-12-21,offline,test,search,en,failure,0,,,,,,,',
    ].join('\n');
    const upload = buffer=>page.locator('#file').setInputFiles({name:'test.csv',mimeType:'text/csv',buffer});
    await upload(Buffer.from(data));
    const choices = page.locator('#evidence select');
    await choices.first().waitFor();
    assert.equal(await choices.count(),3);
    const score=page.locator('#stats b').last();
    assert.equal(await score.textContent(),'—');
    await choices.nth(0).selectOption('1');
    assert.equal(await score.textContent(),'100%');
    await choices.nth(1).selectOption('0');
    assert.equal(await score.textContent(),'50%');
    await page.locator('#lang').selectOption('ar');
    assert.equal(await score.textContent(),'100%');
    const download=page.waitForEvent('download');
    await page.locator('#export').click();
    const saved=fs.readFileSync(await (await download).path());
    assert(saved.toString().includes("'=formula"));
    await page.reload();
    await upload(saved);
    await choices.first().waitFor();
    assert.equal(await score.textContent(),'50%');
    assert.equal(await choices.nth(2).inputValue(),'1');
    console.log('Manual recommendation scoring, invalid and brand exclusions, filters and CSV round trip passed.');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
