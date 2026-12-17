'use client';

import { useEffect, useState } from 'react';
import { darkQuery, themeKey } from './theme';

export function ThemeToggle({ locale = 'en' }: { locale?: 'ar' | 'en' }) {
  const [dark, setDark] = useState(false);
  const label = locale === 'ar' ? 'الوضع الداكن' : 'Dark mode';

  function apply(enabled: boolean) {
    document.documentElement.dataset.theme = enabled ? 'dark' : 'light';
    setDark(enabled);
  }

  useEffect(() => {
    const system = matchMedia(darkQuery);
    function sync() {
      let saved;
      try { saved = localStorage.getItem(themeKey); }
      catch { setDark(document.documentElement.dataset.theme === 'dark'); return; }
      apply(saved === 'dark' || (saved !== 'light' && system.matches));
    }
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === themeKey) sync();
    }
    sync();
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', sync);
    system.addEventListener('change', sync);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', sync);
      system.removeEventListener('change', sync);
    };
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme !== 'dark';
    apply(next);
    try { localStorage.setItem(themeKey, next ? 'dark' : 'light'); }
    catch { /* Storage may be disabled. Keep the switch usable on this page. */ }
  }

  return <button type="button" className="theme-toggle" aria-label={label} title={label}
    aria-pressed={dark} onClick={toggle}>
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className="theme-moon">
        <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>
        <path d="M17 3v5m-2.5-2.5h5M13 10h.1"/>
      </g>
      <g className="theme-sun">
        <circle cx="12" cy="12" r="4.5"/>
        <path d="M12 1.7v2.5M12 19.8v2.5M1.7 12h2.5M19.8 12h2.5M4.7 4.7l1.8 1.8m11 11 1.8 1.8m0-14.6-1.8 1.8m-11 11-1.8 1.8"/>
      </g>
    </svg>
  </button>;
}
