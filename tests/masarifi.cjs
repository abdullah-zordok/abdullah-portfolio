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
  const checkImage=async i=>{
    const img=viewer.locator('img');
    await img.evaluate(el=>el.decode());
    assert.equal(await img.getAttribute('src'),'/work/masarifi/screens/'+files[i]+'.webp');
    assert.equal(await viewer.locator('bdi').innerText(),(i+1)+' / 10');
    assert(await viewer.evaluate(el=>el.scrollWidth<=el.clientWidth && el.scrollHeight<=el.clientHeight));
  };
  for(let i=0;i<10;i++){
    await checkImage(i);
    await viewer.locator('.mas-controls button').last().click();
  }
  await checkImage(0);
  await page.keyboard.press(locale==='ar'?'ArrowRight':'ArrowLeft');
  await checkImage(9);
  await page.keyboard.press('Escape');
  await covers.nth(3).click();
  await checkImage(3);
  await page.keyboard.press(locale==='ar'?'ArrowLeft':'ArrowRight');
  await checkImage(4);
  await viewer.locator('.mas-close').click();
  assert(await covers.nth(3).evaluate(el=>el===document.activeElement));
  await covers.last().click();
  await checkImage(9);
  await viewer.locator('.mas-controls button').first().click();
  await checkImage(8);
  if(width<820){
    const img=viewer.locator('img');
    await img.dispatchEvent('touchstart',{touches:[{identifier:0,clientX:160,clientY:200}]});
    await img.dispatchEvent('touchend',{touches:[],changedTouches:[{identifier:0,clientX:locale==='ar'?240:80,clientY:210}]});
    await checkImage(9);
  }
  await page.keyboard.press('Escape');
  const options=page.locator('.mas-options button');
  const phone=page.locator('.mas-device img');
  const verify=async name=>{
    await decode(phone);
    const path=keys.includes(name)?'screens/':'';
    assert.equal(await phone.getAttribute('src'),'/work/masarifi/'+path+name+'-'+locale+'.webp');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  };
  await verify('home');
  await snap('project');
  assert.equal(await options.count(),4);
  for(const [i,id] of keys.slice(0,4).entries()){
    await options.nth(i).click();
    await verify(id);
  }
  await options.first().click();
  const hit = async (selector, step) => {
    await page.locator('.mas-device ' + selector).click();
    await verify(step);
  };
  await hit('[data-dest=chat]', 'chat');
  await hit('.mas-chat-mic', 'voice');
  assert(!await page.locator('.mas-signal').isVisible());
  assert(!await phone.evaluate(el => el.currentSrc.includes('-demo.webp')));
  await hit('.mas-mic', 'coffee');
  await hit('.mas-back', 'voice');
  await hit('.mas-back', 'chat');
  await hit('[data-dest=answer]', 'answer');
  await hit('[data-dest=report]', 'report');
  await hit('[data-dest=chat]', 'chat');
  await hit('[data-dest=voice]', 'voice');
  await hit('[data-dest=home]', 'home');
  for(const id of ['chat','analytics']){
    await page.locator('[data-dest='+id+']').click();
    await verify(id);
  }
  await page.locator('.mas-next').click();
  for(const id of ['voice','coffee']){
    await page.locator('[data-dest='+id+']').click();
    await verify(id);
  }
  for(const id of ['answer','report','home']){
    await page.locator('.mas-next').click();
    await verify(id);
  }
  await options.nth(2).click();
  await page.locator('.mas-next').click();
  await page.locator('.mas-next').click();
  await verify('answer');
  await page.locator('.mas-screen').click();
  await page.getByRole('dialog').waitFor();
  await page.keyboard.press('Escape');
  assert(await page.locator('.mas-screen').evaluate(el=>el===document.activeElement));
  await page.evaluate(()=>window.scrollTo(0,0));
  await snap('chat');
  await page.locator('.v8-lang').click();
  await page.waitForURL(url=>url.pathname===dest+'/work/masarifi');
  await page.waitForSelector('.mas-options button:nth-child(2)[aria-pressed=true]');
  assert.equal(await phone.getAttribute('src'),'/work/masarifi/answer-'+(prefix?'en':'ar')+'.webp');
  await page.locator('.v8-back').click();
  await page.waitForURL(url=>url.hash==='#project-masarifi');
  console.log(width,locale,'OK');
  await page.close();
 }
 assert.deepEqual(errors,[]);
 } finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
