const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.env.PREVIEW_URL||'http://127.0.0.1:3719';

async function verify(browser,mobile){
  const width=mobile?390:1280;
  const page=await browser.newPage({viewport:{width,height:940},hasTouch:mobile,reducedMotion:'no-preference'});
  const captionRequests=[];
  page.on('request',request=>{
    if(request.url().endsWith('.vtt')) captionRequests.push(request.url());
  });
  await page.goto(base+(mobile?'/#feedback':'/ar'),{waitUntil:'networkidle'});
  if(!mobile){
    await page.mouse.move(width/2,420);
    await page.locator('#feedback').evaluate(el=>el.scrollIntoView({behavior:'instant'}));
    await page.waitForFunction(()=>document.querySelector('.review-slider').matches(':hover'));
  }
  const track=page.locator('#review-track');
  assert.equal(captionRequests.length,0,'Captions should not delay the initial page load');
  await page.locator('.review-window').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>Array.from(document.querySelectorAll('#review-track video'))
    .every(video=>video.poster && video.poster===video.src+'.jpg'),null,{timeout:4000});
  await page.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('#review-track video'),video=>{
    const image=new Image();
    image.src=video.poster;
    return image.decode();
  })));
  const position=()=>page.locator('.review-dots button').evaluateAll(items=>items.findIndex(el=>el.hasAttribute('aria-current')));
  const stay=async (expected,ms)=>{
    await page.waitForTimeout(ms);
    assert.equal(await position(),expected);
  };
  const moveTo=i=>page.waitForFunction(index=>
    document.querySelectorAll('.review-dots button')[index]?.hasAttribute('aria-current'),
    i,{timeout:5000});
  await moveTo(1);
  await page.waitForTimeout(500);
  if(!mobile){
    await page.mouse.move(width/2+80,430,{steps:8});
    await stay(1,2600);
  }
  const card=track.locator('li').nth(1);
  const video=card.locator('video');
  await video.evaluate(el=>el.muted=true);
  const rect=await card.locator('button').boundingBox();
  if(mobile) await page.touchscreen.tap(rect.x+rect.width/2,rect.y+rect.height/2);
  else await card.locator('button').click();
  await page.mouse.move(1,1);
  await page.waitForFunction(()=>document.querySelectorAll('#review-track video')[1].currentTime>0);
  await stay(1,2600);
  await video.evaluate(el=>el.currentTime=el.duration-.3);
  await card.locator('button').waitFor();
  await moveTo(2);
  const start=Date.now();
  await moveTo(3);
  await moveTo(4);
  await moveTo(5);
  const elapsed=Date.now()-start;
  assert(elapsed>11400 && elapsed<13300,'Three steps took '+elapsed+' ms');
  const first=track.locator('li').first();
  for(let n=0;n<5;n++){
    const before=await first.boundingBox();
    await page.waitForTimeout(230);
    const after=await first.boundingBox();
    assert((after.x-before.x)*(mobile?-1:1)>12,'Movement stopped or reversed');
  }
  console.log('Three continuous steps in',elapsed,'ms');
  console.log(width,'autoplay, pause and resume passed');
  const videos=track.locator('video');
  assert.equal(await videos.count(),6);
  assert.match(await videos.first().getAttribute('src'),/ai-recommendation\.mp4$/);
  for(const video of await videos.all()){
    const languages=await video.evaluate(async el=>{
      const tracks=Array.from(el.querySelectorAll('track'));
      for(const node of tracks){
        await new Promise((resolve,reject)=>{
          const timer=setTimeout(()=>reject(Error(node.src)),8000);
          node.onload=()=>{clearTimeout(timer);resolve()};
          node.onerror=()=>{clearTimeout(timer);reject(Error(node.src))};
          node.track.mode='showing';
        });
        const cues=Array.from(node.track.cues);
        if(node.kind!=='captions'||!cues.length||cues.some((cue,i)=>
          !cue.text.trim()||cue.endTime<=cue.startTime||(i&&cue.startTime<cues[i-1].endTime)))
          throw Error(node.src);
        node.track.mode='disabled';
      }
      return tracks.map(node=>node.srclang);
    });
    assert.deepEqual(languages,['ar','en']);
  }
  console.log(width,'All twelve caption tracks loaded and parsed');
  await page.close();
}

(async()=>{
  const browser=await chromium.launch();
  try{await Promise.all([verify(browser,true),verify(browser,false)])}
  finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
