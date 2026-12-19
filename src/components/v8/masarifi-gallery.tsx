'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { Locale } from '@/data/portfolio-v8';
import { V8Icon } from './art';

export const screens = [
  { id: 'home', ar: ['الرئيسية', 'الرصيد ومصروفات اليوم واختصارات التسجيل والتقارير'], en: ['Home', 'Balance, daily expenses and shortcuts to voice and reports'] },
  { id: 'chat', ar: ['شات الـ AI', 'إجابة المساعد عن مصروفات ديسمبر بإجمالي 6,701.24 ريال، ورسم بياني ورابط التقرير'], en: ['AI chat', 'The assistant shows SAR 6,701.24 in December expenses, a chart and a link to the report'] },
  { id: 'voice', ar: ['التسجيل الصوتي', 'تسجيل تجريبي لمصروف قهوة بقيمة 18 ريال مع النص وزر المراجعة'], en: ['Voice recording', 'Sample voice entry for an SAR 18 coffee, with a transcript and a review button'] },
  { id: 'analytics', ar: ['التحليلات', 'تغيّر صافي الثروة والتدفق المالي خلال الشهر'], en: ['Analytics', 'Net worth and cash flow over the month'] },
  { id: 'cycle', ar: ['دورة الراتب', 'المبلغ المتاح حتى الراتب القادم وحدّ الصرف اليومي'], en: ['Salary cycle', 'Available balance until payday and daily spending limit'] },
  { id: 'transactions', ar: ['المعاملات', 'الدخل والمصروف وسجل المعاملات حسب اليوم'], en: ['Transactions', 'Income, expenses and transactions grouped by date'] },
  { id: 'saving', ar: ['هدف الادخار', 'التقدم نحو هدف صندوق الطوارئ وإضافة مبلغ للمدخرات'], en: ['Savings goal', 'Progress towards an emergency fund and quick contributions'] },
  { id: 'card', ar: ['بطاقة الائتمان', 'حد البطاقة والرصيد المستخدم وخيارات السداد'], en: ['Credit card', 'Credit limit, current balance and repayment options'] },
  { id: 'purchase', ar: ['أقدر أتحمّل؟', 'حساب تأثير شراء سماعات على المبلغ المتاح يوميًا'], en: ['Can I afford it?', 'How buying headphones would affect the daily spending limit'] },
  { id: 'installments', ar: ['جدول الأقساط', 'المبلغ المتبقي من قسط السيارة ومواعيد الدفعات'], en: ['Installments', 'Outstanding car balance and monthly installment schedule'] },
] as const;

export function MasarifiGallery({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{x:number; y:number} | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const count = screens.length;
  const current = screens[index ?? 0];
  const title = ar ? 'من داخل مصاريفي' : 'Inside Masarifi';
  const file = (id: string) => `/work/masarifi/screens/${id}-${locale}`;

  function open(i: number, trigger: HTMLButtonElement) {
    // WebKit does not focus clicked buttons before the dialog records its opener.
    trigger.focus({ preventScroll: true });
    setIndex(i);
    dialog.current?.showModal();
  }

  function move(delta: number) {
    setIndex(i => i === null ? null : (i + count + delta) % count);
  }

  return <section className="mas-gallery" data-place="gallery" aria-labelledby="mas-gallery-heading">
    <div className="mas-gallery-heading">
      <div>
        <h2 id="mas-gallery-heading">{title}</h2>
        <p>{ar ? '١٠ شاشات بتصميمات مقترحة وبيانات تجريبية' : '10 screens featuring design concepts and sample data'}</p>
      </div>
      <button type="button" aria-haspopup="dialog" onClick={e => open(0, e.currentTarget)}>
        <V8Icon name="image" size={19} />{ar ? 'عرض الكل' : 'View all 10'}
      </button>
    </div>
    <div className="mas-screens">
      {screens.map(({id, [locale]: [label, alt]}, i) =>
        <button className="mas-cover" type="button" key={id} aria-haspopup="dialog"
          onClick={e => open(i, e.currentTarget)} aria-label={(ar ? 'تكبير شاشة ' : 'Enlarge screen · ') + label}>
          <Image src={file(id) + '-sm.webp'} width={390} height={844} unoptimized alt={alt} />
          <span>{label} <V8Icon name="zoom" size={15} /></span>
        </button>
      )}
    </div>
    <dialog className="mas-viewer" ref={dialog} aria-label={title} onClose={() => setIndex(null)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        move(e.key === (ar ? 'ArrowLeft' : 'ArrowRight') ? 1 : -1);
      }}
      onTouchStart={e => {
        const t = e.touches[0];
        touch.current = e.touches.length === 1 ? {x:t.clientX, y:t.clientY} : null;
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
      {index !== null && <>
        <Image key={current.id} src={file(current.id) + '.webp'} unoptimized loading="eager"
          width={780} height={1688} alt={current[locale][1]} />
        <div className="mas-controls">
          <button type="button" aria-label={ar ? 'الصورة السابقة' : 'Previous image'} onClick={() => move(-1)}>
            <V8Icon name="arrow" className="v8-back-icon" />
          </button>
          <span aria-live="polite" aria-atomic="true">
            {current[locale][0]}
            <small><bdi dir="ltr">{index + 1} / {count}</bdi></small>
          </span>
          <button type="button" aria-label={ar ? 'الصورة التالية' : 'Next image'} onClick={() => move(1)}>
            <V8Icon name="arrow" className="v8-flip" />
          </button>
        </div>
      </>}
    </dialog>
  </section>;
}
