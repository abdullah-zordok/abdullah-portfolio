import { WorkGrid } from './work-grid';
import { SectionReveals } from '@/components/motion/section-reveals';
import { v8Base, v8Copy, v8WorkHref, workIndex, type Locale } from '@/data/portfolio-v8';
import { projects as v8Projects } from '@/data/work';
import { MarkedTitle, V8Icon } from './art';
import { V8Header } from './header';
import { V8Footer } from './parts';

export function WorkSection({ locale, archive = false }: { locale: Locale; archive?: boolean }) {
  const projects = v8Projects.map(p => ({
    id: p.id, name: p.name[locale], category: p.category[locale], bg: p.bg, logo: p.logo,
    desktop: p.kind === 'app' ? `/work/${p.id}/hero-${locale}.webp` : p.desktop,
    href: v8WorkHref(locale, p.id) + (archive ? '?from=work' : ''),
  }));
  const t = v8Copy[locale];
  return <WorkGrid eyebrow={t.workEyebrow} title={<MarkedTitle parts={t.workTitle} />}
    allTitle={<MarkedTitle parts={t.allTitle} />} projects={projects} archive={archive} locale={locale} selected={6} />;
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
