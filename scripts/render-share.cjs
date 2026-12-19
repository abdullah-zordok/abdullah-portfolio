// Render locally from the same fonts, portrait, logos and project images as the portfolio.
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs/promises');
const site = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:3000');
if (!['localhost', '127.0.0.1'].includes(site.hostname)) throw Error('Use a local preview');

const css = `
  body { margin:0 }
  .share.v8 { min-height:0; width:1200px; height:630px; overflow:hidden; position:relative;
    background:linear-gradient(#d4e9fb 1px,transparent 1px),linear-gradient(90deg,#d4e9fb 1px,transparent 1px),#edf7ff;
    background-size:48px 48px; display:grid; align-items:center; grid-template-columns:46% 54%; padding:0 65px }
  .share .wordmark { position:absolute; top:54px; inset-inline-start:65px; font-size:34px; gap:4px }
  .share .wordmark svg {width:41px;height:41px}
  .share[dir=rtl] .wordmark {left:auto;right:65px}
  .share .copy{min-width:0; padding-top:47px}
  .share h1 {font-size:81px;font-weight:800;line-height:1.35;letter-spacing:-.045em; width:fit-content; max-width:100%; text-wrap:balance}
  .share[dir=rtl] h1{letter-spacing:0}
  .share .wide {font-size:65px}
  .share .line {display:block;width:155px;height:17px;margin:8px 0 27px}
  .share p{font-size:29px;font-weight:550;line-height:1.55;color:#385579;max-width:440px;text-wrap:balance}
  .share .v8-portrait{--d:377px; margin:auto}
  .share .cv-art{display:block;position:static;transform:none;width:360px;height:365px;margin:auto; color:var(--ink)}
  .share .paper {background:white;border-radius:21px; border:2px solid #8ba6c2;box-shadow:0 6px 0 #bbd0e4; padding:10px}
  .share .browser {transform:rotate(2deg);position:relative; margin-bottom:12px}
  .share[dir=rtl] .browser {transform:rotate(-2deg)}
  .share .shot{display:block;width:100%;aspect-ratio:8/5;object-fit:cover;border-radius:12px}
  .share .app-art {height:560px;display:flex;justify-content:center;align-items:center;position:relative}
  .share .app-art .shot{height:100%;object-fit:contain}
  .share .app-art .badge{bottom:50px;inset-inline-end:35px}
  .share .badge {position:absolute;bottom:-44px;inset-inline-end:32px;border-radius:21px;width:128px;height:128px;padding:5px;transform:rotate(-7deg)}
  .share .badge img,.share .logos img{display:block;width:100%;height:100%;border-radius:15px;object-fit:contain}
  .share .rail{display:flex;gap:7px;padding:3px 7px 13px}
  .share .rail i{width:11px;height:11px;border-radius:50%;background:#a9c1d8}
  .share .logos{display:grid;grid-template-columns:repeat(2,200px);gap:19px;justify-content:center;transform:rotate(-4deg)}
  .share .logos .paper{height:180px;padding:7px}
`;
async function render() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: {width:1200,height:630}, reducedMotion:'reduce' });
    for (const lang of ['en', 'ar']) {
      const ar = lang === 'ar', root = ar ? '/ar' : '';
      const out = path.join(__dirname, '../public/share', lang);
      await fs.mkdir(out,{recursive:true});
      async function visit(route) {
        const res = await page.goto(new URL(root + route || '/',site).href);
        if (!res.ok()) throw Error('Render all samples in design mode first');
        await page.evaluate(() => document.fonts.ready);
      }
      async function save(slug, title, subtitle, kind, cards = []) {
        await page.evaluate(async ({ title, subtitle, kind, cards, css }) => {
          const mark = document.querySelector('header .v8-mark').cloneNode(true);
          mark.classList.add('wordmark');
          const visual = document.querySelector(kind === 'home' ? '.v8-portrait' : '.cv-art')?.cloneNode(true);
          const board = document.createElement('div');
          board.className = 'v8 share';
          board.dir = document.documentElement.dir;
          board.setAttribute('lang',document.documentElement.lang);
          board.style.fontFamily = getComputedStyle(document.querySelector('.v8')).fontFamily;
          board.innerHTML = '<div class="copy"><h1></h1><svg class="line" viewBox="0 0 160 17"><path d="M6 10Q48 4 154 11" stroke="#ffc83d" stroke-width="10" stroke-linecap="round" fill="none"/></svg><p></p></div>';
          board.prepend(mark);
          const h1=board.querySelector('h1');
          h1.textContent = title;
          if(title.length>9) h1.className='wide';
          board.querySelector('p').textContent = subtitle;
          const art = document.createElement('div');
          board.append(art);
          if(visual) art.append(visual);
          else {
            art.className = kind === 'work' ? 'logos' : kind === 'app' ? 'app-art' : 'paper browser';
            if (kind === 'app') {
              const img = new Image();
              img.src = '/work/masarifi/hero-' + board.lang + '.webp';
              img.className = 'shot';
              art.append(img);
            }
            if (kind === 'project') {
              art.innerHTML='<div class="rail"><i></i><i></i><i></i></div><img class="shot">';
              art.querySelector('img').src = '/work/' + cards[0].slug + '/desktop.jpg';
            }
            for (const card of cards) {
              const box = document.createElement('div');
              box.className = kind === 'work' ? 'paper' : 'paper badge';
              const logo = new Image();
              logo.src=card.logo;
              logo.style.background=card.bg;
              box.append(logo);
              art.append(box);
            }
          }
          const style = document.createElement('style');
          style.textContent = css;
          document.head.append(style);
          document.body.replaceChildren(board);
          await Promise.all([...board.querySelectorAll('img')].map(img=>img.decode()));
          await document.fonts.ready;
          if(h1.scrollWidth>h1.clientWidth+1) throw Error('Title overflow: '+title);
        },{title,subtitle,kind,cards,css});
        await page.screenshot({path:path.join(out,slug+'.jpg'),quality:92});
      }
      if (!process.argv.includes('--cv')) {
        await visit('');
        await save('home',ar?'ملف الأعمال':'Portfolio',ar?'مواقع ومتاجر':'Websites and stores','home');
      }
      await visit('/cv');
      await save('cv', ar ? 'السيرة الذاتية' : 'Curriculum vitae',
        await page.locator('.cv-identity h2').innerText(), 'cv');
      if (process.argv.includes('--cv')) continue;
      await visit('/work');
      const cards = await page.locator('.v8-tile').evaluateAll(tiles=>tiles.map(tile=>({
        slug:tile.id.slice(8), title:tile.querySelector('.v8-tile-name').textContent,
        subtitle:tile.querySelector('small').textContent, logo:tile.querySelector('.art-box img').src,
        bg:getComputedStyle(tile.querySelector('.art-box')).backgroundColor,
      })));
      await save('work',ar?'كل المشاريع':'All projects',ar?'واجهات وتجارب تفاعلية':'Interfaces and interactive demos','work',cards.slice(0,4));
      for (const card of cards) {
        await visit('/work');
        await save(card.slug, card.title,card.subtitle,card.slug === 'masarifi' ? 'app' : 'project',[card]);
      }
      console.log(lang, cards.length+3, 'cards');
    }
  } finally { await browser.close(); }
}
render().catch(error=>{console.error(error);process.exitCode=1});
