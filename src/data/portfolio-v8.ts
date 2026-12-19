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
    feedbackEyebrow: 'Feedback', feedbackTitle: ['Client ', 'feedback', '.'] as const, feedbackNote: 'No files yet',
    feedback: [
      { kind: 'image', tag: 'Image', title: 'Screenshot placeholder', note: 'Image will be added later' },
      { kind: 'audio', tag: 'Audio', title: 'Audio placeholder', note: 'Recording will be added later' },
      { kind: 'video', tag: 'Video', title: 'Video placeholder', note: 'Video will be added later' },
    ] as const,
    servicesEyebrow: 'Services', servicesTitle: ['Problems I’ve ', 'worked on', '.'] as const,
    services: [
      ['Choosing furniture', 'In DAAR, shoppers can try furniture in a room before deciding what fits.'],
      ['Understanding expenses', 'In Masarifi, I connected AI chat to spending reports so people can ask about their money.'],
      ['Reading sales data', 'In StorePilot, a shop owner can turn a sales file into a report without sharing the raw data.'],
    ],
    ctaTitle: 'Let’s talk.', ctaNote: 'Tell me about your project or a task that takes up too much of your team’s time.',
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
    feedbackEyebrow: 'الآراء', feedbackTitle: ['آراء ', 'العملاء', ''] as const, feedbackNote: 'لا توجد ملفات بعد',
    feedback: [
      { kind: 'image', tag: 'صورة', title: 'لقطة شاشة', note: 'مكان مؤقت للصورة' },
      { kind: 'audio', tag: 'صوت', title: 'تسجيل صوتي', note: 'مكان مؤقت للتسجيل' },
      { kind: 'video', tag: 'فيديو', title: 'فيديو', note: 'مكان مؤقت للفيديو' },
    ] as const,
    servicesEyebrow: 'الخدمات', servicesTitle: ['مشاكل ', 'اشتغلت عليها', ''] as const,
    services: [
      ['اختيار الأثاث', 'في دَار، المشتري يقدر يجرّب توزيع الأثاث في الغرفة قبل ما يقرّر إيه اللي يناسبه.'],
      ['فهم المصاريف', 'في مصاريفي، ربطت المساعد الذكي بالتقارير عشان تسأل عن مصاريفك بلغتك.'],
      ['قراءة المبيعات', 'في StorePilot، صاحب المتجر يقدر يحوّل ملف المبيعات لتقرير من غير ما يشارك بياناته الأصلية.'],
    ],
    ctaTitle: 'يلا نتكلم.', ctaNote: 'احكيلي عن مشروعك أو عن أكتر حاجة بتاخد وقت فريقك كل يوم.',
    footerName: 'اسم مؤقت', backToTop: 'لأعلى',
    back: 'العودة للمشاريع', category: 'نوع المشروع', stack: 'التقنيات المستخدمة',
    problem: 'المشكلة', solution: 'الحل', features: 'أهم المزايا',
    gallery: ['شعار المشروع', 'عرض الكمبيوتر', 'عرض الموبايل'], zoom: 'تكبير المعاينة',
    live: 'جرّب المشروع', code: 'GitHub',
    previous: 'السابق', next: 'التالي',
  },
};

export type V8Copy = (typeof v8Copy)['en'] | (typeof v8Copy)['ar'];

