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
    role: 'مطوّر مواقع وتطبيقات',
    bio: ['بساعد الناس والشركات ', 'يختصروا خطوات يومية', '، من تسجيل مصروف بالصوت لمتابعة مبيعات متجر.'],
  },
  en: {
    first: 'Abdullah', last: 'Zordok', footerName: 'Abdullah Zordok',
    role: 'Full-Stack Developer',
    bio: ['I build tools that ', 'simplify daily tasks', ', from logging expenses by voice to tracking store sales.'],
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
