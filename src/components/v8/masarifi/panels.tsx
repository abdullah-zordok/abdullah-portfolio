import {useEffect,useRef,useState} from 'react';
import {amountOf,format,screens,type Demo,type Kind,type Panel} from './model';
import {Box,Icon,Money,Row,type SymbolName} from './ui';

const icons: SymbolName[]=['home','voice','mic','chart','calendar','swap','shield','card','bag','car'];
export function Launcher({d}:{d:Demo}) {
  return <div className="launcher">{screens.map((s,i)=>
    <button key={s.id} data-dest={s.id} onClick={()=>d.go(s.id)} aria-pressed={d.active===s.id}>
      <Box name={icons[i]} color={['','sky','gold','lilac'][i%4]}/>{s[d.locale][0]}
    </button>)}</div>;
}
function AmountForm({d,mode}:{d:Demo;mode:Panel}) {
  const {t,stats}=d;
  const expense=mode==='expense'||mode==='edit';
  const [kind,setKind]=useState<Kind>(mode==='edit'?d.draft.kind:mode==='deposit'?'saving':mode==='repay'?'card':'other');
  const [amount,setAmount]=useState(mode==='target'?String(d.ledger.goal/100):mode==='repay'?String(stats.credit/100):mode==='deposit'?String(d.deposit/100):mode==='edit'?String(d.draft.amount/100):'');
  const value=amountOf(amount);
  const max=mode==='target'?999999900:d.maximum(kind);
  const valid=value>0 && value<=max && (mode!=='target'||value>=stats.saved);
  const title=mode==='target'?t('تعديل الهدف','Edit goal'):mode==='expense'?t('إضافة مصروف','New expense'):mode==='edit'?t('تعديل المصروف','Edit expense'):d.name(kind);
  return <form onSubmit={e=>{
    e.preventDefault();
    if(!valid) return;
    if(mode==='target') d.setGoal(value);
    else if(mode==='edit'){d.setDraft({kind,amount:value,coffee:true});d.setPanel(null)}
    else d.record({kind,amount:value},mode==='expense'?'transactions':undefined);
  }}>
    <h3>{title}</h3>
    <label>{t('المبلغ بالريال','Amount in SAR')}
      <input inputMode="decimal" value={amount} maxLength={11} dir="ltr" onChange={e=>setAmount(e.target.value)} placeholder="0.00" autoComplete="off"/>
    </label>
    {expense && <div className="choices">{(['dining','shopping','other'] as const).map(k=>
      <button type="button" key={k} aria-pressed={kind===k} onClick={()=>setKind(k)}>{d.name(k)}</button>)}</div>}
    <p className={amount && !valid?'loss':''} role="status">{mode==='target'?t('الحد الأدنى','Minimum'):t('الحد الأقصى','Maximum')} <Money d={d} n={mode==='target'?stats.saved:max}/></p>
    <button className="action" disabled={!valid}><Icon name="check"/>{t('تأكيد','Confirm')}</button>
  </form>;
}
function Body({d}:{d:Demo}) {
  const {t,panel,stats}=d;
  switch(panel){
    case 'menu': return <><h3>{t('كل الشاشات','All screens')}</h3><Launcher d={d}/><button className="reset" onClick={()=>d.setPanel('reset')}>{t('إعادة ضبط التجربة','Reset demo')}</button></>;
    case 'reset': return <><h3>{t('نبدأ من جديد؟','Start again?')}</h3><p>{t('هنرجع المبالغ والعمليات لأصلها في التجربة دي.','Restore the sample amounts and transactions for this demo.')}</p><button onClick={d.reset} className="action">{t('إعادة ضبط التجربة','Reset demo')}</button></>;
    case 'details': return <><h3>{d.detail?.title}</h3><p>{d.detail?.info}</p><strong>{d.detail?.value}</strong></>;
    case 'privacy': return <><h3>{t('تسجيل تجريبي','Sample recording')}</h3><p>{t('المثال مسجّل مسبقًا. الموقع مش بيطلب الميكروفون ولا بيبعت بيانات لأي مساعد خارجي.','This is a simulation. The demo never accesses your microphone or sends your data to an AI service.')}</p></>;
    case 'accounts': return <><h3>{t('حساباتي','My accounts')}</h3>
      <Row name="wallet" title={t('مصاريفي','My expenses')} info={t('الرصيد','Balance')} value={<Money d={d} n={stats.balance}/>} onClick={()=>d.go('transactions')}/>
      <Row name="shield" title={t('المدخرات','Savings')} info={t('صندوق الطوارئ','Emergency fund')} value={<Money d={d} n={stats.saved}/>} onClick={()=>d.go('saving')}/>
      <Row name="card" title={t('بطاقة الائتمان','Credit card')} info={t('المستخدم','Used')} value={<Money d={d} n={stats.credit}/>} onClick={()=>d.go('card')}/>
      <Row name="calendar" title={t('دورة الراتب','Salary cycle')} info={t('المتبقي','Available')} value={<Money d={d} n={stats.available}/>} onClick={()=>d.go('cycle')}/></>;
    case 'dates': return <><h3>{t('مواعيد البطاقة','Card dates')}</h3><p>{t('الكشف يوم 20 ديسمبر والسداد يوم 25 ديسمبر.','Statement on December 20. Payment due on December 25.')}</p><strong><Money d={d} n={stats.credit}/></strong></>;
    case 'schedule': return <><h3>{t('جدول السداد','Payment schedule')}</h3>
      {Array.from({length:stats.loan/200000},(_,i)=><Row key={i} name="calendar" title={paymentDate(d,i)} info={t('قسط السيارة','Car installment')} value={<Money d={d} n={200000}/>}/>)}</>;
    case 'payment': return <><h3>{t('تأكيد سداد القسط','Confirm installment')}</h3><p>{paymentDate(d,0)}</p>
      <strong><Money d={d} n={200000}/></strong>
      {stats.available<200000 && <p className="loss">{t('المتاح لا يكفي لدفع القسط.','Your available balance is too low.')}</p>}
      <button className="action" disabled={stats.available<200000 || !stats.loan} onClick={()=>d.record({kind:'installments',amount:200000})}>{t('تأكيد السداد','Confirm payment')}</button></>;
    case null: return null;
    default: return <AmountForm d={d} mode={panel}/>;
  }
}
export function paymentDate(d:Demo,offset:number) {
  const paid=(5000000-d.stats.loan)/200000;
  return new Date(2026,11+paid+offset,25).toLocaleDateString(d.ar?'ar-EG-u-nu-latn':'en-GB',{day:'numeric',month:'short',year:'numeric'});
}

export function PanelView({d}:{d:Demo}) {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const previous=document.activeElement;
    ref.current?.focus({preventScroll:true});
    return ()=>{if(previous instanceof HTMLElement && previous.isConnected) previous.focus({preventScroll:true})};
  },[]);
  return <div className="shade" onClick={e=>{if(e.target===e.currentTarget)d.back()}}>
    <div role="dialog" aria-label={d.t('خيارات التجربة','Demo options')} ref={ref} tabIndex={-1} className="drawer" onKeyDown={e=>{
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();d.back()}
    }}>
      <button className="dismiss" aria-label={d.t('إغلاق','Close')} onClick={d.back}><Icon name="close"/></button>
      <Body d={d}/>
    </div>
  </div>;
}
