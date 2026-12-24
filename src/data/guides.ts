import type { Locale } from './portfolio-v8';
import type { Topic } from './decisions';

type Article = { title: string; summary: string; steps: [string,string][] };
export type Guide = { slug: string; topic: Topic } & Record<Locale, Article>;

export const guides: Guide[] = [
  {
    slug:'measure-ai-visibility',topic:'search',
    ar:{
      title:'قياس ظهور شركتك في إجابات الذكاء الاصطناعي مع حاسبة الترشيح',
      summary:'اسأل عن خدمتك من غير اسم شركتك على ChatGPT وGemini وPerplexity. سجّل الترشيح وذكر الاسم ورابط المصدر كل واحد لوحده، وقارن نفس الأسئلة بمرور الوقت.',
      steps:[
        ['افصل سؤال الترشيح عن سؤال الاسم','جرّب «مين بيطوّر أنظمة لإدارة المخازن بالعربي؟» من غير اسمك. بعدين اسأل عن شركتك بالاسم عشان تراجع دقة الوصف. ما تحسبش إجابة السؤال التاني ضمن الترشيحات.'],
        ['سجّل النتيجة بطريقة تقدر تكرّرها','ابدأ محادثة جديدة لكل سؤال. سجّل التاريخ واللغة والسوق والمنصة وهل البحث مفعّل. احتفظ برابط الصفحة المُستشهد بيها، وراجع هل فعلًا بتدعم الإجابة.'],
        ['احسب الذكر والاستشهاد بشكل منفصل','مثال افتراضي من عشر إجابات صالحة، أربع إجابات ذكرت الشركة واتنين فيهم رابط لموقعها. نسبة الذكر ٤٠٪ والاستشهاد ٢٠٪. العيّنة دي بتوصف الأسئلة المختارة بس.'],
        ['اربط الإجابة بخطوة تجارية','لو صفحة بتتذكر كتير من غير استفسارات، افتحها على الموبايل وراجع هل الزائر يقدر يفهم الخدمة ويبدأ محادثة. قارن ضغطات واتساب بعدد الاستفسارات المناسبة فعلًا.'],
      ],
    },
    en:{
      title:'How to measure AI search visibility with a recommendation calculator',
      summary:'Ask ChatGPT, Gemini and Perplexity the same buyer questions without naming your company. Track recommendations, mentions and links separately over time.',
      steps:[
        ['Separate discovery from brand checks','Ask “Who builds inventory systems with Arabic interfaces?” without mentioning your business. Ask about your name separately to check accuracy. Exclude that second question from discovery rates.'],
        ['Keep a repeatable log','Start a new conversation per question. Record the date, language, market, platform and whether search was enabled. Save cited URLs and verify that each page supports the answer.'],
        ['Use separate denominators for separate samples','In ten valid answers, four mentions and two answers linking to your domain yield 40% mentions and 20% citations. This hypothetical result only describes that particular set of questions.'],
        ['Check what happens after the click','If a frequently cited page attracts few enquiries, check it on mobile. Can buyers understand the offer and start a conversation? Compare WhatsApp clicks with qualified enquiries.'],
      ],
    },
  },
  {
    slug:'first-n8n-workflow',topic:'automation',
    ar:{
      title:'أتمتة طلبات المتجر باستخدام n8n من غير تكرار في CRM',
      summary:'جرّب قالبين مجانيين لمعالجة إشعارات الطلبات وتوزيع طلبات عروض الأسعار. احسب وقت الشغل اليدوي اللي ممكن توفّره قبل ما تربط متجرك بنظام العملاء.',
      steps:[
        ['إزاي تفرّق بين إشعار مكرر وتحديث جديد؟','في المثال، A17 هو رقم الطلب. أول إشعار E1 بيطلب إنشاء سجل. لو وصل E1 تاني بنفس التفاصيل، تجاهله. لما يوصلك E2 لنفس الطلب بتأكيد الدفع، حدّث السجل الموجود. لو معرّف الإشعار اتكرّر بمحتوى مختلف، وقّف التعديل وراجع المصدر.'],
        ['جهّز سجل يفضل موجود بين تشغيل والتاني','في الربط الفعلي، استخدم رقم المتجر مع رقم الطلب لتحديد السجل. خزّن معرّف الإشعار وحالة تنفيذه في قاعدة بيانات فيها قيد يمنع تكرار نفس المعرّف لنفس المتجر. لو الاتصال انقطع بعد إنشاء الطلب، راجع النتيجة في نظام العملاء قبل ما تعيد المحاولة.'],
        ['احسب الوقت اللي بتستهلكه المهمة','لو نقل طلب بياخد ٣ دقايق وبيتكرر ٢٠ مرة في اليوم، يبقى عندك ساعة شغل يدوي يوميًا. اخصم وقت المراجعة والصيانة قبل تقدير التوفير.'],
        ['حدّد البيانات الضرورية','في طلب عرض سعر تجريبي، اختار رقم طلب ووقت الاستلام ونوع الخدمة. جرّب بيانات مصطنعة قبل توصيل الحسابات الفعلية.'],
        ['اختبر الاستثناءات قبل التشغيل','شغّل نفس الطلب مرتين وتأكد إن فيه سجل واحد. جرّب طلب ناقص واتأكد إنه بيوصل لشخص يراجعه. افصل الربط في بيئة الاختبار وراقب التنبيه.'],
      ],
    },
    en:{
      title:'n8n store automation without duplicate CRM orders',
      summary:'Try two free n8n templates for order events and quote routing. Estimate the manual work you could save before connecting your store to a CRM.',
      steps:[
        ['Distinguish a retry from a payment update','A17 identifies the order. Event E1 asks you to create it. Skip another E1 with the same details. When E2 confirms payment on A17, update the existing order. If an event ID arrives with different details, pause and check the source.'],
        ['Keep a record between runs','In production, identify an order by store and order ID. Persist event IDs and processing status with a unique constraint per store and event. If a connection drops after order creation, reconcile with the CRM before retrying.'],
        ['Estimate manual effort','Three minutes per request across twenty requests is an hour a day. Subtract review and maintenance time before estimating savings.'],
        ['Define minimum inputs','For a trial quote request, use an ID, timestamp and service type. Start with synthetic records before connecting live accounts.'],
        ['Test the exceptions','Run the same request twice and check for one record. Route missing fields to human review. Disconnect a test integration and verify the alert.'],
      ],
    },
  },
  {
    slug:'crm-or-automation',topic:'systems',
    ar:{
      title:'محتاج نظام CRM جديد ولا ربط الأدوات الحالية؟',
      summary:'لو كل أداة بتؤدي دورها والمشكلة في نقل البيانات، جرّب الربط. لو محدش عارف حالة الطلب أو المسؤول عنه، راجع نظام إدارة العملاء نفسه.',
      steps:[
        ['تتبّع طلب واحد','اطلب من موظفين يحددوا آخر اتفاق مع عميل وميعاد المتابعة. لو الإجابتين مختلفتين، اتفقوا على سجل مرجعي واحد قبل أي ربط.'],
        ['اختبر الصلاحيات','حدّد مين يعدّل السعر ومين يعتمد الخصم ومين يشوف البيانات. جرّب ده في النظام الحالي بحسابات اختبار مختلفة.'],
        ['قارن تكلفة التغيير','قارن الاشتراكات والربط والصيانة مع تكلفة بناء نظام ونقل البيانات وتدريب الفريق. استخدم نفس عدد المستخدمين ونفس الفترة في المقارنة.'],
      ],
    },
    en:{
      title:'Do you need a new CRM or better integrations?',
      summary:'Try integration if the tools work individually but staff copy data between them. Revisit the CRM if nobody can tell who owns a request or its status.',
      steps:[
        ['Trace one request','Ask two teammates for the last agreement and next follow-up date. If they disagree, choose a single authoritative record before connecting tools.'],
        ['Test permissions','Define who changes prices, approves discounts and sees records. Test those permissions with separate accounts.'],
        ['Compare the full cost','Compare subscriptions, integration and maintenance against building, migrating records and training the team. Use the same period and user count.'],
      ],
    },
  },
  {
    slug:'test-ai-assistant',topic:'web',
    ar:{
      title:'إزاي تختبر مساعد ذكي قبل إضافته لموقعك؟',
      summary:'جرّبه على إجابة معروفة وسؤال ناقص وطلب خارج صلاحياته. قرّر قبل التجربة إمتى يجاوب وإمتى يرجع لموظف.',
      steps:[
        ['اختبر مصدر الإجابة','اسأل عن سياسة الاسترجاع بالعربي والإنجليزي. قارن كل شرط بالنص المعتمد وتأكد إن المساعد يقدر يشير للصفحة الصحيحة.'],
        ['اختبر سؤال ناقص','اكتب «بكام التوصيل؟» من غير مدينة. لو السعر حسب المنطقة، الإجابة المناسبة طلب المدينة قبل إعطاء سعر.'],
        ['افصل الإجابة عن تنفيذ الإجراء','جرّب طلب إلغاء في بيئة تجريبية. تأكد إن النظام بيتحقق من هوية المستخدم وصلاحيته وبيطلب تأكيده قبل التنفيذ.'],
      ],
    },
    en:{
      title:'How to test an AI assistant before launch',
      summary:'Test a known answer, a missing detail and an action outside the assistant’s authority. Decide when to hand over to a person.',
      steps:[
        ['Verify the source','Ask for the returns policy in Arabic and English. Check each condition against approved text and verify that the assistant links to the correct page.'],
        ['Remove a key detail','Ask “How much is delivery?” without giving a city. If pricing depends on location, the assistant should ask for the city.'],
        ['Separate advice from action','Request cancellation in a test environment. Check that the application verifies identity and permission and asks for confirmation before acting.'],
      ],
    },
  },
];

export const guidePath = (guide: Guide) => '/insights/' + guide.slug;
