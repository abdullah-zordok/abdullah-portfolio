import portraitSmall from '@/assets/portrait/384.webp';
import portraitMedium from '@/assets/portrait/640.webp';
import portraitLarge from '@/assets/portrait/750.webp';
import portraitFull from '@/assets/portrait/832.webp';
import { v8Copy, workIndex, type Locale } from '@/data/portfolio-v8';
import { contactEmail, github, identities, linkedIn, showSection, whatsappUrl } from '@/data/profile';
import { offers, servicePath } from '@/data/services';
import { Strokes, V8Icon } from './art';

// The first visit can use a versioned static asset without a cold image transform.
const portraitSources = [portraitSmall, portraitMedium, portraitLarge, portraitFull]
  .map(image => `${image.src} ${image.width}w`).join(', ');

/** Owner portrait: blue disc, cut-out photo whose head rises above it, yellow hand-drawn strokes. */
export function Portrait({ locale }: { locale: Locale }) {
  return <div className="v8-portrait">
    <div className="v8-disc" />
    <div className="v8-photo">
      <div className="v8-photo-in">
        <img src={portraitMedium.src} srcSet={portraitSources} sizes="(max-width: 819px) 315px, 600px"
          fetchPriority="high" decoding="async" alt={v8Copy[locale].portraitAlt}
          width={portraitMedium.width} height={portraitMedium.height} />
      </div>
    </div>
    <Strokes className="v8-strokes" />
    <Strokes variant="pair" className="v8-strokes v8-strokes--low" />
    <span className="v8-code-sticker" dir="ltr" aria-hidden="true">&lt;/&gt;</span>
  </div>;
}

export function ContactLink({ locale, project, label }: { locale: Locale; project?: string; label?: string }) {
  if (!contactEmail) return null;
  const subject = project ? '?subject=' + encodeURIComponent(
    locale === 'ar' ? `مشروع شبيه بـ ${project}` : `A project like ${project}`
  ) : '';
  return <a className="v8-btn v8-btn--secondary" data-metric="contact" href={'mailto:' + contactEmail + subject}>
    <V8Icon name="mail" />{label ?? v8Copy[locale].contact}
  </a>;
}

type FooterLink = [label: string, href: string, external?: boolean];

/** Site map in four columns, then the name line. Links that start a conversation count as contact events. */
export function V8Footer({ locale }: { locale: Locale }) {
  const t = v8Copy[locale];
  const ar = locale === 'ar';
  const base = ar ? '/ar' : '';
  const name = identities[locale].footerName;
  const columns: [string, FooterLink[]][] = [
    [ar ? 'الخدمات' : 'Services', offers.map(o => [o[locale].link, base + servicePath(o.id)])],
    [ar ? 'المشاريع والمصادر' : 'Work & resources', [
      ...(showSection('work') ? [[t.allWork, workIndex[locale]] as FooterLink] : []),
      [ar ? 'المصادر' : 'Resources', base + '/insights'],
      [ar ? 'قوالب n8n مجانية' : 'Free n8n templates', base + '/insights/first-n8n-workflow#templates'],
      ...(showSection('cv') ? [[ar ? 'السيرة الذاتية' : 'CV', base + '/cv'] as FooterLink] : []),
    ]],
    [t.contact, [
      ['WhatsApp', whatsappUrl, true],
      ['LinkedIn', linkedIn, true],
      ['GitHub', github, true],
      ...(contactEmail ? [[ar ? 'الإيميل' : 'Email', 'mailto:' + contactEmail] as FooterLink] : []),
      [ar ? 'صفحة التواصل' : 'Contact page', base + '/contact'],
    ]],
  ];
  return <footer className="v8-footer">
    <div className="v8-wrap v8-footer-grid">
      <div className="v8-footer-about">
        <span className="v8-mark v8-mark--light"><V8Icon name="brand" size={29} />Portfolio<span>.</span></span>
        <p>{ar ? 'مهندس برمجيات. مواقع تكسب ثقة عملاءك، وأنظمة مدعومة بالذكاء الاصطناعي توفّر وقتك ووقت فريقك.'
          : 'Software engineer. Websites that earn your customers’ trust, and AI-powered systems that save you and your team time.'}</p>
      </div>
      {columns.map(([heading, links]) => <nav key={heading} aria-label={heading}>
        <h2>{heading}</h2>
        <ul>{links.map(([label, href, external]) => <li key={href}>
          <a href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            data-metric={/wa\.me|linkedin|^mailto:/.test(href) ? 'contact' : undefined}>
            <bdi>{label}</bdi>{external && <span aria-hidden="true">{ar ? '↖' : '↗'}</span>}
          </a>
        </li>)}</ul>
      </nav>)}
    </div>
    <div className="v8-wrap v8-footer-in">
      <span className="v8-footer-name">{name && name + ' · '}{new Date().getFullYear()}</span>
      <a className="v8-top" href="#top">{t.backToTop}<V8Icon name="up" size={15} /></a>
    </div>
  </footer>;
}
