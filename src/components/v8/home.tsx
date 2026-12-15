import { WorkSection } from './work-section';
import { SectionReveals } from '@/components/motion/section-reveals';
import { v8Base, v8Copy, type Locale } from '@/data/portfolio-v8';
import { FeedbackArt, MarkedTitle, PortraitArrow, ServiceArt, Scribble, Strokes, V8Icon } from './art';
import { V8Header } from './header';
import { LinkSlots, Portrait, V8Footer } from './parts';
import { Sketch } from './sketch';

export function V8Home({ locale }: { locale: Locale }) {
  const t = v8Copy[locale];
  const rtl = locale === 'ar';
  return <div className="v8" lang={locale} dir={rtl ? 'rtl' : 'ltr'} id="top">
    <V8Header locale={locale} prefix="" switchHref={v8Base[rtl ? 'en' : 'ar']} />
    <main id="main">
      <section className="v8-hero-band">
        <div className="v8-wrap v8-hero">
          <div className="v8-hero-copy">
            <p className="v8-role"><span className="v8-dot" />{t.role}</p>
            <h1 className="v8-name">{t.first}{rtl ? ' ' : <br />}<span className="v8-last">{t.last}<Scribble flip={rtl} /></span></h1>
            <p className="v8-bio">{t.bio.map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}</p>
            <div className="v8-actions">
              <a className="v8-btn v8-btn--primary" href="#work">{t.viewWork}<V8Icon name="arrow" className="v8-flip" /></a>
              <a className="v8-btn v8-btn--secondary" href="#contact">{t.contact}<V8Icon name="mail" /></a>
            </div>
            <div className="v8-links"><LinkSlots locale={locale} /><span className="v8-pending">{t.linksPending}</span></div>
            <PortraitArrow />
          </div>
          <Portrait locale={locale} />
        </div>
      </section>

      <WorkSection locale={locale} />

      <section id="feedback" className="v8-wrap v8-section" aria-labelledby="feedback-title">
        <div className="v8-sec-head" data-reveal>
          <div className="v8-section-meta">
            <span className="v8-eyebrow"><i />{t.feedbackEyebrow}</span>
            <span className="v8-note">{t.feedbackNote}</span>
          </div>
          <h2 id="feedback-title"><MarkedTitle parts={t.feedbackTitle} /></h2>
        </div>
        <ul className="v8-feedback">
          {t.feedback.map(item => <li key={item.kind} className="v8-fb" data-reveal>
            <Sketch />
            <div className="v8-fb-media"><span className="v8-fb-kind">{item.tag}</span><FeedbackArt kind={item.kind} /></div>
            <div className="v8-fb-text"><p className="v8-fb-title">{item.title}</p><p className="v8-fb-note">{item.note}</p></div>
          </li>)}
        </ul>
      </section>

      <section id="services" className="v8-wrap v8-section" aria-labelledby="services-title">
        <div className="v8-sec-head" data-reveal>
          <div className="v8-section-meta">
            <span className="v8-eyebrow"><i />{t.servicesEyebrow}</span>
            <span className="v8-note">{t.servicesNote}</span>
          </div>
          <h2 id="services-title"><MarkedTitle parts={t.servicesTitle} /></h2>
        </div>
        <ul className="v8-services">
          {(['window', 'code', 'flow'] as const).map(icon => <li key={icon} className="v8-svc" data-reveal>
            <Sketch />
            <span className="v8-svc-icon"><ServiceArt kind={icon} /></span>
            <div><p className="v8-svc-title">{t.service.title}</p>{t.service.lines.map(line => <p key={line} className="v8-svc-line">{line}</p>)}</div>
          </li>)}
        </ul>
      </section>

      <section id="contact" className="v8-wrap v8-section v8-section--cta" aria-labelledby="contact-title">
        <div className="v8-cta" data-reveal>
          <div>
            <h2 id="contact-title"><span className="v8-last">{t.ctaTitle}<Scribble flip={rtl} /></span></h2>
            <p>{t.ctaNote}</p>
          </div>
          <div className="v8-links"><LinkSlots locale={locale} /><span className="v8-pending">{t.pending}</span></div>
          <Strokes variant="pair" className="v8-cta-strokes" />
          <Sketch />
        </div>
      </section>
      <SectionReveals />
    </main>
    <V8Footer locale={locale} />
  </div>;
}


