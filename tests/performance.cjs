// Repeat the portfolio review's local lab conditions. No field measurements or analytics.
const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');
const base = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:3000');
const folder = path.join(__dirname, '../.cache/phase5');
const homeOnly = process.argv.includes('--home');

async function measure(browser, route, mobile) {
  const page = await browser.newPage({
    viewport: mobile ? {width:390,height:844} : {width:1440,height:900},
    isMobile:mobile, hasTouch:mobile, deviceScaleFactor:mobile ? 2 : 1, colorScheme:'light',
  });
  const session = await page.context().newCDPSession(page);
  await session.send('Performance.enable');
  await session.send('Network.enable');
  await session.send('Network.setCacheDisabled',{cacheDisabled:true});
  if (mobile) {
    await session.send('Network.emulateNetworkConditions',{
      offline:false,latency:100,downloadThroughput:500000,uploadThroughput:187500,connectionType:'cellular4g',
    });
    await session.send('Emulation.setCPUThrottlingRate',{rate:4});
  }
  await page.addInitScript(()=>{
    window.trace = { lcp:0, cls:0 };
    let start=-Infinity, previous=-Infinity, score=0;
    new PerformanceObserver(list=>{
      for(const e of list.getEntries()) trace.lcp=Math.round(e.startTime);
    }).observe({type:'largest-contentful-paint',buffered:true});
    new PerformanceObserver(list=>{
      for(const e of list.getEntries()) {
        if(e.hadRecentInput) continue;
        if(e.startTime-previous>=1000 || e.startTime-start>=5000) {
          start=e.startTime;
          score=0;
        }
        previous=e.startTime;
        score+=e.value;
        trace.cls=Math.max(trace.cls,score);
      }
    }).observe({type:'layout-shift',buffered:true});
  });
  const response = await page.goto(new URL(route,base).href,{waitUntil:'networkidle',timeout:45000});
  if(!response.ok()) throw Error(route+' '+response.status());
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(300);
  const result=await page.evaluate(()=>{
    const resources=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')];
    return {
      lcp:trace.lcp, cls:+trace.cls.toFixed(4),
      bytes:resources.reduce((total,item)=>total+item.transferSize,0),
      last:Math.round(Math.max(...resources.map(item=>item.responseEnd))),
      previews:resources.filter(item=>decodeURIComponent(item.name).includes('/desktop.jpg')).length,
    };
  });
  const { metrics } = await session.send('Performance.getMetrics');
  result.layoutMs = Math.round(metrics.find(item => item.name === 'LayoutDuration').value * 1000);
  await page.close();
  return result;
}

(async()=>{
  const browser=await chromium.launch();
  try {
    const results=[];
    await fs.mkdir(folder,{recursive:true});
    const routes = homeOnly ? ['/ar','/'] : ['/ar','/ar/work','/ar/work/veloce','/ar/cv','/'];
    const file = path.join(folder, homeOnly ? 'performance-home.json' : 'performance.json');
    for(let round=1;round<=(homeOnly ? 5 : 3);round++){
      for(const route of routes) {
        for(const mobile of [false,true]){
          const row = { round,route,mobile,...await measure(browser,route,mobile) };
          results.push(row);
          await fs.writeFile(file,JSON.stringify(results,null,2));
          console.log(round,route,mobile?'mobile':'desktop',row.lcp,row.cls,row.bytes,row.layoutMs);
        }
      }
    }
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1});
