'use client';

import { Tactile } from '@/components/ui/tactile';
import { Sketch } from './sketch';
import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { workIndex, v8Copy, type Locale } from '@/data/portfolio-v8';
import { updateView, useViewOptions } from './view-options';
import './work-cards.css';

type Card = {
  id: string; name: string; category: string; bg: string;
  logo: string; desktop: string; href: string;
};

function WorkTile({ project, rtl, reveal, peeking, onPeek, eager }: {
  project: Card; rtl: boolean; reveal: boolean; peeking: boolean; onPeek: () => void; eager: boolean;
}) {
  const [preview, setPreview] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  function requestPreview() {
    if (preview === 'idle' || preview === 'error') setPreview('loading');
  }

  return <li data-project={project.id} data-place={'project-' + project.id} data-peek={peeking} data-reveal={reveal ? '' : undefined}>
    <Tactile kind="card" limit={2} className="v8-tile-wrap">
      <a data-metric="open_project" id={'project-' + project.id} className="v8-tile" href={project.href}
        onPointerEnter={event => { if (event.pointerType === 'mouse') requestPreview(); }}
        onFocus={event => { if (event.currentTarget.matches(':focus-visible')) requestPreview(); }}>
        <span className="v8-cover">
          <Image className="v8-card-art" src={`/work/${project.id}/detail.svg`} alt="" width={320} height={196}
            loading={eager ? 'eager' : 'lazy'} unoptimized />
          {(peeking || preview !== 'idle') && preview !== 'error' && <Image className="v8-preview"
            src={project.desktop} alt="" fill loading="eager" sizes="(max-width: 819px) 46vw, (max-width: 1164px) 30vw, 334px"
            data-ready={preview === 'ready'} onLoad={() => setPreview('ready')} onError={() => setPreview('error')} />}
          {preview === 'error' && peeking && <small className="v8-preview-error" role="status">
            {rtl ? 'المعاينة غير متاحة' : 'Preview unavailable'}
          </small>}
        </span>
        <span className="v8-caption">
          <span>
            <strong className="v8-tile-name">
              <span className="art-box" style={{ background: project.bg }}>
                <Image src={project.logo} alt="" unoptimized width={36} height={36}
                  style={{ viewTransitionName: 'illustration-' + project.id }} />
              </span>
              <bdi>{project.name}</bdi>
            </strong>
            <small>{project.category}</small>
          </span>
          <span className="v8-tile-arrow" aria-hidden="true">{rtl ? '↖' : '↗'}</span>
        </span>
        <Sketch />
      </a>
    </Tactile>
    <button type="button" className="peek" aria-controls={'project-' + project.id}
      aria-label={(rtl ? 'معاينة ' : 'Preview ') + project.name}
      aria-pressed={peeking} aria-busy={peeking && (preview === 'loading' || preview === 'idle')} onClick={() => { if (!peeking) requestPreview(); onPeek(); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {peeking ? <path d="m6 6 12 12M6 18 18 6"/> :
         <><path d="M2 12q10-15 20 0-10 15-20 0Z"/><circle cx="12" cy="12" r="3.3"/></>}
      </svg>
    </button>
  </li>;
}

export function WorkGrid({ eyebrow, title, allTitle, projects, selected, archive, locale }: {
  eyebrow: string; title: ReactNode; allTitle: ReactNode;
  projects: Card[]; selected: number; archive: boolean; locale: Locale;
}) {
  const options = useViewOptions();
  const expanded = archive || options.get('projects') === 'all';
  const peek = options.get('peek');
  const returnTarget = useRef('');
  const rtl = locale === 'ar';
  const cards = expanded ? projects : projects.slice(0, selected);
  const more = projects.length - selected;
  const Heading = archive ? 'h1' : 'h2';

  useEffect(() => {
    function restore() {
      const target = location.hash.slice(1);
      if (!projects.some(p => target === 'project-' + p.id)) return;
      const tile = document.getElementById(target);
      if (tile) {
        tile.focus({ preventScroll: true });
        return;
      }
      returnTarget.current = target;
      updateView({ projects: 'all' });
    }
    restore();
    window.addEventListener('hashchange', restore);
    return () => window.removeEventListener('hashchange', restore);
  }, [projects]);

  useLayoutEffect(() => {
    if (!expanded || !returnTarget.current) return;
    const tile = document.getElementById(returnTarget.current);
    tile?.focus({ preventScroll: true });
    tile?.scrollIntoView({ block: 'center', behavior: 'instant' });
    returnTarget.current = '';
  }, [expanded]);

  function toggle() {
    flushSync(() => updateView({ projects: expanded ? null : 'all', peek: null }, 'work'));
    const target = document.getElementById(expanded ? 'work-title' : 'project-' + projects[selected].id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: expanded ? 'start' : 'nearest' });
  }

  return <section id="work" className="v8-wrap v8-section" aria-labelledby="work-title">
    <div className="v8-sec-head v8-work-heading" data-reveal>
      <div className="v8-section-meta">
        <span className="v8-eyebrow"><i />{eyebrow}</span>
        {!archive && <a className="v8-archive-link" href={workIndex[locale]}>
          {v8Copy[locale].allWork}<span aria-hidden="true">{rtl ? '←' : '→'}</span>
        </a>}
        <small className="v8-note" dir="ltr" aria-live="polite">{String(cards.length).padStart(2, '0')} / {projects.length}</small>
      </div>
      <Heading id="work-title" tabIndex={-1}>{expanded ? allTitle : title}</Heading>
    </div>
    <ul className="v8-grid" id="work-list">
      {cards.map((project, index) => <WorkTile key={project.id}
        project={!archive && expanded && index < selected ? { ...project, href: project.href + '?projects=all' } : project} rtl={rtl}
        reveal={archive || index < selected} peeking={peek === project.id} eager={archive && index < 3}
        onPeek={() => updateView({ peek: peek === project.id ? null : project.id })} />)}
    </ul>
    {!archive && more > 0 && <button type="button" data-place="more" className="v8-all-work v8-btn v8-btn--secondary" onClick={toggle}
      aria-expanded={expanded} aria-controls="work-list">
      {expanded ? (rtl ? 'عرض المختارة فقط' : 'Show selected only')
        : rtl ? `عرض ${more.toLocaleString('ar-EG')} مشاريع أخرى` : `Show ${more} more`}
      <span aria-hidden="true">{expanded ? '−' : '＋'}</span>
    </button>}
  </section>;
}
