// Rebuild optional workflows and the blank review sheet. Never activates a schedule.
const fs=require('node:fs');
const bank=require('../search/buyer-questions.json');
const base=require('../search/visibility.n8n.json');
const prompts=Object.entries(bank).flatMap(([topic,qs])=>qs.map(question=>
  ({topic,question,language:/[\u0600-\u06ff]/.test(question)?'ar':'en'})));
const controls=new Function(base.nodes.find(n=>n.name==='Questions').parameters.jsCode)()
  .filter(x=>x.json.topic==='brand').map(x=>x.json);
const fields=fs.readFileSync('search/observations.csv','utf8').trim().split(',');
const rows=['ChatGPT','Gemini','Perplexity'].flatMap(platform=>[...prompts,...controls].map(q=>({...q,platform})));
fs.writeFileSync('search/weekly-review.csv','\uFEFF'+fields.join(',')+'\r\n'+rows.map(row=>fields.map(key=>
  '"'+(row[key]??'').replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n');

function extract(provider,responses,questions){
  return responses.map(({json:r,pairedItem},i)=>{
    const q=questions[pairedItem?.item??i].json;
    const output=r.steps||r.output||[];
    const blocks=output.filter(s=>['model_output','message'].includes(s.type)).flatMap(s=>s.content||[])
      .filter(b=>['text','output_text'].includes(b.type));
    const raw=blocks.map(b=>b.text).join(' ');
    const text=raw.replace(/https?:\/\/[^\s)]+/g,'').replace(/[\u064b-\u065f\u0640]/g,'');
    const links=blocks.flatMap(b=>b.annotations||[]).filter(a=>a.type==='url_citation').map(a=>a.url);
    const indexes=new Set([...raw.matchAll(/\[(\d+)\]/g)].map(m=>Number(m[1])));
    if(provider==='Perplexity')for(const result of output.filter(o=>o.type==='search_results').flatMap(o=>o.results||[])){
      if(indexes.has(Number(result.id)))links.push(result.url);
    }
    const urls=[...new Set(links.filter(s=>typeof s==='string'&&/^https?:\/\/[^\s]+$/i.test(s)))];
    const domains=urls.map(s=>s.match(/^https?:\/\/([\w.-]+)(?:[/?#]|$)/i)?.[1]?.toLowerCase()).filter(Boolean);
    const source=urls.find(s=>/^https?:\/\/(?:www\.)?abdullahzordok\.com(?:[/?#]|$)/i.test(s));
    const searched=output.some(s=>provider==='Gemini'?s.type==='google_search_result'&&!s.error:
      provider==='Perplexity'?s.type==='search_results':s.type==='web_search_call'&&s.status==='completed');
    const valid=r.status==='completed'&&searched&&!!text.trim();
    const unresolved=!source && (domains.some(d=>d==='vertexaisearch.cloud.google.com')||
      (provider==='Perplexity'&&indexes.size&&!urls.length));
    return {json:{date:new Date().toISOString().slice(0,10),platform:provider+' Web Search API',
      model:r.model||'',...q,valid:Number(valid),
      mention:valid?Number(/عبد\s*الله\s+زردق|abd(?:ullah|allah|alla)\s+zordok/i.test(text)):'',
      citation:valid&&!unresolved?Number(!!source):'',source:source||urls[0]||'',
      domains:[...new Set(domains)].join(' | '),answer:valid?"'"+raw.slice(0,4000):'',accuracy:'',recommendation:''},
      pairedItem:{item:i}};
  });
}

function save(flow,slug){
  flow.active=false;
  fs.writeFileSync('search/'+slug+'.n8n.json',JSON.stringify(flow,null,2)+'\n');
}
for(const provider of ['OpenAI','Gemini','Perplexity']){
  const flow=structuredClone(base);
  flow.name='Abdullah Zordok | '+provider+' | n8n discovery';
  const node=name=>flow.nodes.find(n=>n.name===name).parameters;
  node('Questions').jsCode='const bank = '+JSON.stringify(prompts,null,2)+
    ';\n// Fixed bilingual pilot. Remove slice only after approving the larger budget.\nreturn bank.slice(0,5).map(json=>({json}));';
  const http=node('Search');
  if(provider==='Gemini'){
    http.url='https://generativelanguage.googleapis.com/v1beta/interactions';
    http.sendHeaders=true;
    http.headerParameters={parameters:[{name:'Api-Revision',value:'2026-05-20'}]};
    http.jsonBody="={{ JSON.stringify({model:'gemini-helium',input:$json.question,tools:[{type:'google_search'}]}) }}";
  }
  if(provider==='Perplexity'){
    http.url='https://api.perplexity.ai/v1/agent';
    http.jsonBody="={{ JSON.stringify({effort:'fast',input:$json.question}) }}";
  }
  node('Evidence').jsCode=extract.toString()+"\nreturn extract('"+provider+"',$input.all(),$('Questions').all());";
  save(flow,'weekly-'+provider.toLowerCase());
}

function windowFor(now) {
  const daysBack=days=>new Date(now-days*86400000).toISOString().slice(0,10);
  return [{json:{startDate:daysBack(10),endDate:daysBack(4),type:'web',dataState:'final',
    dimensions:['page','query'],rowLimit:1000,dimensionFilterGroups:[{filters:[{
      dimension:'page',operator:'includingRegex',expression:'/(services/n8n-automation|insights/first-n8n-workflow)$'
    }]}]}}];
}
function report(response,dates){
  if(response.error)throw Error('Search Console request failed');
  const period={from:dates.startDate,to:dates.endDate};
  if(!response.rows?.length)return [{json:{...period,status:'no rows returned'}}];
  return response.rows.map(({keys,clicks,impressions,ctr,position})=>({json:{
    ...period,status:'reported',page:keys[0],query:"'"+keys[1],clicks,impressions,ctr,position
  }}));
}
const google=structuredClone(base);
google.name='Abdullah Zordok | Google Search Console | n8n';
const [, ,dates,http,results,append]=google.nodes;
dates.parameters.jsCode=windowFor.toString()+'\nreturn windowFor(Date.now());';
delete http.onError;
http.parameters={method:'POST',url:'https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Aabdullahzordok.com/searchAnalytics/query',
  authentication:'genericCredentialType',genericAuthType:'oAuth2Api',sendBody:true,specifyBody:'json',jsonBody:'={{ JSON.stringify($json) }}',options:{}};
results.parameters.jsCode=report.toString()+"\nreturn report($input.first().json,$('Questions').first().json);";
append.parameters.sheetName.value='google_n8n';
save(google,'weekly-google');
