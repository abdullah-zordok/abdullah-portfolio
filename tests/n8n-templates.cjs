const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const files=['store-crm','lead-routing'];
const read=slug=>fs.readFileSync('public/templates/'+slug+'.json','utf8');
function simulate(slug){
  const flow=JSON.parse(read(slug));
  const [start,sample,check]=flow.nodes;
  assert.equal(flow.active,false);
  assert.deepEqual(flow.nodes.map(n=>n.type),['manualTrigger','code','code'].map(t=>'n8n-nodes-base.'+t));
  for(const [a,b] of [[start,sample],[sample,check]])assert.equal(flow.connections[a.name].main[0][0].node,b.name);
  const items=new Function(sample.parameters.jsCode)();
  const evaluate=new Function('$input',check.parameters.jsCode);
  return {items,run:(batch=items)=>evaluate({all:()=>batch}).map(i=>i.json)};
}
const orders=simulate(files[0]), leads=simulate(files[1]);
assert.deepEqual(orders.run().map(r=>r.action),['create','skip','update','review']);
assert.equal(orders.run().filter(r=>r.notifySales).length,1);
assert.equal(orders.run()[2].state,'paid');
const [first,,paid]=orders.items;
assert.equal(orders.run([paid])[0].action,'review');
assert.equal(orders.run([first,{json:{...first.json,kind:'paid'}}])[1].action,'review');
assert.equal(orders.run([first,{json:{...first.json,store:'two'}}])[1].orderCount,2);
assert.deepEqual(leads.run().map(r=>r.queue),['automation','web','review','skip']);
leads.items[2].json.contactReady=true;
assert.equal(leads.run()[2].queue,'web');
console.log('Sample and edge cases passed for both workflows');

async function testPage(base){
  const browser=await chromium.launch();
  try{
    for(const [prefix,width,colorScheme] of [['/ar',320,'dark'],['',1280,'light']]){
      const page=await browser.newPage({viewport:{width,height:840},colorScheme});
      page.setDefaultTimeout(12000);
      await page.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
      await page.goto(base+prefix+'/services/n8n-automation');
      await page.locator('a[href$="#templates"]').click();
      await page.waitForURL(base+prefix+'/insights/first-n8n-workflow#templates');
      for(const file of files){
        const saving=page.waitForEvent('download');
        await page.locator('#templates a[download][href$="'+file+'.json"]').click();
        assert.equal(fs.readFileSync(await (await saving).path(),'utf8'),read(file));
      }
      for(const [slug,values,expected] of [['first-n8n-workflow',['٤٠٠','٣','١','٢'],/11.33|١١٫٣٣/],['test-ai-assistant',['4','6','20','50'],/250|٢٥٠/]]){
        if(slug==='test-ai-assistant')await page.goto(base+prefix+'/insights/'+slug+'#estimate');
        const section=page.locator('#estimate');
        const inputs=section.locator('input');
        for(const [i,v] of values.entries())await inputs.nth(i).fill(v);
        assert.match(await section.getByRole('status').innerText(),expected);
        await inputs.first().fill('-1');
        assert.equal(await section.locator('strong').count(),0);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      }
      await page.close();
    }
    console.log('Downloads and both calculators verified at',base);
  }finally{await browser.close()}
}
if(process.env.PREVIEW_URL)testPage(process.env.PREVIEW_URL).catch(e=>{console.error(e);process.exitCode=1});
