import Image from 'next/image';
import { SectionReveals } from '@/components/motion/section-reveals';
import { Tactile } from '@/components/ui/tactile';
import { selectedProjects, v8Base, v8Copy, v8Projects, v8WorkHref, workIndex, type Locale } from '@/data/portfolio-v8';
import { MarkedTitle, V8Icon } from './art';
import { V8Header } from './header';
import { V8Footer } from './parts';
import { Sketch } from './sketch';

export function WorkSection({ locale, archive = false }: { locale: Locale; archive?: boolean }) {
  const t = v8Copy[locale];
  const projects = archive ? v8Projects : selectedProjects;
  const Heading = archive ? 'h1' : 'h2';
  return <section id="work" className="v8-wrap v8-section" aria-labelledby="work-title">
    <div className="v8-sec-head" data-reveal>
      <div className="v8-section-meta">
        <span className="v8-eyebrow"><i />{t.workEyebrow}</span>
        <span className="v8-note">{archive ? t.count : t.workNote}</span>
      </div>
      <Heading id="work-title"><MarkedTitle parts={archive ? t.allTitle : t.workTitle} /></Heading>
    </div>
    <ul className="v8-grid">
      {projects.map(project => <li key={project.id} data-reveal>
        <Tactile kind="card" limit={2} className="v8-tile-wrap">
          <a id={`project-${project.id}`} className="v8-tile" href={v8WorkHref(locale, project.id) + (archive ? '?from=work' : '')}>
            <span className="art-box" style={{ background: project.bg }}>
              <Image src={project.logo} alt="" unoptimized width={128} height={128}
                style={{ viewTransitionName: `illustration-${project.id}` }} />
            </span>
            <bdi className="v8-tile-name">{project.name[locale]}</bdi>
            <span className="v8-tile-arrow"><V8Icon name="arrow" size={20} className="v8-flip" /></span>
            <Sketch />
          </a>
        </Tactile>
      </li>)}
    </ul>
    {!archive && projects.length < v8Projects.length && <div className="v8-work-action" data-reveal>
      <a className="v8-all-work v8-btn v8-btn--primary" href={workIndex[locale]}>
        {t.allWork}<V8Icon name="arrow" className="v8-flip" />
      </a>
    </div>}
  </section>;
}

export function V8WorkIndex({ locale }: { locale: Locale }) {
  const rtl = locale === 'ar';
  const base = v8Base[locale];
  return <div className="v8" lang={locale} dir={rtl ? 'rtl' : 'ltr'} id="top">
    <V8Header locale={locale} prefix={base} switchHref={workIndex[rtl ? 'en' : 'ar']} active="work" />
    <main id="main" className="v8-archive">
      <div className="v8-wrap">
        <a className="v8-back" href={`${base}#work`}><V8Icon name="arrow" className="v8-back-icon" />{v8Copy[locale].home}</a>
      </div>
      <WorkSection locale={locale} archive />
      <SectionReveals />
    </main>
    <V8Footer locale={locale} />
  </div>;
}
