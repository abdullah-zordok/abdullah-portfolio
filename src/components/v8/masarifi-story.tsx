'use client';

import { useRef, useState } from 'react';
import type { Locale } from '@/data/portfolio-v8';
import {useDemo, screens} from './masarifi/model';
import {Phone} from './masarifi/phone';
import { V8Icon } from './art';
import { MasarifiGallery } from './masarifi-gallery';
import './masarifi.css';

const featured = screens.slice(0, 4);
const tour = {
  home: {
    next: 'voice',
    ar: ['جرّب تسجيل مصروف', 'اختار «صوتي» لتسجيل قهوة، أو افتح «المزيد» عشان تتنقل بين الشاشات العشر.', 'جرّب التسجيل الصوتي'],
    en: ['Try logging an expense', 'Tap Voice to log a coffee or More to explore all ten screens.', 'Try voice recording'],
  },
  chat: {
    next: 'analytics',
    ar: ['«صرفت كام الشهر ده؟»', 'شوف إجمالي مصروفاتك من معاملات ديسمبر. افتح التقرير من الشات أو اختار «مصروفات المطاعم» عشان تشوف تفاصيل بند واحد.', 'افتح التقرير'],
    en: ['“How much did I spend this month?”', 'See your updated December total. Open the report in the chat or choose “Dining expenses” to explore a single category.', 'Open the report'],
  },
  voice: {
    next: 'coffee',
    ar: ['«دفعت ١٨ ريال على قهوة»', 'ده مثال لتسجيل صوتي. لما توقف التسجيل، المساعد بيقترح المبلغ والعملة والتصنيف عشان تراجعهم.', 'أوقف التسجيل وراجع'],
    en: ['“I spent 18 riyals on coffee.”', 'This is a sample recording. Stop it to review the amount, currency and category suggested by the assistant.', 'Stop and review'],
  },
  coffee: {
    next: 'answer',
    ar: ['راجع المصروف قبل الحفظ', 'اضغط على المبلغ أو التصنيف لو عايز تعدّلهم، وبعد الحفظ راجع الإجمالي مع المساعد.', 'احفظ واسأل المساعد'],
    en: ['Review the expense', 'Tap the amount or category to edit it, then save and check the new total in chat.', 'Save and ask AI'],
  },
  answer: {
    next: 'report',
    ar: ['«صرفت كام على المطاعم؟»', 'المساعد بيجمع مصروفات المطاعم من عمليات التجربة. جرّب تضيف مصروف وتشوف الفرق.', 'راجع المصاريف حسب الفئة'],
    en: ['“How much did I spend eating out?”', 'Dining is calculated from demo transactions. Add another expense and check the difference.', 'Compare categories'],
  },
  report: {
    next: 'home',
    ar: ['التسوّق ولا المطاعم؟', 'قارن بين الفئات واضغط على المطاعم عشان تشوف التفاصيل.', 'ارجع للرئيسية'],
    en: ['Shopping or restaurants?', 'Compare the categories and tap Dining to check the details.', 'Back home'],
  },
  analytics: {
    next: 'home',
    ar: ['فلوسك اتغيّرت إزاي؟', 'الرسم بيوضّح تغيّر صافي ثروتك خلال الشهر، وتحته تقدر تقارن الفلوس اللي دخلت باللي صرفتها.', 'ارجع للرئيسية'],
    en: ['What changed this month?', 'The chart shows how your net worth changed. The cash flow section below it compares income and spending.', 'Back to home'],
  },
  cycle: {next:'purchase',ar:['دورة الراتب','راجع المتبقي لحد الراتب وجرّب تغيّر تكلفة مشترياتك.','جرّب الشراء'],en:['Salary cycle','Check what’s left before payday and test a purchase.','Test a purchase']},
  purchase: {next:'cycle',ar:['أقدر أتحمّل؟','غيّر السعر وشوف تأثيره على ميزانيتك اليومية قبل تسجيل الشراء.','راجع دورة الراتب'],en:['Can I afford it?','Change the price to compare your daily limits before logging a purchase.','Review salary cycle']},
  installments: {next:'transactions',ar:['جدول الأقساط','سجّل دفعة وراجع المبلغ المتبقي وموعد القسط الجاي.','راجع العمليات'],en:['Installment plan','Log a payment to update the remaining balance and next due date.','Check activity']},
  card: {next:'transactions',ar:['بطاقة الائتمان','جرّب تسدد جزء من الرصيد وشوف الحد المتاح بعد السداد.','راجع العمليات'],en:['Credit card','Make a sample payment and see how your available credit changes.','Check activity']},
  saving: {next:'transactions',ar:['هدف الادخار','اختار مبلغ وضيفه للمدخرات، أو عدّل قيمة الهدف.','راجع العمليات'],en:['Savings goal','Choose a deposit or edit your target to see how close you are.','Check activity']},
  transactions: {next:'analytics',ar:['المعاملات','ابحث عن عملية أو اختار فئة عشان تراجع مصروفاتك.','افتح التحليلات'],en:['Transactions','Search the recent activity or filter by category.','Open analytics']},
} as const;

export function MasarifiStory({locale,stack}:{locale:Locale;stack:string[]}) {
  const d=useDemo(locale);
  const {ar,step:key,active}=d;
  const step=tour[key];
  const [title,description,action]=step[locale];
  const dialog=useRef<HTMLDialogElement>(null);
  const [expanded,setExpanded]=useState(false);
  function open(trigger: HTMLButtonElement) {
    trigger.focus({preventScroll:true});
    setExpanded(true);
    dialog.current?.showModal();
  }
  return <article className="mas-case">
    <section id="demo" className="mas-tour" data-place="demo" aria-labelledby="tour-title">
      <div className="mas-copy">
        <span className="v8-eyebrow"><i />{ar ? 'جولة تفاعلية' : 'Interactive tour'}</span>
        <h2 id="tour-title">{ar ? 'جرّب مصاريفي بنفسك' : 'Try Masarifi for yourself'}</h2>
        <div className="mas-options" role="group" aria-label={ar ? 'شاشات التجربة' : 'Demo screens'}>
          {featured.map(item => <button key={item.id} type="button" aria-pressed={item.id === active}
            onClick={() => d.go(item.id)}>{item[locale][0]}</button>)}
        </div>
        <div className="mas-example" aria-live="polite" aria-atomic="true">
          <h3>{title}</h3><p>{description}</p>
        </div>
        <button type="button" className="mas-next" onClick={() => key==='coffee'?d.saveCoffee():d.go(step.next)}>
          {action}<V8Icon name="arrow" className="v8-flip" size={18} />
        </button>
        <small>{ar ? 'البيانات تجريبية والردود محلية. التسجيل محاكاة من غير تشغيل الميكروفون.' : 'Sample data and local replies. Voice recording is simulated without microphone access.'}</small>
      </div>
      <div className="mas-stage">
        {!expanded && <Phone d={d}/>}
        <button className="mas-screen" type="button" aria-haspopup="dialog" onClick={event=>open(event.currentTarget)}
          aria-label={ar?'فتح التجربة بالحجم الكبير':'Expand demo'}><V8Icon name="zoom" size={18}/></button>
      </div>
    </section>
    <MasarifiGallery d={d} dialog={dialog} expanded={expanded} open={open} onClose={()=>setExpanded(false)}/>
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
