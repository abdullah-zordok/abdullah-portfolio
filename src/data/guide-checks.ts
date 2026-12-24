import type { Locale } from './portfolio-v8';
import type { Topic } from './decisions';

type Check = {
  title: string;
  instructions: string;
  items: [string, string][];
  next: string;
};

// Each row pairs an observable outcome with the first action to take if it fails.
export const checks: Record<Exclude<Topic,'search'>, Record<Locale, Check>> = {
  automation: {
    ar: {
      title:'هل ربط المتجر بالـ CRM جاهز للتشغيل؟',
      instructions:'جرّب إشعارات الجدول في بيئة اختبار. علّم على كل نتيجة شفتها فعلًا، وابدأ بأول خطوة لسه محتاجة مراجعة.',
      items:[
        ['الطلب A17 ظهر مرة واحدة عند المبيعات','طابق رقم الطلب في المتجر مع حقل ثابت في نظام العملاء. تأكد إن الرقم فريد حتى لو عندك أكتر من متجر.'],
        ['تكرار الإشعار ما بعتش تنبيه جديد','احتفظ بمعرّف الإشعار بعد نجاح المعالجة. جرّب وصول نسختين مع بعض وتأكد إن تنبيه واحد بس اتبعت.'],
        ['تأكيد الدفع حدّث نفس الطلب','استخدم رقم الطلب للوصول للسجل، ومعرّف الإشعار لتمييز تحديث الدفع عن الرسالة المكررة.'],
        ['إشعار من غير رقم طلب راح للمراجعة','خصّص مسار للحالات الناقصة في n8n وحدّد مين هيراجعها قبل أي تعديل على الطلبات.'],
      ],
      next:'جرّب دلوقتي انقطاع الاتصال بعد حفظ الطلب وقبل إرسال التنبيه. عند إعادة المحاولة لازم يوصل التنبيه مرة واحدة ويفضل عندك طلب واحد.',
    },
    en: {
      title:'Can your store and CRM handle a retry?',
      instructions:'Replay the sample events in a test environment. Check only the outcomes you observed to find the first gap.',
      items:[
        ['Sales sees one record for A17','Map the store order number to a stable CRM field. Include the store ID if two stores can issue the same number.'],
        ['Replaying the event sends no extra alert','Keep a processed event ID after success. Try two simultaneous deliveries and check that only one alert arrives.'],
        ['Payment updates the same order','Use the order ID to locate the record and the event ID to distinguish a payment update from a retry.'],
        ['An event with no order ID goes to review','Route incomplete events to a separate n8n branch. Assign someone to review them before changing orders.'],
      ],
      next:'Next, interrupt the connection after saving the order but before sending the alert. A retry should leave one order and deliver one alert.',
    },
  },
  systems: {
    ar: {
      title:'تعدّل نظام العملاء ولا تربطه بالمتجر؟',
      instructions:'جرّب الطلب التجريبي على نظامك الحالي. اختار اللي الفريق يقدر يعمله من غير جدول خارجي.',
      items:[
        ['أعرف مين مسؤول عن الطلب في كل مرحلة','ابدأ بتحديد مسؤول لكل مرحلة في النظام الحالي. ربط المتجر لوحده مش هيحدّد مين يتابع العميل.'],
        ['العربون ٣٠٠ بيسيب رصيد ٩٠٠ حتى بعد التجهيز','راجع طريقة تسجيل الدفعات الجزئية. لو النظام مش بيدعمها، قارن تكلفة تخصيصه بتكلفة بناء سجل دفعات مستقل.'],
        ['المبيعات تقدر تشوف الدفعة من غير صلاحية تعديلها','راجع صلاحيات المبيعات والحسابات بحسابين تجريبيين قبل ربط بيانات حقيقية.'],
        ['تعديل العربون لـ٢٥٠ بيظهر في السجل والرصيد يبقى ٩٥٠ قبل الدفعة الأخيرة','راجع سجل التعديلات مع الحسابات. لازم يوضّح مين صحّح المبلغ وإمتى وليه.'],
      ],
      next:'لو اللي باقي نقل الطلبات يدويًا، جرّب ربط المتجر بالنظام الحالي قبل ما تقرّر تستبدله.',
    },
    en: {
      title:'Should you adapt the CRM or connect the store?',
      instructions:'Try the sample order in your current system. Select what your team can do without an extra spreadsheet.',
      items:[
        ['I can identify the owner at each stage','Assign owners in the current system first. A store integration alone cannot decide who should follow up.'],
        ['The 300 deposit leaves 900 due after preparation','Check support for partial payments. If missing, compare customizing your CRM with building a separate payment record.'],
        ['Sales can view the payment but cannot edit it','Test sales and finance permissions with two sample accounts before connecting live data.'],
        ['Correcting the deposit to 250 leaves 950 due and an audit entry before final payment','Check the change history with finance. It should show who corrected the deposit, when and why.'],
      ],
      next:'If manual entry is the remaining problem, trial a store integration before replacing the CRM.',
    },
  },
  web: {
    ar: {
      title:'اختبار مساعد الحجز بالعربي والإنجليزي',
      instructions:'استخدم تقويم تجريبي وثبّت التاريخ والفرع. علّم على الحالات اللي نجحت في اللغتين.',
      items:[
        ['المساعد سأل عن الفرع الناقص','خلي اختيار الفرع خطوة مطلوبة قبل البحث عن موعد. جرّب سؤالًا من غير اسم المدينة.'],
        ['نفس المواعيد ظهرت بنفس التوقيت','قارن النتيجتين بتقويم الفرع. راجع تحويل المنطقة الزمنية ومعنى «بكرة» قرب منتصف الليل.'],
        ['محاولتين لنفس الموعد نتج عنهم حجز واحد برقم تأكيد','راجع الإتاحة في نظام الحجز وقت التسجيل. اعرض بدائل للعميل التاني لو الموعد اتاخد.'],
        ['المساعد ما كشفش حالة الدفع لزائر مجهول','اربط عرض المدفوعات بتسجيل الدخول وملكية الحجز. وجّه الحالات غير المؤكدة لموظف الدعم.'],
      ],
      next:'جرّب تغيير لغة المحادثة في نص الحجز. تأكد إن الفرع والموعد فضلوا زي ما هم وإن النظام ما أنشأش حجز جديد.',
    },
    en: {
      title:'Bilingual booking assistant checklist',
      instructions:'Use a test calendar with a fixed date and branch. Check each case that passed in both languages.',
      items:[
        ['The assistant asks for a missing branch','Require a branch before checking availability. Try a question that leaves out the city.'],
        ['Both languages show matching local times','Compare each answer with the branch calendar. Check time zone conversion and the meaning of “tomorrow” near midnight.'],
        ['Two attempts at the same slot produce one booking reference','Check availability in the booking system at the moment of reservation. Offer alternatives to the second customer.'],
        ['Anonymous visitors cannot see payment status','Require sign-in and check booking ownership before showing a payment. Route uncertain cases to support.'],
      ],
      next:'Switch languages halfway through a booking. Check that the selected branch and time survive without creating a second reservation.',
    },
  },
};

export const calculatorTitle = {
  ar:'حاسبة نسبة الترشيح في إجابات الذكاء الاصطناعي',
  en:'AI recommendation rate calculator',
};
