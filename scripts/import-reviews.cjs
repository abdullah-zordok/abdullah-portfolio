// Copy only the approved edits.
const {existsSync,mkdirSync}=require('node:fs');
const {join}=require('node:path');
const {execFileSync}=require('node:child_process');
const root=process.argv[2] || 'E:/000000_MY Videos/تقيمات العملاء';
const out=join(__dirname,'../public/reviews');
const videos=[
  ['المكالمة الأولى - كابتشن Cairo.mp4','expense-ai.mp4'],
  ['المكالمة الثانية - النبرة الأصلية بدون الاسم.mp4','dashboard-original.mp4','مراجعة التقييمات'],
  ['التقييم الثالث - سرعة الشغل.mp4','speed.mp4'],
  ['التقييم الرابع - تشغيل الموقع وفريق الماركتنج.mp4','marketing.mp4','مراجعة التقييمات'],
  ['1209.mp4','delivery.mp4','1209'],
];
const ffmpeg=(...args)=>execFileSync('ffmpeg',['-v','error','-n',...args],{stdio:'inherit'});
mkdirSync(out,{recursive:true});
for(const [name,file,folder='final'] of videos){
  const dest=join(out,file);
  if(!existsSync(dest)) ffmpeg('-i',join(root,folder,name),'-map','0:v:0','-map','0:a:0',
    '-vf','scale=720:-2','-c:v','libx264','-threads','6','-preset','veryfast','-crf','23',
    '-pix_fmt','yuv420p','-c:a','aac','-b:a','96k','-movflags','+faststart','-map_metadata','-1',dest);
  if(!existsSync(dest+'.jpg')) ffmpeg('-ss','2','-i',dest,'-frames:v','1','-vf','scale=720:-2',dest+'.jpg');
  // A short silent preview, requested only on hover. The poster is the first frame.
  if(!existsSync(dest+'.webp')) ffmpeg('-ss','2','-i',dest,'-an','-vf',
    'fps=10,scale=324:576,tile=1x24','-frames:v','1','-quality','72',dest+'.webp');
}
