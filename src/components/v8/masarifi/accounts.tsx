import {amountOf,type Demo} from './model';
import {paymentDate} from './panels';
import {Bot,Box,Icon,Mesh,Meter,Money,Row,Top} from './ui';

function Saving({d}:{d:Demo}) {
  const {t,stats,ledger}=d;
  const percent=100*stats.saved/ledger.goal;
  const limit=d.maximum('saving');
  return <div className="saving">
    <Top d={d} title={t('هدف الادخار','Savings goal')} action="edit" label={t('تعديل الهدف','Edit goal')} onAction={()=>d.setPanel('target')}/>
    <div className="stack">
      <div className="card green savings"><Mesh/>
        <div className="spread"><div className="flex"><Box name="shield"/><b className="section-title">{t('صندوق الطوارئ','Emergency fund')}</b></div><bdi className="pill">{percent.toFixed(1)}%</bdi></div>
        <div className="target"><small>{t('مدخراتك حتى الآن','Saved so far')}</small><Money d={d} n={stats.saved} big/></div>
        <Meter value={percent}/>
        <div className="spread">{t('الهدف','Goal')}<b><Money d={d} n={ledger.goal}/></b></div>
      </div>
      <div className="card">
        <div className="spread"><b className="section-title">{t('إضافة سريعة','Quick deposit')}</b><Box name="wallet"/></div>
        <p>{t('من رصيدك إلى صندوق الطوارئ','From your balance to savings')}</p>
        <div className="choices">
          {[10000,50000].map(n=><button key={n} disabled={n>limit} dir="ltr" aria-pressed={d.deposit===n} onClick={()=>d.setDeposit(n)}>+{n/100}</button>)}
          <button disabled={!limit} onClick={()=>d.setPanel('deposit')}>{t('مبلغ آخر','Other')}</button>
        </div>
      </div>
      <div className="card details">
        <Row name="calendar" color="sky" title={t('موعد الهدف','Target date')} info={t('خطة الادخار','Savings plan')} value={t('19 أكتوبر 2027','Oct 19, 2027')}/>
        <Row name="shield" title={t('المتبقي','Still to save')} info={t('لتحقيق هدفك','To reach your goal')} value={<Money d={d} n={ledger.goal-stats.saved}/>}/>
      </div>
    </div>
    <footer><button className="action" disabled={!limit} onClick={()=>limit<d.deposit?d.setPanel('deposit'):d.record({kind:'saving',amount:d.deposit})}>
      <Icon name="plus"/>{limit===0?(stats.saved===ledger.goal?t('حققت هدفك','Goal reached'):t('لا يوجد رصيد متاح','No balance available')):t('إضافة للمدخرات','Add to savings')}
    </button></footer>
  </div>;
}
function Credit({d}:{d:Demo}) {
  const {t,stats}=d;
  const percent=100*stats.credit/500000;
  return <>
    <Top d={d} title={t('بطاقة الائتمان','Credit card')}/>
    <div className="stack">
      <div className="card green bank"><Mesh/>
        <div className="spread"><div className="chip"/><div className="circles"/></div>
        <small>{t('الحد الائتماني','Credit limit')}</small><Money d={d} n={500000} big/>
        <div className="spread"><b dir="ltr">••••  ••••  ••••  4821</b><Icon name="shield"/></div>
      </div>
      <div className="card">
        <div className="spread"><h3>{t('الرصيد المستخدم','Credit used')}</h3><bdi className="pill">{percent.toFixed(1)}%</bdi></div>
        <Meter value={percent}/>
        <div className="spread"><div><small>{t('المستخدم','Used')}</small><b><Money d={d} n={stats.credit}/></b></div><div><small>{t('المتاح','Available')}</small><b><Money d={d} n={500000-stats.credit}/></b></div></div>
      </div>
      <div className="card details">
        <Row name="calendar" color="gold" title={t('مواعيد البطاقة','Billing dates')} info={t('موعد الكشف والاستحقاق','Statement and due dates')} onClick={()=>d.setPanel('dates')}/>
        <Row name="receipt" color="sky" title={t('سجل العمليات','Card activity')} info={t('المشتريات والمدفوعات','Purchases and payments')} onClick={()=>{d.go('transactions');d.setFilter('card')}}/>
      </div>
    </div>
    <footer><button className="action" disabled={!stats.credit} onClick={()=>d.setPanel('repay')}><Icon name="card"/>{stats.credit?t('تسجيل سداد','Log a payment'):t('تم سداد البطاقة','Fully paid')}</button></footer>
  </>;
}
function Purchase({d}:{d:Demo}) {
  const {t,stats}=d;
  const amount=amountOf(d.cost);
  const after=stats.available-amount;
  return <>
    <Top d={d} title={t('أقدر أتحمّل؟','Can I afford it?')}/>
    <div className="stack">
      <div className="card buying">
        <Box name="music" color="lilac"/><b className="section-title">{t('سماعات','Headphones')}</b>
        <label className="purchase-value"><input inputMode="decimal" dir="ltr" value={d.cost} maxLength={8} onChange={e=>d.setCost(e.target.value)}
          onFocus={e=>e.currentTarget.select()} aria-label={t('سعر الشراء','Purchase price')}/>{t('ر.س','SAR')}<Icon name="edit" size={16}/></label>
        <div className="center"><span className="pill lilac"><Icon name="bag" size={16}/>{d.name('shopping')}</span></div>
      </div>
      <div className="card">
        <div className="spread"><b className="section-title">{t('حد الصرف اليومي','Daily limit')}</b><span className="pill">{t('باقي 13 يوم','13 days left')}</span></div>
        <div className="comparison"><small>{t('قبل الشراء','Before')}</small><b><Money d={d} n={stats.available/13}/></b><Meter value={stats.available?100:0}/></div>
        <div className="comparison up"><small>{t('بعد الشراء','After')}</small><b><Money d={d} n={Math.max(0,after)/13}/></b><Meter value={stats.available?100*after/stats.available:0}/></div>
      </div>
      <div className="flex note" role="status"><Bot/><p>{!amount?t('اكتب سعر الشراء.','Enter the price.'):after<0?t('السعر أكبر من المبلغ المتاح.','The price exceeds your available balance.'):
        <>{t('هيقل حد الصرف اليومي بمقدار','Your daily limit would drop by')} <Money d={d} n={amount/13}/> {t('لحد الراتب القادم.','until payday.')}</>}</p></div>
      <small className="center">{t('غيّر السعر بالأعلى لتجربة مبلغ آخر.','Edit the price above to try a different amount.')}</small>
    </div>
    <footer><button className="action" disabled={!amount||after<0} onClick={()=>d.record({kind:'shopping',amount},'transactions')}><Icon name="bag"/>{t('تسجيل شراء تجريبي','Log demo purchase')}</button></footer>
  </>;
}
function Installments({d}:{d:Demo}) {
  const {t,stats}=d;
  const remaining=stats.loan/200000;
  const percent=(1-stats.loan/6000000)*100;
  return <>
    <Top d={d} title={t('جدول الأقساط','Installment plan')}/>
    <div className="stack">
      <div className="card green payments"><Mesh/>
        <div className="spread"><div className="flex"><Box name="car"/><b className="section-title">{t('قسط السيارة','Car loan')}</b></div><span className="pill">{t('شهري','Monthly')}</span></div>
        <div className="target"><small>{t('المبلغ المتبقي','Outstanding balance')}</small><Money d={d} n={stats.loan} big/></div>
        <Meter value={percent}/>
        <div className="spread"><small>{t('تم سداد','Paid')} <Money d={d} n={6000000-stats.loan}/></small><bdi>{percent.toFixed(1)}%</bdi></div>
      </div>
      <div className="spread"><b className="section-title">{t('الدفعات القادمة','Upcoming payments')}</b><button className="pill" onClick={()=>d.setPanel('schedule')}>{remaining} {t('قسط','left')} <Icon name="arrow" size={16}/></button></div>
      <div className="card schedule">
        {[0,1,2].map(i=><button key={i} className="flex payment" onClick={()=>d.setPanel(i===0?'payment':'schedule')}>
          <span className="datebox">25</span><span><b>{paymentDate(d,i).slice(3)}</b><small>{i?t('مجدول','Scheduled'):t('الدفعة التالية','Next payment')}</small></span>
          <b><Money d={d} n={200000}/></b></button>)}
      </div>
    </div>
    <footer><button className="action" onClick={()=>d.setPanel('payment')}><Icon name="plus"/>{t('تسجيل دفعة','Log a payment')}</button></footer>
  </>;
}

export function Account({d}:{d:Demo}) {
  if(d.step==='saving')return <Saving d={d}/>;
  if(d.step==='card')return <Credit d={d}/>;
  if(d.step==='purchase')return <Purchase d={d}/>;
  return <Installments d={d}/>;
}
