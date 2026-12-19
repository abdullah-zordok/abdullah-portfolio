import { SectionReveals } from '@/components/motion/section-reveals';
import { cvCopy, cvProjects, cvSkills } from '@/data/cv';
import { v8Base, v8WorkHref, type Locale } from '@/data/portfolio-v8';
import { contactEmail, identities, linkedIn } from '@/data/profile';
import { projects } from '@/data/work';
import { V8Header } from './header';
import { V8Footer } from './parts';
import { Scribble, V8Icon } from './art';
import { Sketch } from './sketch';
import { CVDetails, CVSections, PrintCV } from './cv-controls';
import './cv.css';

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

function SelectedProjects({ locale }: { locale: Locale }) {
  return cvProjects.map(item => {
    const project = projects.find(p => p.id === item.id)!;
    const live = project.kind === 'app' ? project.appStore : project.url;
    return <article key={item.id} className="cv-timeline cv-project">
      <div className="cv-meta">
        <h3>
          <a className="cv-case" href={v8WorkHref(locale, item.id)}>
            <bdi>{project.name[locale]}</bdi><V8Icon name="arrow" className="v8-flip" />
          </a>
          <a className="cv-live" href={live}><bdi>{project.name[locale].replace(/[\u064b-\u0652]/g, '')}</bdi></a>
        </h3>
        <span dir="ltr" lang="en">{project.stack.join(', ')}</span>
      </div>
      <p>{item[locale]}</p>
      {item.result && <p className="cv-result">{item.result[locale]}</p>}
    </article>;
  });
}

export function CVPage({ locale }: { locale: Locale }) {
  const rtl = locale === 'ar';
  const t = cvCopy[locale];
  const { all, experience, skills, education, projects } = t;
  const github = 'https://github.com/abdullah-zordok';

  return <div id="top" className="v8 cv-page" dir={rtl ? 'rtl' : 'ltr'} lang={locale}>
    <V8Header locale={locale} prefix={v8Base[locale]} switchHref={rtl ? '/cv' : '/ar/cv'} active="cv" />
    <main id="main" className="v8-wrap">
      <div className="cv-title" data-place="title">
        <h1>{t.title}<Scribble flip={rtl} /></h1>
        <div className="cv-actions">
          <PrintCV>{t.print}</PrintCV>
          <a className="v8-btn v8-btn--primary" href={`/cv/abdullah-zordok-cv-${locale}.pdf`} download>
            <V8Icon name="download" />{t.download} <bdi lang="en">PDF</bdi>
          </a>
        </div>
      </div>
      <section className="cv-identity" data-place="identity">
        <Sketch />
        <div>
          <h2>{t.name}</h2>
          <div className="cv-role"><strong>{identities[locale].role}</strong><span>{t.experienceLabel}</span></div>
          <p>{t.summary}</p>
          <div className="cv-links">
            {contactEmail && <a dir="ltr" href={'mailto:' + contactEmail}><V8Icon name="mail" />{contactEmail}</a>}
            <a dir="ltr" lang="en" href={linkedIn}><V8Icon name="network" />LinkedIn<span>.com/in/abdullah-zordok</span></a>
            <a dir="ltr" lang="en" href={github}><V8Icon name="brand" />GitHub<span>.com/abdullah-zordok</span></a>
          </div>
        </div>
        <CVArtwork />
      </section>
      <CVSections label={t.sections} labels={{ all, experience, projects, skills, education }} entries={{
        experience: <>
          <article className="cv-timeline">
            <div className="cv-meta">
              <h3><bdi lang="en">FoxMind Tech Ltd</bdi> · {t.companyRole}</h3>
              <span>{t.period}</span>
            </div>
            <CVDetails section="experience" label={t.duties}>{t.experienceNote}</CVDetails>
          </article>
          <article className="cv-timeline">
            <h3>{t.freelance}</h3>
            <p>{t.freelanceNote}</p>
          </article>
        </>,
        projects: <SelectedProjects locale={locale} />,
        skills: cvSkills.map(group => <div className="cv-skills" key={group.en}>
          <h3>{group[locale]}</h3>
          {group.description ? <span>{group.description[locale]}</span> : <span dir="ltr" lang="en">{group.tools}</span>}
        </div>),
        education: <div className="cv-timeline">
          <h3>{t.school}</h3>
          <CVDetails section="education" label={t.courses}>{t.educationNote}</CVDetails>
        </div>,
      }}>
        <a className="cv-home" href={v8Base[locale]}><V8Icon name="arrow" className="v8-back-icon" />{t.back}</a>
      </CVSections>
      <SectionReveals />
    </main>
    <V8Footer locale={locale} />
  </div>;
}
