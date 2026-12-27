import portrait from '@/assets/portrait/384.webp';
import { v8Base, v8Copy, workIndex, type Locale } from '@/data/portfolio-v8';
import { contactEmail, github, identities, linkedIn, showSection, whatsappUrl } from '@/data/profile';
import { projects } from '@/data/work';
import { searchMetadata } from '@/lib/page-metadata';
import { Scribble, V8Icon } from './art';
import { V8Header } from './header';
import { V8Footer } from './parts';
import { SearchGraph } from './search-graph';
import './contact-page.css';

const copy = {
  ar: {
    title: 'تواصل مع عبدالله زردق | مهندس برمجيات',
    description: 'كلّم عبدالله زردق على واتساب أو LinkedIn أو الإيميل. مهندس برمجيات ببني مواقع تكسب ثقة عملاءك وأنظمة مدعومة بالذكاء الاصطناعي توفّر وقت فريقك.',
    eyebrow: 'تواصل', heading: ['نتكلم عن ', 'مشروعك؟', ''],
    bio: 'أنا عبدالله زردق، مهندس برمجيات بخبرة أكتر من ٥ سنين في الويب والموبايل. بساعدك تبني حضور قوي على الإنترنت: موقع يليق باسمك ويكسب ثقة عملاءك، وأنظمة مدعومة بالذكاء الاصطناعي توفّر وقتك ووقت فريقك.',
    facts: (count: number) => [`${count} مشروع تقدر تجرّبه`, 'تطبيق منشور على App Store', 'سابقًا في FoxMind Tech'],
    ways: 'طرق التواصل',
    whatsapp: ['واتساب', 'أسرع طريقة. ابعت رسالة ونكمّل الكلام في الشات.', 'ابدأ محادثة'],
    email: ['الإيميل', 'لو تفضّل تكتب التفاصيل بهدوء أو ترفق ملفات.', 'ابعت إيميل'],
    linkedin: ['LinkedIn', 'للتعارف المهني ومتابعة الشغل الجديد.', 'افتح الحساب'],
    github: ['GitHub', 'كود المشاريع المفتوحة اللي على الموقع.', 'شوف الكود'],
    brief: 'عشان نبدأ بسرعة، ابعتلي',
    points: ['عايز تبني إيه، أو إيه الخطوة اللي معطّلة شغلك دلوقتي.', 'لينك موقعك أو تطبيقك الحالي لو موجود.', 'الوقت اللي عايز تطلق فيه، وميزانية تقريبية لو عندك.'],
    after: 'بعدها بقترح عليك أنسب خطوة نبدأ بيها، سواء جلسة استشارية أو تنفيذ مباشر.',
    message: 'أهلًا عبدالله، حابب أتكلم معاك عن مشروع.',
  },
  en: {
    title: 'Contact Abdullah Zordok | Software Engineer',
    description: 'Reach Abdullah Zordok on WhatsApp, LinkedIn or email. A software engineer building websites that earn customers’ trust and AI-powered systems that save your team time.',
    eyebrow: 'Contact', heading: ['Let’s talk about ', 'your project', ''],
    bio: 'I’m Abdullah Zordok, a software engineer with over five years in web and mobile. I help you build a strong online presence: a website worthy of your name that earns your customers’ trust, and AI-powered systems that save you and your team time.',
    facts: (count: number) => [`${count} projects you can try`, 'An app published on the App Store', 'Previously at FoxMind Tech'],
    ways: 'Ways to get in touch',
    whatsapp: ['WhatsApp', 'The fastest route. Send a message and we continue in the chat.', 'Start a chat'],
    email: ['Email', 'If you prefer to write the details down or attach files.', 'Send an email'],
    linkedin: ['LinkedIn', 'For professional contact and new work updates.', 'Open profile'],
    github: ['GitHub', 'Source code of the open projects on this site.', 'See the code'],
    brief: 'To start quickly, send me',
    points: ['What you want to build, or the step that slows your work today.', 'A link to your current website or app, if you have one.', 'When you want to launch, and a rough budget if you have one.'],
    after: 'I then suggest the best first step, whether a consultation or direct implementation.',
    message: 'Hi Abdullah, I’d like to talk about a project.',
  },
};

export function contactMetadata(locale: Locale) {
  return searchMetadata(locale, '/contact', copy[locale].title, copy[locale].description);
}

function WhatsAppMark() {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" d="M3.5 17.1a9.7 9.7 0 1 1 3.6 3.4L2 22z" />
    <path d="M8.1 6.8c.3-.3.6-.3 1-.3.4 0 .6.1.8.6l1 2.4c.1.3.1.5-.1.8l-.9 1c-.1.2-.1.3 0 .5a8 8 0 0 0 3.8 3.2c.2.1.4.1.6-.1l1.1-1.4c.2-.2.4-.3.7-.1l2.2 1.1c.3.1.4.3.4.5 0 .7-.3 1.6-.9 2-1 .7-2 .9-3.5.4-2.9-1-5-2.8-6.7-5.6-1-1.7-1-3.6.5-5Z" />
  </svg>;
}
function LinkedInMark() {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.5 8.6H3.4V20h3.1ZM4.95 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.6 13.1c0-3.2-1.7-4.7-4-4.7a3.5 3.5 0 0 0-3.1 1.7V8.6H10.4V20h3.1v-6c0-1.6.6-2.6 2-2.6s1.9 1 1.9 2.6v6h3.2Z" />
  </svg>;
}
function GitHubMark() {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.6 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
  </svg>;
}

export function ContactPage({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const t = copy[locale];
  const c = v8Copy[locale];
  const identity = identities[locale];
  const base = ar ? '/ar' : '';
  const whatsapp = whatsappUrl + '?text=' + encodeURIComponent(t.message);
  const ways = [
    { href: whatsapp, mark: <WhatsAppMark />, text: t.whatsapp, primary: true },
    ...(contactEmail ? [{ href: 'mailto:' + contactEmail, mark: <V8Icon name="mail" size={22} />, text: t.email, primary: false }] : []),
    { href: linkedIn, mark: <LinkedInMark />, text: t.linkedin, primary: false, me: true },
    { href: github, mark: <GitHubMark />, text: t.github, primary: false, me: true },
  ];
  return <div className="v8" lang={locale} dir={ar ? 'rtl' : 'ltr'} id="top">
    <V8Header locale={locale} prefix={v8Base[locale]} switchHref={ar ? '/contact' : '/ar/contact'} active="contact" />
    <main id="main" className="v8-archive contact-page">
      <SearchGraph locale={locale} path="/contact" title={t.eyebrow + ' · ' + identity.footerName} summary={t.bio} />
      <div className="v8-wrap"><a className="v8-back" href={v8Base[locale]}><V8Icon name="arrow" className="v8-back-icon" />{c.home}</a></div>

      <section className="v8-wrap contact-intro" aria-labelledby="contact-title">
        <div className="contact-photo" aria-hidden="true"><img src={portrait.src} width={portrait.width} height={portrait.height} alt="" decoding="async" /></div>
        <div className="contact-copy">
          <span className="v8-eyebrow"><i />{t.eyebrow}</span>
          <h1 id="contact-title">{t.heading[0]}<span className="v8-last">{t.heading[1]}<Scribble flip={ar} /></span>{t.heading[2]}</h1>
          <p className="contact-bio">{t.bio}</p>
          <ul className="contact-facts" aria-label={ar ? 'نبذة سريعة' : 'Quick facts'}>
            {t.facts(projects.length).map((fact, i) => <li key={fact}>{i === 0 && showSection('work') ? <a href={workIndex[locale]}>{fact}</a> : <bdi>{fact}</bdi>}</li>)}
          </ul>
        </div>
      </section>

      <section className="v8-wrap contact-ways" aria-label={t.ways}>
        <h2 className="contact-h2">{t.ways}</h2>
        <div className="contact-grid">
          {ways.map(({ href, mark, text: [name, note, action], primary, me }) =>
            <a key={name} className={'contact-card' + (primary ? ' contact-card--primary' : '')} href={href}
              data-metric="contact" target={href.startsWith('mailto:') ? undefined : '_blank'} rel={me ? 'me noopener noreferrer' : 'noopener noreferrer'}>
              <span className="contact-mark">{mark}</span>
              <strong><bdi>{name}</bdi></strong>
              <span className="contact-note">{note}</span>
              <span className="contact-go">{action} <span aria-hidden="true">{ar ? '↖' : '↗'}</span></span>
            </a>)}
        </div>
      </section>

      <section className="v8-wrap contact-brief" aria-labelledby="contact-brief">
        <div className="contact-brief-in">
          <h2 id="contact-brief" className="contact-h2">{t.brief}</h2>
          <ol>{t.points.map(point => <li key={point}>{point}</li>)}</ol>
          <p>{t.after}</p>
        </div>
      </section>
    </main>
    <V8Footer locale={locale} />
  </div>;
}
