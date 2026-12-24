import type { Locale } from './portfolio-v8';

type Identity = {
  first: string;
  last: string;
  role: string;
  experience: string;
  bio: string[];
  footerName: string;
};

// Only owner-approved text goes here. The design preview uses the labelled samples.
export const identities: Record<Locale, Identity> = {
  ar: {
    first: 'عبدالله', last: 'زردق', footerName: 'عبدالله زردق',
    role: 'مهندس برمجيات',
    experience: 'أكتر من ٥ سنين خبرة',
    bio: [
      'ببني مواقع وتطبيقات تساعد شركتك ',
      'توفّر وقت وفلوس وتبيع أكتر',
      '. بسرّع متجرك وبربط أنظمتك بالذكاء الاصطناعي لأتمتة المهام وتحليل البيانات.',
    ],
  },
  en: {
    first: 'Abdullah', last: 'Zordok', footerName: 'Abdullah Zordok',
    role: 'Software Engineer',
    experience: '5+ years',
    bio: [
      'I help businesses ',
      'save time, cut costs and sell more',
      '. I build fast websites and apps, connect systems and use AI to automate tasks and analyze data.',
    ],
  },
};
export const projectRoles: Record<string, Partial<Record<Locale, string>>> = {};
export const linkedIn = 'https://www.linkedin.com/in/abdullah-zordok/';
export const github = 'https://github.com/abdullah-zordok';
export const professionalProfiles = [
  { name: 'LinkedIn', url: linkedIn },
  { name: 'GitHub', url: github },
] as const;
export const whatsappUrl = 'https://wa.me/966544069689';
export const contactEmail = process.env.NEXT_PUBLIC_PORTFOLIO_EMAIL?.trim() || '';
export const contactPhone = process.env.NEXT_PUBLIC_PORTFOLIO_PHONE?.trim() || '';
export const instagram = process.env.NEXT_PUBLIC_PORTFOLIO_INSTAGRAM?.trim() || '';
export const showDrafts = process.env.NEXT_PUBLIC_PORTFOLIO_MODE !== 'public';

export function showSection(id: string) {
  if (showDrafts) return true;
  return ['work', 'feedback', 'services', 'cv', 'contact'].includes(id);
}
