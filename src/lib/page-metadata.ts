import type { Metadata } from 'next';
import type { Locale, WorkProject } from '@/data/portfolio-v8';
import { cvCopy } from '@/data/cv';

const origin = process.env.PORTFOLIO_SITE_URL?.trim();
const socialLocales = { ar: 'ar_EG', en: 'en_US' };

function siteOrigin(value: string) {
  const url = new URL(value);
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash ||
      !(url.protocol === 'https:' || (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)))) {
    throw new Error('PORTFOLIO_SITE_URL must be an HTTPS origin or a local preview origin');
  }
  return url.origin;
}

// Never point shares at an invented public address or a deployment preview.
const site = origin ? siteOrigin(origin) : null;

export function pageMetadata(locale: Locale, page: 'home' | 'work' | 'cv' | WorkProject): Metadata {
  const ar = locale === 'ar';
  const brand = ar ? 'ملف الأعمال' : 'Portfolio';
  const pages = {
    home: {
      path: '', title: ar ? 'ملف الأعمال · مواقع ومتاجر' : 'Portfolio · Websites and stores',
      description: ar ? 'تصفّح مشاريع مختارة، وشاهد تصميم كل موقع على الكمبيوتر والموبايل، وجرّب النسخة الحية.' :
        'Browse selected websites and stores, compare desktop and mobile views and try the live projects.',
    },
    work: {
      path: '/work', title: ar ? 'كل المشاريع · ملف الأعمال' : 'All projects · Portfolio',
      description: ar ? 'كل المشاريع في مكان واحد، مع صور لكل مشروع وخطوات لتجربته والتقنيات المستخدمة فيه.' :
        'Explore all projects with screenshots, guided demos and the technologies behind each build.',
    },
    cv: {
      path: '/cv', title: cvCopy[locale].title + ' · ' + cvCopy[locale].sample,
      description: ar ? 'نموذج مؤقت لسيرة ذاتية تفاعلية. استعرض الأقسام أو اطبع النموذج أو حمّله بصيغة PDF.' :
        'An interactive sample CV with example entries. Filter sections, print the sample or download the PDF.',
    },
  };
  const { path, title, description } = typeof page === 'string' ? pages[page] : {
    path: '/work/' + page.id, title: page.name[locale] + ' · ' + brand, description: page.intro[locale],
  };
  const slug = typeof page === 'string' ? page : page.id;
  const enUrl = (site || '') + (path || '/');
  const arUrl = (site || '') + '/ar' + path;
  const canonical = ar ? arUrl : enUrl;
  const image = site && { url: site + '/share/' + locale + '/' + slug + '.jpg', width: 1200, height: 630, alt: title };
  return {
    title, description,
    alternates: site ? { canonical, languages: { ar: arUrl, en: enUrl, 'x-default': enUrl } } : undefined,
    openGraph: {
      type: 'website', title, description, siteName: brand,
      locale: socialLocales[locale], alternateLocale: socialLocales[ar ? 'en' : 'ar'],
      url: site ? canonical : undefined, images: image ? [image] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [image] : undefined },
  };
}
