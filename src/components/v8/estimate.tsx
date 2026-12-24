'use client';

import { useState, useSyncExternalStore } from 'react';
import type { Locale } from '@/data/portfolio-v8';

const subscribe=()=>()=>{};
export function Estimate({locale,automation}:{locale:Locale;automation:boolean}){
  const ar=locale==='ar';
  const ready=useSyncExternalStore(subscribe,()=>true,()=>false);
  const [values,setValues]=useState(['','','','']);
  const labels=automation
    ? ar?['طلبات في الشهر','دقائق لكل طلب','دقائق المراجعة للطلب','ساعات الصيانة شهريًا']:['Orders per month','Minutes per order','Review minutes per order','Maintenance hours per month']
    : ar?['ساعات التصميم','ساعات التطوير والاختبار','تكلفة الساعة','تكاليف تأسيس أخرى']:['Design hours','Build and test hours','Hourly rate','Other setup costs'];
  const title=automation?(ar?'حاسبة وقت الأتمتة مع n8n':'n8n time savings calculator'):(ar?'تقدير تكلفة بناء موقع':'Website build cost calculator');
  const [a,b,c,d]=values.map(s=>{
    const n=s.trim().replace(/[٠-٩]/g,v=>String(v.charCodeAt(0)-1632)).replace(/[٫,]/,'.');
    return /^\d{1,7}(\.\d{1,3})?$/.test(n)?Number(n):NaN;
  });
  const total=automation?a*(b-c)/60-d:(a+b)*c+d;
  const valid=Number.isFinite(total)&&(!automation||Number.isInteger(a));
  const number=new Intl.NumberFormat(ar?'ar-EG':'en',{maximumFractionDigits:2}).format(Math.abs(total));
  return <section className="guide-check" id="estimate">
    <h2>{title}</h2>
    <p>{automation ? (ar?'اضرب عدد الطلبات في فرق الدقائق قبل الأتمتة وبعدها، واقسم على ٦٠، ثم اطرح ساعات الصيانة. مثال افتراضي، ٤٠٠ طلب بيحتاج كل واحد ٣ دقايق، وبعد الربط دقيقة مراجعة وساعتين صيانة للشهر. الصافي ١١ ساعة و٢٠ دقيقة شهريًا.':
      'Multiply monthly orders by minutes saved per order, divide by 60, then subtract maintenance hours. For example, 400 orders at three minutes each, one minute of review per order and two hours of maintenance save 11 hours and 20 minutes a month.'):
      (ar?'اجمع ساعات التصميم والتطوير والاختبار واضربها في سعر الساعة، ثم أضف تكاليف التأسيس. استخدم عملة واحدة. التقدير لا يشمل الاشتراكات الشهرية أو رسوم استخدام الذكاء الاصطناعي.':'Add design, build and testing hours, multiply by your hourly rate and add other setup costs. Use a single currency. This estimate excludes subscriptions and ongoing AI usage fees.')}</p>
    {ready && <>
      <div className="check-counts">{labels.map((label,i)=><label key={label}>{label}
        <input inputMode="decimal" type="text" value={values[i]} autoComplete="off" maxLength={12}
          onChange={e=>setValues(values.map((v,j)=>j===i?e.target.value:v))}/>
      </label>)}</div>
      <div className="check-result" role="status">
        {!values.every(v=>v.trim())?(ar?'اكتب القيم الأربع للتقدير. اكتب صفر لو مفيش تكلفة إضافية.':'Enter all four values. Use zero if there is no additional cost.'):
          !valid?(ar?'استخدم أرقام موجبة أو صفر، وعدد صحيح للطلبات.':'Use nonnegative numbers and whole order counts.'):
          automation?(ar?(total<0?'وقت إضافي شهريًا':'ساعات موفّرة شهريًا'):(total<0?'Additional hours per month':'Hours saved per month')):
          ar?'تقدير مبدئي بعملتك، وليس عرض سعر':'Estimate in your currency, subject to scoping'}
        {valid && <> · <strong style={{display:'inline'}}>{number}</strong></>}
      </div>
      <button type="button" onClick={()=>setValues(['','','',''])}>{ar?'مسح الأرقام':'Clear values'}</button>
    </>}
  </section>;
}
