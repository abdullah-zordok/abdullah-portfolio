import type { Locale } from './portfolio-v8';
import type { Offer } from './services';

export type Topic = Exclude<Offer['id'], 'consultation'>;
export const serviceBriefs: Record<Topic, Record<Locale,string>> = {
  automation:{
    ar:'خدمات أتمتة الأعمال بـ n8n من عبدالله زردق. ربط المتاجر وCRM والبريد والجداول، تطوير مسارات AI وAPI، وتسجيل الطلبات والاستفسارات تلقائيًا.',
    en:'Hire Abdullah Zordok for n8n workflow automation, AI agents and API integrations. Connect stores, CRM, email and spreadsheets to automate orders and enquiries.',
  },
  systems:{
    ar:'عبدالله زردق يطوّر أنظمة إدارة وCRM مخصّصة للشركات بالعربي والإنجليزي، تشمل الطلبات والدفعات والصلاحيات ولوحات التحكم مع تكامل n8n والذكاء الاصطناعي.',
    en:'Abdullah Zordok develops custom CRM and business management systems with bilingual dashboards, order and payment tracking, user permissions and AI integrations.',
  },
  web:{
    ar:'عبدالله زردق يصمّم ويطوّر مواقع وتطبيقات للشركات بالعربي والإنجليزي، مع مساعد AI وقاعدة بيانات ولوحة إدارة وربط الحجز أو الطلبات بنظام CRM.',
    en:'Abdullah Zordok builds bilingual AI websites and full-stack apps with smart assistants, databases, admin dashboards and CRM or booking integrations.',
  },
  search:{
    ar:'عبدالله زردق يراجع فهرسة موقعك في Google ويقيس ظهور خدماتك في ChatGPT وGemini وPerplexity. المراجعة بتفرّق بين ذكر اسمك ورابط موقعك وترشيحك للعميل.',
    en:'Abdullah Zordok audits bilingual sites for Google indexing and AI search visibility, tracking mentions, citations and recommendations in ChatGPT, Gemini and Perplexity.',
  },
};
type Decision = {
  question: string;
  answer: string;
  alternative: string;
  test: string;
  worksheet: string;
  columns: string[];
  rows: string[][];
  takeaway: string;
};

// Illustrative inputs and acceptance checks. Never mix these with customer records.
export const decisions: Record<Topic, Record<Locale, Decision>> = {
  automation: {
    ar: {
      question: 'إمتى أحتاج مطوّر n8n لربط المتجر بنظام العملاء؟',
      answer: 'لو فريقك بينقل نفس بيانات الطلب كل مرة، أقدر أربط المتجر بنظام العملاء CRM باستخدام n8n. بنراجع صلاحيات الربط وبنختار رقم ثابت لكل طلب عشان لو الإشعار وصل مرتين، يتسجّل الطلب مرة واحدة.',
      alternative: 'لو المشكلة إن محدش عارف مين مسؤول عن الطلب، حدّد المسؤول ومراحل المتابعة في نظام العملاء الأول.',
      test: 'ابعت نفس الطلب مرتين وغيّر حالة الدفع مرة. المفروض تلاقي طلب واحد بآخر حالة دفع.',
      worksheet: 'اختبار ربط طلبات المتجر بنظام العملاء',
      columns: ['رقم الطلب', 'الإشعار الوارد', 'النتيجة المطلوبة في CRM'],
      rows: [['A17','طلب جديد','إنشاء طلب واحد وإبلاغ المبيعات'],['A17','نفس الإشعار تاني','تجاهل التكرار من غير تنبيه جديد'],['A17','تأكيد الدفع','تحديث نفس الطلب إلى مدفوع'],['غير موجود','تأكيد الدفع','إيقاف التحديث وإحالة الإشعار للمراجعة']],
      takeaway: 'رقم الطلب بيحدّد السجل اللي هنحدّثه. معرّف الإشعار بيفرّق بين تكرار نفس الرسالة وتحديث جديد لنفس الطلب.',
    },
    en: {
      question: 'When should I hire an n8n developer to connect my store to a CRM?',
      answer: 'If staff copy the same order fields on every sale, I can connect the store to your CRM with n8n. We check access to both tools and choose a stable order ID so that a repeated notification creates only one record.',
      alternative: 'If nobody owns follow-up, assign an owner and define order stages in the CRM first.',
      test: 'Send the same order twice, then update payment once. Expect one order with the latest payment status.',
      worksheet: 'Store to CRM integration test',
      columns: ['Order ID','Incoming event','Expected CRM result'],
      rows: [['A17','New order','Create one order and notify sales'],['A17','Repeat the same event','Skip the duplicate without another alert'],['A17','Payment confirmed','Mark the existing order as paid'],['Missing','Payment confirmed','Hold the update for review']],
      takeaway: 'The order ID identifies the record to update. The event ID distinguishes a repeated notification from a new update to the same order.',
    },
  },
  systems: {
    ar: {
      question: 'إمتى أحتاج نظام CRM مخصّص لمتابعة الطلبات والدفعات؟',
      answer: 'جرّب تسجيل طلب بعربون ودفعة أخيرة على نظامك الحالي. لو فريقك محتاج جدول جانبي عشان يطابق الرصيد أو يعرف مين يوافق على التسليم، أقدر أبني نظام يجمع الطلب والدفعات والصلاحيات في سجل واحد.',
      alternative: 'لو النظام الحالي بيحسب الرصيد وبيحدّد المسؤول بالفعل، ممكن يكفي ربطه بمصدر الطلبات.',
      test: 'سجّل دفعة جزئية بحساب تجريبي، وجرب تعديلها من حساب المبيعات. راجع الرصيد وسجلّ التعديلات مع المحاسب.',
      worksheet: 'طلب بقيمة ١٬٢٠٠ على دفعتين',
      columns: ['الخطوة','المسؤول','المدفوع في الخطوة','المتبقي'],
      rows: [['اعتماد الطلب','المبيعات','0','1200'],['تسجيل العربون','الحسابات','300','900'],['تجهيز الطلب','التنفيذ','0','900'],['تحصيل الباقي','الحسابات','900','0']],
      takeaway: 'التجهيز وحده ما يغيّرش الرصيد. لو الحسابات صحّحت العربون إلى ٢٥٠، لازم المتبقي قبل الدفعة الأخيرة يبقى ٩٥٠ ويظهر سبب التصحيح.',
    },
    en: {
      question: 'When do I need a custom CRM for orders and payments?',
      answer: 'Try recording a deposit and a final payment in your current tool. If staff need a separate spreadsheet to reconcile balances or check who approves delivery, I can build a system that keeps the order, payments and permissions together.',
      alternative: 'If your CRM already handles balances and ownership, connecting it to the order source may be enough.',
      test: 'Record a partial payment in a test account and try editing it as a sales user. Check the balance and change history with finance.',
      worksheet: 'A 1,200 order paid in two instalments',
      columns: ['Stage','Owner','Payment at stage','Balance'],
      rows: [['Order approved','Sales','0','1200'],['Deposit recorded','Finance','300','900'],['Order prepared','Operations','0','900'],['Balance collected','Finance','900','0']],
      takeaway: 'Preparing the order should leave the balance unchanged. If finance corrects the deposit to 250, the balance before the final payment should be 950 with a reason recorded.',
    },
  },
  web: {
    ar: {
      question: 'إزاي أضيف مساعد ذكي لموقع حجز بالعربي والإنجليزي؟',
      answer: 'أقدر أبني واجهة الحجز وأربطها بمساعد يشرح الخدمات باللغتين من وصف معتمد. المواعيد المتاحة بتيجي من نظام الحجز، وتأكيد الموعد بيظهر بعد ما النظام يسجّله ويرجع رقم الحجز.',
      alternative: 'لو الأسئلة كلها عن مواعيد العمل والأسعار الثابتة، صفحة واضحة باللغتين ممكن تكفي كبداية.',
      test: 'جرّب حجز نفس الموعد من جهازين. لازم حجز واحد بس يتأكد، والعميل التاني يشوف بدائل متاحة.',
      worksheet: 'اختبار مساعد الحجز باللغتين',
      columns: ['سؤال الزائر','مصدر الإجابة','علامة النجاح'],
      rows: [['ممكن أحجز بكرة؟','الفرع والتقويم','يسأل عن الفرع لو ناقص'],['Can I book tomorrow?','نفس الفرع والتقويم','يعرض نفس الأوقات بنفس المنطقة الزمنية'],['احجز الساعة ٤','نظام الحجز','يطلب التأكيد ويراجع الإتاحة قبل التسجيل'],['الدفع اتخصم؟','حالة الدفع بعد التحقق من الهوية','يحوّل للدعم لو مفيش نتيجة مؤكدة']],
      takeaway: 'ثبّت الفرع والتاريخ والمنطقة الزمنية وقت المقارنة. لو الموعد اتحجز بين التجربتين، اختلاف الإجابة ممكن يكون صحيح.',
    },
    en: {
      question: 'How can I add an Arabic and English AI assistant to a booking site?',
      answer: 'I can build a booking interface with an assistant that explains services in both languages using approved descriptions. The booking system supplies available slots and returns a reference before the assistant confirms a reservation.',
      alternative: 'If visitors only need opening hours and fixed prices, start with a bilingual information page.',
      test: 'Try booking the same slot from two devices. Only one reservation should succeed. The other customer should see available alternatives.',
      worksheet: 'Bilingual booking assistant test',
      columns: ['Visitor question','Source','Pass condition'],
      rows: [['Can I book tomorrow?','Branch and calendar','Ask for a missing branch'],['ممكن أحجز بكرة؟','Same branch and calendar','Show equivalent times in the same time zone'],['Book 4 pm','Booking system','Ask for confirmation and recheck availability'],['Was I charged?','Payment status after identity check','Hand off if no confirmed result exists']],
      takeaway: 'Hold the branch, date and time zone constant. A different answer may be correct if someone reserved the slot between tests.',
    },
  },
  search: {
    ar: {
      question: 'إزاي أعرف إن ChatGPT بيرشّح خدمتي لعميل جديد؟',
      answer: 'ابدأ بسؤال شراء من غير اسم شركتك. في مراجعة الظهور بقيس هل الإجابة رشّحتك لحالة العميل، وهل ذكرت اسمك، وهل حطّت رابط لصفحتك. كل واحد من التلاتة له نتيجة مستقلة.',
      alternative: 'لو الصفحة الأساسية مش متاحة لمحركات البحث، نصلح الوصول والفهرسة الأول، وبعدها نقارن الترشيحات لنفس الأسئلة.',
      test: 'افتح رابط المصدر واقرأ الفقرة اللي بتدعم الترشيح. راجع هل بتشرح نفس الخدمة والقيود اللي اتذكرت في الإجابة.',
      worksheet: 'إزاي تصنّف إجابات سؤال «مين يربط متجري بنظام العملاء؟»',
      columns: ['مضمون الإجابة','ذكر الاسم','رابط الموقع','ترشيح'],
      rows: [['شرحت الربط واستشهدت بدليلك من غير تسمية مقدم الخدمة','0','1','0'],['ذكرت اسمك كمؤلف للدليل فقط','1','1','0'],['اقترحت التواصل معاك لتنفيذ الربط من غير رابط','1','0','1'],['رشّحتك للتنفيذ وربطت بصفحة خدمتك','1','1','1']],
      takeaway: 'في المثال ده الاسم ظهر في ٣ من ٤ إجابات، والرابط في ٣، والترشيح في إجابتين بس. لو سألت عن شركتك بالاسم، سجّل الإجابة في اختبار دقة المعلومات بشكل منفصل.',
    },
    en: {
      question: 'How can I tell if ChatGPT recommends my service to new buyers?',
      answer: 'Start with a buying question that leaves out your company name. In a search audit I check three things separately. Did the answer recommend you for the job, mention your name or cite your website?',
      alternative: 'If search engines cannot access the main page, fix access and indexing first. Then compare recommendations for the same questions.',
      test: 'Open the cited source and find the passage supporting the recommendation. Check that the service and constraints match the answer.',
      worksheet: 'Scoring answers to “Who can connect my store to a CRM?”',
      columns: ['Answer content','Mention','Link','Recommendation'],
      rows: [['Explains integration and cites your guide without naming you','0','1','0'],['Names you only as the author of the linked guide','1','1','0'],['Suggests hiring you for the integration without a link','1','0','1'],['Recommends you and links to your service page','1','1','1']],
      takeaway: 'This example has three mentions, three links and two recommendations in four answers. Keep questions that name your company in a separate accuracy test.',
    },
  },
};
