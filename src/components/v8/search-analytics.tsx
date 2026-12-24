'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

const key = 'portfolio-analytics';
declare global {
  interface Window {
    dataLayer?: unknown[];
    [flag: `ga-disable-${string}`]: boolean;
  }
}
function tag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

export function SearchAnalytics({ id }: { id: string }) {
  const path = usePathname();
  const ar = path === '/ar' || path.startsWith('/ar/');
  const [choice, setChoice] = useState<string | null>(null);
  useEffect(() => {
    try { setChoice(localStorage.getItem(key) || 'ask'); }
    catch { setChoice('ask'); }
  }, []);
  useEffect(() => {
    window[`ga-disable-${id}`] = choice !== 'yes';
    if (choice !== 'yes') return;
    tag('js', new Date());
    tag('config', id, {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    });
    function contact(event: Event) {
      tag('event', 'whatsapp_click', (event as CustomEvent).detail);
    }
    window.addEventListener('portfolio:whatsapp', contact);
    return () => window.removeEventListener('portfolio:whatsapp', contact);
  }, [choice,id]);
  function choose(value: string) {
    setChoice(value);
    try { localStorage.setItem(key,value); } catch { /* Keep the choice in memory. */ }
  }
  if (choice === null) return null;
  return <div lang={ar?'ar':'en'} dir={ar?'rtl':'ltr'} style={{textAlign:'center',padding:'16px',fontSize:'14px'}}>
    {choice === 'yes' && <Script src={'https://www.googletagmanager.com/gtag/js?id='+id}/>}
    {choice === 'ask' ? <>
      <p>{ar?'تسمح باستخدام ملفات تعريف الارتباط في Google Analytics لقياس الزيارات وضغطات واتساب؟':'Allow Google Analytics cookies to measure visits and WhatsApp clicks?'}</p>
      <button type="button" onClick={()=>choose('yes')}>{ar?'أوافق':'Allow'}</button>{' '}
      <button type="button" onClick={()=>choose('no')}>{ar?'أرفض':'Decline'}</button>
    </> : <button type="button" onClick={()=>choose('ask')}>{ar?'إعدادات القياس':'Analytics preferences'}</button>}
  </div>;
}
