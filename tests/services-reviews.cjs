const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:process.env.REVIEW_BROWSER});try{
for(const [width,prefix] of [[1280,'/ar'],[390,'/ar'],[320,''],[1350,'']]){
const p=await b.newPage({viewport:{width,height:920},hasTouch:width<820,reducedMotion:'reduce',colorScheme:width===320?'dark':'light'});
p.setDefaultTimeout(5500);
p.on('pageerror',e=>console.error(e.message));
const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await p.goto(process.env.PREVIEW_URL+prefix+'/#feedback',{waitUntil:'networkidle',timeout:24000});
await check();
const durations=[103,95,66,8,35,8];
assert.equal(await p.locator('.review').count(),durations.length);
const media=p.locator('.review video');
assert.equal(await media.count(),durations.length);
if(process.env.REVIEW_SHOTS) await p.locator('#feedback').screenshot({path:'.cache/reviews'+width+'.png'});
const track=p.locator('#review-track');
const visible=width<820?1:3;
const dots=p.locator('.review-dots button');
assert.equal(await dots.count(),durations.length);
const current=async i=>p.waitForFunction(({i,visible})=>{
  const list=document.querySelector('#review-track');
  const rect=list.getBoundingClientRect();
  const indices=[...list.children].flatMap((el,j)=>{
    const r=el.getBoundingClientRect();
    return r.left>=rect.left-1 && r.right<=rect.right+1?[j]:[];
  });
  const start=Array.from(list.children).findIndex(el=>el.style.order==='0');
  return indices.length===visible && start===i && indices.every(j=>(j-i+list.children.length)%list.children.length<visible);
},{i,visible});
await current(0);
assert.match(await media.first().getAttribute('src'),/ai-recommendation\.mp4$/);
if(prefix && visible===3){
  const first=await media.first().boundingBox();
  const second=await media.nth(1).boundingBox();
  assert(first.x>second.x,'The new Arabic reel must start at the right edge');
}
await track.scrollIntoViewIfNeeded();
const bounds=await track.boundingBox();
const session=await p.context().newCDPSession(p);
async function swipe(sign){
  const delta=sign*(prefix?1:-1)*(width<820?130:175);
  const x=Math.round(bounds.x+bounds.width/2-delta/2),y=Math.round(bounds.y+bounds.height/2);
  if(width<820){
    const touch=(type,x)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]});
    await touch('touchStart',x);
    for(let j=1;j<=10;j++){await touch('touchMove',x+Math.round(j*delta/10));await p.waitForTimeout(20)}
    await p.waitForTimeout(120);
    await touch('touchEnd');
  } else {
    await p.mouse.move(x,y);await p.mouse.down();
    await p.mouse.move(x+delta,y,{steps:12});await p.mouse.up();
  }
}
await swipe(1);await current(1);
await swipe(-1);await current(0);
assert.equal(await p.locator('.review video[controls]').count(),0);
await swipe(-1);await current(durations.length-1);
await swipe(1);await current(0);
await dots.last().click();await current(durations.length-1);
await p.locator('.review-controls > button').last().click();await current(0);
await dots.first().click();await current(0);
for(let i=0;i<durations.length;i++){
  if(i>=visible){
    await p.locator('.review-controls > button').last().click();
    await current(i-visible+1);
  }
  const clip=media.nth(i);
  await clip.evaluate(el=>{el.muted=true});
  await p.locator('.review').nth(i).locator('button').click();
  assert(await clip.evaluate(el=>el.controls && el.clientWidth>=el.closest('li').clientWidth-8));
  await p.waitForFunction(index=>document.querySelectorAll('.review video')[index].currentTime>.07,i);
  assert.equal(await media.evaluateAll(els=>els.filter(el=>!el.paused).length),1);
  const seconds=await clip.evaluate(el=>el.duration);
  assert(Math.abs(seconds-durations[i])<1);
}
await media.last().evaluate(el=>el.pause());
async function checkSession(){
  const card=p.locator('.offer-consultation');
  const trigger=card.locator('.session-trigger');
  const dialog=card.locator('dialog');
  const url=p.url();
  const picture=card.locator('.offer-art');
  await picture.scrollIntoViewIfNeeded();
  const box=await picture.boundingBox();
  if(width<820)await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
  else await p.mouse.click(box.x+box.width/2,box.y+box.height/2);
  await dialog.waitFor({state:'visible'});
  assert.equal(await dialog.locator('h2').textContent(),prefix?'قريبًا':'Coming soon');
  await p.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  await trigger.focus();
  await p.keyboard.press('Enter');
  await dialog.locator('form button').click();
  assert(await trigger.evaluate(el=>el===document.activeElement));
  assert.equal(p.url(),url);
}
assert.equal(await p.locator('#services .offer').count(),5);
assert.equal(await p.locator('#services a[href*="/work/"]').count(),0);
await checkSession();
await p.locator('.offer-web .offer-link').click();
await p.waitForURL('**/services/ai-web-apps');
await p.locator('.reader-nav a[href$="/services"]').click();
await p.waitForURL('**/services');
await check();
assert.equal(await p.locator('.offer-details .offer').count(),5);
assert.equal(await p.locator('.service-request').count(),4);
assert.equal(await p.locator('#services a[href*="/work/"]').count(),0);
await p.evaluate(()=>document.fonts.ready);
await checkSession();
for(const id of ['web','systems','automation','search']){
  await p.locator('.offer-links a[href="#'+id+'"]').click();
  await p.waitForURL('**/services#'+id);
  const action=p.locator('#'+id+' .service-request');
  const label=(await action.innerText()).replace('↓','').trim();
  await action.click();
  await p.waitForURL('**/services#contact');
  assert.equal((await p.locator('#contact-title').innerText()).trim(),label);
  assert(await p.locator('.contact-methods a[href*="linkedin.com"]').isVisible());
}
console.log(width,'passed');await p.close()
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
