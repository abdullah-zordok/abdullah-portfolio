'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { Locale } from '@/data/portfolio-v8';
import targets from '@/data/masarifi-targets.json';
import { updateView, useViewOptions } from './view-options';
import { V8Icon } from './art';
import { MasarifiGallery, screens } from './masarifi-gallery';
import './masarifi.css';

const featured = screens.slice(0, 4);
const tour = {
  home: {
    next: 'voice',
    ar: ['جرّب تسجيل مصروف', 'اضغط على الميكروفون في الشاشة، أو افتح المساعد من الشريط اللي تحت.', 'جرّب التسجيل الصوتي'],
    en: ['Try logging an expense', 'Tap the microphone on the phone or open the assistant from the bottom bar.', 'Try voice recording'],
  },
  chat: {
    next: 'analytics',
    ar: ['«صرفت كام الشهر ده؟»', 'المساعد حسب 6,701.24 ريال من معاملات ديسمبر. افتح التقرير من الشات أو اختار «مصروفات المطاعم» عشان تشوف تفاصيل بند واحد.', 'افتح التقرير'],
    en: ['“How much did I spend this month?”', 'December spending comes to SAR 6,701.24. Open the report in the chat or choose “Dining expenses” to explore a single category.', 'Open the report'],
  },
  voice: {
    next: 'coffee',
    ar: ['«دفعت ١٨ ريال على قهوة»', 'ده مثال لتسجيل صوتي. لما توقف التسجيل، المساعد بيقترح المبلغ والعملة والتصنيف عشان تراجعهم.', 'أوقف التسجيل وراجع'],
    en: ['“I spent 18 riyals on coffee.”', 'This is a sample recording. Stop it to review the amount, currency and category suggested by the assistant.', 'Stop and review'],
  },
  coffee: {
    next: 'answer',
    ar: ['راجع المصروف قبل الحفظ', 'المساعد فهم إن القهوة بـ18 ريال وصنّفها تحت المطاعم. جرّب تشوف إزاي ظهرت في إجمالي مصاريف المطاعم.', 'اسأل عن مصاريف المطاعم'],
    en: ['Review the expense', 'The assistant picked up the SAR 18 coffee and suggested Dining. See how the coffee contributes to your monthly dining total.', 'Ask about dining expenses'],
  },
  answer: {
    next: 'report',
    ar: ['«صرفت كام على المطاعم؟»', 'المساعد رجع للعمليات المسجّلة. من إجمالي ٧١٨ ريال للمطاعم، ١٨ ريال كانوا قهوة النهارده.', 'راجع المصاريف حسب الفئة'],
    en: ['“How much did I spend eating out?”', 'The assistant checked the recorded transactions. Today’s SAR 18 coffee is part of the SAR 718 spent at restaurants.', 'Compare categories'],
  },
  report: {
    next: 'home',
    ar: ['التسوّق ولا المطاعم؟', 'التسوّق وصل لـ١٬٢٠٠ ريال، والمطاعم ٧١٨ ريال في ٧ عمليات. دلوقتي تقدر تحدد أنهي بند تراجعه الأول.', 'ابدأ من جديد'],
    en: ['Shopping or restaurants?', 'Shopping came to SAR 1,200. Seven restaurant purchases totalled SAR 718. Now you can decide which category to review first.', 'Start again'],
  },
  analytics: {
    next: 'home',
    ar: ['فلوسك اتغيّرت إزاي؟', 'الرسم بيوضّح تغيّر صافي ثروتك خلال الشهر، وتحته تقدر تقارن الفلوس اللي دخلت باللي صرفتها.', 'ارجع للرئيسية'],
    en: ['What changed this month?', 'The chart shows how your net worth changed. The cash flow section below it compares income and spending.', 'Back to home'],
  },
} as const;

type Step = keyof typeof tour;
const previous = {
  chat: 'home', voice: 'home', coffee: 'voice', answer: 'chat', analytics: 'chat', report: 'analytics',
} as const;

// Only the demo uses motion. The still image stays available for zoom and reduced motion.
function VoicePreview() {
  const heights = [9,15,22,11,17,32,45,26,18,10,29,37,22,13,35,50,64,38,18,31,53,44,28,61,70,32,16,28,39,63,47,25,21,15,27,36,44,22,12,20,10,14,22,15,7];
  return <svg aria-hidden="true" className="mas-signal" viewBox="0 0 390 844" direction="ltr">
    <circle className="mas-echo" cx="195" cy="253" r="71" fill="none" stroke="#baffec" strokeWidth="2"/>
    <g fill="white" fontSize="40" fontWeight="650" textAnchor="middle" direction="ltr">
      {Array.from({length:7}, (_,i) => <text key={i} x="195" y="430" style={{animationDelay:i+'s'}}>00:0{i}</text>)}
    </g>
    <g fill="#80f4cc">{heights.map((h,i) => <rect key={i} x={39+i*7} y={521-h/2} width="4" height={h}
      rx="2" style={{animationDelay:-(i%7)*.085+'s'}} />)}</g>
  </svg>;
}

export function MasarifiStory({ locale, stack }: { locale: Locale; stack: string[] }) {
  const ar = locale === 'ar';
  const selected = useViewOptions().get('step');
  const key = selected && Object.hasOwn(tour, selected) ? selected as Step : 'home';
  const step = tour[key];
  const screen = featured.find(item => item.id === key);
  const active = screen?.id ?? (key === 'coffee' ? 'voice' : key === 'report' ? 'analytics' : 'chat');
  const [title, description, action] = step[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const trail = useRef<Step[]>([]);
  const image = {
    src: `/work/masarifi/${screen ? 'screens/' : ''}${key}-${locale}.webp`,
    width: 780, height: 1688,
  };
  const alt = screen?.[locale][1] ?? title;
  function select(id: string, back = false) {
    if (id === key) return;
    if (id === 'home') trail.current = [];
    else if (!back) trail.current.push(key);
    updateView({step: id === 'home' ? null : id});
  }

  // Home retains the two controls on the original capture.
  const homeTargets = [
    {to:'voice', x:ar ? 61.5 : 38.5, y:35.5, label:step[locale][2]},
    {to:'chat', x:50, y:93.3, label:ar ? 'افتح المساعد الذكي' : 'Open AI chat'},
  ];

  return <article className="mas-case">
    <section id="demo" className="mas-tour" data-place="demo" aria-labelledby="tour-title">
      <div className="mas-copy">
        <span className="v8-eyebrow"><i />{ar ? 'جولة تفاعلية' : 'Interactive tour'}</span>
        <h2 id="tour-title">{ar ? 'من تسجيل صوتي لمحادثة مع المساعد الذكي' : 'From a voice note to an AI conversation'}</h2>
        <div className="mas-options" role="group" aria-label={ar ? 'شاشات التجربة' : 'Demo screens'}>
          {featured.map(item => <button key={item.id} type="button" aria-pressed={item.id === active}
            onClick={() => select(item.id)}>{item[locale][0]}</button>)}
        </div>
        <div className="mas-example" aria-live="polite" aria-atomic="true">
          <h3>{title}</h3><p>{description}</p>
        </div>
        <button type="button" className="mas-next" onClick={() => select(step.next)}>
          {action}<V8Icon name="arrow" className="v8-flip" size={18} />
        </button>
        <small>{ar ? 'تصوّر تفاعلي ببيانات تجريبية. الموقع مش بيسجّل صوتك.' : 'Interactive concept with sample data. This site never records audio.'}</small>
      </div>
      <div className="mas-stage">
        <div className="mas-device" data-step={key}>
          <picture key={key}>
            {key === 'voice' && <source media="(prefers-reduced-motion: no-preference)" srcSet={image.src.replace('.webp', '-demo.webp')} />}
            <source media="(max-resolution: 2dppx)" srcSet={image.src.replace('.webp', '-sm.webp')} />
            <Image {...image} alt={alt} loading="eager" unoptimized />
          </picture>
          {key === 'voice' && <VoicePreview />}
          {key === 'home' ? homeTargets.map(t => <button type="button" key={t.to} className="mas-target"
            data-dest={t.to} aria-label={t.label} onClick={()=>select(t.to)}
            style={{left:t.x+'%',top:t.y+'%'}} />) :
            targets[locale][key].map(t => <button type="button" key={key+t.to} className="mas-action"
              data-dest={t.to} aria-label={t.label} onClick={()=>select(t.to)}
              style={{left:t.x/390*100+'%',top:t.y/844*100+'%',width:t.width/390*100+'%',height:t.height/844*100+'%'}} />)}
          {key !== 'home' && <button type="button" className="mas-action mas-back"
            aria-label={ar ? 'رجوع داخل التجربة' : 'Back in demo'} onClick={() => select(trail.current.pop() ?? previous[key], true)} />}
          {key === 'voice' && <button type="button" className="mas-action mas-mic"
            aria-label={ar ? 'إنهاء التسجيل التجريبي' : 'Finish sample recording'} onClick={() => select('coffee')} />}
          {(key === 'chat' || key === 'answer') && <button type="button" className="mas-action mas-chat-mic"
            aria-label={ar ? 'افتح الميكروفون التجريبي' : 'Open demo microphone'} onClick={() => select('voice')} />}
        </div>
        <button className="mas-screen" type="button" aria-haspopup="dialog" onClick={event=>{
          event.currentTarget.focus({preventScroll:true});
          dialog.current?.showModal();
        }} aria-label={(ar ? 'تكبير الشاشة' : 'Enlarge screen')}>
          <V8Icon name="zoom" size={18} />
        </button>
      </div>
      <dialog className="mas-dialog" ref={dialog} aria-label={alt} onClick={event=>{
        if(event.target===event.currentTarget) dialog.current?.close();
      }}>
        <button type="button" onClick={()=>dialog.current?.close()} aria-label={ar?'إغلاق':'Close'}><V8Icon name="close" /></button>
        <Image {...image} alt={alt} unoptimized />
      </dialog>
    </section>
    <MasarifiGallery locale={locale} />
    <section className="mas-lessons" data-place="results">
      <div>
        <h2>{ar?'إزاي المساعد بيحسب الإجابة؟':'How does the assistant get the numbers?'}</h2>
        <p>{ar?'ربطت المحادثة بواجهة برمجة التطبيق (API). الذكاء الاصطناعي بيفهم السؤال، وخدمة التقارير بتحسب الإجمالي من العمليات المسجّلة حسب الفترة والتصنيف. تقدر ترجع للتقرير وتراجع الرقم بنفسك.':'I connected the chat to the app’s API. AI interprets the question, and the reporting service calculates totals from recorded transactions for the requested period and category. You can check the figures in the report.'}</p>
      </div>
      <div className="mas-result">
        <h2>{ar?'رجوع أسرع للرئيسية':'A quicker return home'}</h2>
        <strong dir="ltr">172.6 → 141.0 ms</strong>
        <p>{ar?'شِلت طبقة رسم إضافية، فقلّ وقت الرجوع للرئيسية بنسبة ١٨٫٣٪ في اختبار تنقّل على جهاز Redmi. القياس لنسختين تجريبيتين، من اللمسة لظهور الشاشة بعد زيارة الأقسام.':'Removing an extra rendering layer cut the time to return home by 18.3% in a Redmi navigation test. This compares two test builds, measuring from touch to visible screen after visiting other sections.'}</p>
      </div>
    </section>
    <div className="project-tools" data-place="tools">
      <h3>{ar?'التقنيات المستخدمة':'Technologies'}</h3>
      <div className="v8-stack" dir="ltr">{stack.map(tech=><bdi key={tech}>{tech}</bdi>)}</div>
    </div>
  </article>;
}
