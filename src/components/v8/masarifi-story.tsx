'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { Locale } from '@/data/portfolio-v8';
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
    ar: ['«صرفت كام الشهر ده؟»', 'ربطت المساعد بتقارير التطبيق. من نفس المحادثة تقدر تفتح التقرير اللي اعتمد عليه وتراجع الأرقام.', 'افتح التقرير'],
    en: ['“How much did I spend this month?”', 'I connected the assistant to the app’s reports. Open the source report from the conversation to check the figures.', 'Open the report'],
  },
  voice: {
    next: 'coffee',
    ar: ['«دفعت ١٨ ريال على قهوة»', 'ده مثال لتسجيل صوتي. لما توقف التسجيل، المساعد بيقترح المبلغ والعملة والتصنيف عشان تراجعهم.', 'أوقف التسجيل وراجع'],
    en: ['“I spent 18 riyals on coffee.”', 'This is a sample recording. Stop it to review the amount, currency and category suggested by the assistant.', 'Stop and review'],
  },
  coffee: {
    next: 'answer',
    ar: ['إنت اللي بتأكد المبلغ', 'في المثال ده المساعد صنّف القهوة تحت المطاعم. تقدر تعدّل المبلغ والحساب والتصنيف قبل الحفظ.', 'اسأل عن مصاريف المطاعم'],
    en: ['You decide what gets saved', 'The assistant placed the coffee under Restaurants. You can correct the amount, account and category before saving.', 'Ask about restaurant spending'],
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

export function MasarifiStory({ locale, stack }: { locale: Locale; stack: string[] }) {
  const ar = locale === 'ar';
  const selected = useViewOptions().get('step');
  const key = selected && Object.hasOwn(tour, selected) ? selected as Step : 'home';
  const step = tour[key];
  const screen = featured.find(item => item.id === key);
  const active = screen?.id ?? (key === 'coffee' ? 'voice' : key === 'report' ? 'analytics' : 'chat');
  const [title, description, action] = step[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const image = {
    src: `/work/masarifi/${screen ? 'screens/' : ''}${key}-${locale}.webp`,
    width: screen ? 780 : 600, height: screen ? 1688 : 1226,
  };
  const alt = screen?.[locale][1] ?? title;
  function select(id: string) {
    updateView({step: id === 'home' ? null : id});
  }

  // Positions follow the controls in the localized demo screenshots.
  const targets = key === 'home' ? [
    {to:'voice', x:ar ? 61.5 : 38.5, y:35.5, label:step[locale][2]},
    {to:'chat', x:50, y:93.3, label:ar ? 'افتح المساعد الذكي' : 'Open AI chat'},
  ] : key === 'voice' ? [{to:'coffee', x:50, y:31, label:action}]
    : key === 'chat' ? [{to:'analytics', x:ar ? 47.5 : 52.5, y:ar ? 27.5 : 30, label:action}] : [];

  return <article className="mas-case">
    <section className="mas-tour" data-place="demo" aria-labelledby="tour-title">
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
        <small>{ar ? 'محاكاة ببيانات تجريبية. الموقع مش بيسجّل صوتك.' : 'Demo with sample data. This site never records audio.'}</small>
      </div>
      <div className="mas-stage">
        <div className="mas-device" data-native={!!screen}>
          <picture key={key}>
            {screen && <source media="(max-resolution: 2dppx)" srcSet={image.src.replace('.webp', '-sm.webp')} />}
            <Image {...image} alt={alt} loading="eager" unoptimized />
          </picture>
          {targets.map(t => <button type="button" key={t.to} className="mas-target"
            data-dest={t.to} aria-label={t.label} onClick={()=>select(t.to)}
            style={{left:t.x+'%',top:t.y+'%'}} />)}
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
