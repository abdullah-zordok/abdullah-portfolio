'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { v8Base, v8Copy, type Locale } from '@/data/portfolio-v8';
import { V8Icon } from './art';
import { ProjectLink } from './project-link';
import { ThemeToggle } from '@/components/theme-toggle';

/** Boxed full-width header. Section links use `prefix` ('' on the home page, the home path elsewhere). */
export function V8Header({ locale, prefix, switchHref, active, project }: { locale: Locale; prefix: string; switchHref: string; active?: string; project?: boolean }) {
  const LanguageLink = project ? ProjectLink : Link;
  const t = v8Copy[locale];
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const [section, setSection] = useState('');
  const trigger = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); } };
    const onOutside = (event: Event) => { if (event.target instanceof Node && !bar.current?.contains(event.target)) setOpen(false); };
    const wide = matchMedia('(min-width: 820px)');
    const onResize = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    wide.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      wide.removeEventListener('change', onResize);
    };
  }, [open]);

  useEffect(() => {
    let previous = window.scrollY;
    const sections = prefix ? [] : t.nav.map(item => document.getElementById(item.id));
    function update() {
      const y = window.scrollY;
      if (Math.abs(y - previous) > 4 || y < 120) {
        header.current?.classList.toggle('away', !open && y > previous && y > 120);
        previous = y;
      }
      if (!prefix) {
        const current = sections.filter(el => el && el.getBoundingClientRect().top < innerHeight * 0.38).pop();
        setSection(location.hash === '#contact' && y + innerHeight >= document.documentElement.scrollHeight - 1
          ? 'contact' : current?.id ?? '');
      }
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [prefix, t, open]);

  const home = prefix || v8Base[locale];
  const items = [...t.nav.slice(0, -1), { id: 'cv', label: locale === 'ar' ? 'السيرة الذاتية' : 'CV' }, ...t.nav.slice(-1)];
  const href = (id: string) => id === 'cv' ? (locale === 'ar' ? '/ar/cv' : '/cv') : prefix + '#' + id;
  return <header className="v8-header" ref={header}>
    <div className="v8-bar" ref={bar}>
      <Link href={prefix ? home : '#top'} className="v8-mark" onClick={() => setOpen(false)} aria-label={t.homeLabel}><V8Icon name="brand" size={29} />Portfolio<span>.</span></Link>
      <nav className="v8-nav" aria-label={t.mainNav}>
        {items.map(item => <a key={item.id} href={href(item.id)} aria-current={(active || section) === item.id ? 'true' : undefined}>{item.label}</a>)}
      </nav>
      <LanguageLink className="v8-lang" href={section ? switchHref + '#' + section : switchHref} lang={locale === 'en' ? 'ar' : 'en'} hrefLang={locale === 'en' ? 'ar' : 'en'}><V8Icon name="globe" size={16} />{t.switchLabel}</LanguageLink>
      <ThemeToggle locale={locale} />
      <button ref={trigger} type="button" className="v8-menu-btn" aria-label={open ? t.close : t.menu} aria-expanded={open} aria-controls="v8-mobile-menu" onClick={() => setOpen(!open)}>
        <span>{open ? t.close : t.menu}</span><V8Icon name={open ? 'close' : 'menu'} size={22} />
      </button>
      <nav aria-label={t.mainNav} id="v8-mobile-menu" className="v8-menu" hidden={!open} onClick={event => { if (event.target instanceof Element && event.target.closest('a')) setOpen(false); }}>
        {items.map(item => <a key={item.id} href={href(item.id)} aria-current={(active || section) === item.id ? 'true' : undefined}>{item.label}<V8Icon name="arrow" className="v8-flip" /></a>)}
      </nav>
    </div>
  </header>;
}
