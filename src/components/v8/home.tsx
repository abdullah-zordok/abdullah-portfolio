import { WorkSection } from './work-section';
import { SectionReveals } from '@/components/motion/section-reveals';
import { v8Base, v8Copy, type Locale } from '@/data/portfolio-v8';
import { identities, linkedIn, showSection } from '@/data/profile';
import { PortraitArrow, Scribble, V8Icon } from './art';
import { ContactSection, WhatsAppLink } from './contact';
import { V8Header } from './header';
import { Portrait, V8Footer } from './parts';
import { Services } from './services';
import { Reviews } from './reviews';
import { SearchGraph } from './search-graph';

export function V8Home({ locale }: { locale: Locale }) {
  const t = v8Copy[locale];
  const identity = identities[locale];
  const rtl = locale === 'ar';
  return <div className="v8 v8-home" lang={locale} dir={rtl ? 'rtl' : 'ltr'} id="top">
    <V8Header locale={locale} prefix="" switchHref={v8Base[rtl ? 'en' : 'ar']} />
    <main id="main">
      <SearchGraph locale={locale} path="" title={identity.footerName}/>
      <section className="v8-hero-band">
        <div className="v8-wrap v8-hero">
          <div className="v8-hero-copy" data-place="intro">
            <p className="v8-role">
              <span className="v8-dot" />
              <span><bdi>{identity.role}</bdi> · {identity.experience}</span>
            </p>
            <h1 className="v8-name">{identity.first}{rtl ? ' ' : <br />}<span className="v8-last">{identity.last}<Scribble flip={rtl} /></span></h1>
            <div className="v8-bio">
              <p className="v8-bio-lead">{identity.bio.lead}</p>
              <ul>{identity.bio.items.map(item => <li key={item.icon}><strong>{item.name}</strong> {item.text}</li>)}</ul>
            </div>
            <div className="v8-actions">
              <a className="v8-btn v8-btn--primary" href="#work">{t.viewWork}<V8Icon name="arrow" className="v8-flip" /></a>
              {showSection('contact') && <WhatsAppLink locale={locale} compact />}
            </div>
            <div className="v8-links v8-experience">
              <span>{rtl ? 'اشتغلت في' : 'Previously at'} <bdi>FoxMind Tech</bdi></span>
              <a href={linkedIn} rel="noopener noreferrer" target="_blank" dir="ltr">LinkedIn ↗</a>
            </div>
            <PortraitArrow />
          </div>
          <Portrait locale={locale} />
        </div>
      </section>

      <WorkSection locale={locale} />

      <Reviews locale={locale} />
      <Services locale={locale} />
      <ContactSection locale={locale} />
      <SectionReveals />
    </main>
    <V8Footer locale={locale} />
  </div>;
}
