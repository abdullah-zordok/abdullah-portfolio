'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { type Locale } from '@/data/portfolio-v8';
import { Scribble } from './art';

type Invitation = { title: string; note: string };
const Inquiry = createContext<{
  selected?: Invitation;
  select: (invitation: Invitation) => void;
} | null>(null);

export function ServiceInquiry({ children }: { children: ReactNode }) {
  const [selected, select] = useState<Invitation>();
  return <Inquiry.Provider value={{ selected, select }}>{children}</Inquiry.Provider>;
}

export function ServiceRequest({ title, note }: Invitation) {
  const inquiry = useContext(Inquiry);
  return <a className="service-request v8-btn v8-btn--primary" href="#contact"
    onClick={() => inquiry?.select({ title, note })}>{title} ↓</a>;
}

export function ServiceInvitation({ locale }: { locale: Locale }) {
  const invitation = useContext(Inquiry)?.selected;
  const ar = locale === 'ar';
  return <div>
    <h2 id="contact-title">
      <span className="v8-last">{invitation?.title ?? (ar?'محتار تختار إيه؟':'Unsure which service fits?')}<Scribble flip={locale === 'ar'} /></span>
    </h2>
    <p>{invitation?.note ?? (ar?'ابعتلي وصف بسيط لطريقة شغلك وإيه اللي محتاج يتغيّر، ونحدّد أنسب بداية.':'Tell me how you work and what you want to change. We’ll figure out where to start.')}</p>
  </div>;
}
