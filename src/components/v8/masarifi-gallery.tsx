'use client';

import Image from 'next/image';
import {useRef, type RefObject} from 'react';
import {V8Icon} from './art';
import {screens, type Demo} from './masarifi/model';
import {Phone} from './masarifi/phone';

export function MasarifiGallery({d,dialog,expanded,open,onClose}:{
  d:Demo; dialog: RefObject<HTMLDialogElement|null>; expanded:boolean;
  open:(trigger: HTMLButtonElement)=>void;onClose:()=>void;
}) {
  const {locale,ar,index}=d;
  const touch=useRef<{x:number;y:number}|null>(null);
  const count=screens.length;
  const current=screens[index];
  const title=ar?'جرّب شاشات مصاريفي':'Explore Masarifi';
  const file=(id:string)=>`/work/masarifi/screens/${id}-${locale}`;
  function move(delta:number) {
    d.go(screens[(index+count+delta)%count].id);
  }
  function launch(i:number,trigger:HTMLButtonElement) {
    d.go(screens[i].id);
    open(trigger);
  }
  return <section className="mas-gallery" data-place="gallery" aria-labelledby="mas-gallery-heading">
    <div className="mas-gallery-heading">
      <div>
        <h2 id="mas-gallery-heading">{title}</h2>
        <p>{ar ? 'اختار أي شاشة وجرّبها ببيانات تجريبية' : 'Choose a screen to try it with sample data'}</p>
      </div>
      <button type="button" aria-haspopup="dialog" onClick={e => launch(0, e.currentTarget)}>
        <V8Icon name="image" size={19} />{ar ? 'عرض الكل' : 'View all 10'}
      </button>
    </div>
    <div className="mas-screens">
      {screens.map(({id, [locale]: [label, alt]}, i) =>
        <button className="mas-cover" type="button" key={id} aria-haspopup="dialog"
          onClick={e => launch(i, e.currentTarget)} aria-label={(ar ? 'جرّب شاشة ' : 'Try screen · ') + label}>
          <Image src={file(id) + '-sm.webp'} width={390} height={844} unoptimized alt={alt} />
          <span>{label} <V8Icon name="arrow" className="v8-flip" size={15} /></span>
        </button>
      )}
    </div>
    <dialog className="mas-viewer" ref={dialog} aria-label={title} onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={e => {
        if (d.panel || (e.target instanceof HTMLElement && e.target.matches('input,select'))) return;
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        move(e.key === (ar ? 'ArrowLeft' : 'ArrowRight') ? 1 : -1);
      }}
      onTouchStart={e => {
        const t = e.touches[0];
        touch.current = !d.panel && e.touches.length === 1 ? {x:t.clientX, y:t.clientY} : null;
      }}
      onTouchEnd={e => {
        const start = touch.current;
        touch.current = null;
        if (!start || e.touches.length) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move((dx > 0) === ar ? 1 : -1);
      }}>
      <button className="mas-close" type="button" aria-label={ar ? 'إغلاق' : 'Close'} onClick={() => dialog.current?.close()}>
        <V8Icon name="close" />
      </button>
      {expanded && <>
        <Phone d={d}/>
        <div className="mas-controls">
          <button type="button" aria-label={ar ? 'الشاشة السابقة' : 'Previous screen'} onClick={() => move(-1)}>
            <V8Icon name="arrow" className="v8-back-icon" />
          </button>
          <span aria-live="polite" aria-atomic="true">
            {current[locale][0]}
            <small><bdi dir="ltr">{index + 1} / {count}</bdi></small>
          </span>
          <button type="button" aria-label={ar ? 'الشاشة التالية' : 'Next screen'} onClick={() => move(1)}>
            <V8Icon name="arrow" className="v8-flip" />
          </button>
        </div>
      </>}
    </dialog>
  </section>;
}
