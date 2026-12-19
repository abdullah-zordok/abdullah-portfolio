import { WorkSection } from './work-section';
import { SectionReveals } from '@/components/motion/section-reveals';
import { v8Base, v8Copy, v8WorkHref, type Locale } from '@/data/portfolio-v8';
import { contactEmail, identities, linkedIn, showSection } from '@/data/profile';
import { FeedbackArt, MarkedTitle, PortraitArrow, ServiceArt, Scribble, Strokes, V8Icon } from './art';
import { V8Header } from './header';
import { ContactLink, Portrait, V8Footer } from './parts';
import { Sketch } from './sketch';

export function V8Home({ locale }: { locale: Locale }) {
  const t = v8Copy[locale];
  const identity = identities[locale];
  const rtl = locale === 'ar';
  return <div className="v8 v8-home" lang={locale} dir={rtl ? 'rtl' : 'ltr'} id="top">
    <V8Header locale={locale} prefix="" switchHref={v8Base[rtl ? 'en' : 'ar']} />
    <main id="main">
      <section className="v8-hero-band">
        <div className="v8-wrap v8-hero">
          <div className="v8-hero-copy" data-place="intro">
            <p className="v8-role">
              <span className="v8-dot" />
              <span><bdi>{identity.role}</bdi> · {identity.experience}</span>
            </p>
            <h1 className="v8-name">{identity.first}{rtl ? ' ' : <br />}<span className="v8-last">{identity.last}<Scribble flip={rtl} /></span></h1>
            <p className="v8-bio">{identity.bio.map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</p>
            <div className="v8-actions">
              <a className="v8-btn v8-btn--primary" href="#work">{t.viewWork}<V8Icon name="arrow" className="v8-flip" /></a>
              {showSection('contact') && <a className="v8-btn v8-btn--secondary" href="#contact">{t.contact}<V8Icon name="mail" /></a>}
            </div>
            <div className="v8-links v8-experience">
              <span>{rtl ? 'سنة و٧ شهور في' : '1 yr 7 mos at'} <bdi>FoxMind Tech</bdi></span>
              <a href={linkedIn} rel="noopener noreferrer" target="_blank" dir="ltr">LinkedIn ↗</a>
            </div>
            <PortraitArrow />
          </div>
          <Portrait locale={locale} />
        </div>
      </section>

      <WorkSection locale={locale} />

      {showSection('feedback') && <section id="feedback" className="v8-wrap v8-section" aria-labelledby="feedback-title">
        <div className="v8-sec-head" data-reveal>
          <div className="v8-section-meta">
            <span className="v8-eyebrow"><i />{t.feedbackEyebrow}</span>
            <span className="v8-note">{t.feedbackNote}</span>
          </div>
          <h2 id="feedback-title"><MarkedTitle parts={t.feedbackTitle} /></h2>
        </div>
        <ul className="v8-feedback">
          {t.feedback.map(item => <li key={item.kind} data-place={'feedback-' + item.kind} className="v8-fb" data-reveal>
            <Sketch />
            <div className="v8-fb-media"><span className="v8-fb-kind">{item.tag}</span><FeedbackArt kind={item.kind} /></div>
            <div className="v8-fb-text"><p className="v8-fb-title">{item.title}</p><p className="v8-fb-note">{item.note}</p></div>
          </li>)}
        </ul>
      </section>}

      {showSection('services') && <section id="services" className="v8-wrap v8-section" aria-labelledby="services-title">
        <div className="v8-sec-head" data-reveal>
          <div className="v8-section-meta">
            <span className="v8-eyebrow"><i />{t.servicesEyebrow}</span>
          </div>
          <h2 id="services-title"><MarkedTitle parts={t.servicesTitle} /></h2>
        </div>
        <ul className="v8-services">
          {(['window', 'code', 'flow'] as const).map((icon,i) => <li key={icon} data-place={'service-' + icon} className="v8-svc" data-reveal>
            <Sketch />
            <span className="v8-svc-icon"><ServiceArt kind={icon} /></span>
            <div><p className="v8-svc-title">
              <a data-metric="open_project" href={v8WorkHref(locale,['daar','masarifi','storepilot'][i])}>{t.services[i][0]}&nbsp;<span aria-hidden="true">{rtl?'↖':'↗'}</span></a>
            </p><p className="v8-svc-line">{t.services[i][1]}</p></div>
          </li>)}
        </ul>
      </section>}

      {showSection('contact') && <section id="contact" className="v8-wrap v8-section v8-section--cta" aria-labelledby="contact-title">
        <div className="v8-cta" data-reveal>
          <div>
            <h2 id="contact-title"><span className="v8-last">{t.ctaTitle}<Scribble flip={rtl} /></span></h2>
            <p>{t.ctaNote}</p>
          </div>
          <svg aria-hidden="true" className="note-arrow" viewBox="0 0 190 70" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 46 C42 67 103 55 94 25 C86 1 49 47 111 45 Q157 44 182 12 M163 14 L183 10 180 29"/>
            </svg>
          {contactEmail ? <ContactLink locale={locale} /> :
            <a className="v8-btn v8-btn--secondary" data-metric="contact" href={linkedIn} target="_blank" rel="noopener noreferrer">
              <span>{t.ctaLinkedIn}&nbsp;<span aria-hidden="true">{rtl ? '↖' : '↗'}</span></span>
            </a>}
            <Strokes variant="pair" className="v8-cta-strokes" />
          <Sketch />
        </div>
      </section>}
      <SectionReveals />
    </main>
    <V8Footer locale={locale} />
  </div>;
}


