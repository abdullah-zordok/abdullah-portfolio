'use client';

import { useState, useSyncExternalStore } from 'react';
import type { Locale } from '@/data/portfolio-v8';
import type { Topic } from '@/data/decisions';
import { calculatorTitle, checks } from '@/data/guide-checks';

const subscribe = () => () => {};
const digits = (text: string) => text.replace(/[٠-٩]/g, d=>String(d.charCodeAt(0)-1632));

function Calculator({ar,ready}:{ar:boolean;ready:boolean}) {
  const [counts,setCounts] = useState(['','','','']);
  const [total,...parts] = counts.map(n=>/^\d{1,7}$/.test(digits(n)) ? Number(digits(n)) : NaN);
  const invalid = counts.some((n,i)=>n && (i===0 ? !total : !(parts[i-1]>=0) || parts[i-1]>total));
  const labels = ar ? ['إجابات صالحة','ذكرت الاسم','فيها رابط للموقع','رشّحت الخدمة']
    : ['Valid answers','Name mentions','Website citations','Recommendations'];
  const format = new Intl.NumberFormat(ar?'ar-EG':'en',{style:'percent',maximumFractionDigits:1});
  return <>
    <p>{ar?'اختار منصة واحدة من ChatGPT أو Gemini أو Perplexity. اقسم عدد الإجابات اللي رشّحتك على عدد الإجابات الصالحة لأسئلة من غير اسمك. احسب الذكر والرابط بنفس الطريقة. الإجابة ممكن تتحسب مرة في كل فئة.':
      'Choose one platform per sample, such as ChatGPT, Gemini or Perplexity. Divide answers recommending you by all valid answers to questions that omit your name. Repeat for mentions and citations. Count each answer once per applicable category.'}</p>
    {ready && <>
      <div className="check-counts">
        {labels.map((label,i)=><label key={i}>{label}
          <input type="text" inputMode="numeric" autoComplete="off" value={counts[i]} maxLength={8}
            onChange={e=>setCounts(counts.map((n,j)=>j===i?e.target.value.trim():n))}/>
        </label>)}
      </div>
      <div className="check-result" role="status" aria-atomic="true">
        {invalid ? (ar?'اكتب أعداد صحيحة. الإجمالي لازم يكون أكبر من صفر، وكل فئة في حدود الإجمالي.':'Enter whole numbers. The total must be positive and each count must fit within it.') :
          counts.every(Boolean) ? <dl>{parts.map((n,i)=><div key={i}><dt>{labels[i+1]}</dt><dd>{format.format(n/total)}</dd></div>)}</dl>
          : ar?'املأ الأربع خانات، أو جرّب أرقام الجدول فوق.':'Fill all four fields or try the example from the table.'}
      </div>
      <div className="check-buttons">
        <button type="button" onClick={()=>setCounts(['4','3','3','2'])}>{ar?'جرّب مثال الجدول':'Try sample counts'}</button>
        <button type="button" onClick={()=>setCounts(['','','',''])}>{ar?'مسح الأرقام':'Clear counts'}</button>
      </div>
    </>}
  </>;
}

export function GuideCheck({locale,topic}:{locale:Locale;topic:Topic}) {
  const ar = locale==='ar';
  const ready = useSyncExternalStore(subscribe,()=>true,()=>false);
  const [done,setDone] = useState<number[]>([]);
  const check = topic==='search' ? null : checks[topic][locale];
  const pending = check?.items.find((_,i)=>!done.includes(i));
  return <section id="check" className="guide-check" aria-labelledby="check-title">
    <h2 id="check-title">{check?.title ?? calculatorTitle[locale]}</h2>
    {check ? <>
      <p>{check.instructions}</p>
      {check.items.map(([outcome,fix],i)=><div key={i}>
        <label className="check-row">
          {ready && <input type="checkbox" checked={done.includes(i)} onChange={e=>
            setDone(e.target.checked?[...done,i]:done.filter(v=>v!==i))}/>}
          {outcome}
        </label>
        {!ready && <p>{fix}</p>}
      </div>)}
      {ready && <>
        <div className="check-result" role="status" aria-atomic="true">
          <strong><bdi>{done.length}/{check.items.length}</bdi> · {ar?'الخطوة التالية':'Next step'}</strong>
          <div>{pending?.[1] ?? check.next}</div>
        </div>
        <button type="button" onClick={()=>setDone([])}>{ar?'إعادة الاختبار':'Reset checklist'}</button>
      </>}
    </> : <Calculator ar={ar} ready={ready}/>}
  </section>;
}
