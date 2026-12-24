// Deterministic, manual examples. No account, network or persistent storage.
const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname,'../public/templates');
fs.mkdirSync(dir,{recursive:true});

function replay(items) {
  const orders = new Map();
  const events = new Map();
  return items.map(({json:r},i)=>{
    const {store,order,event,kind} = r;
    const valid = [store,order,event].every(v=>typeof v==='string' && v.trim()===v && v);
    const key=JSON.stringify([store,order]);
    const receipt=JSON.stringify([store,event]);
    const signature=JSON.stringify([order,kind]);
    let action='review';
    if(valid && events.has(receipt)){
      if(events.get(receipt)===signature) action='skip';
    }else if(valid && kind==='created' && !orders.has(key)){
      orders.set(key,'open');
      action='create';
    }else if(valid && kind==='paid' && orders.get(key)==='open'){
      orders.set(key,'paid');
      action='update';
    }
    if(action==='create'||action==='update') events.set(receipt,signature);
    return {json:{store,order,event,action,state:orders.get(key)??'unknown',
      orderCount:orders.size,notifySales:action==='create'},pairedItem:{item:i}};
  });
}

function route(items) {
  const seen = new Map();
  return items.map(({json:r},i)=>{
    const id=typeof r.request==='string'?r.request.trim():'';
    const topic=typeof r.topic==='string'?r.topic.trim().toLowerCase():'';
    const team=topic==='integration'?'automation':topic==='booking'?'web':'review';
    const signature=JSON.stringify([topic,r.contactReady]);
    let queue='review';
    if(id && seen.has(id)){
      if(seen.get(id)===signature) queue='skip';
    }else if(id && r.contactReady===true && team!=='review'){
      seen.set(id,signature);
      queue=team;
    }
    return {json:{request:id,queue},pairedItem:{item:i}};
  });
}

const examples=[
  ['store-crm','Store order retries',replay,[
    {store:'one',order:'A17',event:'E1',kind:'created'},
    {store:'one',order:'A17',event:'E1',kind:'created'},
    {store:'one',order:'A17',event:'E2',kind:'paid'},
    {store:'one',order:'',event:'E3',kind:'paid'},
  ]],
  ['lead-routing','Quote request routing',route,[
    {request:'Q1',topic:'integration',contactReady:true},
    {request:'Q2',topic:'booking',contactReady:true},
    {request:'Q3',topic:'booking',contactReady:false},
    {request:'Q1',topic:'integration',contactReady:true},
  ]],
];
for(const [slug,title,fn,rows] of examples){
  const nodes=['Start','Sample data','Check batch'].map((name,i)=>({
    id:'04f4117e-0121-4edc-a5e8-3105c003100'+i,name,
    type:'n8n-nodes-base.'+(i?'code':'manualTrigger'),typeVersion:i?2:1,position:[i*260,0],
    parameters:i?{mode:'runOnceForAllItems',jsCode:i===1?
      'const records = '+JSON.stringify(rows,null,2)+';\nreturn records.map(json=>({json}));':
      '// Sample batch only. No persistent writes or outgoing messages.\n'+fn.toString()+'\nreturn '+fn.name+'($input.all());'}:{}
  }));
  const connections=Object.fromEntries(nodes.slice(0,2).map(({name},i)=>[name,{main:[[{node:nodes[i+1].name,type:'main',index:0}]]}]));
  const flow={name:title+' | Abdullah Zordok',active:false,nodes,connections,settings:{executionOrder:'v1'}};
  fs.writeFileSync(path.join(dir,slug+'.json'),JSON.stringify(flow,null,2)+'\n');
}
