const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4897';

(async () => {
  const browser = await chromium.launch();
  try {
    for (const [prefix,width,colorScheme] of [['/ar',360,'dark'],['',1280,'light']]) {
      const p = await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:'reduce'});
      p.setDefaultTimeout(8500);
      const errors=[];
      p.on('pageerror', e=>errors.push(e.message));
      await p.route('**/*',route=>new URL(route.request().url()).origin===base ? route.continue() : route.abort());
      await p.goto(base+prefix+'/insights');
      const guides=await p.locator('main .reader-grid a[href]').evaluateAll(links=>links.map(a=>a.href.split('#')[0]+'#check'));
      assert.equal(new Set(guides).size,4);
      for(const url of guides){
        await p.goto(url);
        const widget=p.locator('#check');
        const result=widget.getByRole('status');
        await result.waitFor();
        const article=await p.locator('main script[type="application/ld+json"]').evaluate(s=>JSON.parse(s.textContent)['@graph'].find(g=>g['@type']==='Article'));
        assert.equal(article.hasPart.name,await widget.locator('h2').innerText());
        assert.equal(article.hasPart.creator['@id'],article.author['@id']);
        assert.equal(new URL(article.hasPart.url).pathname,new URL(url).pathname);
        assert.equal(await p.locator('.reader-body a[href^="https://wa.me/966544069689?text="]').count(),1);
        if(url.includes('measure-ai-visibility')){
          const fields=widget.getByRole('textbox');
          await widget.getByRole('button').first().click();
          assert.equal(await result.locator('dd').count(),3);
          assert.match(await result.locator('dd').last().innerText(),/50|٥٠/);
          await fields.first().fill('0');
          assert.equal(await result.locator('dd').count(),0);
          await fields.first().fill('٤');
          await fields.last().fill('٥');
          assert.equal(await result.locator('dd').count(),0);
          await fields.last().fill('١');
          assert.match(await result.locator('dd').last().innerText(),/25|٢٥/);
          await widget.getByRole('button').first().click();
        }else{
          const boxes=widget.getByRole('checkbox');
          assert.equal(await boxes.count(),4);
          const initial=await result.innerText();
          for(const box of await boxes.all())await box.check();
          assert.match(await result.innerText(),/4\/4/);
          await widget.getByRole('button').click();
          assert.equal(await result.innerText(),initial);
        }
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        if(process.env.SEARCH_SCREENSHOTS && url.includes('measure-ai-visibility'))
          await widget.screenshot({path:process.env.SEARCH_SCREENSHOTS+'/calculator-'+width+'.png'});
        await widget.getByRole('button').last().click();
      }
      assert.deepEqual(errors,[]);
      await p.close();
      console.log('Verified four tools',width,colorScheme);
    }
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
