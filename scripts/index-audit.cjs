// Read-only. Optional Search Console OAuth access token with webmasters.readonly.
const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const origin='https://abdullahzordok.com';
const preview=process.env.PREVIEW_URL;
if(preview)assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(preview));
const base=preview||origin;
const token=!preview&&process.env.GSC_READONLY_TOKEN;
async function inspect(url){
  if(!token)return {};
  const r=await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(20000),
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({inspectionUrl:url,siteUrl:'sc-domain:abdullahzordok.com',languageCode:'en-US'})
  });
  if(!r.ok)throw Error('Search Console HTTP '+r.status);
  return (await r.json()).inspectionResult.indexStatusResult||{};
}
async function run(){
  const browser=await chromium.launch();
  try{
    const ctx=await browser.newContext({javaScriptEnabled:false});
    await ctx.route('**/*',r=>r.request().resourceType()==='document'&&r.request().url().startsWith(base+'/')?r.continue():r.abort());
    const get=async path=>{
      const res=await ctx.request.get(base+path,{maxRedirects:0});
      assert.equal(res.status(),200);return res.text();
    };
    const policy=await get('/robots.txt');
    assert(policy.includes('Sitemap: '+origin+'/sitemap.xml')&&!/^Disallow:\s*\//mi.test(policy));
    const urls=[...new Set(Array.from((await get('/sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]))];
    assert.equal(urls.length,26);
    const pages=[];
    for(const url of urls){
      assert(url.startsWith(origin+'/'));
      const page=await ctx.newPage();
      const target=base+new URL(url).pathname;
      const response=await page.goto(target,{waitUntil:'domcontentloaded'});
      const data=await page.evaluate(()=>({
        title:document.title,description:document.querySelector('meta[name=description]')?.content,
        h1:document.querySelectorAll('h1').length,
        robots:[...document.querySelectorAll('meta[name=robots],meta[name=googlebot]')].map(t=>t.content).join(','),
        canonical:[...document.querySelectorAll('link[rel=canonical]')].map(l=>l.href),
        langs:Object.fromEntries([...document.querySelectorAll('link[hreflang]')].map(l=>[l.hreflang,l.href])),
        links:[...new Set([...document.links].filter(a=>a.origin===location.origin&&!a.relList.contains('nofollow')).map(a=>a.origin+a.pathname))],
      }));
      data.links=data.links.map(s=>origin+new URL(s).pathname);
      const en=url.replace(/\.com\/ar(\/|$)/,'.com/');
      const ar=origin+'/ar'+(en===origin+'/'?'':en.slice(origin.length));
      const issues=[];
      if(response.status()!==200||page.url()!==target)issues.push('status or redirect');
      if(data.canonical.length!==1||data.canonical[0]!==url)issues.push('canonical');
      if(/noindex|\bnone\b/i.test(data.robots+','+(response.headers()['x-robots-tag']||'')))issues.push('noindex');
      if(data.langs.ar!==ar||data.langs.en!==en||data.langs['x-default']!==en)issues.push('hreflang');
      if(data.h1!==1)issues.push('h1');
      pages.push({...data,url,status:response.status(),issues,google:await inspect(url)});
      await page.close();
    }
    const depth=new Map([[origin+'/',0],[origin+'/ar',0]]);
    for(let d=0;d<pages.length;d++)for(const p of pages.filter(p=>depth.get(p.url)===d))
      for(const to of p.links)if(!depth.has(to)&&urls.includes(to))depth.set(to,d+1);
    const rows=pages.map(p=>{
      for(const key of ['title','description'])if(!p[key]||pages.some(other=>other!==p&&other[key]===p[key]))p.issues.push(key);
      if(!depth.has(p.url))p.issues.push('unreachable');
      return [p.url,p.status,p.issues.join('|')||'pass',depth.get(p.url),pages.filter(x=>x!==p&&x.links.includes(p.url)).length,
        p.google.verdict||'unknown',p.google.coverageState,p.google.lastCrawlTime,p.google.googleCanonical,p.title];
    });
    const header=['url','http','technical','depth','referringPages','googleVerdict','coverage','lastCrawl','googleCanonical','title'];
    const report=[header,...rows].map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
    const name='search/'+(preview?'local-audit':token?'inspection':'public-audit')+'-'+new Date().toISOString().slice(0,10)+'.csv';
    fs.writeFileSync(name,'\uFEFF'+report);
    console.log(name,rows.length,'routes. Issues:',rows.filter(r=>r[2]!=='pass').length);
    console.log(rows.filter(r=>r[2]!=='pass'||r[4]<4).map(r=>r.slice(0,6)));
    if(rows.some(r=>r[2]!=='pass'))process.exitCode=1;
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e.message);process.exitCode=1});
