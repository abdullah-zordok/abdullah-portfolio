import { notFound } from 'next/navigation';
import type { Locale } from '@/data/portfolio-v8';
import { v8Base } from '@/data/portfolio-v8';
import { identities, professionalProfiles } from '@/data/profile';
import { answers } from '@/data/answers';
import { decisions, serviceBriefs } from '@/data/decisions';
import { calculatorTitle, checks } from '@/data/guide-checks';
import { GuideCheck } from './guide-check';
import { Estimate } from './estimate';
import { Downloads } from './n8n-downloads';
import { guides, guidePath, type Guide } from '@/data/guides';
import { offers, servicePath, type Offer } from '@/data/services';
import { searchMetadata } from '@/lib/page-metadata';
import { ConsultationNotice } from './consultation-notice';
import { WhatsAppLink } from './contact';
import { V8Header } from './header';
import { V8Footer } from './parts';
import { OfferArt } from './offer-art';
import { SearchGraph } from './search-graph';
import './services.css';
import './reader.css';

type Entry = { title:string; summary:string; service?:Offer; guide?:Guide };
function entry(locale: Locale, path: string): Entry {
  const ar = locale === 'ar';
  if (path === '/about') return {
    title:identities[locale].footerName,
    summary:ar
      ? 'عبدالله زردق (Abdullah Zordok)، مهندس برمجيات. بطوّر مواقع وتطبيقات بمساعد ذكي، وببني أنظمة CRM وبربط المتاجر بأدوات العمل باستخدام n8n. براجع كمان ظهور المواقع في Google وإجابات الذكاء الاصطناعي.'
      : 'Abdullah Zordok (عبدالله زردق) is a software engineer building AI web apps, custom CRM systems and n8n integrations. He also reviews visibility in Google and AI search.',
  };
  if (path === '/insights') return {
    title:ar?'أدلة الأتمتة وCRM والذكاء الاصطناعي للشركات':'Business guides to n8n, CRM and AI search',
    summary:ar?'حمّل قوالب n8n، واحسب وقت الأتمتة وتكلفة الموقع، واختبر نظام العملاء ومساعد الحجز. هتلاقي كمان حاسبة لقياس ترشيح شركتك في إجابات الذكاء الاصطناعي.':'Download n8n templates, estimate time savings and website costs, test your CRM and booking assistant, and measure how often AI answers recommend your business.',
  };
  const service = offers.find(o=>servicePath(o.id) === path);
  if (service) return {
    service, title:answers[service.id][locale].title,
    summary:service.id === 'consultation' ? (ar?'الحجز قريبًا. ':'Booking coming soon. ') + service[locale].summary : serviceBriefs[service.id][locale],
  };
  const guide = guides.find(g=>guidePath(g) === path);
  if (guide) return { guide, ...guide[locale] };
  notFound();
}

export function readerMetadata(locale: Locale, path: string) {
  const {title,summary,guide} = entry(locale,path);
  const name = identities[locale];
  const ar=locale==='ar';
  const suffix = path === '/about' ? (ar?'مهندس برمجيات ومتخصص في أتمتة n8n':'Software Engineer & n8n Developer') : name.footerName;
  const heading=guide ? {
    automation:ar?'قوالب n8n مجانية لأتمتة طلبات المتجر وربط CRM':'Free n8n templates for store orders and CRM routing',
    systems:ar?'نظام CRM مخصّص أم ربط الأدوات الحالية؟':'Custom CRM or workflow automation?',
    web:ar?'اختبار مساعد الحجز الذكي وحساب تكلفة الموقع':'AI booking assistant checklist and website cost calculator',
    search:ar?'حاسبة ظهور شركتك في إجابات الذكاء الاصطناعي':'AI search visibility and recommendation calculator',
  }[guide.topic]:title;
  return searchMetadata(locale,path,heading+' | '+suffix,summary);
}

export function Reader({locale,path}:{locale:Locale;path:string}) {
  const ar = locale==='ar';
  const base = ar?'/ar':'';
  const {service,guide,title,summary} = entry(locale,path);
  const about = path==='/about';
  const person = identities[locale];
  const topic = service?.id ?? guide?.topic;
  const detail = service && answers[service.id][locale];
  const copy = service?.[locale];
  const related = guides.find(g=>g.topic===topic);
  const checkTitle = related && (related.topic==='search' ? calculatorTitle[locale] : checks[related.topic][locale].title);
  const decision = topic && topic !== 'consultation' ? decisions[topic][locale] : null;
  const consult = topic==='consultation';
  const compare = topic && guides.find(g=>g.topic===({
    automation:'systems',systems:'automation',consultation:'automation',web:'search',search:'web',
  } as const)[topic]);
  const services = ar?'الخدمات':'Services';
  const insights = ar?'أدلة عملية':'Practical guides';
  const back = ar?'الرئيسية':'Home';
  return <div id="top" className="v8" lang={locale} dir={ar?'rtl':'ltr'}>
    <V8Header locale={locale} prefix={v8Base[locale]} switchHref={(ar?'':'/ar')+path}/>
    <main id="main" className="reader v8-wrap">
      <SearchGraph locale={locale} path={path} title={title} service={service} guide={guide} summary={summary}/>
      <nav className="reader-nav" aria-label={ar?'مسار الصفحة':'Breadcrumb'}>
        <a href={v8Base[locale]}>{back}</a>
        {service && <a href={base+'/services'}>{services}</a>}
        {guide && <a href={base+'/insights'}>{insights}</a>}
        <span aria-current="page">{copy?.link ?? (guide ? title : about ? person.footerName : insights)}</span>
      </nav>
      <article>
        <header className={topic ? 'reader-top offer offer-'+topic : 'reader-intro'}>
          <div>
            <div className="reader-label">{about ? person.role : <a rel={guide?'author':undefined} href={base+'/about'}>{person.footerName} · {person.role}</a>}</div>
            <h1>{title}</h1>
            <p>{summary}</p>
            {guide && <nav className="reader-profiles">
              {topic==='automation' && <a href="#templates">{ar?'تحميل قوالب n8n':'Download n8n templates'} ↓</a>}
              {(topic==='automation'||topic==='web') && <a href="#estimate">{topic==='automation'?(ar?'احسب الوقت':'Estimate time'):(ar?'احسب التكلفة':'Estimate cost')} ↓</a>}
              <a href="#check">{checkTitle} ↓</a>
            </nav>}
            {consult ? <ConsultationNotice locale={locale}/> : (service || about) && <WhatsAppLink locale={locale} topic={copy?.name}/>}
          </div>
          {topic && <OfferArt kind={topic} priority/>}
        </header>
        {detail && copy && <div className="reader-body">
          {decision && <section id="fit">
            <h2>{decision.question}</h2>
            <p>{decision.answer}</p>
            <p>{decision.alternative}</p>
            {related && topic==='automation' && <a className="reader-next" href={base+guidePath(related)+'#templates'}>{ar?'جرّب قالب ربط الطلبات وقالب توزيع الاستفسارات في n8n':'Try the n8n order and lead routing templates'} {ar?'←':'→'}</a>}
            {related && <a href={base+guidePath(related)+'#worksheet'}>{decision.worksheet} {ar?'←':'→'}</a>}
          </section>}
          <section>
            <h2>{consult ? ar?'هنراجع إيه سوا؟':'What will we review?' : ar?'الخدمة بتشمل إيه؟':'What’s included?'}</h2>
            <p>{copy.intro}</p>
            <ul>{copy.points.map(point=><li key={point}>{point}</li>)}</ul>
          </section>
          <aside id="example"><h2>{ar?'مثال توضيحي':'Illustrative example'}</h2><p>{detail.example}</p>
            {decision && <p><strong>{ar?'اختبار قبل التسليم. ':'Before handover. '}</strong>{decision.test}</p>}
            {related && <a className="reader-next" href={base+guidePath(related)+'#check'}>{checkTitle} {ar?'←':'→'}</a>}
          </aside>
          <section id="questions"><h2>{ar?'أسئلة شائعة':'Common questions'}</h2>
            {detail.questions.map(([question,answer],i)=><details id={'question-'+(i+1)} key={question} open={i===0}>
              <summary>{question}</summary><p>{answer}</p>
            </details>)}
          </section>
          {related && <a className="reader-next" href={base+guidePath(related)}>{related[locale].title} {ar?'←':'→'}</a>}
          {(topic==='automation'||topic==='web'||topic==='systems') && <section>
            <h2>{ar?'خدمات مرتبطة ممكن تحتاجها':'Related development and automation services'}</h2>
            <ul>
              {offers.filter(o=>(o.id==='automation'||o.id==='web'||o.id==='systems')&&o.id!==topic).map(o=>
                <li key={o.id}><a href={base+servicePath(o.id)}>{answers[o.id][locale].title}</a>
                  <p>{o[locale].summary}</p></li>)}
            </ul>
          </section>}
          {'prompt' in copy && <section><h2>{copy.action}</h2><p>{copy.prompt}</p><WhatsAppLink locale={locale} topic={copy.name}/></section>}
        </div>}
        {guide && <div className="reader-body">
          {topic==='automation' && <Downloads locale={locale}/>}
          {(topic==='automation'||topic==='web') && <Estimate key={topic+locale} locale={locale} automation={topic==='automation'}/>}
          {decision && <section id="worksheet" className="reader-sheet">
            <h2>{decision.worksheet}</h2>
            <p>{ar?'مثال للتجربة ببيانات افتراضية. تقدر تنزّل الجدول وتعدّله حسب شغلك.':'An example with sample data. Download the table and adapt it to your own workflow.'}</p>
            <div role="region" aria-label={decision.worksheet} tabIndex={0}>
              <table>
                <thead><tr>{decision.columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
                <tbody>{decision.rows.map((row,i)=><tr key={i}>{row.map((value,j)=>
                  <td key={j}><bdi>{value}</bdi></td>)}</tr>)}</tbody>
              </table>
            </div>
            <p>{decision.takeaway}</p>
            <a download={guide.slug+'-'+locale+'.csv'} href={'data:text/csv;charset=utf-8,'+encodeURIComponent(
              '\uFEFF'+[decision.columns,...decision.rows].map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n')
            )}>{ar?'تنزيل الجدول':'Download table'} (CSV) ↓</a>
          </section>}
          <GuideCheck key={locale+guide.slug} topic={guide.topic} locale={locale}/>
          {guide[locale].steps.map(([heading,body],i)=><section key={heading}>
            <h2><bdi>{i+1}. </bdi>{heading}</h2><p>{body}</p>
          </section>)}
          {topic==='search' && <aside>
            <h2>{ar?'مصادر للمتابعة':'Further reading'}</h2>
            <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">Google Search Central</a>
            {' · '}<a href="https://developers.openai.com/api/docs/bots/">OpenAI Search</a>
            {' · '}<a href="https://docs.perplexity.ai/docs/resources/perplexity-crawlers">Perplexity</a>
          </aside>}
          <section>
            <h2>{ar?'محتاج مساعدة في التنفيذ؟':'Need help with implementation?'}</h2>
            <p>{serviceBriefs[guide.topic][locale]}</p>
            <a className="reader-next" href={base+servicePath(guide.topic)}>{answers[guide.topic][locale].title} {ar?'←':'→'}</a>
            <WhatsAppLink locale={locale} topic={answers[guide.topic][locale].title}/>
          </section>
          <a className="reader-next" href={base+'/about'} rel="author">{ar?'عن الكاتب':'About the author'} · {person.footerName}</a>
        </div>}
        {about && <div className="reader-body">
          <section><h2>{ar?'إزاي نحدّد البداية؟':'Where do we start?'}</h2>
          <p>{ar?'احكيلي عن خطوة واحدة بتعطّل فريقك. لو المشكلة في نقل البيانات بين أدوات موجودة، هنراجع إمكانية ربطها. ولو العميل محتاج يطلب أو يتابع بنفسه، نرسم رحلة الطلب قبل اختيار الموقع أو التطبيق.':'Tell me about one step that slows your team down. For repeated data entry we can explore integration. If customers need to place or track orders themselves, we can map that journey before choosing a website or app.'}</p>
          </section>
          <section>
            <h2>{ar?'حساباتي المهنية':'Professional profiles'}</h2>
            <nav className="reader-profiles" aria-label={ar?'حساباتي المهنية':'Professional profiles'}>
              {professionalProfiles.map(({name,url})=>
                <a key={name} dir="ltr" href={url} rel="me noopener noreferrer" target="_blank">
                  {name} · {identities.en.footerName} <span aria-hidden="true">↗</span>
                </a>)}
            </nav>
          </section>
          <h2>{services}</h2>
          {offers.map(o=><a key={o.id} className="reader-next" href={base+servicePath(o.id)}>{o[locale].name}{o.id==='consultation' && (ar?' · قريبًا':' · Coming soon')}</a>)}
          <section>
            <h2>{ar?'أدوات كتبتها عشان تجرّب بنفسك':'Tools I built for testing your workflow'}</h2>
            {guides.map(g=><a key={g.slug} className="reader-next" href={base+guidePath(g)+'#check'}>
              {g.topic==='search'?calculatorTitle[locale]:checks[g.topic][locale].title}
            </a>)}
          </section>
        </div>}
        {path==='/insights' && <div className="reader-grid">{guides.map(g=>
          <a key={g.slug} className={'offer offer-'+g.topic} href={base+guidePath(g)}>
            <OfferArt kind={g.topic}/><h2>{g[locale].title}</h2><p>{g[locale].summary}</p>
            <span>{ar?'اقرأ الدليل ←':'Read guide →'}</span>
          </a>)}</div>}
        {compare && <nav className="reader-body" aria-label={ar?'دليل مرتبط':'Related guide'}>
          <a className="reader-next" href={base+guidePath(compare)}>
            {ar?'اقرأ كمان':'Related guide'} · {compare[locale].title} {ar?'←':'→'}
          </a>
        </nav>}
      </article>
      <nav className="offer-resources">
        <a href={base+'/services'}>{services}</a>
        {path!=='/insights' && <a href={base+'/insights'}>{insights}</a>}
        {!about && <a href={base+'/about'}>{ar?'عن عبدالله':'About Abdullah'}</a>}
      </nav>
    </main>
    <V8Footer locale={locale}/>
  </div>;
}
