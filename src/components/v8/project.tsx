import Image from 'next/image';
import { SectionReveals } from '@/components/motion/section-reveals';
import { v8Base, v8Copy, v8Projects, v8WorkHref, workIndex, type Locale } from '@/data/portfolio-v8';
import { ProjectGallery } from './gallery';
import { Scribble, V8Icon } from './art';
import { V8Header } from './header';
import { V8Footer } from './parts';
import { ProjectLink } from './project-link';

export function V8Project({ locale, id }: { locale: Locale; id: string }) {
  const t = v8Copy[locale];
  const rtl = locale === 'ar';
  const base = v8Base[locale];
  const index = v8Projects.findIndex(project => project.id === id);
  const project = v8Projects[index];
  const prev = v8Projects[(index + v8Projects.length - 1) % v8Projects.length];
  const next = v8Projects[(index + 1) % v8Projects.length];
  const archiveHref = `${workIndex[locale]}#project-${id}`;
  const backHref = `${base}#project-${id}`;

  return <div className="v8" lang={locale} dir={rtl ? 'rtl' : 'ltr'} id="top">
    <V8Header locale={locale} prefix={base} switchHref={v8WorkHref(rtl ? 'en' : 'ar', id)} active="work" project />
    <main id="main" className="v8-wrap v8-detail">
      <ProjectLink className="v8-back" href={backHref} archiveHref={archiveHref}>
        <V8Icon name="arrow" className="v8-back-icon" />{t.back}
      </ProjectLink>
      <header className="v8-detail-head">
        <div className="v8-project-title">
          <Image src={project.logo} unoptimized loading="eager" width={60} height={60} alt=""
            style={{ background: project.bg, viewTransitionName: `illustration-${project.id}` }} />
          <h1><bdi>{project.name[locale]}</bdi><Scribble flip={rtl} /></h1>
          <span className="project-kind">{project.category[locale]}</span>
        </div>
        <p className="v8-muted">{project.intro[locale]}</p>
      </header>
      <div className="v8-detail-body">
        <div>
          <ProjectGallery key={id} project={project} locale={locale} />
          <div className="v8-project-links">
            {project.url && <a className="v8-btn v8-btn--primary" href={project.url} target="_blank" rel="noopener noreferrer">
              {t.live}<V8Icon name="link" />
            </a>}
            {project.github && <a className="v8-btn v8-btn--secondary" href={project.github} target="_blank" rel="noopener noreferrer">
              <V8Icon name="brand" /><bdi>{t.code}</bdi>
            </a>}
          </div>
        </div>
        <section className="v8-story" aria-labelledby="project-guide">
          <h2 id="project-guide">{project.guide[locale]}</h2>
          <ol>
            {project.steps.map((step, i) => <li key={i}>
              <span aria-hidden="true" dir="ltr">0{i + 1}</span>
              <p>{step[locale]}</p>
            </li>)}
          </ol>
          <div className="project-tools">
            <h3>{t.stack}</h3>
            <div className="v8-stack" dir="ltr">{project.stack.map(tech => <bdi key={tech}>{tech}</bdi>)}</div>
          </div>
        </section>
      </div>
      <nav className="v8-pager" data-reveal aria-label={`${t.previous} / ${t.next}`}>
        {[prev, next].map((item, i) => <ProjectLink key={item.id} href={v8WorkHref(locale, item.id)}>
          <V8Icon name="arrow" className={i ? 'v8-flip' : 'v8-back-icon'} />
          <Image unoptimized src={item.logo} alt="" width={54} height={54} style={{ background: item.bg }} />
          <span><small>{i ? t.next : t.previous}</small><bdi>{item.name[locale]}</bdi></span>
        </ProjectLink>)}
      </nav>
      <SectionReveals key={id} />
    </main>
    <V8Footer locale={locale} />
  </div>;
}
