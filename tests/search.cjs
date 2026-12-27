const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4886';
const origin = process.env.SEARCH_EXPECT_ORIGIN || '';
const live = process.env.SEARCH_EXPECT_PUBLIC === 'yes';
const paths = ['', '/contact','/services','/insights',
  ...['consultation','ai-web-apps','custom-business-systems','n8n-automation','seo-ai-search'].map(s=>'/services/'+s),
  ...['measure-ai-visibility','first-n8n-workflow','crm-or-automation','test-ai-assistant'].map(s=>'/insights/'+s)];
const routes = paths.flatMap(p=>[p||'/','/ar'+p]);

(async()=>{
  if (live) assert(origin.startsWith('https://'));
  const browser=await chromium.launch();
  try {
    const titles=new Set(), descriptions=new Set(), links=new Set();
    const outgoing=new Map();
    const page=await browser.newPage({javaScriptEnabled:false});
    page.setDefaultTimeout(4000);
    const robot=await page.request.get(base+'/robots.txt');
    const xml=await page.request.get(base+'/sitemap.xml');
    assert(robot.ok() && xml.ok());
    const policy=await robot.text();
    const sitemap=await xml.text();
    if(live){
      assert(policy.includes('Sitemap: '+origin+'/sitemap.xml') && !policy.includes('Disallow: /'));
      const locs=[...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(m=>m[1]);
      assert.deepEqual(locs.sort(),routes.map(p=>origin+p).sort());
    } else {
      assert(policy.includes('Disallow: /'));
      assert(!sitemap.includes('<loc>'));
    }
    for(const route of routes) {
      const response=await page.goto(base+route,{waitUntil:'domcontentloaded'});
      assert.equal(response.status(),200,route);
      const lang=route.startsWith('/ar')?'ar':'en';
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('h1').count(),1,route);
      const localePrefix=lang==='ar'?'/ar':'';
      if(route==='/'||route==='/ar'){
        const templates=page.locator('a[href^="'+localePrefix+'/insights/first-n8n-workflow"]').first();
        assert.match(await templates.innerText(),/n8n/i);
      }
      if(route.includes('/services/')||route.includes('/insights/')){
        const related=page.locator('article > nav.reader-body a');
        const destination=await related.getAttribute('href');
        assert(destination.startsWith(localePrefix+'/insights/')&&routes.includes(destination)&&destination!==route,route);
      }
      const robots=await page.locator('meta[name=robots]').getAttribute('content');
      assert.equal(robots.includes('noindex'),!live,route);
      assert.equal(!!response.headers()['x-robots-tag'],!live,route);
      titles.add(await page.title());
      descriptions.add(await page.locator('meta[name=description]').getAttribute('content'));
      const canonical=page.locator('link[rel=canonical]');
      if(origin){
        assert.equal(await canonical.getAttribute('href'),origin+route);
        const en=route.replace(/^\/ar(?=\/|$)/,'')||'/';
        for(const [key,path] of [['ar','/ar'+(en==='/'?'':en)],['en',en],['x-default',en]]){
          assert.equal(await page.locator('link[hreflang="'+key+'"]').getAttribute('href'),origin+path);
        }
      } else assert.equal(await canonical.count(),0);
      const graph=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())['@graph'];
      const types=graph.map(v=>v['@type']);
      assert(types.includes('Person') && types.includes('WebSite'),route);
      const person=graph.find(v=>v['@type']==='Person');
      assert.deepEqual(person.sameAs,['https://www.linkedin.com/in/abdullah-zordok/','https://github.com/abdullah-zordok']);
      assert.equal(person.knowsAbout.length,4);
      assert.equal(person['@id'],origin+'/#abdullah');
      if(route.endsWith('/contact')){
        assert.deepEqual(await page.locator('main a[rel~=me]').evaluateAll(as=>as.map(a=>a.href)),person.sameAs);
        assert.equal(person.makesOffer.length,4);
        assert(!person.makesOffer.some(o=>o.url.includes('consultation')));
        assert((await page.request.get(new URL(person.image,base).pathname.replace(/^\//,base+'/'))).ok());
      }
      if(route.includes('/services/')&&!route.endsWith('consultation')){
        const service=graph.find(v=>v['@type']==='Service');
        assert.equal(service.provider['@id'],person['@id']);
        assert.equal(service.description,await page.locator('#fit p').first().textContent());
        const guidePath=new URL(service.subjectOf.url,base).pathname;
        assert.equal(await page.locator('#fit a[href$="#worksheet"]').getAttribute('href'),guidePath+'#worksheet');
        if(route.endsWith('n8n-automation'))
          assert.equal(await page.locator('#fit a[href$="#templates"]').getAttribute('href'),guidePath+'#templates');
      }
      if(route.includes('/insights/')){
        const article=graph.find(v=>v['@type']==='Article');
        assert.equal(article.author['@id'],person['@id']);
        assert.equal(article.about.provider['@id'],person['@id']);
        assert.equal(await page.locator('#worksheet tbody tr').count(),4);
        const csv=decodeURIComponent((await page.locator('#worksheet a[download]').getAttribute('href')).split(',')[1]);
        assert.equal(csv.trim().split('\r\n').length,5);
        assert(csv.includes(await page.locator('#worksheet tbody td').first().textContent()));
      }
      if(route.includes('/services/')){
        assert(types.includes('Service'));
        assert(await page.locator('details').count()>=2);
        if(!route.endsWith('consultation'))assert((await page.locator('a[href^="https://wa.me/"]').first().getAttribute('href')).startsWith('https://wa.me/966544069689?text='));
      }
      if(route.includes('/insights/'))assert(types.includes('Article'));
      if(route.includes('/contact'))assert(types.includes('ProfilePage'));
      if(route!=='/' && route!=='/ar')assert(types.includes('BreadcrumbList'));
      const paths=await page.locator('main a[href^="/"]').evaluateAll(a=>a.map(el=>el.getAttribute('href').split('#')[0]));
      outgoing.set(route,new Set(paths.filter(path=>routes.includes(path))));
      for(const href of paths) links.add(href);
    }
    assert.equal(titles.size,routes.length);
    assert.equal(descriptions.size,routes.length);
    for(const route of routes) assert(links.has(route),'No internal link to '+route);
    // A group of orphaned pages can link to each other. Walk from each homepage.
    for(const home of ['/','/ar']){
      const local=path=>path.startsWith('/ar')===(home==='/ar');
      const depth=new Map([[home,0]]);
      for(const [path,hops] of depth){
        for(const next of outgoing.get(path)){
          if(local(next)&&!depth.has(next)) depth.set(next,hops+1);
        }
      }
      for(const route of routes.filter(local)) assert(depth.has(route),'Unreachable from '+home+' → '+route);
      console.log(home,depth.size,'pages, maximum link depth',Math.max(...depth.values()));
    }
    for(const path of ['/preview/owner-motion','/work/atlas','/ar/work','/cv','/cv/abdullah-zordok-cv-ar.pdf']){
      const res=await page.request.get(base+path);
      if (path==='/preview/owner-motion' && res.status()===404) continue;
      assert.equal(res.headers()['x-robots-tag'],'noindex, nofollow',path);
    }
    assert.equal((await page.request.get(base+'/services/not-a-service')).status(),404);
    console.log('Passed',routes.length,'pages without JS, discovery, graph, robots, sitemap. Public:',live);
    for (const [width,locale,theme] of [[320,'/ar','dark'],[390,'','light'],[820,'/ar','light'],[1366,'','dark']]){
      const p=await browser.newPage({viewport:{width,height:900},colorScheme:theme,reducedMotion:'reduce'});
      p.setDefaultTimeout(5500);
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      await p.route(/^https:\/\//,r=>new URL(r.request().url()).origin===base ? r.continue() : r.abort());
      await p.addInitScript(()=>{
        window.addEventListener('portfolio:whatsapp',event=>window.contactTest=event.detail);
        document.addEventListener('click',e=>{if(e.target.closest('a[href^="https://wa.me/"]'))e.preventDefault()},true);
      });
      for(const path of [...paths.filter(p=>p!=='/services/seo-ai-search'),'/services/seo-ai-search']){
        await p.goto(base+locale+path);
        await p.evaluate(()=>document.fonts.ready);
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+path);
        if(process.env.SEARCH_SCREENSHOTS && path==='/services/seo-ai-search')
          await p.screenshot({path:process.env.SEARCH_SCREENSHOTS+'/'+width+'.png'});
      }
      await p.locator('details').last().locator('summary').click();
      assert(await p.locator('details').last().locator('p').isVisible());
      await p.locator('.reader-top a[href^="https://wa.me/"]').click();
      assert.equal(await p.evaluate(()=>window.contactTest?.page_path),locale+'/services/seo-ai-search');
      if(live && process.env.SEARCH_TEST_GA){
        assert.equal(await p.locator('script[src*="googletagmanager"]').count(),0);
        await p.getByRole('button',{name:/^(Allow|أوافق)$/}).click();
        await p.locator('.reader-top a[href^="https://wa.me/"]').click();
        assert(await p.evaluate(()=>window.dataLayer?.some(row=>row[1]==='whatsapp_click')));
      }
      await p.locator('.v8-lang').click();
      await p.waitForURL(base+(locale?'':'/ar')+'/services/seo-ai-search');
      assert.deepEqual(errors,[]);
      await p.close();
    }
    console.log('Passed responsive layouts, theme, switching language, WhatsApp and questions.');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
