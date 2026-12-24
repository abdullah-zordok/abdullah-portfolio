import { SectionReveals } from '@/components/motion/section-reveals';
import { v8Base, v8Copy, type Locale } from '@/data/portfolio-v8';
import { MarkedTitle, V8Icon } from './art';
import { ContactSection } from './contact';
import { V8Header } from './header';
import { V8Footer } from './parts';
import { Sketch } from './sketch';
import { ServiceInquiry, ServiceInvitation, ServiceRequest } from './service-invitation';
import { ConsultationNotice } from './consultation-notice';
import { OfferArt } from './offer-art';
import './services.css';

import { offers, servicePath } from '@/data/services';
import { SearchGraph } from './search-graph';


export function Services({locale, full=false}:{locale:Locale; full?:boolean}) {
  const ar=locale==='ar';
  const t=v8Copy[locale];
  const url=ar?'/ar/services':'/services';
  const Title=full?'h1':'h2';
  return <section id="services" className={'v8-wrap v8-section '+(full?'offer-details':'offer-summary')} aria-labelledby="services-title">
    <div className="v8-sec-head">
      <span className="v8-eyebrow"><i />{t.servicesEyebrow}</span>
      <Title id="services-title"><MarkedTitle parts={full
        ? ar ? ['خدمات البرمجة والأتمتة و', 'تحسين الظهور', ''] : ['Development, automation & ', 'AI search', '']
        : ar?['استشارة ولا ', 'تنفيذ', '؟']:['Advice or ', 'development', '?']}/></Title>
      {full && <p>{ar?'اختار الخدمة الأقرب لاحتياجك وشوف إيه اللي ممكن نعمله سوا. الجلسات الفردية هتكون متاحة قريبًا.':'Choose a service to see what’s included. One-to-one consultations are coming soon.'}</p>}
    </div>
    {full && <nav className="offer-links" aria-label={t.servicesEyebrow}>
      {offers.map(o=><a key={o.id} href={'#'+o.id}>{o[locale].link} ↓</a>)}
    </nav>}
    <div className="offer-list">
      {offers.map(o=>{
        const copy=o[locale];
        const Heading=full?'h2':'h3';
        return <article key={o.id} id={full?o.id:undefined} data-place={'service-'+o.id}
          className={'offer offer-'+o.id} data-reveal={full?undefined:true}>
          {full && o.id==='web' && <span id="apps" className="offer-alias"/>}
          <Sketch/>
          <OfferArt kind={o.id} priority={full} />
          <div className="offer-copy">
            {full && <span className="offer-type">{copy.name}</span>}
            <Heading>{full?copy.title:copy.name}</Heading>
            <p>{full?copy.intro:copy.summary}</p>
            {full && <>
              <ul>{copy.points.map(point=><li key={point}>{point}</li>)}</ul>
            </>}
            {!('action' in copy) ? <ConsultationNotice locale={locale}/> : full
              ? <div className="offer-actions"><ServiceRequest title={copy.action} note={copy.prompt}/>
                  <a href={(ar?'/ar':'')+servicePath(o.id)}>{copy.link} · {ar?'مثال وأسئلة':'Example & FAQs'} <V8Icon name="arrow" className="v8-flip" /></a>
                </div>
              : <a className="offer-link" href={(ar?'/ar':'')+servicePath(o.id)}>
              {o.id==='automation'?(ar?'ربط المتجر بـ n8n':'Explore n8n integrations'):(ar?'تفاصيل ':'Explore ')+copy.link} <V8Icon name="arrow" className="v8-flip"/>
            </a>}
          </div>
        </article>;
      })}
    </div>
    {full && <nav className="offer-resources">
      <a href={url+'/consultation'}>{ar?'إيه اللي نجهّزه قبل الجلسة؟':'Preparing for a consultation'}</a>
      <a href={(ar?'/ar':'')+'/insights'}>{ar?'أدلة عملية':'Practical guides'}</a>
      <a href={(ar?'/ar':'')+'/about'}>{ar?'عن عبدالله':'About Abdullah'}</a>
    </nav>}
    {!full && <div className="offer-all"><a className="v8-btn v8-btn--secondary" href={url}>
      {ar?'كل الخدمات':'All services'} <V8Icon name="arrow" className="v8-flip"/>
    </a></div>}
    {!full && <nav className="offer-resources">
      <a href={(ar?'/ar':'')+'/insights/first-n8n-workflow'}>{ar?'قوالب n8n مجانية':'Free n8n templates'}</a>
      <a href={(ar?'/ar':'')+'/insights'}>{ar?'أدلة عملية':'Practical guides'}</a>
      <a href={(ar?'/ar':'')+'/about'}>{ar?'عن عبدالله':'About Abdullah'}</a>
    </nav>}
  </section>;
}

export function ServicesPage({locale}:{locale:Locale}){
  const ar=locale==='ar';
  return <div className="v8" lang={locale} dir={ar?'rtl':'ltr'} id="top">
    <V8Header locale={locale} prefix={v8Base[locale]} switchHref={ar?'/services':'/ar/services'} active="services" localContact/>
    <main id="main" className="v8-archive">
      <SearchGraph locale={locale} path="/services" title={ar?'الخدمات':'Services'}/>
      <div className="v8-wrap"><a className="v8-back" href={v8Base[locale]+'#services'}><V8Icon name="arrow" className="v8-back-icon"/>{v8Copy[locale].home}</a></div>
      <ServiceInquiry>
        <Services locale={locale} full/>
        <ContactSection locale={locale} intro={<ServiceInvitation locale={locale} />}/>
      </ServiceInquiry>
      <SectionReveals/>
    </main><V8Footer locale={locale}/>
  </div>;
}
