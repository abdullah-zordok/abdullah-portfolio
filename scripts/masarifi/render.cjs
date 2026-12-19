/* Render the portfolio concepts only. The original Home capture is intentionally excluded.
   Run node scripts/masarifi/render.cjs to refresh both languages and touch targets. */
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const sharp = require('sharp');
const screens = require('./screens.cjs');
const root = path.resolve(__dirname, '../..');
const demoSteps = ['chat','answer','voice','coffee','analytics','report'];
const auxiliary = ['coffee','answer','report'];

async function main() {
  const browser = await chromium.launch();
  try {
    const css = await fs.readFile(path.join(__dirname, 'ui.css'), 'utf8');
    const font = await fs.readFile(path.join(root,'public/fonts/alexandria/alexandria.woff2'));
    const page = await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
    const targets = {};
    for(const locale of ['ar','en']) {
      const dir = locale === 'ar' ? 'rtl' : 'ltr';
      await page.setContent(`<!doctype html><html lang="${locale}" dir="${dir}"><style>${css.replace('__FONT__','data:font/woff2;base64,'+font.toString('base64'))}</style><body></body></html>`);
      targets[locale]={};
      for (const [id,html] of Object.entries(screens(locale))) {
        if (id === 'home') throw Error('Home must use the original capture');
        const kind = id === 'answer' ? 'chat' : id === 'card' ? 'credit' : id;
        const buttons = await page.evaluate(async ({kind,html}) => {
          document.body.innerHTML = '<main class="'+kind+'">'+html+'<div class="safe"></div></main>';
          await document.fonts.ready;
          const root = document.querySelector('main');
          if (root.scrollWidth>390 || root.scrollHeight>844) throw Error('Screen overflow: '+kind);
          for (const el of document.querySelectorAll('main .card, main header, main .pill, main footer, main .row, main .action')) {
            if(el.scrollWidth>el.clientWidth+1) throw Error('Clipped content in '+kind+' '+el.className+' '+el.innerText);
          }
          const stack = document.querySelector('.stack');
          const dock = document.querySelector('footer, nav');
          if (stack && dock && stack.getBoundingClientRect().bottom > dock.getBoundingClientRect().top)
            throw Error('Content behind dock in '+kind);
          const last = document.querySelector('.source');
          if (last && last.getBoundingClientRect().bottom > document.querySelector('.suggest').getBoundingClientRect().top)
            throw Error('Chat overlaps suggestions');
          return [...document.querySelectorAll('[data-go]')].map(el=>{
            const {x,y,width,height}=el.getBoundingClientRect();
            return {to:el.dataset.go,x:Math.round(x+width/2),y:Math.round(y+height/2),width:Math.round(width),height:Math.round(height),label:el.innerText.trim()};
          });
        }, {kind,html});
        if (demoSteps.includes(id)) targets[locale][id]=buttons;
        const file = path.join(root,'public/work/masarifi',auxiliary.includes(id)?'':'screens',id+'-'+locale);
        const png = await page.screenshot();
        await sharp(png).webp({quality:90,smartSubsample:true}).toFile(file+'.webp');
        await sharp(png).resize(390).webp({quality:88,smartSubsample:true}).toFile(file+'-sm.webp');
        if (id === 'voice') {
          // The tour supplies the waveform and timer. Keep stills for the gallery and reduced motion.
          await page.evaluate(()=>{
            for (const el of document.querySelectorAll('.timer,.wave')) el.style.visibility='hidden';
          });
          await sharp(await page.screenshot()).resize(585).webp({quality:88}).toFile(file+'-demo.webp');
        }
      }
      console.log(locale, Object.keys(screens(locale)).length, 'screens rendered');
    }
    await fs.writeFile(path.join(root,'src/data/masarifi-targets.json'),JSON.stringify(targets,null,2)+'\n');
  } finally {await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1});
