import { v8Copy, type Locale } from '@/data/portfolio-v8';
import { ReviewList, ReviewPlayer } from './review-list';
import { MarkedTitle } from './art';
import { Sketch } from './sketch';
import './reviews.css';

const clips = [
  {file:'ai-recommendation.mp4', duration:'1:43', ar:['تقييمات العملاء','الترشيح وتجربة العمل مع الذكاء الاصطناعي'], en:['Client testimonials','Recommendations and the experience of working with AI']},
  {file:'expense-ai.mp4', duration:'1:35', ar:['وليد · تطبيق إدارة المصروفات','جودة التطبيق وتجربة استخدام الذكاء الاصطناعي'], en:['Walid · Expense management app','App quality and the experience of using AI']},
  {file:'dashboard-original.mp4', duration:'1:06', ar:['متابعة التطبيق','سرعة الاستجابة ولوحة تحكّم واحدة لمتابعة Android وiOS'], en:['App management','Responsiveness and one dashboard for Android and iOS']},
  {file:'speed.mp4', duration:'0:08', ar:['تجربة عميل','سرعة تنفيذ الشغل وانطباع العميل عن النتيجة'], en:['Client experience','A client’s reaction to the turnaround time and the result']},
  {file:'marketing.mp4', duration:'0:35', ar:['تشغيل الموقع','تنظيم المنتجات والتنسيق مع فريق التسويق'], en:['Website operations','Organizing the product catalog and working with the marketing team']},
  {file:'delivery.mp4', duration:'0:08', ar:['رسالة صوتية من عميل','رأي العميل في حجم الشغل اللي اتنفّذ'], en:['Client voice note','A client’s reaction to how much work got done']},
] as const;

export function Reviews({locale}:{locale:Locale}) {
  const ar=locale==='ar';
  const t=v8Copy[locale];
  return <section id="feedback" className="v8-wrap v8-section" aria-labelledby="feedback-title">
    <div className="v8-sec-head">
      <span className="v8-eyebrow"><i/>{t.feedbackEyebrow}</span>
      <h2 id="feedback-title"><MarkedTitle parts={t.feedbackTitle}/></h2>
    </div>
    <ReviewList ar={ar}>
      {clips.map(({file,duration,[locale]:[subject,topic]})=>
        <li key={file} data-place={'feedback-'+file} className="v8-fb review" data-reveal>
          <Sketch trace/>
          <ReviewPlayer file={file} title={topic} play={ar?'تشغيل':'Play'} duration={duration}/>
          <div className="v8-fb-text">
            <small>{subject}</small>
            <h3>{topic}</h3>
          </div>
        </li>)}
    </ReviewList>
  </section>;
}
