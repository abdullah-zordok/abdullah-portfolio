const fs=require('node:fs');
const assert=require('node:assert/strict');
const host='abdullahzordok.com';
const origin='https://'+host;
async function read(path) {
  const res=await fetch(origin+path,{redirect:'error',signal:AbortSignal.timeout(20000)});
  assert.equal(res.status,200,'Expected a live resource');
  return res.text();
}
(async()=>{
  const file=fs.readdirSync('public').find(f=>/^[0-9a-f]{32}\.txt$/.test(f));
  assert(file,'IndexNow key file missing');
  const key=file.slice(0,-4);
  assert((await read('/'+file)).trim()===key,'Live verification file differs');
  const map=await read('/sitemap.xml');
  const urls=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  const urlList=process.argv.includes('--all') ? urls : process.argv.slice(2).map(p=>origin+p);
  assert(urlList.length>0,'Supply changed site paths or --all for a first submission');
  assert(urlList.every(u=>urls.includes(u)&&u.startsWith(origin+'/')&&!/[?#]/.test(u)));
  const result=await fetch('https://api.indexnow.org/indexnow',{
    method:'POST',redirect:'error',headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify({host,key,urlList}),signal:AbortSignal.timeout(25000)
  });
  console.log('IndexNow response:',result.status,'URLs:',urlList.length);
  if(![200,202].includes(result.status))process.exitCode=1;
})().catch(e=>{console.error(e.cause?.code||e.message);process.exitCode=1});
