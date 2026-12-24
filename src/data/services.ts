export const offers = [
  {
    id:'consultation',
    ar:{
      name:'جلسة استشارية 1:1', link:'جلسة 1:1', title:'نحدّد سوا تبدأ بإيه وليه',
      summary:'عندك فكرة ومش عارف تبدأ منين؟ في جلسة بيني وبينك، هنقارن الحلول ونحدّد أول خطوة تناسب وقتك وميزانيتك.',
      intro:'تطوّر الموقع الحالي، تبني نظام جديد، ولا تربط الأدوات اللي بتستخدمها؟ هنراجع طريقة شغلك ونحدّد أنسب حل قبل ما تبدأ التنفيذ.',
      points:['نراجع فكرتك أو طريقة شغلك الحالية','نقارن وقت ومجهود كل حل','نحدّد دور الذكاء الاصطناعي في شغلك','نرتّب أولوياتك وخطوات التنفيذ'],
    },
    en:{
      name:'1:1 consultation', link:'1:1 session', title:'Decide what to build first',
      summary:'Have an idea but unsure where to start? We’ll compare options and pick a first step that fits your time and budget.',
      intro:'Should you improve your site, build a new system or connect your existing tools? We’ll review your workflow and decide which approach fits.',
      points:['Review your idea or current process','Compare the effort each option takes','Identify where AI could help','Leave with priorities and concrete next steps'],
    }
  },
  {
    id:'web',
    ar:{
      name:'مواقع وتطبيقات بالـAI', link:'المواقع والتطبيقات', title:'من أول شاشة لحد لوحة الإدارة',
      summary:'ببني موقعك أو تطبيقك من أول واجهة لحد لوحة الإدارة، مع مساعد ذكي يجاوب على أسئلة عملائك.',
      intro:'لو عايز تبيع منتج أو تقدّم خدمة أونلاين، ببني رحلة العميل من أول ما يدور على اللي محتاجه لحد ما يتمّ الطلب. وبضيف الذكاء الاصطناعي في الخطوة اللي هتفرق معاه.',
      points:['تصميم وتطوير مواقع ومتاجر وتطبيقات موبايل','حسابات المستخدمين وقاعدة البيانات ولوحة الإدارة','ربط الدفع والحجز والخدمات الخارجية','بحث ذكي أو مساعد يجاوب من بياناتك'],
      action:'ناقش فكرتك معايا',prompt:'احكيلي مين هيستخدم الموقع أو التطبيق، وإيه أهم حاجة محتاج يقدر يعملها من أول نسخة.'
    },
    en:{
      name:'Websites & apps with AI', link:'Websites & apps', title:'From the first screen to the admin panel',
      summary:'I build your website or app, from the first screen to the admin panel, with an AI assistant for customer questions.',
      intro:'Whether you sell products or take bookings, I build the customer journey from search to confirmation. AI can help customers find the right product or get answers along the way.',
      points:['Websites, stores and mobile apps','Accounts, database and admin tools','Payment, booking and service integrations','Smart search or an assistant using your data'],
      action:'Discuss your idea',prompt:'Tell me who will use the site or app and the most important thing they should be able to do in the first version.'
    }
  },
  {
    id:'systems',
    ar:{
      name:'أنظمة إدارة مخصّصة', link:'الأنظمة', title:'خلي فريقك يتابع الشغل من مكان واحد',
      summary:'تابع كل طلب من أول تواصل مع العميل لحد آخر دفعة، واعرف مين مسؤول عن كل خطوة.',
      intro:'لما بيانات العميل تتوزع بين الشات والجداول، متابعة طلب واحد ممكن تحتاج أكتر من شخص. ببني نظام يوضح حالة كل طلب، مين مسؤول عنه، وإيه اللي لسه ناقص.',
      points:['إدارة العملاء والمبيعات والمتابعة (CRM)','توزيع المهام وتحديد صلاحيات الفريق','تتبّع الطلبات والدفعات والمستحقات','لوحات متابعة وتقارير حسب احتياجك'],
      action:'ناقش نظام شركتك',prompt:'احكيلي الطلب بيمر على مين في فريقك، وبتسجّلوا البيانات فين، وإيه اللي صعب تتابعه دلوقتي.'
    },
    en:{
      name:'Custom business systems', link:'Business systems', title:'Give your team one place to track work',
      summary:'Track each order from first contact to final payment, with a clear owner for every step.',
      intro:'When customer details live in chat threads and spreadsheets, checking one order can take several people. I build a system that shows who owns each order and what still needs doing.',
      points:['Customer and sales management (CRM)','Task ownership and access controls','Order status and outstanding payments','Dashboards and custom reports'],
      action:'Discuss your system',prompt:'Tell me who handles each order, where you keep records and what’s hard to track.'
    }
  },
  {
    id:'automation',
    ar:{
      name:'أتمتة الشغل بـ n8n', link:'أتمتة n8n', title:'خلّي الخطوات المتكررة تحصل تلقائيًا',
      summary:'بربط أدواتك عشان كل طلب جديد يتسجّل تلقائيًا ويوصل للمسؤول من غير نقل البيانات يدويًا.',
      intro:'أول ما يوصلك طلب بالإيميل، يقدر n8n يسجّل بياناته في جدول ويبلّغ فريق المبيعات. لو الرسائل بتوصلك بصيغ مختلفة، مساعد ذكي يستخرج التفاصيل ويسيب الحالات غير الواضحة لمراجعة الفريق.',
      points:['ربط البريد والجداول ونظام العملاء','تسجيل الطلبات وتوجيهها للشخص المناسب','تنبيهات وتقارير في مواعيد محددة','مراجعة بشرية قبل تنفيذ الخطوات الحساسة'],
      action:'احكيلي عن المهمة المتكررة',prompt:'ابعتلي خطوات مهمة بتتكرر عندك، والأدوات اللي بتستخدمها، وإيه اللي المفروض يحصل في الآخر.'
    },
    en:{
      name:'n8n automation',link:'n8n automation',title:'Let routine tasks run automatically',
      summary:'Connect your tools so new requests get logged, your team gets notified and follow-up begins.',
      intro:'If your team copies orders from email to a spreadsheet and then alerts sales, I can connect those steps in n8n. For messages in different formats, an AI assistant can extract details and flag unclear cases for review.',
      points:['Connect email, spreadsheets and your CRM','Log requests and assign them to the right person','Schedule reports and alerts','Keep sensitive actions subject to human approval'],
      action:'Discuss a workflow',prompt:'Describe the steps you repeat, the tools you use and what should happen at the end.'
    }
  },
  {
    id:'search',
    ar:{
      name:'تحسين الظهور في البحث والذكاء الاصطناعي', link:'البحث والـ AI', title:'خلّي العميل يلاقي خدمتك وهو بيسأل عنها',
      summary:'براجع الأسئلة اللي عملاؤك بيسألوها في Google وChatGPT، وبحسّن صفحات موقعك عشان يلاقوا خدمتك ويفهموا إمتى تناسبهم.',
      intro:'لو بتقدّم خدمة والعميل مش بيلاقيك لما بيدوّر عليها، براجع إمكانية فهرسة موقعك، وبقارن محتواه بالأسئلة اللي بيسألها العميل قبل ما يختار. بعد التعديل بنتابع الظهور والزيارات وضغطات التواصل.',
      points:['مراجعة الفهرسة والروابط والصفحات بالعربي والإنجليزي','تحليل أسئلة العملاء وصفحات المنافسين','تحسين المحتوى والبيانات المنظمة','متابعة ذكر اسمك والروابط لموقعك في إجابات البحث'],
      action:'ناقش ظهور موقعك',prompt:'ابعتلي رابط موقعك واسم الخدمة اللي عايز الناس تلاقيها، وقولّي عملاؤك بيدوّروا عليها فين.'
    },
    en:{
      name:'SEO & AI search optimization',link:'SEO & AI search',title:'Help buyers find your service when they ask about it',
      summary:'I check how your site appears in Google and AI answers, then improve the pages buyers use to compare services and contact you.',
      intro:'I check whether search engines can index your pages and compare them with the questions customers ask before buying. After the changes, we track visibility, visits and contact clicks.',
      points:['Indexing, links and language versions','Buyer questions and competitor coverage','Content and structured data improvements','Monitoring brand mentions and citations'],
      action:'Discuss search visibility',prompt:'Send your website, the service you want people to find and where your customers search for it.'
    }
  }
] as const;

export type Offer = typeof offers[number];
export const serviceSlugs = {
  consultation: 'consultation', web: 'ai-web-apps', systems: 'custom-business-systems',
  automation: 'n8n-automation', search: 'seo-ai-search',
} as const;

export function servicePath(id: Offer['id']) {
  return '/services/' + serviceSlugs[id];
}
