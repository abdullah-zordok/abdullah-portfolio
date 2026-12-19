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
    servicesEyebrow: 'Services', servicesTitle: ['How I can ', 'help', ''] as const,
    services: [
      ['Websites & stores', 'I speed up apps and stores and make buying easier. DAAR lets shoppers check the fit before ordering.'],
      ['AI & automation', 'I automate routine tasks so teams get more done. In Masarifi, AI turns a voice note into an expense you can review.'],
      ['Connected systems', 'I bring sales and costs together so your team can see each product’s margin, as in StorePilot.'],
    ],
    ctaTitle: 'Ready to start?',
    ctaNote: 'Send me a couple of lines about your idea and your goal. We’ll work out what to build first within your budget.',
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
    feedbackEyebrow: 'الآراء', feedbackTitle: ['آراء ', 'العملاء', ''] as const, feedbackNote: 'لا توجد ملفات بعد',
    feedback: [
      { kind: 'image', tag: 'صورة', title: 'لقطة شاشة', note: 'مكان مؤقت للصورة' },
      { kind: 'audio', tag: 'صوت', title: 'تسجيل صوتي', note: 'مكان مؤقت للتسجيل' },
      { kind: 'video', tag: 'فيديو', title: 'فيديو', note: 'مكان مؤقت للفيديو' },
    ] as const,
    servicesEyebrow: 'الخدمات', servicesTitle: ['إزاي أقدر ', 'أساعدك', '؟'] as const,
    services: [
      ['مواقع ومتاجر', 'بسرّع التطبيقات والمتاجر وبسهّل الشراء. في دَار، العميل بيتأكّد إن الأثاث مناسب لمساحته قبل الطلب.'],
      ['الذكاء الاصطناعي', 'بزوّد إنتاجية فريقك بأتمتة المهام المتكرّرة. في مصاريفي، المساعد بيحوّل كلامك لمصروف تراجعه وتحفظه.'],
      ['أنظمة متكاملة', 'بربط المبيعات بالتكاليف في لوحة واحدة زي StorePilot، عشان فريقك يعرف هامش ربح كل منتج.'],
    ],
    ctaTitle: 'نبدأ مشروعك؟',
    ctaNote: 'احكيلي عن فكرتك وهدفك في سطرين. هنحدّد سوا أول خطوة تناسب ميزانيتك.',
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

