import { v8Copy, type Locale, type WorkProject } from '@/data/portfolio-v8';
import { contactEmail, linkedIn, showSection } from '@/data/profile';
import { projectContacts } from '@/data/work';
import { Scribble, Strokes } from './art';
import { ContactLink } from './parts';
import { Sketch } from './sketch';

export function ContactSection({ locale, project }: { locale: Locale; project?: WorkProject }) {
  if (!showSection('contact')) return null;
  const t = v8Copy[locale];
  const rtl = locale === 'ar';
  const invitation = project && projectContacts[project.id];

  return <section id="contact" className={`v8-section v8-section--cta${project ? '' : ' v8-wrap'}`} aria-labelledby="contact-title">
    <div className="v8-cta" data-reveal>
      <div>
        <h2 id="contact-title">
          <span className="v8-last">{invitation?.title[locale] ?? t.ctaTitle}<Scribble flip={rtl} /></span>
        </h2>
        <p>{invitation?.note[locale] ?? t.ctaNote}</p>
      </div>
      <svg aria-hidden="true" className="note-arrow" viewBox="0 0 190 70" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 46 C42 67 103 55 94 25 C86 1 49 47 111 45 Q157 44 182 12 M163 14 L183 10 180 29"/>
      </svg>
      {contactEmail ? <ContactLink locale={locale} project={project?.name[locale]} label={t.ctaEmail} /> :
        <a className="v8-btn v8-btn--secondary" data-metric="contact" href={linkedIn} target="_blank" rel="noopener noreferrer">
          <span>{t.ctaLinkedIn}&nbsp;<span aria-hidden="true">{rtl ? '↖' : '↗'}</span></span>
        </a>}
      <Strokes variant="pair" className="v8-cta-strokes" />
      <Sketch />
    </div>
  </section>;
}
