import { projects as v8Projects } from './work';

export { v8Projects };
export type WorkProject = (typeof v8Projects)[number];
export const selectedProjects = v8Projects.slice(0, 7);
export type Locale = 'en' | 'ar';
export type MarkKind = 'browser' | 'phone' | 'bulb' | 'rocket' | 'chart' | 'pencil';

export const v8Base: Record<Locale, string> = { en: '/', ar: '/ar' };
export const workIndex = { en: '/work', ar: '/ar/work' };
export const v8WorkHref = (locale: Locale, id: string) => `${workIndex[locale]}/${id}`;

// Arabic counts 3 to 10 with a plural noun and 11 to 99 with a singular one.
const arabicCount = `${v8Projects.length.toLocaleString('ar-EG')} ${v8Projects.length > 10 ? 'مشروعًا' : 'مشاريع'}`;

export const v8Copy = {
  en: {
    nav: [{ id: 'work', label: 'Work' }, { id: 'feedback', label: 'Feedback' }, { id: 'services', label: 'Services' }, { id: 'contact', label: 'Contact' }],
    menu: 'Menu', close: 'Close', switchLabel: 'العربية', homeLabel: 'Portfolio home', mainNav: 'Main navigation',
    role: 'Role placeholder',
    first: 'First name', last: 'Last name.',
    bio: ['Short biography placeholder with ', 'one key phrase', ' and ', 'another key phrase', ' highlighted.'],
    viewWork: 'View work', contact: 'Contact',
    linksPending: 'Links pending', linkSlot: (n: number) => `Link ${n}, added later`, linkSlots: 'Contact link slots',
    portraitAlt: 'Portrait of the portfolio owner',
    workEyebrow: 'Work', workTitle: ['Selected ', 'work', '.'] as const,
    workNote: `${selectedProjects.length} of ${v8Projects.length} projects`,
    allWork: 'All projects', allTitle: ['All ', 'projects', '.'] as const,
    count: `${v8Projects.length} projects`, home: 'Back home',
    feedbackEyebrow: 'Feedback', feedbackTitle: ['Client ', 'feedback', '.'] as const, feedbackNote: 'No files yet',
    feedback: [
      { kind: 'image', tag: 'Image', title: 'Screenshot placeholder', note: 'Image will be added later' },
      { kind: 'audio', tag: 'Audio', title: 'Audio placeholder', note: 'Recording will be added later' },
      { kind: 'video', tag: 'Video', title: 'Video placeholder', note: 'Video will be added later' },
    ] as const,
    servicesEyebrow: 'Services', servicesTitle: ['What I ', 'offer', '.'] as const, servicesNote: 'Placeholders',
    service: { title: 'Service placeholder', lines: ['Short placeholder line one.', 'Short placeholder line two.'] },
    ctaTitle: 'Let’s talk.', ctaNote: 'Contact details will be added later.', pending: 'Link placeholders',
    footerName: 'Name placeholder', backToTop: 'Back to top',
    back: 'Back to projects', category: 'Project type', stack: 'Technologies',
    problem: 'The problem', solution: 'The solution', features: 'Key features',
    gallery: ['Project logo', 'Desktop view', 'Mobile view'], zoom: 'Enlarge preview',
    live: 'View live project', code: 'GitHub',
    previous: 'Previous', next: 'Next',
  },
  ar: {
    nav: [{ id: 'work', label: 'المشاريع' }, { id: 'feedback', label: 'آراء العملاء' }, { id: 'services', label: 'الخدمات' }, { id: 'contact', label: 'تواصل' }],
    menu: 'القائمة', close: 'إغلاق', switchLabel: 'English', homeLabel: 'الصفحة الرئيسية', mainNav: 'القائمة الرئيسية',
    role: 'مسمّى وظيفي مؤقت',
    first: 'اسمك', last: 'هنا',
    bio: ['نبذة مؤقتة فيها ', 'عبارة مهمة', ' و', 'عبارة تانية', '.'],
    viewWork: 'المشاريع', contact: 'تواصل',
    linksPending: 'روابط تُضاف لاحقًا', linkSlot: (n: number) => `رابط ${n}، يُضاف لاحقًا`, linkSlots: 'أماكن روابط التواصل',
    portraitAlt: 'صورة صاحب البورتفوليو',
    workEyebrow: 'الأعمال', workTitle: ['مشاريع ', 'مختارة', ''] as const,
    workNote: `${selectedProjects.length.toLocaleString('ar-EG')} من ${arabicCount}`,
    allWork: 'كل المشاريع', allTitle: ['كل ', 'المشاريع', ''] as const,
    count: arabicCount, home: 'العودة للرئيسية',
    feedbackEyebrow: 'الآراء', feedbackTitle: ['آراء ', 'العملاء', ''] as const, feedbackNote: 'لا توجد ملفات بعد',
    feedback: [
      { kind: 'image', tag: 'صورة', title: 'لقطة شاشة', note: 'مكان مؤقت للصورة' },
      { kind: 'audio', tag: 'صوت', title: 'تسجيل صوتي', note: 'مكان مؤقت للتسجيل' },
      { kind: 'video', tag: 'فيديو', title: 'فيديو', note: 'مكان مؤقت للفيديو' },
    ] as const,
    servicesEyebrow: 'الخدمات', servicesTitle: ['ما ', 'أقدّمه', ''] as const, servicesNote: 'عناصر مؤقتة',
    service: { title: 'خدمة مؤقتة', lines: ['سطر وصف قصير مؤقت.'] },
    ctaTitle: 'يلا نتكلم.', ctaNote: 'بيانات التواصل تُضاف لاحقًا.', pending: 'روابط مؤقتة',
    footerName: 'اسم مؤقت', backToTop: 'لأعلى',
    back: 'العودة للمشاريع', category: 'نوع المشروع', stack: 'التقنيات المستخدمة',
    problem: 'المشكلة', solution: 'الحل', features: 'أهم المزايا',
    gallery: ['شعار المشروع', 'عرض الكمبيوتر', 'عرض الموبايل'], zoom: 'تكبير المعاينة',
    live: 'جرّب المشروع', code: 'GitHub',
    previous: 'السابق', next: 'التالي',
  },
};

export type V8Copy = (typeof v8Copy)['en'] | (typeof v8Copy)['ar'];

