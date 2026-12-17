'use client';

import { Tactile } from '@/components/ui/tactile';
import { Sketch } from './sketch';
import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import type { Locale } from '@/data/portfolio-v8';

type Card = {
  id: string; name: string; category: string; bg: string;
  logo: string; desktop: string; href: string;
};

export function WorkGrid({ eyebrow, title, allTitle, projects, selected, archive, locale }: {
  eyebrow: string; title: ReactNode; allTitle: ReactNode;
  projects: Card[]; selected: number; archive: boolean; locale: Locale;
}) {
  const [expanded, setExpanded] = useState(archive);
  const [peek, setPeek] = useState('');
  const returnTarget = useRef('');
  const rtl = locale === 'ar';
  const cards = expanded ? projects : projects.slice(0, selected);
  const more = projects.length - selected;
  const Heading = archive ? 'h1' : 'h2';

  useEffect(() => {
    if (archive) return;
    function restore() {
      const target = location.hash.slice(1);
      if (!projects.slice(selected).some(p => target === 'project-' + p.id)) return;
      if (document.getElementById(target)) return;
      returnTarget.current = target;
      setExpanded(true);
    }
    restore();
    window.addEventListener('hashchange', restore);
    return () => window.removeEventListener('hashchange', restore);
  }, [archive, projects, selected]);

  useLayoutEffect(() => {
    if (!expanded || !returnTarget.current) return;
    document.getElementById(returnTarget.current)?.scrollIntoView({ block: 'center', behavior: 'instant' });
    returnTarget.current = '';
  }, [expanded]);

  function toggle() {
    setPeek('');
    flushSync(() => setExpanded(!expanded));
    const target = document.getElementById(expanded ? 'work-title' : 'project-' + projects[selected].id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: expanded ? 'start' : 'nearest' });
  }

  return <section id="work" className="v8-wrap v8-section" aria-labelledby="work-title">
    <div className="v8-sec-head v8-work-heading" data-reveal>
      <div className="v8-section-meta">
        <span className="v8-eyebrow"><i />{eyebrow}</span>
        <small className="v8-note" dir="ltr" aria-live="polite">{String(cards.length).padStart(2, '0')} / {projects.length}</small>
      </div>
      <Heading id="work-title" tabIndex={-1}>{expanded ? allTitle : title}</Heading>
    </div>
    <ul className="v8-grid" id="work-list">
      {cards.map((project, index) => <li key={project.id} data-peek={peek === project.id} data-reveal={archive || index < selected ? '' : undefined}>
        <Tactile kind="card" limit={2} className="v8-tile-wrap">
          <a id={'project-' + project.id} className="v8-tile" href={project.href}>
            <span className="v8-cover">
              <span className="art-box" style={{ background: project.bg }}>
                <Image src={project.logo} alt="" unoptimized fill style={{ viewTransitionName: 'illustration-' + project.id }} />
              </span>
              <Image className="v8-preview" src={project.desktop} alt="" unoptimized fill />
            </span>
            <span className="v8-caption">
              <span><strong className="v8-tile-name"><bdi>{project.name}</bdi></strong><small>{project.category}</small></span>
              <span className="v8-tile-arrow" aria-hidden="true">{rtl ? '↖' : '↗'}</span>
            </span>
            <Sketch />
          </a>
        </Tactile>
        <button type="button" className="peek" aria-controls={'project-' + project.id}
          aria-label={(rtl ? 'معاينة ' : 'Preview ') + project.name}
          aria-pressed={peek === project.id} onClick={() => setPeek(peek === project.id ? '' : project.id)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {peek === project.id ? <path d="m6 6 12 12M6 18 18 6"/> :
             <><path d="M2 12q10-15 20 0-10 15-20 0Z"/><circle cx="12" cy="12" r="3.3"/></>}
          </svg>
        </button>
      </li>)}
    </ul>
    {!archive && more > 0 && <button type="button" className="v8-all-work v8-btn v8-btn--secondary" onClick={toggle}
      aria-expanded={expanded} aria-controls="work-list">
      {expanded ? (rtl ? 'عرض المختارة فقط' : 'Show selected only')
        : rtl ? `عرض ${more.toLocaleString('ar-EG')} مشاريع أخرى` : `Show ${more} more`}
      <span aria-hidden="true">{expanded ? '−' : '＋'}</span>
    </button>}
  </section>;
}
