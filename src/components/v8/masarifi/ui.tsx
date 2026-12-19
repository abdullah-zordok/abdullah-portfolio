import type { ReactNode } from 'react';
import { format, type Demo, type Translate } from './model';

const paths = {
  back: 'M9 5l7 7-7 7', arrow: 'M20 12H4m7-7-7 7 7 7', send:'M12 20V4m-7 7 7-7 7 7',
  check: 'M4 12l5 5L20 6', done:'M1 12l5 5L17 6m-7 9 2 2L23 6', plus: 'M12 5v14M5 12h14',
  mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6',
  chart:'M4 19V9m5 10V4m5 15v-7m5 7V7', down:'M6 9l6 6 6-6',
  trend:'M3 17l7-7 4 4 7-9m-6 0h6v6', decline:'M3 6l7 7 4-4 7 9m-6 0h6v-6',
  wallet:'M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6m18 6h-5a2 2 0 0 0 0 4h5',
  receipt:'M5 3l2 1.5L9 3l3 1.5L15 3l2 1.5L19 3v18l-3-2-4 2-4-2-3 2ZM9 9h6m-6 5h4',
  bag:'M5 7h14l2 14H3ZM9 9V6a3 3 0 1 1 6 0v3',
  food:'M4 3v5a3 3 0 0 0 6 0V3M7 3v18m12 0V3c-4 1-5 7-5 11h5',
  coffee:'M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 10h1a3 3 0 1 1 0 6h-1M7 5V3m4 2V2m4 3V3',
  car:'M4 10l2-5h12l2 5m-16 0h16l2 3v5H2v-5zm0 8v2m16-2v2M6 14h2m8 0h2',
  card:'M5 5h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M6 15h4',
  calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 15h1m5 0h1',
  power:'M14 2 4 14h7l-1 8 10-12h-7z',
  shield:'M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5zM8 11l3 3 5-5',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  edit:'M4 16 16 4l4 4L8 20l-5 1zM14 6l4 4',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  music:'M3 15v-4a9 9 0 1 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z',
  voice:'M3 10v4m4-8v12m5-16v20m5-15v10m4-8v6',
  home:'M3 10l9-7 9 7v10H3zM10 20v-6h4v6',
  swap:'M3 8h18l-5-5m5 13H3l5 5', bolt:'M12 3v18m-8-9h16',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', close:'M6 6l12 12M6 18L18 6',
  share:'M5 11v9h14v-9M12 14V2m-5 5 5-5 5 5',
};

export type SymbolName = keyof typeof paths;
export function Icon({name,size=20}:{name:SymbolName;size?:number}) {
  return <svg aria-hidden="true" className={'icon i-'+name} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
export function Bot() {
  return <span className="bot"><svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36" fill="none">
    <rect x="3" y="9" width="30" height="23" rx="11" fill="#f2fffc" stroke="#8ddccd"/>
    <rect x="6" y="12" width="24" height="16" rx="8" fill="#073d34"/>
    <path d="M13 18v3m10-3v3" stroke="#75ffd3" strokeWidth="2.8" strokeLinecap="round"/>
    <path d="M16 24q2 1.6 4 0" stroke="#c3fff4" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M18 9V6" stroke="#176959" strokeWidth="2"/>
    <circle cx="18" cy="5" r="2.8" fill="#00a685" stroke="#fff"/>
  </svg></span>;
}
export function Mesh() {
  return <svg aria-hidden="true" className="mesh" viewBox="0 0 390 280" preserveAspectRatio="none">
    {Array.from({length:24},(_,i)=><path key={i} d={`M-10 ${75+i*8}C95 ${300-i*3} 170 ${110+i*7} 252 ${100+i*6} S356 ${5+i*10} 414 ${24+i*7}`} fill="none" stroke="currentColor" strokeWidth=".8"/>)}
  </svg>;
}
export function Box({name,color=''}:{name:SymbolName;color?:string}) {
  return <span className={'iconbox '+color}><Icon name={name} size={22}/></span>;
}
export function Top({d,title,action='grid',label,onAction,children}:{d:Demo;title:string;action?:SymbolName;label?:string;onAction?:()=>void;children?:ReactNode}) {
  return <header>
    <button className="round mas-back" onClick={d.back} aria-label={d.t('رجوع','Back')}><Icon name="back"/></button>
    {children ?? <div className="title"><h3 className="heading">{title}</h3></div>}
    <button className="round" onClick={onAction ?? (()=>d.setPanel('menu'))} aria-label={label ?? d.t('كل الشاشات','All screens')}><Icon name={action}/></button>
  </header>;
}
export function Nav({d}:{d:Demo}) {
  return <nav aria-label={d.t('تنقل التطبيق','App navigation')}>
    <button data-dest="home" className={d.step==='home'?'on':''} onClick={()=>d.go('home')}><Icon name="home" size={23}/>{d.t('الرئيسية','Home')}</button>
    <button data-dest="chat" onClick={()=>d.go('chat')}><Bot/>{d.t('المساعد','Assistant')}</button>
    <button data-dest="transactions" className={d.step==='transactions'?'on':''} onClick={()=>d.go('transactions')}><Icon name="swap" size={23}/>{d.t('المعاملات','Transactions')}</button>
  </nav>;
}
export function Money({d,n,big=false}:{d:Demo;n:number;big?:boolean}) {
  return <bdi dir="ltr" className={big?'amount':''}>{format(n)} <em>{d.t('ر.س','SAR')}</em></bdi>;
}
export function Meter({value}:{value:number}) {
  return <div className="meter"><div style={{width:Math.min(100,Math.max(0,value))+'%'}}/></div>;
}
export function Row({name,color,title,info,value,onClick}:{name:SymbolName;color?:string;title:string;info:string;value?:ReactNode;onClick?:()=>void}) {
  const content=<><Box name={name} color={color}/><span><b>{title}</b><small>{info}</small></span><span className="value">{value??<Icon name="arrow"/>}</span></>;
  return onClick?<button className="row flex" onClick={onClick}>{content}</button>:<div className="row flex">{content}</div>;
}
export function Chart({t,period=1,net=false}:{t:Translate;period?:number;net?:boolean}) {
  const labels=[
    ['13','15','17','19'].map(day=>t(day+' ديسمبر','Dec '+day)),
    ['1','7','13','19'].map(day=>t(day+' ديسمبر','Dec '+day)),
    [t('أكتوبر','Oct'),t('نوفمبر','Nov'),t('ديسمبر','Dec')],
    [t('يناير','Jan'),t('أبريل','Apr'),t('يوليو','Jul'),t('ديسمبر','Dec')],
  ];
  const lines=[
    'M4 23 L54 24 105 60 160 60 220 65 270 63 310 67',
    'M4 121 C24 119 28 122 37 43 S70 22 83 28 S112 31 126 45 S152 53 170 51 S198 58 218 60 S247 57 260 64 S292 60 310 67',
    'M4 103 L12 40 52 66 95 117 110 31 160 62 213 127 228 23 305 67 H310',
    'M4 125 L25 80 48 110 98 105 130 68 155 98 190 33 218 76 256 45 270 95 295 13 310 67',
  ];
  const path=net?lines[period]:'M4 117 C22 116 26 113 36 102 S58 104 74 91 S93 97 112 82 S128 67 148 68 S165 49 184 49 S196 52 209 46 S225 27 248 28 S266 33 277 21 Q288 12 310 10';
  return <div className="plot"><svg viewBox="0 0 318 138" aria-hidden="true" preserveAspectRatio="none">
    <defs><linearGradient id="mas-shade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#42c799" stopOpacity=".41"/><stop offset="1" stopColor="#54d5b0" stopOpacity="0"/></linearGradient></defs>
    <path d="M4 13H310M4 52H310M4 91H310M4 130H310" fill="none" stroke="#cfe4de" strokeDasharray="4 4"/>
    <path d={path+'V138H4Z'} fill="url(#mas-shade)"/><path d={path} fill="none" stroke="#018365" strokeWidth="4.5" strokeLinecap="round"/>
    <circle cx="310" cy={net?67:10} r="8" fill="#048969" stroke="white" strokeWidth="3"/>
  </svg><small className="spread">{labels[period].map(label=><span key={label}>{label}</span>)}</small></div>;
}
