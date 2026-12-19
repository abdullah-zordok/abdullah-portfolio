import type { WorkProject } from './portfolio-v8';

export const cvCopy = {
  ar: {
    title: 'السيرة الذاتية', download: 'تحميل', print: 'طباعة', back: 'العودة للرئيسية',
    name: 'عبدالله محمود زردق', experienceLabel: 'أكثر من ٥ سنوات خبرة',
    summary: 'أطور مواقع ومتاجر وتطبيقات باستخدام React وNext.js وNode.js. أساعد الشركات على تقليل العمل اليدوي بأتمتة المهام وربط الأنظمة، وأبني أدوات ذكاء اصطناعي تتيح للمستخدمين سؤال التطبيق عن بياناتهم والتحقق من الإجابات.',
    sections: 'أقسام السيرة الذاتية', all: 'الكل', experience: 'الخبرة العملية', projects: 'مشاريع مختارة', skills: 'المهارات', education: 'التعليم',
    freelance: 'مهندس برمجيات مستقل',
    freelanceNote: 'أحلل مع أصحاب المشاريع خطوات البيع ومتابعة المدفوعات، وأربط أدواتهم عبر واجهات البرمجة لتقليل إدخال البيانات المتكرر. أقيس أيضا سرعة المواقع والتطبيقات وأعالج أسباب البطء.',
    companyRole: 'مطور ويب متكامل', period: 'يناير 2025 – أغسطس 2026',
    duties: 'تفاصيل الدور',
    experienceNote: 'شاركت مع الفريق في تصميم تطبيقات الويب وتطويرها وصيانتها. استخدمت React وNext.js للواجهات، وNode.js وExpress.js للخدمات الخلفية، وعملت مع MongoDB وSQL.',
    school: 'جامعة طنطا', courses: 'مسار التعلم التقني',
    educationNote: 'تعلمت تطوير الأنظمة الخلفية باستخدام \u2066C#\u2069 وASP.NET Core قبل التركيز على JavaScript وTypeScript.',
  },
  en: {
    title: 'Curriculum vitae', download: 'Download', print: 'Print', back: 'Back home',
    name: 'Abdullah Mahmoud Zordok', experienceLabel: '5+ years of experience',
    summary: 'I build websites, online stores and mobile apps with React, Next.js and Node.js. I automate repetitive work across business systems and build AI tools that let people ask questions about their data and verify the answers.',
    sections: 'CV sections', all: 'All', experience: 'Experience', projects: 'Selected projects', skills: 'Skills', education: 'Education',
    freelance: 'Freelance Software Engineer',
    freelanceNote: 'I map sales and payment workflows with business owners, then integrate their tools through APIs to reduce duplicate data entry. I also measure and improve web and mobile performance.',
    companyRole: 'Full-Stack Developer', period: 'Jan 2025 – Aug 2026',
    duties: 'Role details',
    experienceNote: 'Worked with the team to design, build and maintain web applications. Developed interfaces with React and Next.js and worked on backend services using Node.js, Express.js, MongoDB and SQL.',
    school: 'Tanta University', courses: 'Technical background',
    educationNote: 'I learned backend development with C# and ASP.NET Core before specializing in JavaScript and TypeScript.',
  },
};

export const cvSkills = [
  { ar: 'واجهات الويب', en: 'Web', tools: 'React, Next.js, TypeScript, JavaScript' },
  { ar: 'تطبيقات الهاتف', en: 'Mobile', tools: 'React Native, Expo' },
  { ar: 'الخوادم', en: 'Backend', tools: 'Node.js, Express.js, NestJS' },
  { ar: 'قواعد البيانات', en: 'Databases', tools: 'PostgreSQL, MongoDB, SQL' },
  {
    ar: 'الذكاء الاصطناعي', en: 'AI integration',
    description: {
      ar: 'تحليل المدخلات الصوتية وربط المساعدات الذكية ببيانات التقارير',
      en: 'Voice input processing and AI assistants connected to reporting APIs',
    },
  },
];

// Project titles and live destinations come from the same records as the case studies.
export const cvProjects = [
  {
    id: 'masarifi',
    ar: 'يسجل المستخدم مصروفاته بصوته ويراجع المبلغ والتصنيف قبل الحفظ. ربطت المساعد الذكي بخدمة التقارير لتحسب الإجمالي من العمليات الفعلية وتتيح للمستخدم مراجعتها.',
    en: 'Users log expenses by voice and review the amount and category before saving. I connected AI chat to the reporting API so users can check spending totals against the underlying transactions.',
    result: {
      ar: 'أزلت طبقة رسم إضافية، فانخفض زمن العودة للشاشة الرئيسية من 172.6 إلى 141 مللي ثانية (18.3%) في اختبار لنسختين تجريبيتين على جهاز Redmi.',
      en: 'Removing an extra rendering layer cut the time from tap to home screen by 18.3% (172.6 to 141 ms) across two test builds on a Redmi device.',
    },
  },
  {
    id: 'storepilot',
    ar: 'بنيت لوحة تقارن عدد الوحدات المبيعة بهامش الربح، ليكتشف صاحب المتجر المنتجات الرائجة ضعيفة الربحية ويختبر أثر خفض تكلفة الوحدة قبل تغييرها.',
    en: 'Built a dashboard that compares units sold with profit margins so retailers can spot low-margin bestsellers and model how a lower unit cost would affect profit.',
  },
  {
    id: 'flowdesk',
    ar: 'ربطت موافقة العميل على عرض السعر بإنشاء مهام المشروع، وجمعت الدفعات الجزئية والرصيد المتبقي في مكان واحد لتسهيل متابعة مستحقات الوكالة.',
    en: 'Automated task creation when a client approves a quote. Combined partial payments and outstanding balances in one view so agency teams can track what each client owes.',
  },
  {
    id: 'daar',
    ar: 'ربطت صور الأثاث بمخطط تفاعلي للغرف ليجرب المتسوق ترتيب القطع بمقاساتها الحقيقية ويتأكد من ملاءمتها للمساحة قبل الشراء.',
    en: 'Linked furniture photos to an interactive room planner so shoppers can arrange pieces at their actual dimensions and check the fit before ordering.',
  },
] satisfies { id: WorkProject['id']; ar: string; en: string; result?: { ar: string; en: string } }[];
