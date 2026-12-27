'use client';

import Link from 'next/link';
import { preload } from 'react-dom';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { v8Base, v8Copy, type Locale } from '@/data/portfolio-v8';
import { showSection } from '@/data/profile';
import { V8Icon } from './art';
import { useViewOptions } from './view-options';
import { rememberPlace, restorePlace } from './reading-position';
import { ThemeToggle } from '@/components/theme-toggle';

type HeaderProps = {
  locale: Locale;
  prefix: string;
  switchHref: string;
  active?: string;
  localContact?: boolean;
};

/** Project details have their own contact section. Other section links lead home. */
export function V8Header({ locale, prefix, switchHref, active, localContact }: HeaderProps) {
  // On narrow homepages, let the portrait load before the font competes for bandwidth.
  preload('/fonts/alexandria/alexandria.woff2', {
    as: 'font', type: 'font/woff2', crossOrigin: 'anonymous',
    media: prefix ? undefined : '(min-width: 820px)',
  });
  const query = useViewOptions().toString();
  const t = v8Copy[locale];
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const [section, setSection] = useState('');
  const trigger = useRef<HTMLButtonElement>(null);
  const languageHref = switchHref + (query ? '?' + query : '') + (section ? '#' + section : '');
  const previous = useRef(0);

  useLayoutEffect(() => {
    if (header.current) return restorePlace(header.current, y => { previous.current = y; });
  }, [locale]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); } };
    const onOutside = (event: FocusEvent) => { if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false); };
    const wide = matchMedia('(min-width: 820px)');
    const onResize = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('focusin', onOutside);
    wide.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('focusin', onOutside);
      wide.removeEventListener('change', onResize);
    };
  }, [open]);

  useEffect(() => {
    previous.current = window.scrollY;
    const sections = t.nav
      .filter(item => !prefix || (localContact && item.id === 'contact'))
      .map(item => document.getElementById(item.id));
    let currentId: string | undefined;
    function update() {
      const y = window.scrollY;
      if (sections.length) {
        const line = innerHeight * .38;
        let id = '';
        for (const el of sections) {
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          // A slight swipe up to reveal the language switch still leaves the entire invitation visible.
          if (rect.top >= line && !(localContact && y > 0 && rect.bottom <= innerHeight)) break;
          id = el.id;
        }
        if (location.hash === '#contact' && y + innerHeight >= document.documentElement.scrollHeight - 1) id = 'contact';
        if (id !== currentId) {
          currentId = id;
          setSection(id);
        }
      }
      if (Math.abs(y - previous.current) > 4 || y < 120) {
        header.current?.classList.toggle('away', !open && y > previous.current && y > 120);
        previous.current = y;
      }
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [prefix, localContact, t, open]);

  const home = prefix || v8Base[locale];
  const items = [...t.nav.slice(0, -1), { id: 'insights', label: locale === 'ar' ? 'المصادر' : 'Resources' }, { id: 'cv', label: locale === 'ar' ? 'السيرة الذاتية' : 'CV' }, ...t.nav.slice(-1)]
    .filter(item => showSection(item.id));
  const href = (id: string) => {
    if (id === 'services' && prefix) return active === 'services' ? '#services' : locale === 'ar' ? '/ar/services' : '/services';
    if (id === 'cv') return locale === 'ar' ? '/ar/cv' : '/cv';
    if (id === 'insights') return locale === 'ar' ? '/ar/insights' : '/insights';
    if (id === 'contact') return locale === 'ar' ? '/ar/contact' : '/contact';
    return prefix + '#' + id;
  };
  return <header className="v8-header" ref={header}>
    {open && <button type="button" className="v8-menu-shade" tabIndex={-1} aria-label={t.close}
      onClick={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }} />}
    <div className="v8-bar">
      <Link prefetch={false} href={prefix ? home : '#top'} className="v8-mark" onClick={() => setOpen(false)} aria-label={t.homeLabel}><V8Icon name="brand" size={29} />Portfolio<span>.</span></Link>
      <nav className="v8-nav" aria-label={t.mainNav}>
        {items.map(item => <a key={item.id} href={href(item.id)} className={item.id === 'contact' ? 'v8-nav-cta' : undefined} aria-current={(section || active) === item.id ? 'true' : undefined}>{item.label}</a>)}
      </nav>
      <Link prefetch={false} className="v8-lang" href={languageHref} scroll={false} onNavigate={() => rememberPlace(switchHref)}
        lang={locale === 'en' ? 'ar' : 'en'} hrefLang={locale === 'en' ? 'ar' : 'en'}>
        <V8Icon name="globe" size={16} />{t.switchLabel}
      </Link>
      <ThemeToggle locale={locale} />
      <button ref={trigger} type="button" className="v8-menu-btn" aria-label={open ? t.close : t.menu} aria-expanded={open} aria-controls="v8-mobile-menu" onClick={() => setOpen(!open)}>
        <span>{open ? t.close : t.menu}</span><V8Icon name={open ? 'close' : 'menu'} size={22} />
      </button>
      <nav aria-label={t.mainNav} id="v8-mobile-menu" className="v8-menu" hidden={!open} onClick={event => { if (event.target instanceof Element && event.target.closest('a')) setOpen(false); }}>
        {items.map(item => <a key={item.id} href={href(item.id)} aria-current={(section || active) === item.id ? 'true' : undefined}>{item.label}<V8Icon name="arrow" className="v8-flip" /></a>)}
      </nav>
    </div>
  </header>;
}
