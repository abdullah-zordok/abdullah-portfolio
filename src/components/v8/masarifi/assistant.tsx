import {useEffect,useState} from 'react';
import type {Demo} from './model';
import {Bot,Box,Chart,Icon,Mesh,Money,Row,Top} from './ui';

function Voice({d}:{d:Demo}) {
  const {t}=d;
  const [time,setTime]=useState(0);
  useEffect(()=>{
    const id=window.setInterval(()=>setTime(n=>Math.min(6,n+1)),1000);
    const stop=window.setTimeout(()=>window.clearInterval(id),6200);
    return ()=>{window.clearInterval(id);window.clearTimeout(stop)};
  },[]);
  const label=t('إيقاف ومراجعة','Stop and review');
  return <div className="voice">
    <Mesh/>
    <Top d={d} title="" action="shield" label={t('خصوصية التسجيل','Recording privacy')} onAction={()=>d.setPanel('privacy')}>
      <h3 className="heading">{t('تسجيل مصروف','Voice expense')}</h3>
    </Top>
    <button className="core mas-mic" aria-label={label} onClick={()=>d.go('coffee')}>
      {[15,36,62,91].map((n,i)=><i key={n} style={{inset:-n,opacity:1-i*.22}}/>)}<Icon name="mic" size={69}/>
    </button>
    <div className="timer" dir="ltr">00:0{time}</div>
    <div className="live center"><i/>{time===6?t('جاهز للمراجعة','Ready to review'):t('جارٍ الاستماع','Listening')}</div>
    <div className="wave" aria-hidden="true" data-playing={time<6}>
      {[8,15,19,10,14,29,39,22,14,11,22,32,26,13,33,47,62,38,18,31,53,44,28,61,70,32,16,28,39,63,47,25,21,15,27,36,44,22,12,20,10,14,22,15,7].map((h,i)=>
        <i key={i} style={{height:h,animationDelay:-(i%7)*.085+'s'}}/>)}
    </div>
    <div className="sheet">
      <div className="grip"/>
      <div className="center up"><Icon name="voice"/>{t('النص الملتقط','Live transcript')}</div>
      <div className="phrase">{t('«دفعت 18 ريال على قهوة»','“I spent 18 riyals on coffee”')}</div>
      <button className="action" data-dest="coffee" onClick={()=>d.go('coffee')}><span className="stop"/>{time===6?t('مراجعة المصروف','Review expense'):label}</button>
      <button className="cancel" data-dest="home" onClick={()=>d.go('home')}>{t('إلغاء التسجيل','Cancel recording')}</button>
    </div>
  </div>;
}

function Review({d}:{d:Demo}) {
  const {t}=d;
  const edit=()=>d.setPanel('edit');
  return <>
    <Top d={d} title={t('مراجعة المصروف','Review expense')} action="edit" label={t('تعديل المصروف','Edit expense')} onAction={edit}/>
    <div className="stack">
      <button className="green card receipt" onClick={edit}><Mesh/><Box name="coffee" color="gold"/>
        <b className="section-title">{t('قهوة','Coffee')}</b><Money d={d} n={d.draft.amount} big/>
        <span className="center"><Icon name="voice"/>{t('من التسجيل الصوتي','From your voice note')}</span>
      </button>
      <div className="card details">
        <Row name="food" color="gold" title={t('التصنيف','Category')} info={t('اضغط للتعديل','Tap to edit')} value={d.name(d.draft.kind)} onClick={edit}/>
        <Row name="wallet" title={t('الحساب','Account')} info={t('الدفع من','Paid from')} value={t('مصاريفي','My expenses')}/>
        <Row name="calendar" color="sky" title={t('التاريخ','Date')} info={t('اليوم','Today')} value={t('19 ديسمبر','Dec 19')}/>
      </div>
      <div className="flex note"><Bot/><p>{t('راجع المبلغ والتصنيف قبل حفظ العملية في حسابك.','Check the amount and category before saving this expense.')}</p></div>
    </div>
    <footer><button className="action" data-dest="answer" onClick={d.saveCoffee}><Icon name="check"/>{t('حفظ وسؤال المساعد','Save and ask AI')}</button></footer>
  </>;
}

export function Assistant({d}:{d:Demo}) {
  const {t,step,stats}=d;
  const [input,setInput]=useState('');
  const [sent,setSent]=useState('');
  if(step==='voice') return <Voice d={d}/>;
  if(step==='coffee') return <Review d={d}/>;

  const replies=[
    {match:/مطعم|مطاعم|قهو|أكل|اكل|food|coffee|\bdin(?:ing|ner|e)\b/i,title:t('مصروفات المطاعم','Dining expenses'),value:stats.dining,go:'answer'},
    {match:/ادخار|مدخر|وفر|sav/i,title:t('صندوق الطوارئ','Emergency fund'),value:stats.saved,go:'saving'},
    {match:/راتب|يومي|اليوم|salary|day|left/i,title:t('حد الصرف اليومي','Daily limit'),value:Math.round(stats.available/13),go:'cycle'},
    {match:/رصيد|باقي|balance/i,title:t('رصيدك الحالي','Your balance'),value:stats.balance,go:'home'},
    {match:/قسط|أقساط|اقساط|سيار|\bcar\b|loan|installment/i,title:t('المتبقي للسيارة','Car loan balance'),value:stats.loan,go:'installments'},
    {match:/بطاق|ائتمان|card/i,title:t('الرصيد المستخدم','Credit used'),value:stats.credit,go:'card'},
    {match:/تسوق|تسوّق|shop/i,title:t('مصروفات التسوق','Shopping expenses'),value:stats.shopping,go:'report'},
    {match:/مصار|صرف|شهر|spen|month|expense/i,title:t('مصروفات ديسمبر','December expenses'),value:stats.expenses,go:'analytics'},
  ] as const;
  const reply=sent?replies.find(v=>v.match.test(sent)):null;
  const food=sent ? reply?.go==='answer' : step==='answer';
  const basic=!sent || reply?.go==='analytics';
  const destination=food?'report':reply?.go ?? 'analytics';
  const dining=d.ledger.entries.filter(e=>e.kind==='dining');
  const last=dining[0];
  return <div className="chat">
    <Top d={d} title=""><Bot/><div className="title">
      <h3 className="heading">{t('المساعد الذكي','AI assistant')}</h3><small><i className="online"/>{t('تجربة محلية','Local demo')}</small>
    </div></Top>
    <div className="conversation" aria-live="polite">
      <time>{t('اليوم، 10:00 ص','Today, 10:00 AM')}</time>
      <div className="bubble"><bdi>{sent || (food?t('صرفت كام على المطاعم؟','How much on dining?'):t('صرفت كام الشهر ده؟','How much did I spend this month?'))}</bdi><Icon name="done" size={17}/></div>
      <div className="reply flex"><Bot/><b>{t('المساعد الذكي','AI assistant')}</b></div>
      <div className="message card">
        {sent && !reply ? <p>{t('جرّب تسأل عن المصروفات أو الادخار أو الرصيد أو المطاعم أو الأقساط.','Try asking about spending, savings, your balance, dining or your loan.')}</p> : <>
          <p>{reply?.title ?? (food?t('صرفت على المطاعم خلال ديسمبر','December dining expenses'):t('إجمالي مصروفاتك من أول ديسمبر لحد النهارده','Your spending so far in December'))}</p>
          <div className="spread"><Money d={d} n={reply?.value ?? (food?stats.dining:stats.expenses)} big/>
            {food && <span className="pill">{6+dining.length} {t('عمليات','entries')}</span>}</div>
          {food?<div className="dining">
            {last && <Row name={last.coffee?'coffee':'food'} color="gold" title={last.coffee?t('قهوة اليوم','Today’s coffee'):t('آخر مصروف','Last expense')} info={t('اليوم','Today')} value={<Money d={d} n={last.amount}/>}/>}
            <Row name="food" color="lilac" title={last?t('باقي المطاعم','Other dining'):d.name('dining')} info={t('ديسمبر','December')} value={<Money d={d} n={stats.dining-(last?.amount??0)}/>}/>
          </div>:basic?<Chart t={t}/>:null}
          <button className="action light" data-dest={destination} onClick={()=>d.go(destination)}>
            <span className="flex"><Icon name="chart"/>{basic?t('عرض التقرير','View full report'):t('عرض التفاصيل','View details')}</span><Icon name="arrow"/>
          </button>
        </>}
      </div>
      <div className="flex source"><Icon name="shield" size={17}/>{t('من معاملات التجربة','Based on demo transactions')}</div>
    </div>
    <div className="suggest">
      <button className="pill" data-dest={food?'chat':'answer'} onClick={()=>{setSent('');d.go(food?'chat':'answer')}}><Icon name={food?'chart':'food'} size={17}/>{food?t('كل المصروفات','All expenses'):t('مصروفات المطاعم','Dining expenses')}</button>
      <button className="pill" data-dest="voice" onClick={()=>d.go('voice')}><Icon name="voice" size={18}/>{t('سجّل بصوتك','Log by voice')}</button>
    </div>
    <form className="composer flex" onSubmit={e=>{
      e.preventDefault();
      const q=input.trim();
      if(!q) return;
      setSent(q);setInput('');
    }}>
      <button type="button" aria-label={t('إضافة مصروف','Add expense')} onClick={()=>d.setPanel('expense')}><Icon name="plus" size={24}/></button>
      <input value={input} aria-label={t('سؤال المساعد','Ask assistant')} autoComplete="off" maxLength={65} placeholder={t('اسأل عن مصاريفك…','Ask about spending…')} onChange={e=>setInput(e.target.value)}/>
      <button type="button" className="mas-chat-mic" aria-label={t('التسجيل الصوتي','Voice recording')} onClick={()=>d.go('voice')}><Icon name="mic" size={22}/></button>
      <button className="iconbox" aria-label={t('إرسال','Send')} disabled={!input.trim()}><Icon name="send"/></button>
    </form>
  </div>;
}
