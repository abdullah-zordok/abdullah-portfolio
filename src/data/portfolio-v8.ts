export type WorkProject = (typeof import('./work').projects)[number];
export type Locale = 'en' | 'ar';
export type MarkKind = 'browser' | 'phone' | 'bulb' | 'rocket' | 'chart' | 'pencil';

export const v8Base: Record<Locale, string> = { en: '/', ar: '/ar' };
export const workIndex = { en: '/work', ar: '/ar/work' };
export const v8WorkHref = (locale: Locale, id: string) => `${workIndex[locale]}/${id}`;

export const v8Copy = {
  en: {
    nav: [{ id: 'work', label: 'Work' }, { id: 'feedback', label: 'Feedback' }, { id: 'services', label: 'Services' }, { id: 'contact', label: 'Contact' }],
    menu: 'Menu', close: 'Close', switchLabel: 'العربية', homeLabel: 'Portfolio home', mainNav: 'Main navigation',
    role: 'Role placeholder',
    first: 'First name', last: 'Last name.',
    bio: ['Short biography placeholder with ', 'one key phrase', ' and ', 'another key phrase', ' highlighted.'],
    viewWork: 'View work', contact: 'Contact',
    portraitAlt: 'Portrait of the portfolio owner',
    workEyebrow: 'Work', workTitle: ['Selected ', 'work', '.'] as const,
    allWork: 'All projects', allTitle: ['All ', 'projects', '.'] as const,
    home: 'Back home',
    feedbackEyebrow: 'Feedback', feedbackTitle: ['Client ', 'feedback', '.'] as const,
    servicesEyebrow: 'Services', servicesTitle: ['What do you ', 'need', '?'] as const,
    ctaTitle: 'Ready to start?',
    ctaNote: 'Tell me what you want to build or where your team is losing time. If you already have a site or app, send the link so we can pick a starting point.',
    ctaLinkedIn: 'Message me on LinkedIn', ctaEmail: 'Email me your idea',
    footerName: 'Name placeholder', backToTop: 'Back to top',
    back: 'Back to projects', category: 'Project type', stack: 'Technologies',
    problem: 'The problem', solution: 'The solution', features: 'Key features',
    gallery: ['Project logo', 'Desktop view', 'Mobile view'], zoom: 'Enlarge preview',
    live: 'View live project', code: 'GitHub',
    previous: 'Previous', next: 'Next',
  },
  ar: {
    nav: [{ id: 'work', label: 'المشاريع' }, { id: 'feedback', label: 'آراء العملاء' }, { id: 'services', label: 'الخدمات' }, { id: 'contact', label: 'تواصل' }],
    menu: 'القائمة', close: 'إغلاق', switchLabel: 'English', homeLabel: 'Portfolio · الصفحة الرئيسية', mainNav: 'القائمة الرئيسية',
    role: 'مسمّى وظيفي مؤقت',
    first: 'اسمك', last: 'هنا',
    bio: ['نبذة مؤقتة فيها ', 'عبارة مهمة', ' و', 'عبارة تانية', '.'],
    viewWork: 'المشاريع', contact: 'تواصل',
    portraitAlt: 'صورة صاحب البورتفوليو',
    workEyebrow: 'الأعمال', workTitle: ['مشاريع ', 'مختارة', ''] as const,
    allWork: 'كل المشاريع', allTitle: ['كل ', 'المشاريع', ''] as const,
    home: 'العودة للرئيسية',
    feedbackEyebrow: 'الآراء', feedbackTitle: ['آراء ', 'العملاء', ''] as const,
    servicesEyebrow: 'الخدمات', servicesTitle: ['محتاج ', 'إيه', '؟'] as const,
    ctaTitle: 'نبدأ مشروعك؟',
    ctaNote: 'احكيلي عايز تبني إيه أو إيه اللي معطّل شغلك. لو عندك موقع أو تطبيق، ابعتلي لينكه ونحدّد سوا أنسب خطوة نبدأ بيها.',
    ctaLinkedIn: 'كلّمني على LinkedIn', ctaEmail: 'ابعتلي فكرتك بالإيميل',
    footerName: 'اسم مؤقت', backToTop: 'لأعلى',
    back: 'العودة للمشاريع', category: 'نوع المشروع', stack: 'التقنيات المستخدمة',
    problem: 'المشكلة', solution: 'الحل', features: 'أهم المزايا',
    gallery: ['شعار المشروع', 'عرض الكمبيوتر', 'عرض الموبايل'], zoom: 'تكبير المعاينة',
    live: 'جرّب المشروع', code: 'GitHub',
    previous: 'السابق', next: 'التالي',
  },
};

export type V8Copy = (typeof v8Copy)['en'] | (typeof v8Copy)['ar'];
