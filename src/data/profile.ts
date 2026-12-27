import type { Locale } from './portfolio-v8';

type Identity = {
  first: string;
  last: string;
  role: string;
  experience: string;
  bio: { lead: string; items: { icon: 'site' | 'system'; name: string; text: string }[] };
  footerName: string;
};

// Only owner-approved text goes here. The design preview uses the labelled samples.
export const identities: Record<Locale, Identity> = {
  ar: {
    first: 'عبدالله', last: 'زردق', footerName: 'عبدالله زردق',
    role: 'مهندس برمجيات',
    experience: 'أكتر من ٥ سنين خبرة',
    bio: {
      lead: 'بساعدك تبني حضور قوي على الإنترنت',
      items: [
        { icon: 'site', name: 'موقع', text: 'يليق باسمك ويكسب ثقة عملاءك' },
        { icon: 'system', name: 'أنظمة مدعومة بالذكاء الاصطناعي', text: 'تفتحلك فرص بيع أكتر، وتوفّر وقتك ووقت فريقك' },
      ],
    },
  },
  en: {
    first: 'Abdullah', last: 'Zordok', footerName: 'Abdullah Zordok',
    role: 'Software Engineer',
    experience: '5+ years',
    bio: {
      lead: 'I help you build a strong online presence',
      items: [
        { icon: 'site', name: 'A website', text: 'worthy of your name that earns your customers’ trust' },
        { icon: 'system', name: 'AI-powered systems', text: 'that open up more sales and save you and your team time' },
      ],
    },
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
  return ['work', 'feedback', 'services', 'insights', 'cv', 'contact'].includes(id);
}
