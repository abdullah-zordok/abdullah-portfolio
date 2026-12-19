import Image from 'next/image';
import { v8Copy, type Locale } from '@/data/portfolio-v8';
import { contactEmail, identities } from '@/data/profile';
import { Strokes, V8Icon } from './art';

/** Owner portrait: blue disc, cut-out photo whose head rises above it, yellow hand-drawn strokes. */
export function Portrait({ locale }: { locale: Locale }) {
  return <div className="v8-portrait">
    <div className="v8-disc" />
    <div className="v8-photo">
      <div className="v8-photo-in">
        <Image src="/media/owner-portrait/portrait-cutout-full.png" alt={v8Copy[locale].portraitAlt} fill priority sizes="(max-width: 819px) 315px, 600px" />
      </div>
    </div>
    <Strokes className="v8-strokes" />
    <Strokes variant="pair" className="v8-strokes v8-strokes--low" />
    <span className="v8-code-sticker" dir="ltr" aria-hidden="true">&lt;/&gt;</span>
  </div>;
}

export function ContactLink({ locale, project }: { locale: Locale; project?: string }) {
  if (!contactEmail) return null;
  const subject = project ? '?subject=' + encodeURIComponent(project) : '';
  return <a className="v8-btn v8-btn--secondary" data-metric="contact" href={'mailto:' + contactEmail + subject}>
    <V8Icon name="mail" />{v8Copy[locale].contact}
  </a>;
}

export function V8Footer({ locale }: { locale: Locale }) {
  const t = v8Copy[locale];
  const name = identities[locale].footerName;
  return <footer className="v8-footer">
    <div className="v8-wrap v8-footer-in">
      <span className="v8-mark v8-mark--light"><V8Icon name="brand" size={29} />Portfolio<span>.</span></span>
      <span className="v8-footer-name">{name && name + ' · '}{new Date().getFullYear()}</span>
      <a className="v8-top" href="#top">{t.backToTop}<V8Icon name="up" size={15} /></a>
    </div>
  </footer>;
}
