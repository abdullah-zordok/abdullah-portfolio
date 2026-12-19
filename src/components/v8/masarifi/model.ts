import type { Locale } from '@/data/portfolio-v8';
import { useEffect, useRef, useState } from 'react';
import { updateView, useViewOptions } from '../view-options';

export const screens = [
  { id: 'home', ar: ['الرئيسية', 'الرصيد ومصروفات اليوم واختصارات التسجيل والتقارير'], en: ['Home', 'Balance, daily expenses and shortcuts to voice and reports'] },
  { id: 'chat', ar: ['شات الـ AI', 'إجابة المساعد عن مصروفات ديسمبر بإجمالي 6,701.24 ريال، ورسم بياني ورابط التقرير'], en: ['AI chat', 'The assistant shows SAR 6,701.24 in December expenses, a chart and a link to the report'] },
  { id: 'voice', ar: ['التسجيل الصوتي', 'تسجيل تجريبي لمصروف قهوة بقيمة 18 ريال مع النص وزر المراجعة'], en: ['Voice recording', 'Sample voice entry for an SAR 18 coffee, with a transcript and a review button'] },
  { id: 'analytics', ar: ['التحليلات', 'تغيّر صافي الثروة والتدفق المالي خلال الشهر'], en: ['Analytics', 'Net worth and cash flow over the month'] },
  { id: 'cycle', ar: ['دورة الراتب', 'المبلغ المتاح حتى الراتب القادم وحدّ الصرف اليومي'], en: ['Salary cycle', 'Available balance until payday and daily spending limit'] },
  { id: 'transactions', ar: ['المعاملات', 'الدخل والمصروف وسجل المعاملات حسب اليوم'], en: ['Transactions', 'Income, expenses and transactions grouped by date'] },
  { id: 'saving', ar: ['هدف الادخار', 'التقدم نحو هدف صندوق الطوارئ وإضافة مبلغ للمدخرات'], en: ['Savings goal', 'Progress towards an emergency fund and quick contributions'] },
  { id: 'card', ar: ['بطاقة الائتمان', 'حد البطاقة والرصيد المستخدم وخيارات السداد'], en: ['Credit card', 'Credit limit, current balance and repayment options'] },
  { id: 'purchase', ar: ['أقدر أتحمّل؟', 'حساب تأثير شراء سماعات على المبلغ المتاح يوميًا'], en: ['Can I afford it?', 'How buying headphones would affect the daily spending limit'] },
  { id: 'installments', ar: ['جدول الأقساط', 'المبلغ المتبقي من قسط السيارة ومواعيد الدفعات'], en: ['Installments', 'Outstanding car balance and monthly installment schedule'] },
] as const;

export type Screen = typeof screens[number]['id'];
export type Step = Screen | 'coffee' | 'answer' | 'report';
export type Translate = (ar: string, en: string) => string;
export const categoryNames = {
  dining: ['المطاعم', 'Dining'], shopping: ['التسوق', 'Shopping'], other: ['أخرى', 'Other'],
  saving: ['إيداع للادخار', 'Savings transfer'], card: ['سداد البطاقة', 'Card payment'],
  installments: ['قسط السيارة', 'Car installment'],
} as const;
export type Kind = keyof typeof categoryNames;
export type Entry = {kind: Kind; amount: number; coffee?: boolean};
export type Panel = 'menu' | 'reset' | 'expense' | 'deposit' | 'target' | 'repay' | 'payment' | 'dates' | 'privacy' | 'edit' | 'details' | 'accounts' | 'schedule';
export type ItemInfo = {title: string; info: string; value: string};
type Ledger = {entries: Entry[]; goal: number};
const initial: Ledger = { entries: [], goal: 2000000 };
const sessionKey = 'masarifi:demo:v1';
const isStep = (id: string | null): id is Step =>
  screens.some(s=>s.id===id) || id==='coffee' || id==='answer' || id==='report';

// Only numeric demo amounts and category IDs survive a language switch in this tab.
function restore(): Ledger {
  try {
    const data = JSON.parse(sessionStorage.getItem(sessionKey) || 'null');
    if (data && Number.isSafeInteger(data.goal) && data.goal>0 && Array.isArray(data.entries) &&
      data.entries.every((e: Entry) => Object.hasOwn(categoryNames,e.kind) && Number.isSafeInteger(e.amount) && e.amount>0))
      return data;
  } catch { /* Storage may be disabled. */ }
  return initial;
}

// All amounts are in halalas. Transfers change the spendable balance but are not expenses.
export function totals(entries: Entry[]) {
  const sum = (kind: Kind) => entries.reduce((s,e)=>s+(e.kind===kind?e.amount:0),0);
  const transfers = sum('saving');
  const out = entries.reduce((s,e)=>s+e.amount,0);
  const spending = out-transfers;
  return {
    balance: 622376-out, available: 379876-out, net: 622376-spending,
    saved: 550000+transfers, credit: 32000-sum('card'), loan: 5000000-sum('installments'),
    expenses: 670124+spending, dining: 70000+sum('dining'), shopping: 120000+sum('shopping'),
    income: 1250000, spending, out,
  };
}
const formatter = new Intl.NumberFormat('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
export const format = (value: number) => formatter.format(value/100);
export function amountOf(input: string) {
  const s = input.trim().replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[٫,]/,'.');
  if (!/^\d{1,7}(\.\d{0,2})?$/.test(s)) return 0;
  return Math.round(Number(s)*100);
}

export function useDemo(locale: Locale) {
  const ar = locale==='ar';
  const t: Translate = (a,b) => ar ? a : b;
  const name = (kind:Kind) => categoryNames[kind][ar?0:1];
  const selected = useViewOptions().get('step');
  const step: Step = isStep(selected) ? selected : 'home';
  const active: Screen = step==='coffee'?'voice':step==='answer'?'chat':step==='report'?'analytics':step;
  const index = screens.findIndex(s=>s.id===active);
  const [panel, setPanel] = useState<Panel|null>(null);
  const [ledger, setLedger] = useState(initial);
  const [detail, setDetail] = useState<ItemInfo|null>(null);
  const [draft,setDraft] = useState<Entry>({kind:'dining',amount:1800,coffee:true});
  const [notice,setNotice] = useState('');
  const [period,setPeriod] = useState(1);
  const [deposit,setDeposit] = useState(50000);
  const [cost,setCost] = useState('250');
  const [filter,setFilter] = useState<Kind|'all'>('all');
  const trail = useRef<Step[]>([]);
  useEffect(()=>{setLedger(restore())},[]);
  useEffect(()=>{
    if(!notice) return;
    const timer=window.setTimeout(()=>setNotice(''),2400);
    return ()=>window.clearTimeout(timer);
  },[notice]);

  function save(data: Ledger) {
    setLedger(data);
    try { sessionStorage.setItem(sessionKey,JSON.stringify(data)) } catch { /* In-memory demo */ }
  }
  function go(id: Step, back=false) {
    setPanel(null);
    setNotice('');
    if(id===step) return;
    if(id==='home') trail.current=[];
    else if(!back) trail.current=[...trail.current.slice(-24),step];
    if(id==='voice') setDraft({kind:'dining',amount:1800,coffee:true});
    if(id==='transactions') setFilter('all');
    updateView({step:id==='home'?null:id});
  }
  function back() {
    if (panel) { setPanel(null);return; }
    const fallback = step==='coffee'?'voice':step==='answer'?'chat':step==='report'?'analytics':'home';
    go(trail.current.pop() ?? fallback,true);
  }
  function reset() {
    save(initial);setPeriod(1);setCost('250');setDeposit(50000);
    setDraft({kind:'dining',amount:1800,coffee:true});
    go('home'); setNotice(t('بدأت تجربة جديدة','Demo reset'));
  }
  function details(title:string,info:string,value='') {
    setDetail({title,info,value});setPanel('details');
  }
  const stats=totals(ledger.entries);
  function maximum(kind: Kind) {
    if(kind==='saving') return Math.min(stats.available,ledger.goal-stats.saved);
    if(kind==='card') return Math.min(stats.available,stats.credit);
    return stats.available;
  }
  function record(entry: Entry, destination?: Step) {
    if(entry.amount<=0 || entry.amount>maximum(entry.kind)) return;
    save({...ledger,entries:[entry,...ledger.entries]});
    if(destination) go(destination);
    else setPanel(null);
    setNotice(t('تم التسجيل في التجربة','Saved in this demo'));
  }
  function saveCoffee() {
    if(draft.amount>stats.available) {setPanel('edit');return;}
    record(draft,draft.kind==='dining'?'answer':'chat');
    // Going back from the answer should never submit the same receipt twice.
    trail.current=trail.current.filter(s=>s!=='coffee'&&s!=='voice');
  }
  return {locale, ar,t,name,step,active,index,go,back,reset,stats,ledger,panel,setPanel,notice,setNotice,
    details,detail,maximum,record,saveCoffee,draft,setDraft,period,setPeriod,filter,setFilter,deposit,setDeposit,cost,setCost,
    setGoal:(goal:number)=>{save({...ledger,goal});setPanel(null);setNotice(t('تم تحديث الهدف','Goal updated'))}};
}
export type Demo = ReturnType<typeof useDemo>;
