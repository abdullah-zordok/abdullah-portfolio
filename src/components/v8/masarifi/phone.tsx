import {useLayoutEffect,useRef} from 'react';
import {Account} from './accounts';
import {Assistant} from './assistant';
import {screens, type Demo, type Screen} from './model';
import {PanelView} from './panels';
import {Reports} from './reports';
import {Box,Icon,Money,Nav,type SymbolName} from './ui';
import './phone.css';

function Home({d}:{d:Demo}) {
  const {t,stats}=d;
  const shortcuts: [Screen,SymbolName,string][]=[
    ['cycle','calendar',t('دورة الراتب','Salary cycle')],['saving','shield',t('الادخار','Savings')],
    ['card','card',t('بطاقتي','Credit card')],['purchase','bag',t('أقدر أتحمّل؟','Afford it?')],
    ['installments','car',t('الأقساط','Installments')],['transactions','swap',t('المعاملات','Activity')],
  ];
  const last=d.ledger.entries[0];
  return <div className="dashboard">
    <div className="balance">
      <div className="spread">
        <button className="avatar" aria-label={t('قائمة التطبيق','App menu')} onClick={()=>d.setPanel('menu')}>DA</button>
        <button className="month flex" onClick={()=>d.go('cycle')}>{t('ديسمبر 2026','December 2026')} <Icon name="down" size={16}/></button>
        <button aria-label={t('التحليلات','Analytics')} onClick={()=>d.go('analytics')}><Icon name="chart" size={25}/></button>
      </div>
      <small>{t('إجمالي الرصيد','Total balance')}</small>
      <bdi className="total" dir="ltr" data-balance={stats.balance}>{(stats.balance/100).toLocaleString('en-US',{minimumFractionDigits:2})} SAR</bdi>
      <small>{t('استنادًا إلى معاملاتك المسجلة','Based on recorded transactions')}</small>
      <button className="accounts spread" onClick={()=>d.setPanel('accounts')}>
        <span>{t('كل الحسابات','All accounts')}<small>{t('4 حسابات نشطة','4 active accounts')}</small></span>
        <span className="flex"><Money d={d} n={stats.balance}/><Icon name="down" size={16}/></span>
      </button>
      <div className="shortcuts">
        <button data-open="expense" onClick={()=>d.setPanel('expense')}><Box name="plus"/>{t('إضافة','Add')}</button>
        <button data-dest="voice" onClick={()=>d.go('voice')}><Box name="mic"/>{t('صوتي','Voice')}</button>
        <button data-dest="analytics" onClick={()=>d.go('analytics')}><Box name="chart"/>{t('التقارير','Reports')}</button>
        <button data-open="menu" onClick={()=>d.setPanel('menu')}><span className="iconbox">•••</span>{t('المزيد','More')}</button>
      </div>
    </div>
    <div className="overview">
      <div className="spread"><h3>{t('آخر العمليات','Recent activity')}</h3><button className="up" onClick={()=>d.go('transactions')}>{t('عرض الكل','View all')}</button></div>
      <button className="card row flex" onClick={()=>d.go('transactions')}>
        <Box name={last?.coffee?'coffee':last?'wallet':'bag'} color="gold"/>
        <span><b>{last?(last.coffee?t('قهوة','Coffee'):d.name(last.kind)):t('استرداد البطاقة','Card refund')}</b><small>{t('اليوم','Today')}</small></span>
        <span className={last?'value loss':'value up'}><Money d={d} n={last?-last.amount:2500}/></span>
      </button>
      <div className="spread"><h3>{t('إدارة أموالك','Manage money')}</h3><button className="up" onClick={()=>d.setPanel('menu')}>{t('كل الشاشات','All screens')}</button></div>
      <div className="home-grid">{shortcuts.map(([id,icon,label],i)=>
        <button key={id} data-dest={id} onClick={()=>d.go(id)}><Box name={icon} color={['','gold','sky','lilac','coral',''][i]}/>{label}</button>)}</div>
    </div>
    <Nav d={d}/>
  </div>;
}

export function Phone({d}:{d:Demo}) {
  const device=useRef<HTMLDivElement>(null);
  const {step}=d;
  useLayoutEffect(()=>{
    const el=device.current!;
    const resize=()=>el.style.setProperty('--phone-scale',String(el.getBoundingClientRect().width/390));
    resize();
    const observer=new ResizeObserver(resize);observer.observe(el);
    return ()=>observer.disconnect();
  },[]);
  const assistant=step==='voice'||step==='chat'||step==='coffee'||step==='answer';
  return <div className="mas-device" ref={device} data-step={step} role="group" aria-label={screens[d.index][d.locale][0]} dir={d.ar?'rtl':'ltr'}>
    <div className="ms-app" dir={d.ar?'rtl':'ltr'}>
      <div key={step} className="ms-content" inert={!!d.panel}>
        {step==='home'?<Home d={d}/>:assistant?<Assistant d={d}/>:step==='transactions'||step==='analytics'||step==='cycle'||step==='report'?<Reports d={d}/>:<Account d={d}/>}
        <button className="safe" onClick={()=>d.go('home')} aria-label={d.t('العودة للرئيسية','Go home')}/>
      </div>
      {d.panel && <PanelView key={d.panel} d={d}/>}
      {d.notice && !d.panel && <div role="status" className="toast">{d.notice}</div>}
    </div>
  </div>;
}
