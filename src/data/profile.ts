import type { Locale } from './portfolio-v8';

type Identity = {
  first: string;
  last: string;
  role: string;
  bio: string[];
  footerName: string;
};

// Only owner-approved text goes here. The design preview uses the labelled samples.
export const identities: Record<Locale, Identity> = {
  ar: {
    first: 'عبدالله', last: 'زردق', footerName: 'عبدالله زردق',
    role: 'مطوّر Full-Stack',
    bio: [
      'بطوّر للشركات مواقع ومتاجر إلكترونية وأنظمة لإدارة ',
      'المبيعات والتحصيل',
      '. وبدمج الذكاء الاصطناعي عشان أوفّر على فريقك وقت وتكلفة إدخال البيانات يدويًا.',
    ],
  },
  en: {
    first: 'Abdullah', last: 'Zordok', footerName: 'Abdullah Zordok',
    role: 'Full-Stack Developer',
    bio: [
      'I build websites, online stores and systems that help businesses ',
      'track sales and collect payments',
      '. I use AI to cut the time and cost of manual data entry.',
    ],
  },
};
export const projectRoles: Record<string, Partial<Record<Locale, string>>> = {};
export const linkedIn = 'https://www.linkedin.com/in/abdullah-zordok/';
export const contactEmail = process.env.NEXT_PUBLIC_PORTFOLIO_EMAIL?.trim() || '';
export const showDrafts = process.env.NEXT_PUBLIC_PORTFOLIO_MODE !== 'public';

export function showSection(id: string) {
  if (showDrafts) return true;
  return ['work', 'services', 'contact'].includes(id);
}
