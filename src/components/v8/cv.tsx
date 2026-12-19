'use client';

import { updateView, useViewOptions } from './view-options';
import { SectionReveals } from '@/components/motion/section-reveals';
import { cvCopy } from '@/data/cv';
import { v8Base, type Locale } from '@/data/portfolio-v8';
import { V8Header } from './header';
import { V8Footer } from './parts';
import { Scribble, V8Icon } from './art';
import { Sketch } from './sketch';
import './cv.css';

const filters = ['all', 'experience', 'skills', 'education'] as const;

function CVArtwork() {
  return <svg className="cv-art" viewBox="0 0 150 140" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g transform="rotate(10 77 70)">
      <rect x="44" y="18" width="84" height="112" rx="7" fill="currentColor" />
      <rect x="40" y="14" width="84" height="112" rx="7" fill="var(--blue)" />
    </g>
    <g transform="rotate(-7 62 70)">
      <path d="M27 10h53l20 20v87q0 6-6 6H27q-6 0-6-6V16q0-6 6-6Z" fill="white"/>
      <path d="M80 10v15q0 5 5 5h15" fill="var(--blue-tint)" />
      <circle cx="44" cy="42" r="12" fill="var(--blue-tint)" />
      <path d="M62 40h24m-24 9h14M34 68h52M34 79h44M34 90h51M34 101h29" />
      <path d="M34 59h42" stroke="var(--blue)" strokeWidth="4"/>
    </g>
    <path d="m105 82 8-8q3-3 6 0l7 7q3 3 0 6l-33 33-17 4 4-17Z" fill="var(--blue)" />
    <path d="m105 82 13 13M80 107l13 13-17 4Z" fill="white" />
  </svg>;
}

export function CVPage({ locale }: { locale: Locale }) {
  const rtl = locale === 'ar';
  const t = cvCopy[locale];
  const options = useViewOptions();
  const filter = filters.find(key => key === options.get('filter')) ?? 'all';

  function entry(key: 'experience' | 'education') {
    const job = key === 'experience';
    const expanded = job ? options.get(key) !== 'closed' : options.get(key) === 'open';
    return <section className="cv-entry" data-place={key} data-reveal data-collapsed={filter !== 'all' && filter !== key}>
      <h2><V8Icon name={job ? 'desktop' : 'document'} size={24} />{t[key]}</h2>
      <div className="cv-timeline">
        <div className="cv-meta">
          <h3>{job ? t.role : t.degree}</h3><span>{t.period}</span>
        </div>
        <p>{job ? t.employer : t.school}</p>
        <button type="button" aria-expanded={expanded} aria-controls={'cv-' + key}
          onClick={() => updateView({ [key]: expanded === job ? (job ? 'closed' : 'open') : null })}>
          {job ? t.duties : t.courses}
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </button>
        <p id={'cv-' + key} className="cv-extra" data-collapsed={!expanded}>{job ? t.experienceNote : t.educationNote}</p>
      </div>
    </section>;
  }

  return <div id="top" className="v8 cv-page" dir={rtl ? 'rtl' : 'ltr'} lang={locale}>
    <V8Header locale={locale} prefix={v8Base[locale]} switchHref={rtl ? '/cv' : '/ar/cv'} active="cv" />
    <main id="main" className="v8-wrap">
      <div className="cv-title" data-place="title">
        <h1>{t.title}<Scribble flip={rtl} /></h1>
        <div className="cv-actions">
          <button className="v8-btn v8-btn--secondary" onClick={() => window.print()} type="button">{t.print}</button>
          <a className="v8-btn v8-btn--primary" href={`/cv/sample-${locale}.pdf`} download>
            <V8Icon name="download" />{t.download} <bdi lang="en">PDF</bdi>
          </a>
        </div>
      </div>
      <section className="cv-identity" data-place="identity">
        <Sketch />
        <div>
          <span className="cv-status">{t.sample}</span>
          <h2>{t.name}</h2>
          <strong>{t.role}</strong>
          <p>{t.summary}</p>
        </div>
        <CVArtwork />
      </section>
      <p className="cv-notice">{t.notice}</p>
      <div className="cv-layout">
        <div role="group" aria-label={t.sections} className="cv-filters">
          {filters.map(key => <button key={key} type="button" aria-pressed={key === filter}
            onClick={() => updateView({ filter: key === 'all' ? null : key })}>
            {t[key]}<V8Icon name="arrow" className="v8-flip" />
          </button>)}
        </div>
        <div className="cv-sections" aria-live="polite">
          {entry('experience')}
          <section className="cv-entry" data-place="skills" data-reveal data-collapsed={filter !== 'all' && filter !== 'skills'}>
            <h2><V8Icon name="brand" size={24} />{t.skills}</h2>
            {t.skillGroups.map((name, i) => <div className="cv-skills" key={name}>
              <h3>{name}</h3><span>{i ? t.tool : t.skill}</span>
            </div>)}
          </section>
          {entry('education')}
          <a className="cv-home" href={v8Base[locale]}><V8Icon name="arrow" className="v8-back-icon" />{t.back}</a>
        </div>
      </div>
      <SectionReveals />
    </main>
    <V8Footer locale={locale} />
  </div>;
}

