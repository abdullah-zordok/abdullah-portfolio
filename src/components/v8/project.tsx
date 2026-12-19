import Image from 'next/image';
import { SectionReveals } from '@/components/motion/section-reveals';
import { v8Base, v8Copy, v8WorkHref, workIndex, type Locale } from '@/data/portfolio-v8';
import { projects as v8Projects } from '@/data/work';
import { projectRoles } from '@/data/profile';
import { ProjectGallery } from './gallery';
import { V8Icon } from './art';
import { V8Header } from './header';
import { ContactLink, V8Footer } from './parts';
import { ContactSection } from './contact';
import { ProjectLink } from './project-link';
import { MasarifiStory } from './masarifi-story';
import './project-identity.css';

export function V8Project({ locale, id }: { locale: Locale; id: string }) {
  const t = v8Copy[locale];
  const rtl = locale === 'ar';
  const base = v8Base[locale];
  const index = v8Projects.findIndex(project => project.id === id);
  const project = v8Projects[index];
  const role = projectRoles[id]?.[locale];
  const prev = v8Projects[(index + v8Projects.length - 1) % v8Projects.length];
  const next = v8Projects[(index + 1) % v8Projects.length];
  const archiveHref = `${workIndex[locale]}#project-${id}`;
  const backHref = `${base}#project-${id}`;

  return <div className="v8" lang={locale} dir={rtl ? 'rtl' : 'ltr'} id="top">
    <V8Header locale={locale} prefix={base} switchHref={v8WorkHref(rtl ? 'en' : 'ar', id)} active="work" localContact />
    <main id="main" className="v8-wrap v8-detail" data-project={project.id}>
      <ProjectLink className="v8-back" href={backHref} archiveHref={archiveHref}>
        <V8Icon name="arrow" className="v8-back-icon" />{t.back}
      </ProjectLink>
      <header className="v8-detail-head" data-place="title">
        <Image className="project-artwork" src={`/work/${project.id}/detail.svg`} width={320} height={196}
          unoptimized loading="eager" alt="" />
        <div className="project-summary">
          <div className="v8-project-title">
            <Image src={project.logo} unoptimized loading="eager" width={60} height={60} alt=""
              style={{ background: project.bg, viewTransitionName: `illustration-${project.id}` }} />
            <h1><bdi>{project.name[locale]}</bdi></h1>
            <span className="project-kind">{project.category[locale]}</span>
          </div>
          <p className="v8-muted">{project.intro[locale]}</p>
          {role && <p className="v8-muted"><strong>{rtl ? 'دوري في المشروع' : 'My role'}</strong> · {role}</p>}
          {project.kind === 'app' ? <a className="mas-store" href={project.appStore} target="_blank" rel="noopener noreferrer" data-metric="live_demo">
            <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.05 12.54c.03 3.22 2.83 4.29 2.86 4.31-.02.08-.45 1.53-1.48 3.02-.89 1.29-1.82 2.58-3.28 2.6-1.44.04-1.9-.84-3.55-.84-1.64 0-2.16.81-3.51.88-1.41.06-2.48-1.4-3.37-2.69C2.89 17.18 1.5 12.36 3.38 9.1c.93-1.63 2.6-2.67 4.42-2.7 1.38-.03 2.68.94 3.52.94.84 0 2.42-1.16 4.08-.99.69.03 2.63.28 3.88 2.11-.1.06-2.31 1.34-2.23 4.08zM14.4 4.61c.75-.91 1.25-2.17 1.11-3.43-1.08.05-2.39.72-3.17 1.63-.7.8-1.31 2.08-1.14 3.31 1.21.09 2.45-.62 3.2-1.51z"/></svg>
            <span>{rtl ? 'حمّل من' : 'Download on the'} <bdi>App Store</bdi></span>
          </a> :
          <div className="v8-project-links" data-place="links">
            {project.url && <a className="v8-btn v8-btn--primary" data-metric="live_demo" href={project.url} target="_blank" rel="noopener noreferrer">
              {t.live}<V8Icon name="link" />
            </a>}
            {project.github && <a className="v8-btn v8-btn--secondary" href={project.github} target="_blank" rel="noopener noreferrer">
              <V8Icon name="brand" /><bdi>{t.code}</bdi>
            </a>}
            <ContactLink locale={locale} project={project.name[locale]} />
          </div>}
        </div>
      </header>
      {project.kind === 'app' ? <MasarifiStory locale={locale} stack={project.stack} /> :
      <div className="v8-detail-body">
        <ProjectGallery key={id} project={project} locale={locale} />
        <section className="v8-story" aria-labelledby="project-guide">
          <h2 id="project-guide" data-place="guide">{project.guide[locale]}</h2>
          <ol>
            {project.steps.map((step, i) => <li key={i} data-place={'step-' + i}>
              <span aria-hidden="true" dir="ltr">0{i + 1}</span>
              <p>{step[locale]}</p>
            </li>)}
          </ol>
          <div className="project-tools" data-place="tools">
            <h3>{t.stack}</h3>
            <div className="v8-stack" dir="ltr">{project.stack.map(tech => <bdi key={tech}>{tech}</bdi>)}</div>
          </div>
        </section>
      </div>}
      <nav className="v8-pager" data-place="pager" data-reveal aria-label={`${t.previous} / ${t.next}`}>
        {[prev, next].map((item, i) => <ProjectLink data-metric="open_project" key={item.id} href={v8WorkHref(locale, item.id)}>
          <V8Icon name="arrow" className={i ? 'v8-flip' : 'v8-back-icon'} />
          <Image unoptimized src={item.logo} alt="" width={54} height={54} style={{ background: item.bg }} />
          <span><small>{i ? t.next : t.previous}</small><bdi>{item.name[locale]}</bdi></span>
        </ProjectLink>)}
      </nav>
      <ContactSection locale={locale} project={project} />
      <SectionReveals key={id} />
    </main>
    <V8Footer locale={locale} />
  </div>;
}
