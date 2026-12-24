import { v8Copy, type Locale, type WorkProject } from '@/data/portfolio-v8';
import { contactEmail, contactPhone, instagram, linkedIn, showSection, whatsappUrl } from '@/data/profile';
import { projectContacts } from '@/data/work';
import { Scribble, Strokes } from './art';
import { ContactLink } from './parts';
import './contact.css';
import { Sketch } from './sketch';

export function WhatsAppLink({ locale, compact = false, topic }: { locale: Locale; compact?: boolean; topic?: string }) {
  const label = locale === 'ar' ? 'تواصل على واتساب' : 'Contact me on WhatsApp';
  const message = locale === 'ar' ? 'أهلًا عبدالله، حابب أسأل عن ' : 'Hi Abdullah, I’d like to discuss ';
  return <a className={`v8-btn v8-btn--${compact ? 'secondary' : 'primary'}`}
    href={topic ? whatsappUrl + '?text=' + encodeURIComponent(message + topic) : whatsappUrl}
    target="_blank" rel="noopener noreferrer" data-metric="contact"
    aria-label={label}>
    {compact ? v8Copy[locale].contact : label}
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"
        d="M3.5 17.1a9.7 9.7 0 1 1 3.6 3.4L2 22z" />
      <path d="M8.1 6.8c.3-.3.6-.3 1-.3.4 0 .6.1.8.6l1 2.4c.1.3.1.5-.1.8l-.9 1c-.1.2-.1.3 0 .5a8 8 0 0 0 3.8 3.2c.2.1.4.1.6-.1l1.1-1.4c.2-.2.4-.3.7-.1l2.2 1.1c.3.1.4.3.4.5 0 .7-.3 1.6-.9 2-1 .7-2 .9-3.5.4-2.9-1-5-2.8-6.7-5.6-1-1.7-1-3.6.5-5Z" />
    </svg>
  </a>;
}

export function ContactSection({ locale, project, intro }: { locale: Locale; project?: WorkProject; intro?: React.ReactNode }) {
  if (!showSection('contact')) return null;
  const t = v8Copy[locale];
  const rtl = locale === 'ar';
  const invitation = project && projectContacts[project.id];

  return <section id="contact" className={`v8-section v8-section--cta${project ? '' : ' v8-wrap'}`} aria-labelledby="contact-title">
    <div className="v8-cta" data-reveal>
      {intro ?? <div>
        <h2 id="contact-title">
          <span className="v8-last">{invitation?.title[locale] ?? t.ctaTitle}<Scribble flip={rtl} /></span>
        </h2>
        <p>{invitation?.note[locale] ?? t.ctaNote}</p>
      </div>}
      <svg aria-hidden="true" className="note-arrow" viewBox="0 0 190 70" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 46 C42 67 103 55 94 25 C86 1 49 47 111 45 Q157 44 182 12 M163 14 L183 10 180 29"/>
      </svg>
      <div className="contact-methods">
        {!project && <WhatsAppLink locale={locale} />}
        <a className={project ? 'v8-btn v8-btn--secondary' : undefined} data-metric="contact" href={linkedIn} target="_blank" rel="noopener noreferrer">
          <span>{t.ctaLinkedIn}&nbsp;<span aria-hidden="true">{rtl ? '↖' : '↗'}</span></span>
        </a>
        {contactEmail && <ContactLink locale={locale} project={project?.name[locale]} label={t.ctaEmail}/>}
        {/^\+?\d{7,15}$/.test(contactPhone.replace(/[ ()-]/g,'')) &&
          <a data-metric="contact" href={'tel:'+contactPhone.replace(/[ ()-]/g,'')}>{rtl?'اتصل بي':'Call me'} <bdi dir="ltr">{contactPhone}</bdi></a>}
        {/^https:\/\/(www\.)?instagram\.com\/[\w.]+\/?$/i.test(instagram) &&
          <a data-metric="contact" href={instagram} target="_blank" rel="noopener noreferrer">Instagram {rtl?'↖':'↗'}</a>}
      </div>
      <Strokes variant="pair" className="v8-cta-strokes" />
      <Sketch />
    </div>
  </section>;
}
