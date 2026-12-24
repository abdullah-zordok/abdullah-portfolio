import type { Metadata } from 'next';
import type { Locale, WorkProject } from '@/data/portfolio-v8';
import { cvCopy } from '@/data/cv';
import { identities } from '@/data/profile';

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
export const site = origin ? siteOrigin(origin) : null;
export const indexable = process.env.PORTFOLIO_IS_PUBLIC === 'yes' && Boolean(site);

export function searchMetadata(locale: Locale, path: string, title: string, description: string, slug = 'home', approved = true): Metadata {
  const ar = locale === 'ar';
  const brand = identities[locale].footerName;
  const enUrl = (site || '') + (path || '/');
  const arUrl = (site || '') + '/ar' + path;
  const canonical = ar ? arUrl : enUrl;
  const image = site && { url: site + '/share/' + locale + '/' + slug + '.jpg', width: 1200, height: 630, alt: title };
  return {
    title, description,
    ...(approved && { icons: { icon:'/favicon.ico' } }),
    robots: indexable && approved ? { index: true, follow: true, 'max-image-preview': 'large' } : { index: false, follow: false },
    alternates: site ? { canonical, languages: { ar: arUrl, en: enUrl, 'x-default': enUrl } } : undefined,
    openGraph: {
      type: 'website', title, description, siteName: brand,
      locale: socialLocales[locale], alternateLocale: socialLocales[ar ? 'en' : 'ar'],
      url: site ? canonical : undefined, images: image ? [image] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [image] : undefined },
  };
}

export function pageMetadata(locale: Locale, page: 'home' | 'work' | 'cv' | 'services' | WorkProject): Metadata {
  const ar = locale === 'ar';
  const brand = ar ? 'ملف الأعمال' : 'Portfolio';
  const identity = identities[locale];
  const pages = {
    home: {
      path: '', title: ar ? 'عبدالله زردق | مطور n8n ومواقع وأنظمة بالذكاء الاصطناعي' : 'Abdullah Zordok | n8n Automation & AI Software Developer',
      description: ar ? 'عبدالله زردق، مهندس برمجيات. ببني مواقع وتطبيقات بالذكاء الاصطناعي وأنظمة لإدارة الشركات، وبربط أدوات فريقك باستخدام n8n. شوف الخدمات وتواصل على واتساب.' : 'Explore Abdullah Zordok’s AI web and app development, custom business software and n8n automation services. Discuss your workflow on WhatsApp.',
    },
    work: {
      path: '/work', title: ar ? 'كل المشاريع · ملف الأعمال' : 'All projects · Portfolio',
      description: ar ? 'شوف إزاي حلّيت مشاكل في البيع وإدارة الشغل وتحليل البيانات، وجرّب كل مشروع بنفسك.' :
        'See how I helped shoppers choose products, agencies track payments and store owners understand profits. Try the projects for yourself.',
    },
    services: {
      path: '/services', title: (ar ? 'خدمات أتمتة n8n وتطوير المواقع والأنظمة بالذكاء الاصطناعي' : 'n8n Automation, AI Websites & Business Systems') + ' | ' + identity.footerName,
      description: ar ? 'قارن بين تطوير المواقع والتطبيقات، بناء نظام إدارة مخصص، أتمتة العمل باستخدام n8n وتحسين ظهور موقعك في Google وإجابات الذكاء الاصطناعي.' : 'Compare AI websites and apps, custom CRM systems, n8n workflows and optimization for Google and AI search. See examples and choose a starting point.',
    },
    cv: {
      path: '/cv', title: cvCopy[locale].name + ' · ' + cvCopy[locale].title,
      description: [identity.role, cvCopy[locale].experienceLabel, cvCopy[locale].summary].join(' · '),
    },
  };
  const { path, title, description } = typeof page === 'string' ? pages[page] : {
    path: '/work/' + page.id, title: page.name[locale] + ' · ' + brand, description: page.intro[locale],
  };
  const slug = page === 'services' ? 'home' : typeof page === 'string' ? page : page.id;
  return searchMetadata(locale, path, title, description, slug, page === 'home' || page === 'services');
}
