const {chromium,webkit} = require('playwright');
const assert = require('node:assert/strict');
const base=process.env.PREVIEW_URL||'http://127.0.0.1:3000';
(async()=>{
 const b=process.env.WEBKIT_EXECUTABLE
  ? await webkit.launch({executablePath:process.env.WEBKIT_EXECUTABLE})
  : await chromium.launch();
 const errors=[];
 try {
 for(const [width,locale] of [[390,'ar'],[1440,'ar'],[320,'en'],[1280,'en']]){
  const prefix=locale==='ar'?'/ar':'',dest=prefix?'':'/ar';
  const page=await b.newPage({viewport:{width,height:width<820?844:920},hasTouch:width<820, reducedMotion:'reduce', colorScheme:width===1280?'dark':'light'});
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(7000);
  const decode=async img=>{
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(el=>el.decode(),undefined,{timeout:7000});
  };
  const snap=async key=>{if(process.env.SNAPSHOTS)await page.screenshot({path:locale+width+'-'+key+'.png'})};
  await page.goto(base+prefix+'/',{waitUntil:'networkidle'});
  await snap('home');
  assert.equal(await page.locator('.v8-grid a').first().getAttribute('id'),'project-masarifi');
  await page.locator('#project-masarifi').click();
  await page.waitForURL(base+prefix+'/work/masarifi');
  const covers=page.locator('.mas-cover');
  const viewer=page.locator('.mas-viewer');
  const keys=['home','chat','voice','analytics','cycle','transactions','saving','card','purchase','installments'];
  assert.equal(await page.locator('.mas-store').getAttribute('href'),'https://apps.apple.com/sa/app/masrifi-ratibi/id6834811274');
  const files=keys.map(k=>k+'-'+locale);
  assert.equal(await covers.count(),10);
  assert.equal(new Set(files).size,10);
  for(const [i,file] of files.entries()){
    const thumb=covers.nth(i).locator('img');
    assert.equal(await thumb.getAttribute('src'),'/work/masarifi/screens/'+file+'-sm.webp');
    await decode(thumb);
  }
  await page.locator('.mas-gallery-heading button').click();
  const verify=async step=>{
    await page.waitForSelector('.mas-device[data-step="'+step+'"] .ms-app');
    assert.equal(await page.locator('.mas-device img').count(),0,'The device must be rendered as interactive controls');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  };
  const checkScreen=async i=>{
    await verify(keys[i]);
    assert.equal(await viewer.locator('.mas-controls bdi').innerText(),(i+1)+' / 10');
    assert(await viewer.evaluate(el=>el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1));
    assert((await viewer.locator('.ms-app button').count())>=3);
  };
  for(let i=0;i<10;i++){
    await checkScreen(i);
    await viewer.locator('.mas-controls button').last().click();
  }
  await checkScreen(0);
  await page.keyboard.press(locale==='ar'?'ArrowRight':'ArrowLeft');
  await checkScreen(9);
  await page.keyboard.press('Escape');
  await covers.nth(3).click();
  await checkScreen(3);
  await page.keyboard.press(locale==='ar'?'ArrowLeft':'ArrowRight');
  await checkScreen(4);
  await viewer.locator('.mas-close').click();
  assert(await covers.nth(3).evaluate(el=>el===document.activeElement));
  await covers.last().click();
  await checkScreen(9);
  await viewer.locator('.mas-controls button').first().click();
  await checkScreen(8);
  if(width<820){
    const img=viewer.locator('.mas-device');
    await img.dispatchEvent('touchstart',{touches:[{identifier:0,clientX:160,clientY:200}]});
    await img.dispatchEvent('touchend',{touches:[],changedTouches:[{identifier:0,clientX:locale==='ar'?240:80,clientY:210}]});
    await checkScreen(9);
  }
  await page.keyboard.press('Escape');
  const options=page.locator('.mas-options button');
  const phone=page.locator('.mas-device');
  const click=async (selector,step)=>{
    await phone.locator(selector).click();
    if(step)await verify(step);
  };
  const shows=async (selector,text)=>{
    const actual=await phone.locator(selector).innerText();
    assert(actual.includes(text),selector+' expected '+text+', got '+actual);
  };
  await options.first().click();
  await verify('home');
  await snap('project');
  assert.equal(await options.count(),4);
  for(const [i,id] of keys.slice(0,4).entries()){
    await options.nth(i).click();
    await verify(id);
  }
  await options.first().click();
  if(width===390){
    // Every main screen must be reachable without using the portfolio controls.
    for(const id of keys){
      await phone.locator('[data-open=menu]').tap();
      await phone.locator('.launcher [data-dest='+id+']').tap();
      await verify(id);
      assert.equal(await phone.locator('.drawer').count(),0);
      await phone.locator('.safe').tap();
      await verify('home');
    }
  }
  await click('[data-open=menu]');
  assert.equal(await phone.locator('.launcher button').count(),10);
  await click('.launcher [data-dest=cycle]','cycle');
  await click('footer button','purchase');
  await phone.locator('.purchase-value input').fill('130');
  await shows('.comparison.up','282.21');
  await click('footer button','transactions');
  await shows('.activity .row:first-child','130.00');
  await click('nav [data-dest=home]','home');
  await shows('.total','6,093.76');
  await click('[data-dest=saving]','saving');
  await click('.choices button:first-child');
  await click('footer button');
  await shows('.savings .amount','5,600.00');
  await click('.mas-back','home');
  await click('[data-dest=card]','card');
  await click('footer button');
  await phone.locator('.drawer input').fill('500');
  assert(await phone.locator('.drawer .action').isDisabled());
  await phone.locator('.drawer input').fill('50');
  await click('.drawer .action');
  await shows('.card:nth-child(2)','270.00');
  await click('.mas-back','home');
  await click('[data-dest=installments]','installments');
  await click('footer button');
  await click('.drawer .action');
  await shows('.payments .amount','48,000.00');
  await click('.mas-back','home');
  await click('[data-open=menu]');
  await click('.reset');
  await click('.drawer .action');
  await shows('.total','6,223.76');
  await click('[data-dest=chat]','chat');
  await phone.locator('.composer input').fill(locale==='ar'?'مدخراتي':'savings');
  await click('.composer .iconbox');
  await shows('.message','5,500.00');
  await click('.mas-chat-mic','voice');
  await click('.mas-mic','coffee');
  await click('.mas-back','voice');
  await click('.mas-back','chat');
  await click('[data-dest=answer]','answer');
  for(const [prompt,amount] of [
    [locale==='ar'?'رصيدي كام؟':'What is my balance?', '6,223.76'],
    [locale==='ar'?'بطاقتي':'card','320.00'],
    [locale==='ar'?'مصروفات المطاعم':'dining expenses','700.00'],
  ]){
    await phone.locator('.composer input').fill(prompt);
    await click('.composer .iconbox');
    await shows('.bubble',prompt);
    await shows('.message',amount);
  }
  await click('[data-dest=report]','report');
  await click('[data-dest=chat]','chat');
  await click('[data-dest=voice]','voice');
  await click('[data-dest=home]','home');
  await click('[data-dest=chat]','chat');
  await click('[data-dest=analytics]','analytics');
  await click('.range button:nth-child(3)');
  await shows('.flow','37,500.00');
  await page.locator('.mas-next').click();
  await click('[data-dest=voice]','voice');
  await click('[data-dest=coffee]','coffee');
  await click('footer button','answer');
  await shows('.message','718.00');
  await click('[data-dest=report]','report');
  await shows('.ring','6,719.24');
  await page.locator('.mas-next').click();
  await click('[data-open=expense]');
  await phone.locator('.drawer input').fill('١٢٫٥');
  await click('.drawer .action','transactions');
  await shows('.activity .row:first-child','12.50');
  await click('header button:last-of-type');
  await phone.locator('.stack input').fill('12.50');
  assert.equal(await phone.locator('.activity .row').count(),1);
  await page.locator('.mas-screen').click();
  await viewer.waitFor();
  await shows('.activity .row:first-child','12.50');
  await click('nav [data-dest=home]','home');
  await shows('.total','6,193.26');
  await click('[data-dest=voice]','voice');
  await click('.mas-mic','coffee');
  await click('header button:last-of-type');
  await phone.locator('.drawer input').fill('20');
  await click('.drawer .action');
  await click('footer button','answer');
  await shows('.message','738.00');
  await page.keyboard.press('Escape');
  await viewer.waitFor({state:'hidden'});
  assert(await page.locator('.mas-screen').evaluate(el=>el===document.activeElement));
  await verify('answer');
  await page.evaluate(()=>window.scrollTo(0,0));
  await snap('chat');
  await page.locator('.v8-lang').click();
  await page.waitForURL(url=>url.pathname===dest+'/work/masarifi');
  await page.waitForSelector('.mas-options button:nth-child(2)[aria-pressed=true]');
  await verify('answer');
  await shows('.message','738.00');
  await page.locator('.v8-back').click();
  await page.waitForURL(url=>url.hash==='#project-masarifi');
  console.log(width,locale,'OK');
  await page.close();
 }
 assert.deepEqual(errors,[]);
 } finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
