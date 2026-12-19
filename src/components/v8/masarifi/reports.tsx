import {useState} from 'react';
import {format,type Demo,type Kind} from './model';
import {Bot,Box,Chart,Icon,Mesh,Meter,Money,Nav,Row,Top,type SymbolName} from './ui';

function Transactions({d}:{d:Demo}) {
  const {t,stats,filter}=d;
  const [query,setQuery]=useState('');
  const [search,setSearch]=useState(false);
  const icons:Record<Kind,SymbolName>={saving:'shield',card:'card',installments:'car',shopping:'bag',other:'receipt',dining:'food'};
  const list=[
    ...d.ledger.entries.map(e=>({name:e.coffee?t('قهوة','Coffee'):d.name(e.kind),type:e.kind,icon:e.coffee?'coffee' as const:icons[e.kind],date:t('اليوم','Today'),amount:-e.amount})),
    {name:t('استرداد البطاقة','Card refund'),type:'card',icon:'bag' as const,date:t('اليوم','Today'),amount:2500},
    {name:t('اشتراك البث','Streaming'),type:'other',icon:'music' as const,date:t('أمس','Yesterday'),amount:-4999},
    {name:t('فاتورة الكهرباء','Electricity bill'),type:'other',icon:'power' as const,date:t('15 ديسمبر','Dec 15'),amount:-15900},
    {name:t('شحن المحفظة','Wallet top-up'),type:'other',icon:'wallet' as const,date:t('12 ديسمبر','Dec 12'),amount:50000},
  ];
  const shown=list.filter(e=>(filter==='all'||filter===e.type)&&
    (e.name+' '+format(e.amount)).toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <Top d={d} title={t('المعاملات','Transactions')} action={search?'close':'search'} label={t('بحث','Search')} onAction={()=>{setSearch(!search);setQuery('')}}/>
    <div className="stack">
      {search?<input className="date" placeholder={t('ابحث بالاسم أو المبلغ','Search name or amount')} aria-label={t('بحث في المعاملات','Search transactions')} value={query} onChange={e=>setQuery(e.target.value)}/>:
        <button className="date spread" onClick={()=>d.setPanel('expense')}><span>{t('ديسمبر 2026','December 2026')}</span><span className="flex up"><Icon name="plus"/>{t('إضافة مصروف','Add expense')}</span></button>}
      <button className="card green statement" onClick={()=>d.go('analytics')}><Mesh/><small>{t('صافي التدفق النقدي','Net cash flow')}</small><Money d={d} n={stats.income-stats.expenses} big/>
        <span className="spread">{[stats.income,stats.expenses].map((v,i)=><span key={i}><small className="flex"><Icon name={i?'decline':'trend'} size={16}/>{i?t('المصروفات','Spent'):t('الدخل','Income')}</small><b><Money d={d} n={v}/></b></span>)}</span>
      </button>
      <div className="spread"><b className="section-title">{t('آخر العمليات','Recent activity')}</b>
        <select className="pill" value={filter} aria-label={t('الفئة','Category')} onChange={e=>d.setFilter(e.target.value as typeof filter)}>
          <option value="all">{t('الكل','All')}</option>
          {Object.keys(icons).map(k=><option key={k} value={k}>{k==='card'?t('البطاقة','Card'):d.name(k as Kind)}</option>)}
        </select>
      </div>
      <div className="card details activity">
        {shown.length?shown.map((e,i)=><Row key={i} name={e.icon} color={['gold','lilac','coral','sky'][i%4]} title={e.name} info={e.date}
          value={<span className={e.amount>0?'up':'loss'}><Money d={d} n={e.amount}/></span>} onClick={()=>d.details(e.name,e.date,format(e.amount)+' SAR')}/>):<p>{t('مفيش عمليات مطابقة','No matching entries')}</p>}
      </div>
    </div>
    <Nav d={d}/>
  </>;
}
function Cycle({d}:{d:Demo}) {
  const {t,stats}=d;
  return <>
    <Top d={d} title={t('دورة الراتب','Salary cycle')}/>
    <div className="stack">
      <div className="card green cycle-sum"><Mesh/>
        <div className="spread">{t('المتاح حتى الراتب','Available until payday')}<span className="pill"><Icon name="clock" size={16}/>{t('باقي 13 يوم','13 days left')}</span></div>
        <Money d={d} n={stats.available} big/>
        <div className="spread days"><small>{t('1 ديسمبر','Dec 1')}</small><small>{t('الراتب القادم 1 يناير','Payday on Jan 1')}</small></div>
        <div className="ticks">{Array.from({length:31},(_,i)=><i key={i} className={i<19?'filled':''}/>)}</div>
        <small>{t('اليوم 19 من 31','Day 19 of 31')}</small>
      </div>
      <button className="card" onClick={()=>d.go('transactions')}>
        <span className="spread"><b>{t('حد الصرف اليومي','Daily limit')}</b><Box name="wallet"/></span>
        <Money d={d} n={stats.available/13} big/><Meter value={stats.spending/29221*100}/>
        <small>{t('مصروفات التجربة اليوم','Demo spending today')} <Money d={d} n={stats.spending}/></small>
      </button>
      <div className="card forecast">
        <div className="flex loss"><Box name="decline" color="coral"/><h3>{t('العجز المتوقع','Projected shortfall')}</h3></div>
        <Money d={d} n={132572+stats.out} big/>
        <p>{t('لو استمر متوسط الصرف عند 394.19 ريال يوميًا، هتحتاج المبلغ ده قبل الراتب القادم.','At a daily average of SAR 394.19, you could run short by this amount before payday.')}</p>
      </div>
    </div><footer><button className="action" data-dest="purchase" onClick={()=>d.go('purchase')}><Icon name="bag"/>{t('أقدر أتحمّل الشراء؟','Can I afford it?')}</button></footer>
  </>;
}
function Breakdown({d}:{d:Demo}) {
  const {stats,t}=d;
  const {expenses,dining,shopping}=stats;
  const share=(n:number)=>100*n/expenses;
  const pct=(n:number)=>share(n).toFixed(1)+'%';
  const other=expenses-shopping-dining;
  return <>
    <Top d={d} title={t('توزيع المصروفات','Spending breakdown')}/>
    <div className="stack">
      <div className="spread date">{t('ديسمبر 2026','December 2026')}<Icon name="calendar"/></div>
      <div className="card">
        <div className="ring" style={{background:`conic-gradient(#05846d ${pct(shopping)},#f3b461 ${pct(shopping)} ${pct(shopping+dining)},#9381cc ${pct(shopping+dining)})`}}>
          <div><small>{t('إجمالي المصروفات','Total spent')}</small><b>{format(expenses)}</b><small>{t('ر.س','SAR')}</small></div>
        </div>
      </div>
      <b className="section-title">{t('حسب الفئة','By category')}</b>
      <div className="card details">
        <Row name="bag" title={d.name('shopping')} info={pct(shopping)} value={<Money d={d} n={shopping}/>} onClick={()=>d.details(d.name('shopping'),pct(shopping),format(shopping)+' SAR')}/>
        <Row name="food" color="gold" title={d.name('dining')} info={pct(dining)} value={<Money d={d} n={dining}/>} onClick={()=>d.go('answer')}/>
        <Row name="receipt" color="lilac" title={t('باقي الفئات','Other categories')} info={pct(other)} value={<Money d={d} n={other}/>} onClick={()=>d.go('transactions')}/>
      </div>
    </div>
    <footer><button className="action" data-dest="chat" onClick={()=>d.go('chat')}><Bot/>{t('اسأل المساعد','Ask the assistant')}</button></footer>
  </>;
}
export function Reports({d}:{d:Demo}) {
  const {t,period,stats}=d;
  if(d.step==='transactions')return <Transactions d={d}/>;
  if(d.step==='cycle')return <Cycle d={d}/>;
  if(d.step==='report')return <Breakdown d={d}/>;
  const income=[50000,1250000,3750000,15000000][period];
  const expenses=[20899,670124,2870124,13970124][period]+stats.spending;
  const periods=[t('أسبوع','Week'),t('شهر','Month'),t('3 أشهر','3 months'),t('سنة','Year')];
  return <>
    <Top d={d} title={t('التحليلات','Analytics')}/>
    <div className="stack">
      <div className="spread date">{[t('13 – 19 ديسمبر','Dec 13 – 19'),t('ديسمبر 2026','December 2026'),t('أكتوبر – ديسمبر','October – December'), '2026'][period]}<Icon name="calendar"/></div>
      <div className="card">
        <div className="spread"><h3>{t('صافي الثروة','Net worth')}</h3><button className="pill" onClick={()=>d.setPanel('accounts')}><Icon name="wallet" size={16}/>{t('كل الحسابات','All accounts')}</button></div>
        <Money d={d} n={stats.net} big/>
        <div className={'flex '+(income>=expenses?'up':'loss')}><Icon name={income>=expenses?'trend':'decline'} size={18}/><Money d={d} n={income-expenses}/><small>{t('خلال الفترة','this period')}</small></div>
        <Chart t={t} period={period} net/>
        <div className="range spread">{periods.map((v,i)=><button key={i} aria-pressed={period===i} onClick={()=>d.setPeriod(i)}>{v}</button>)}</div>
      </div>
      <b className="section-title">{t('التدفق المالي','Cash flow')}</b>
      <div className="card flow">{[income,expenses].map((n,i)=><div key={i}>
        <div className="spread"><span className="flex"><Icon name={i?'decline':'trend'}/>{i?t('المصروفات','Expenses'):t('الدخل','Income')}</span><b><Money d={d} n={n}/></b></div>
        <Meter value={n/Math.max(income,expenses)*100}/>
      </div>)}</div>
    </div>
    <footer><button className="action" data-dest="report" onClick={()=>d.go('report')}><Icon name="chart"/>{t('تفاصيل ديسمبر','December breakdown')}</button></footer>
  </>;
}
