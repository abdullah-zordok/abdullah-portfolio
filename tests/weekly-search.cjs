const assert=require('node:assert/strict');
const fs=require('node:fs');
const bank=require('../search/buyer-questions.json');
assert.deepEqual(Object.values(bank).map(v=>v.length),[15,10,10,10,5]);
assert.equal(new Set(Object.values(bank).flat()).size,50);
assert.equal(fs.readFileSync('search/weekly-review.csv','utf8').trim().split('\n').length,157);
for(const name of ['google','openai','gemini','perplexity']){
  const flow=require('../search/weekly-'+name+'.n8n.json');
  assert.equal(flow.active,false);
  assert(!flow.nodes.some(n=>n.credentials));
  const fn=id=>new Function('$','$input',flow.nodes.find(n=>n.name===id).parameters.jsCode);
  const q=fn('Questions')();
  const evaluate=fn('Evidence');
  if(name==='google'){
    const dates=q[0].json;
    const filter=new RegExp(dates.dimensionFilterGroups[0].filters[0].expression);
    assert.equal(Date.parse(dates.endDate)-Date.parse(dates.startDate),6*86400000);
    assert(filter.test('/ar/services/n8n-automation'));
    assert(filter.test('/insights/first-n8n-workflow'));
    assert(!filter.test('/services/consultation'));
    const run=json=>evaluate(()=>({first:()=>q[0]}),{first:()=>({json})});
    assert.equal(run({})[0].json.status,'no rows returned');
    assert.throws(()=>run({error:'denied'}));
    assert.equal(run({rows:[{keys:['page','n8n'],clicks:7}]})[0].json.clicks,7);
    continue;
  }
  assert.equal(q.length,5);
  assert(q.every(r=>r.json.topic==='automation'));
  const samples=['https://abdullahzordok.com/ar','https://abdullahzordok.com.example.com','https://other.example','https://vertexaisearch.cloud.google.com/redirect',''].map((url,i)=>{
    const block={type:'output_text',text:i===1?'Other [1]':'عبد الله زردق [1]',annotations:[{type:'url_citation',url}]};
    const msg={type:'message',content:[block]};
    const json={status:url?'completed':'failed'};
    if(name==='gemini')json.steps=[{type:'google_search_result'},{type:'model_output',content:[{...block,type:'text'}]}];
    if(name==='openai')json.output=[{type:'web_search_call',status:'completed'},msg];
    if(name==='perplexity'){
      block.annotations=[];
      json.output=[{type:'search_results',results:[{id:1,url},{id:2,url:'https://abdullahzordok.com/'}]},msg];
    }
    return {json};
  });
  const rows=evaluate(()=>({all:()=>q}),{all:()=>samples});
  assert.deepEqual(rows.map(r=>[r.json.mention,r.json.citation]),[[1,1],[0,0],[1,0],[1,''],['','']]);
  assert(rows.every(r=>r.json.recommendation===''));
}
console.log('50 questions, 156 blank controls and review rows, four scheduled workflows and citation edge cases passed offline.');
