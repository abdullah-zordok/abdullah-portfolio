import type { Locale } from '@/data/portfolio-v8';
import { whatsappUrl } from '@/data/profile';

/** Booking happens in the WhatsApp chat until a calendar is connected. No dead end on the biggest service card. */
export function ConsultationNotice({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const message = ar ? 'أهلًا عبدالله، حابب أحجز جلسة استشارية.' : 'Hi Abdullah, I’d like to book a consultation.';
  return <a className="session-trigger" data-metric="contact" target="_blank" rel="noopener noreferrer"
    href={whatsappUrl + '?text=' + encodeURIComponent(message)}>
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
    </svg>
    {ar ? 'احجز جلسة بالواتساب' : 'Book a session on WhatsApp'}
  </a>;
}
