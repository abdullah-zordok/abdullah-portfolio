// Use a design build with PORTFOLIO_SITE_URL set to PREVIEW_URL.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { projects } = require('../src/data/work.ts');
const base = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:3000').origin;
const routes = [['','home'],['/work','work'],['/cv','cv'], ...projects.map(p=>['/work/'+p.id, p.id])];

async function main(){
  const browser = await chromium.launch();
  try {
    // Social crawlers must be able to read the metadata before hydration.
    const page = await browser.newPage({javaScriptEnabled:false});
    page.setDefaultTimeout(6500);
    const images = new Set();
    for(const lang of ['ar','en']) for(const [path,slug] of routes){
      const en=base+(path || '/'), ar=base+'/ar'+path;
      const canonical=lang==='ar'?ar:en;
      const response=await page.goto(canonical+'?view=mobile&from=work#main');
      assert.equal(response.status(),200);
      assert.equal(response.headers()['x-robots-tag'],'noindex, nofollow');
      const meta = attr => page.locator('meta['+attr+']').getAttribute('content');
      assert.equal(await meta('name="robots"'),'noindex, nofollow');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),canonical);
      for (const [key,href] of [['ar',ar],['en',en],['x-default',en]]) {
        assert.equal(await page.locator('link[hreflang="'+key+'"]').getAttribute('href'),href);
      }
      assert.equal(await meta('property="og:title"'),await page.title());
      assert.equal(await meta('property="og:description"'),await meta('name="description"'));
      assert.equal(await meta('property="og:url"'),canonical);
      assert.equal(await meta('property="og:locale"'),lang==='ar'?'ar_EG':'en_US');
      const image=base+'/share/'+lang+'/'+slug+'.jpg';
      assert.equal(await meta('property="og:image"'),image);
      assert.equal(await meta('name="twitter:image"'),image);
      assert.equal(await meta('name="twitter:card"'),'summary_large_image');
      const jpg = await page.request.get(image);
      assert.equal(jpg.status(),200);
      assert.equal(jpg.headers()['content-type'],'image/jpeg');
      const dimensions = await page.evaluate(async url=>{
        const img=new Image();
        img.src=url;
        await img.decode();
        return [img.naturalWidth,img.naturalHeight];
      },image);
      assert.deepEqual(dimensions,[1200,630]);
      images.add(image);
    }
    assert.equal(images.size,routes.length*2);
    for(const extra of ['/preview/owner-motion','/cv/abdullah-zordok-cv-ar.pdf','/cv/abdullah-zordok-cv-en.pdf','/ar/work/unknown-project']){
      const res=await page.request.get(base+extra);
      assert.equal(res.status(),extra.includes('unknown')?404:200);
      assert.equal(res.headers()['x-robots-tag'],'noindex, nofollow');
    }
    console.log(images.size,'static pages and unique share cards passed. Canonicals, alternates and noindex OK.');
  } finally {await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1});
