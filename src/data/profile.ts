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
    role: 'مطوّر Full-Stack',
    experience: '٥ سنين خبرة',
    bio: [
      'بساعد الشركات وأصحاب المشاريع ',
      'يوفّروا وقت وفلوس',
      '. ببني مواقع ومتاجر وأنظمة مخصّصة، وبدمج الذكاء الاصطناعي لأتمتة المهام وتحليل البيانات.',
    ],
  },
  en: {
    first: 'Abdullah', last: 'Zordok', footerName: 'Abdullah Zordok',
    role: 'Full-Stack Developer',
    experience: '5 years',
    bio: [
      'I help businesses ',
      'save time and cut costs',
      ' with websites, online stores and custom software. I use AI to automate routine tasks and analyze data.',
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
