// Build the public files in isolation. Do not change the running preview or deploy.
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const stage = path.join(root, '.cache', 'cloudflare-build');
const origin = 'https://abdullahzordok.com';
fs.mkdirSync(stage,{recursive:true});
for (const file of ['src','public','tsconfig.json','package.json','next.config.ts','postcss.config.mjs','docs/prototypes/board-sequence.mjs']) {
  const target=path.join(stage,file);
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    if (fs.realpathSync(target) !== target || !['src','public'].includes(file)) throw Error('Check build path');
    fs.rmSync(target,{recursive:true});
  }
  fs.cpSync(path.join(root,file),target,{recursive:true,filter:source=>{
    const local=path.relative(root,source).replaceAll('\\','/');
    return !['src/app/preview','public/media','public/fonts/alexandria/alexandria.ttf'].includes(local);
  }});
}
const build=spawnSync(process.execPath,[require.resolve('next/dist/bin/next'),'build','--webpack'],{
  cwd:stage,stdio:'inherit',env:{...process.env,NODE_ENV:'production',PORTFOLIO_SITE_URL:origin,
    PORTFOLIO_INDEXING:'enabled',NEXT_PUBLIC_PORTFOLIO_MODE:'public',CLOUDFLARE_EXPORT:'yes'}
});
if(build.status!==0) process.exit(1);
const out=path.join(stage,'out');
const read=name=>fs.readFileSync(path.join(out,name),'utf8');
const redirects=['/about /contact 301','/ar/about /ar/contact 301'];
for(const lang of ['ar','en']) redirects.push('/cv/sample-'+lang+'.pdf /cv/abdullah-zordok-cv-'+lang+'.pdf 302');
for (const prefix of ['','/ar']) {
  redirects.push('/preview/v8'+prefix+' '+(prefix||'/')+' 302');
  redirects.push('/preview/v8'+prefix+'/work/:id '+prefix+'/work/:id 302');
  for(const [old,slug] of Object.entries({a:'veloce',b:'daar',c:'atlas',d:'roast',e:'khatt',f:'orbit'}))
    redirects.push(prefix+'/work/'+old+' '+prefix+'/work/'+slug+' 302');
}
const protectedPaths=['/cv','/cv/*','/ar/cv','/work','/work/*','/ar/work','/ar/work/*','/reviews/*','/404','/404.html'];
const hidden=protectedPaths.map(p=>p+'\n  X-Robots-Tag: noindex, nofollow').join('\n');
fs.writeFileSync(path.join(out,'_redirects'),redirects.join('\n')+'\n');
fs.writeFileSync(path.join(out,'_headers'),hidden+'\n'+
  '/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n'+
  '/fonts/alexandria/alexandria.woff2\n  Cache-Control: public, max-age=604800, stale-while-revalidate=86400\n'+
  '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n');
const entries=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
if(entries.length!==26||!read('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'))throw Error('Check search policy');
for(const url of entries) {
  const file=(new URL(url).pathname.slice(1)||'index')+'.html';
  const html=read(file);
  if(!url.startsWith(origin+'/') || !html.includes('rel="canonical" href="'+url+'"') || html.includes('content="noindex') || !html.includes('application/ld+json'))throw Error(file);
}
const files=fs.readdirSync(out,{recursive:true}).filter(p=>fs.statSync(path.join(out,p)).isFile());
for(const file of files) {
  if(/^(preview|media)[\\/]|\.map$|\.env|\.zip$/i.test(file)||fs.statSync(path.join(out,file)).size>25*1024*1024)throw Error(file);
}
console.log('Verified',entries.length,'search pages.',files.length,'files in',out);
