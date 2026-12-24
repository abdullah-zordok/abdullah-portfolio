'use client';

import { useId, useRef } from 'react';
import type { Locale } from '@/data/portfolio-v8';
import { V8Icon } from './art';

export function ConsultationNotice({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const description = useId();
  return <>
    <button type="button" className="session-trigger" aria-haspopup="dialog"
      onClick={() => dialog.current?.showModal()}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
      </svg>
      {ar ? 'الحجز قريبًا' : 'Booking coming soon'}
    </button>
    <dialog className="session-notice" ref={dialog} aria-labelledby={title} aria-describedby={description}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <button type="button" className="session-close" aria-label={ar ? 'إغلاق' : 'Close'}
          onClick={() => dialog.current?.close()}><V8Icon name="close" /></button>
        <bdi dir="ltr">1:1</bdi>
        <h2 id={title}>{ar ? 'قريبًا' : 'Coming soon'}</h2>
        <p id={description}>{ar ? 'حجز الجلسات الفردية لسه ما فتحش. أول ما المواعيد تتاح، هتلاقيها هنا.' : 'Booking for one-to-one consultations isn’t open yet. Available times will appear here.'}</p>
        <form method="dialog"><button className="v8-btn v8-btn--primary">{ar ? 'تمام' : 'Got it'}</button></form>
      </div>
    </dialog>
  </>;
}
