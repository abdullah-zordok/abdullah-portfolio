'use client';

import { useEffect, useRef, useState } from 'react';
import { Button3D } from './ui/button-3d';
import { Icon } from './ui/icon';
import { navigation } from '@/data/portfolio';

export function Wordmark() {
  return <span className="wordmark"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true"><path d="m5 8 12-4 10 20-12 4z" fill="var(--blue)" stroke="currentColor" strokeWidth="2" /><path d="m5 8-1 4 10 20 13-4v-4M15 28l-1 4" stroke="currentColor" strokeWidth="2" /></svg><span>Portfolio<span className="wordmark-period">.</span></span></span>;
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
    }
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false);
    }
    const desktop = matchMedia('(min-width: 900px)');
    const closeOnResize = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnResize);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      desktop.removeEventListener('change', closeOnResize);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return <header className="site-header container">
    <nav ref={nav} className="navigation" aria-label="Main navigation" onClick={event => {
      if (open && event.target instanceof Element && event.target.closest('a')) setOpen(false);
    }}>
      <a href="#main" className="brand-link" aria-label="Portfolio home" onClick={() => setOpen(false)}><Wordmark /></a>
      <div className="desktop-links">{navigation.map(link => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}</div>
      <div className="nav-actions"><Button3D href="#contact" icon="arrow-up-right">Let&apos;s talk</Button3D><button ref={trigger} className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /><span>Menu</span></button></div>
      <div id="mobile-navigation" className="mobile-links" hidden={!open}>{navigation.map(link => <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)}>{link.label}<Icon name="arrow" /></a>)}</div>
    </nav>
  </header>;
}
