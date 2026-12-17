'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { v8Copy, type Locale, type WorkProject } from '@/data/portfolio-v8';
import { V8Icon } from './art';
import { Sketch } from './sketch';

const views = [
  { key: 'logo', icon: 'image', width: 256, height: 256 },
  { key: 'desktop', icon: 'desktop', width: 1440, height: 900 },
  { key: 'mobile', icon: 'phone', width: 780, height: 1688 },
] as const;

export function ProjectGallery({ locale, project }: { locale: Locale; project: WorkProject }) {
  const t = v8Copy[locale];
  const [index, setIndex] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const label = t.gallery[index];
  const view = views[index];
  const background = view.key === 'logo' ? project.bg : 'var(--media)';

  function artwork() {
    return <Image key={view.key} src={project[view.key]} alt={`${project.name[locale]} · ${label}`}
      width={view.width} height={view.height} unoptimized loading="eager" />;
  }

  return <figure className="v8-gallery" data-view={view.key}>
    {view.key === 'desktop' && <div className="window-rail" dir="ltr">
      <i/><i/><i/><span>{project.url?.split('/')[2]}</span>
      <button type="button" aria-label={t.zoom} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <V8Icon name="zoom" size={17} />
      </button>
    </div>}
    <button type="button" className="v8-gallery-art" style={{ background }} aria-label={`${t.zoom} · ${label}`}
      aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      {artwork()}
      {view.key !== 'desktop' && <span className="zoom"><V8Icon name="zoom" size={18} /></span>}
    </button>
    <figcaption>
      <span aria-live="polite">{label}</span>
      <div className="gallery-tabs">
        {views.map(({ icon }, i) => <button key={icon} type="button" aria-label={t.gallery[i]} title={t.gallery[i]}
          aria-pressed={i === index} onClick={() => setIndex(i)}>
          <V8Icon name={icon} size={19} />
        </button>)}
      </div>
    </figcaption>
    <dialog ref={dialog} aria-label={label} onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }} onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const forward = event.key === (locale === 'ar' ? 'ArrowLeft' : 'ArrowRight');
      setIndex(i => (i + (forward ? 1 : -1) + views.length) % views.length);
    }}>
      <div className="v8-gallery-viewport" dir="ltr">
        <button type="button" className="v8-gallery-art" style={{ background }} aria-label={t.close} onClick={() => dialog.current?.close()}>
          {artwork()}
        </button>
      </div>
      <button type="button" className="close" aria-label={t.close} onClick={() => dialog.current?.close()}>
        <V8Icon name="close" size={22} />
      </button>
      <p aria-live="polite">{label}</p>
    </dialog>
    <Sketch />
  </figure>;
}
