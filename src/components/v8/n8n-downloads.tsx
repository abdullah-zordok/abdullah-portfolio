import type { Locale } from '@/data/portfolio-v8';

export function Downloads({locale}:{locale:Locale}){
  const ar=locale==='ar';
  return <section id="templates">
    <h2>{ar?'قالبان مجانيان لتجربة n8n':'Two free n8n workflow templates'}</h2>
    <p>{ar?'نزّل ملف JSON وافتح مسار جديد في n8n. من القائمة اختار Import from File، وبعد الاستيراد اضغط Execute workflow وافتح نتيجة Check batch. كل قالب بيشتغل ببيانات تجريبية ومن غير ربط أي حساب.':
      'Download a JSON file, open a new workflow in n8n and choose Import from File. Click Execute workflow and inspect the Check batch output. Both examples run on sample records without connected accounts.'}</p>
    <a className="reader-next" href="/templates/store-crm.json" download>{ar?'١. اختبار تكرار الطلبات وتأكيد الدفع':'1. Order retries and payment updates'} · JSON ↓</a>
    <p>{ar?'شوف نفس الطلب A17 في الجدول تحت. النتائج بالترتيب إنشاء، تجاهل التكرار، تحديث الدفع، ومراجعة الإشعار الناقص. جرّب تبعت تأكيد الدفع الأول. لازم يروح للمراجعة لأن الطلب لسه ما اتسجّلش.':
      'Match A17 to the table below. Expect create, skip, update and review. Move payment confirmation to the first row in Sample data. It should go to review because the order does not exist yet.'}</p>
    <a className="reader-next" href="/templates/lead-routing.json" download>{ar?'٢. توزيع طلبات عروض الأسعار على الفريق':'2. Route quote requests to the right team'} · JSON ↓</a>
    <p>{ar?'طلب الربط بيروح لفريق الأتمتة، وطلب الحجز لفريق المواقع. الطلب الناقص بيروح للمراجعة، والنسخة المكررة بيتم تجاهلها. غيّر قيمة contactReady للطلب Q3 إلى true وراقب تغيّر المسار.':
      'Expect automation, web, review and skip. In Sample data, set contactReady to true for Q3 and watch it move from review to the web queue.'}</p>
    <aside>{ar?'التجربة بتقارن البيانات داخل تشغيل واحد. القوالب ما بتبعتش رسائل وما بتعدّلش نظام العملاء. في الربط الفعلي بنحتاج سجل دائم للإشعارات وحماية من تنفيذ طلبين في نفس اللحظة.':
      'Both templates process one batch at a time. They send no messages and write no CRM records. A live integration needs persistent event records and protection against simultaneous writes.'}</aside>
    <a className="reader-next" href="https://docs.n8n.io/workflows/export-import/">{ar?'خطوات الاستيراد في دليل n8n':'Import instructions from n8n'} ↗</a>
  </section>;
}
