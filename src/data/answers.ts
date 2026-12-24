import type { Locale } from './portfolio-v8';
import type { Offer } from './services';

type Copy = {
  title: string;
  example: string;
  questions: [string, string][];
};
export const answers: Record<Offer['id'], Record<Locale, Copy>> = {
  search: {
    ar: {
      title: 'تحسين الظهور في Google وإجابات الذكاء الاصطناعي',
      example: 'شركة بتقدّم أنظمة مخازن وصفحتها بتقول «حلول متكاملة». لما مدير مخزن يسأل «هل أقدر أنقل بيانات الأصناف من Excel؟» مش هيلاقي إجابة. لو النظام بيدعم الاستيراد، نوضح الصيغ المقبولة، إزاي بيتعامل مع التكرار، ونضيف نموذج ملف من غير بيانات عملاء.',
      questions: [
        ['إيه الفرق بين SEO وAEO وGEO وLLMO؟','SEO بيساعد محركات البحث تكتشف صفحاتك وتفهمها. AEO بيركّز على إجابة سؤال محدد. في GEO بنتابع ظهور اسمك والاستشهاد بصفحاتك في الإجابات التوليدية. وLLMO هنا معناه تنظيم المعلومات عن نشاطك عشان يسهل استرجاعها بدقة.'],
        ['هل ممكن تضمن إن ChatGPT يرشّح شركتي؟','مفيش ضمان للترشيح أو لترتيب ثابت. بنقيس ذكر الاسم ووجود رابط للموقع كل واحد لوحده، وبنقارن الإجابات لنفس الأسئلة مع تسجيل التاريخ والمنصة واللغة.'],
        ['إيه اللي هستلمه بعد المراجعة؟','قائمة مشاكل مرتبة حسب تأثيرها، وصفحات مقترحة لكل سؤال، وتقرير بالوضع قبل التعديل. لو اتفقنا على التنفيذ، بنوثّق التغييرات ونراجع بعدها الفهرسة والزيارات وضغطات التواصل.'],
        ['هل لازم أغيّر تصميم موقعي؟','ممكن نبدأ من غير إعادة تصميم. بنراجع الصفحات اللي المفروض تجيب عملاء، ونشوف هل المشكلة في الوصول للمحتوى أو وضوح العرض أو صعوبة التواصل.'],
      ],
    },
    en: {
      title: 'SEO and AI search optimization',
      example: 'An inventory vendor describes its product as an “all-in-one solution”. A warehouse manager wants to know whether Excel imports work. If supported, the page can show accepted formats, how duplicates are handled and a sample import file with no customer data.',
      questions: [
        ['How do SEO, AEO, GEO and LLMO differ?', 'SEO helps search engines discover and understand pages. AEO focuses on answering a specific question. GEO looks at mentions and citations in generated answers. LLMO here means organizing business information for accurate retrieval.'],
        ['Can you guarantee a ChatGPT recommendation?', 'No provider controls recommendations or rankings. I track mentions separately from citations and compare a fixed set of questions by date, language and platform.'],
        ['What does the audit deliver?', 'A prioritized issue list, a map of buyer questions to pages and a baseline report. If we agree on implementation, we document changes and review indexing, visits and contact clicks.'],
        ['Will I need a redesign?', 'We can start with existing pages. First we check whether people can find the page, understand the offer and reach you.'],
      ],
    },
  },
  automation: {
    ar: {
      title:'خدمات أتمتة الأعمال باستخدام n8n وربط الأنظمة والذكاء الاصطناعي',
      example:'طلب عرض سعر يوصل بالإيميل. المسار يراجع رقم الطلب، ويسجّل العميل في نظام المبيعات مرة واحدة، ويبلّغ الموظف المسؤول. لو رقم التواصل ناقص يتحوّل الطلب للمراجعة.',
      questions:[
        ['إيه هي خدمة أتمتة الأعمال بـ n8n؟','بناء مسارات عمل تربط الأدوات ببعضها من خلال API وWebhooks. مثلًا تسجيل طلبات المتجر في CRM، توزيع استفسارات الموقع على المبيعات، أو تجهيز تقرير دوري من البيانات الموجودة بالفعل.'],
        ['هل ممكن تعمل أتمتة بالذكاء الاصطناعي وAI Agents باستخدام n8n؟','ممكن نضيف نموذج ذكاء اصطناعي لاستخراج البيانات من رسالة أو تصنيف استفسار أو اقتراح رد. بنحدد الأدوات المتاحة للنموذج، ونطلب موافقة بشرية للقرارات الحساسة زي تعديل دفعة أو إرسال عرض سعر.'],
        ['هل ينفع ربط Google Sheets أو واتساب أو المتجر الحالي مع n8n؟','نراجع الـAPI والصلاحيات المتاحة لكل أداة. مثلًا استفسار من نموذج الموقع يمر على n8n، يتسجل في CRM أو Google Sheets، ويتبعت إشعار للفريق عبر قناة معتمدة. ربط واتساب يعتمد على توفر WhatsApp Business API لدى العميل.'],
        ['هل أقدر أشغّل n8n على السيرفر الخاص بشركتي؟','ممكن استخدام n8n Cloud أو استضافة ذاتية حسب حجم التشغيل وخصوصية البيانات. قبل الاختيار نحدد طريقة حفظ بيانات الاتصال، النسخ الاحتياطي، مراقبة فشل المسارات وتحديثات النظام.'],
        ['هل لازم أغيّر الأدوات اللي شغال بيها؟','غالبًا نقدر نحتفظ بيها لو بتسمح بالربط وبتوفّر الصلاحيات المطلوبة. قبل التنفيذ بنختبر قراءة طلب تجريبي وكتابته في النظام التاني.'],
        ['إيه اللي يحصل لو الربط وقف؟','بنحدّد طريقة تنبيه المسؤول وإعادة المحاولة، ونستخدم رقم ثابت للطلب عشان إعادة التشغيل ما تكرّرش تسجيله.'],
        ['إزاي نحدّد تكلفة الأتمتة؟','ابعت مثال من غير بيانات حساسة، وعدد المرات اللي المهمة بتتكرّر فيها، والأدوات والخطوات اللي محتاجة موافقة. ده بيوضح نطاق التنفيذ وتكاليف التشغيل.'],
      ],
    },
    en: {
      title:'n8n Automation Services, AI Workflows & CRM Integration',
      example:'A quote request arrives by email. The workflow checks its reference, creates a single sales record and alerts the owner. Missing contact details send it to a review queue.',
      questions:[
        ['What does an n8n automation developer do?','I design and build workflows connecting existing apps through APIs and webhooks. Typical use cases include sending store orders to a CRM, routing website enquiries to sales and preparing recurring reports.'],
        ['Can you build AI automations and AI agents in n8n?','AI can extract structured information from messages, classify enquiries or draft replies. We limit the tools an AI agent can access and require human approval for sensitive actions such as payment changes or sending quotations.'],
        ['Can n8n connect Google Sheets, WhatsApp and my store?','We first check the APIs and account permissions. A website enquiry can be routed through n8n to a CRM or Google Sheets, then notify the right team. WhatsApp integration depends on access to the official WhatsApp Business API.'],
        ['Can my company self-host n8n?','We compare n8n Cloud with self-hosting based on workload and data requirements, then agree on credential handling, backups, workflow failure monitoring and updates.'],
        ['Can I keep my existing tools?', 'Usually, if they support integration and you have permission. A test request verifies that we can read from one tool and write to the other.'],
        ['What if an integration fails?', 'We agree on alerts and retries. A stable request ID prevents a retry from creating another order.'],
        ['What affects the cost?', 'Share a redacted example, frequency, tools and approval steps. These define the work and help estimate operating costs.'],
      ],
    },
  },
  systems: {
    ar: {
      title:'تطوير أنظمة إدارة الشركات وCRM بالذكاء الاصطناعي',
      example:'شركة بتنفّذ طلبات حسب المقاس. المبيعات تسجّل الاتفاق، والإنتاج يشوف المواصفات، والحسابات تتابع الدفعات. كل فريق يشوف البيانات اللي محتاجها في نفس الطلب.',
      questions:[
        ['هل ممكن بناء نظام إدارة مخصص بالذكاء الاصطناعي وربطه بـ n8n؟','نقدر نربط نظام الطلبات والمبيعات بمسارات n8n ونضيف ذكاء اصطناعي لتصنيف الاستفسارات أو تلخيص ملاحظات العملاء. أرقام المبيعات والأرصدة تتحسب بقواعد النظام وتظل عمليات التعديل مقيدة بالصلاحيات.'],
        ['إيه اللي أحتاجه قبل طلب تطوير نظام إدارة لشركتي؟','حدد أقسام الشركة اللي هتستخدم النظام، مراحل الطلب أو الخدمة، صلاحيات كل موظف، والبيانات اللي بتتسجل حاليًا في Excel أو الأنظمة الموجودة. نبدأ بعملية واحدة قابلة للاختبار من البداية للنهاية.'],
        ['أختار نظام جاهز ولا نظام مخصص؟','جرّب طلب حقيقي من أوله لآخره على النظام الجاهز. لو العمليات الأساسية بتتم من غير جداول جانبية، ابدأ بيه. لو بتضطر تعيد إدخال البيانات أو تتجاوز الصلاحيات، ساعتها ندرس التخصيص.'],
        ['هل ينفع ننقل بيانات Excel؟','نراجع الأعمدة والتكرار ونجرّب عيّنة أولًا. بعد النقل بنطابق عدد السجلات والأرصدة مع الأصل قبل اعتماد النظام.'],
        ['نبدأ بأنهي جزء؟','اختار عملية واحدة ليها بداية ونهاية واضحتين، زي تحويل عرض سعر لطلب. حدّد مين بيوافق ومين ينفّذ وإيه اللي الإدارة محتاجة تشوفه.'],
      ],
    },
    en: {
      title:'Custom CRM and AI Business Systems Development',
      example:'For a made-to-order business, sales records the agreement, production sees specifications and finance tracks deposits. Each team sees the fields it needs on the same order.',
      questions:[
        ['Can you build a custom AI business system with n8n integration?','An order and sales system can use n8n workflows and AI for enquiry classification or summarizing customer notes. Sales and balance calculations remain governed by business rules, and changes require the appropriate permissions.'],
        ['What should I prepare before developing custom business software?','List the teams, process stages, user permissions and data currently stored in spreadsheets or existing systems. Start with one complete process the team can test end to end.'],
        ['Should I buy a CRM or build one?', 'Run a typical order through an existing tool. If core tasks work without side spreadsheets, start there. Consider customization when staff must re-enter data or bypass permissions.'],
        ['Can you migrate Excel data?', 'We map columns, check duplicates and test a sample. Before cutover we reconcile counts and balances against the original.'],
        ['Which module should come first?', 'Pick a process with a clear start and finish, such as converting a quote into an order. Identify approvers, operators and the report management needs.'],
      ],
    },
  },
  web: {
    ar: {
      title:'تصميم وتطوير مواقع وتطبيقات بالذكاء الاصطناعي للشركات',
      example:'في موقع حجز، الزائر يسأل عن الفرق بين خدمتين. المساعد يشرح من وصف الخدمات المعتمد. نظام الحجز يراجع المواعيد ويعرض المتاح، والعميل يؤكد اختياره بنفسه.',
      questions:[
        ['هل ممكن تصميم موقع شركة متكامل مع CRM وn8n؟','ممكن بناء موقع يستقبل طلبات الخدمة أو الحجز، ويرسل البيانات لنظام العملاء من خلال API أو n8n. نختبر وصول الطلب مرة واحدة وتأكيده، حتى لو اتكرر الإشعار.'],
        ['إيه الفرق بين موقع عادي وموقع متكامل مع AI؟','الموقع المتكامل مع AI ممكن يقدم بحث ذكي أو مساعد يجاوب من محتوى الخدمات المعتمد أو قاعدة معرفة الشركة. بيانات الحجز والدفع وحسابات المستخدمين تظل مرتبطة بالنظام وقاعدة البيانات.'],
        ['أبدأ بموقع ولا تطبيق موبايل؟','لو العميل بيوصل من البحث أو رابط وبيطلب مرة كل فترة، الموقع المتجاوب بداية مناسبة. الاستخدام اليومي أو العمل بدون إنترنت ممكن يبرّر تطبيق موبايل.'],
        ['إزاي نحدّ من الإجابات الغلط؟','نحدّد المصادر المسموح بيها، ونختبر أسئلة ليها إجابات معروفة وأخرى خارج النطاق. لو مفيش معلومة موثوقة، المساعد يطلب توضيح أو يحوّل السؤال لشخص.'],
        ['إيه اللي بيحدد مدة التنفيذ؟','عدد أنواع المستخدمين، وطرق الدفع والربط، وحجم المحتوى الجاهز. نحدّد أول رحلة كاملة للعميل ونقدّرها قبل إضافة مزايا تانية.'],
      ],
    },
    en: {
      title:'AI Website and Full-Stack App Development for Businesses',
      example:'On a booking site, an assistant compares two services using approved descriptions. The booking system checks actual availability, and the customer confirms the slot.',
      questions:[
        ['Can you build a business website integrated with CRM and n8n?','Yes. A website can accept service enquiries or bookings and connect them to the CRM through an API or n8n. We test that requests are registered only once and that confirmation reaches the customer.'],
        ['What can an AI-integrated website do?','It can offer smart search or an AI assistant answering from approved service content or a company knowledge base. Bookings, payments and user accounts remain connected to the application and database.'],
        ['Website or mobile app first?', 'A responsive website is a good start for occasional buyers coming from a link or search. Daily use or offline access may justify a mobile app.'],
        ['How do you reduce wrong answers?', 'Use approved sources and test known questions alongside out-of-scope ones. If evidence is missing, the assistant should clarify or hand over to a person.'],
        ['What determines the timeline?', 'User roles, payment and integration requirements, and content readiness. We estimate one complete customer journey before adding more features.'],
      ],
    },
  },
  consultation: {
    ar: {
      title:'جلسة استشارية فردية لتخطيط مشروعك التقني',
      example:'لو الطلبات بتضيع بين الرسائل والجداول، نرسم رحلة طلب واحد ونشوف هل المشكلة في خطوة نقل البيانات ولا في غياب مسؤول واضح للمتابعة. كل سبب منهم محتاج حل مختلف.',
      questions:[
        ['هل الحجز متاح حاليًا؟','الحجز لسه ما فتحش. لما الجلسات تتاح هتلاقي طريقة الحجز هنا.'],
        ['أجهّز إيه قبل الجلسة؟','وصف قصير للمشكلة ومثال واحد من غير معلومات شخصية وقائمة بالأدوات اللي بتستخدمها والقرار اللي محتاج تاخده.'],
      ],
    },
    en: {
      title:'One-to-one technical project consultation',
      example:'If orders get lost between chats and spreadsheets, trace one request. A missing data transfer and a missing follow-up owner call for different solutions.',
      questions:[
        ['Are bookings open?', 'Booking is coming soon. Instructions will appear here when sessions become available.'],
        ['How should I prepare?', 'Bring a short description, one anonymized example, the tools you use and the decision you need to make.'],
      ],
    },
  },
};
