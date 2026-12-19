'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { v8Copy, type Locale, type WorkProject } from '@/data/portfolio-v8';
import { V8Icon } from './art';
import { Sketch } from './sketch';
import { updateView, useViewOptions } from './view-options';
import './gallery.css';

const views = [
  { key: 'logo', icon: 'image', width: 256, height: 256 },
  { key: 'desktop', icon: 'desktop', width: 1440, height: 900 },
  { key: 'mobile', icon: 'phone', width: 780, height: 1688 },
] as const;

export function ProjectGallery({ locale, project }: { locale: Locale; project: Extract<WorkProject, {kind:'web'}> }) {
  const t = v8Copy[locale];
  const selected = useViewOptions().get('view');
  const view = views.find(v => v.key === selected) ?? views[1];
  const index = views.indexOf(view);
  const [zoomed, setZoomed] = useState(false);
  const [switched, setSwitched] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const label = t.gallery[index];
  const background = view.key === 'logo' ? project.bg : 'var(--media)';
  const zoomLabel = zoomed
    ? (locale === 'ar' ? 'إظهار الصورة كاملة' : 'Fit image')
    : (locale === 'ar' ? 'تكبير الصورة' : 'Zoom in');
  const scale = (zoomed ? 200 : 100) * (view.key === 'logo' ? 0.72 : 1);

  function open(event: MouseEvent<HTMLButtonElement>) {
    opener.current = event.currentTarget;
    dialog.current?.showModal();
  }

  function select(next: number) {
    setZoomed(false);
    if (next !== index) setSwitched(true);
    const key = views[next].key;
    updateView({ view: key === 'desktop' ? null : key });
  }

  function move(direction: number) {
    select((index + direction + views.length) % views.length);
  }

  useLayoutEffect(() => {
    const area = viewport.current;
    if (!area || !zoomed) return;
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2;
  }, [zoomed]);

  const image = {
    src: project[view.key], alt: `${project.name[locale]} · ${label}`,
    width: view.width, height: view.height,
  };

  return <figure className="v8-gallery" data-view={view.key} data-switched={switched} data-place="gallery">
    <figcaption>
      <span aria-live="polite">{label}</span>
      <div className="gallery-tabs">
        {views.map(({ icon }, i) => <button key={icon} type="button" aria-label={t.gallery[i]} title={t.gallery[i]}
          aria-pressed={i === index} onClick={() => select(i)}>
          <V8Icon name={icon} size={19} />
        </button>)}
      </div>
    </figcaption>
    <div className="window-rail" dir="ltr">
      <i/><i/><i/><span>{project.url?.split('/')[2]}</span>
      <button type="button" aria-label={t.zoom} title={t.zoom} aria-haspopup="dialog" onClick={open}>
        <V8Icon name="zoom" size={17} />
      </button>
    </div>
    <button type="button" className="v8-gallery-art" style={{ background }} aria-label={`${t.zoom} · ${label}`}
      aria-haspopup="dialog" onClick={open}>
      <Image {...image} key={view.key} loading="eager" unoptimized={view.key === 'logo'}
        sizes={view.key === 'mobile' ? '220px' : '(max-width: 960px) calc(100vw - 60px), (max-width: 1200px) 53vw, 600px'} />
    </button>
    <dialog ref={dialog} aria-label={project.name[locale]} onClose={() => {
      setZoomed(false);
      opener.current?.focus({ preventScroll: true });
    }} onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }} onKeyDown={event => {
      if (event.target === viewport.current && zoomed) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const forward = event.key === (locale === 'ar' ? 'ArrowLeft' : 'ArrowRight');
      move(forward ? 1 : -1);
    }}>
      <div className="gallery-controls">
        <button type="button" className="close" aria-label={t.close} title={t.close} onClick={() => dialog.current?.close()}>
          <V8Icon name="close" size={21} />
        </button>
        <span aria-live="polite">{label}</span>
        <button type="button" className="gallery-zoom" aria-label={zoomLabel} title={zoomLabel} onClick={() => setZoomed(!zoomed)}>
          <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M7 10h6" />
            {!zoomed && <path d="M10 7v6" />}
          </svg>
        </button>
        <button type="button" aria-label={t.previous} title={t.previous} onClick={() => move(-1)}>
          <V8Icon name="arrow" className="v8-back-icon" size={20} />
        </button>
        <small dir="ltr">{index + 1} / {views.length}</small>
        <button type="button" aria-label={t.next} title={t.next} onClick={() => move(1)}>
          <V8Icon name="arrow" className="v8-flip" size={20} />
        </button>
      </div>
      <div ref={viewport} className="v8-gallery-viewport" dir="ltr" data-zoomed={zoomed}
        tabIndex={zoomed ? 0 : -1} role="region" aria-label={label}
        onClick={event => {
          if (!zoomed && event.target === event.currentTarget) dialog.current?.close();
        }}
        onPointerDown={event => {
          // Touch and keyboard use native scrolling. Add drag-to-pan for a mouse.
          if (!zoomed || event.pointerType !== 'mouse' || event.button !== 0) return;
          const area = event.currentTarget;
          area.setPointerCapture(event.pointerId);
          drag.current = { x: area.scrollLeft + event.clientX, y: area.scrollTop + event.clientY };
        }}
        onPointerMove={event => {
          if (!drag.current) return;
          event.currentTarget.scrollLeft = drag.current.x - event.clientX;
          event.currentTarget.scrollTop = drag.current.y - event.clientY;
        }}
        onLostPointerCapture={() => { drag.current = null; }}>
        <Image {...image} key={view.key} draggable={false} unoptimized
          style={{ background, width: `min(${scale}cqw, ${scale * view.width / view.height}cqh)` }} />
      </div>
    </dialog>
    <Sketch />
  </figure>;
}
