const assert=require('node:assert/strict');
const flow=require('../search/visibility.n8n.json');
assert.equal(flow.active,false);
const code=name=>flow.nodes.find(n=>n.name===name).parameters.jsCode;
const questions=new Function(code('Questions'))();
assert.equal(questions.length,10);
assert.equal(questions.filter(q=>q.json.topic==='brand').length,2);
const mock=(url,text,status='completed')=>({json:{status,model:'offline-test',output:[
  {type:'web_search_call',status}, {type:'message',content:[{type:'output_text',text,annotations:[{type:'url_citation',url}]}]}
]}});
const samples=[mock('https://abdullahzordok.com/ar','عبد الله زردق'),mock('https://abdullahzordok.com.example.org','Other'),mock('https://other.example','Abdullah Zordok'),mock('https://abdullahzordok.com','', 'failed')];
const run=new Function('$','$input',code('Evidence'));
const result=run(()=>({all:()=>questions}),{all:()=>samples});
assert.deepEqual(result.map(r=>[r.json.mention,r.json.citation]),[[1,1],[0,0],[1,0],['','']]);
console.log('Offline n8n tests passed: language, mention, domain, failed response.');
