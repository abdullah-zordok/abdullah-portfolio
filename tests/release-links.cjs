const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const { projects } = require('../src/data/work.ts');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';

async function verify() {
  for (const lang of ['en', 'ar']) {
    const file = '/cv/abdullah-zordok-cv-' + lang + '.pdf';
    const legacy = await fetch(base + '/cv/sample-' + lang + '.pdf', { method: 'HEAD' });
    assert.equal(legacy.url, base + file);
    const response = await fetch(base + file);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /application\/pdf/);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert(bytes.equals(await readFile(join(__dirname,'../public',file))));
    const pdf = bytes.toString('latin1');
    assert.equal(pdf.match(/\/Type\s*\/Page\b/g)?.length, 1);
    assert(pdf.includes('/Lang (' + lang + ')'));
    assert(pdf.includes('/StructTreeRoot'));
    assert.doesNotMatch(pdf, /https?:\/\/(localhost|127\.0\.0\.1)/);
    for (const id of ['masarifi', 'flowdesk', 'storepilot', 'daar']) {
      const project = projects.find(p => p.id === id);
      assert(pdf.includes(project.appStore || project.url));
    }
    const box = pdf.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)/);
    assert(box && Math.abs(Number(box[1])-595)<2 && Math.abs(Number(box[2])-842)<2);
    console.log(file, bytes.length, 'bytes, tagged A4, language OK');
  }
  if (!process.argv.includes('--external')) return;
  const links=projects.filter(p=>p.kind==='web').flatMap(p=>[p.url,p.github]);
  const failed=[];
  async function check(url) {
    const target = new URL(url);
    assert(target.protocol === 'https:' && (target.hostname === 'github.com' || target.hostname.endsWith('.vercel.app')));
    try {
      const response = await fetch(target, { signal: AbortSignal.timeout(18000) });
      await response.body?.cancel();
      console.log(response.status, url);
      if (!response.ok) failed.push(url);
    } catch (err) {
      console.error(url, err.cause?.message || err.message);
      failed.push(url);
    }
  }
  for(let i=0;i<links.length;i+=4) await Promise.all(links.slice(i,i+4).map(check));
  assert.deepEqual(failed, []);
}
verify().catch(err=>{console.error(err);process.exitCode=1});
