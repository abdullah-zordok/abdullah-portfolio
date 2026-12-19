const { icon, bot, mesh } = require('./icons.cjs');

module.exports = function screens(locale) {
  const ar = locale === 'ar';
  const t = (a, b) => ar ? a : b;
  const unit = t('ر.س', 'SAR');
  const month = t('ديسمبر 2026', 'December 2026');
  const money = n => `<bdi dir="ltr" class="amount">${n} <em>${unit}</em></bdi>`;
  const price = n => `<bdi dir="ltr">${n} ${unit}</bdi>`;
  const box = (name, color = '') => `<div class="iconbox ${color}">${icon(name,22)}</div>`;
  const pill = (text, name, color = '') => `<span class="pill ${color}">${name ? icon(name,16) : ''}${text}</span>`;
  const round = name => `<div class="round">${name ? icon(name,22) : '<span class="dots">•••</span>'}</div>`;
  const header = (title, action, sub = '') => `<header>${round('back')}<div class="title"><h1>${title}</h1>${sub && `<small>${sub}</small>`}</div>${round(action)}</header>`;
  const action = (text, name, light = false) => `<div class="action ${light ? 'light' : ''}">${name ? icon(name) : ''}${text}</div>`;
  const footer = (text, name = 'plus') => `<footer>${action(text,name)}</footer>`;
  const nav = () => `<nav>
    <div>${icon('home',23)}${t('الرئيسية','Home')}</div><div>${bot()}${t('المساعد','Assistant')}</div>
    <div class="on">${icon('swap',23)}${t('المعاملات','Transactions')}</div></nav>`;
  const row = (name, color, label, sub, value, end = '') => `<div class="row flex">${box(name,color)}
    <div><b>${label}</b><small>${sub}</small></div><div class="value ${end}">${value}</div></div>`;
  const meter = n => `<div class="meter"><div style="width:${n}%"></div></div>`;
  const chart = (net = false) => {
    const d = net
      ? 'M4 121 C24 119 28 122 37 43 S70 22 83 28 S112 31 126 45 S152 53 170 51 S198 58 218 60 S247 57 260 64 S292 60 310 67'
      : 'M4 117 C22 116 26 113 36 102 S58 104 74 91 S93 97 112 82 S128 67 148 68 S165 49 184 49 S196 52 209 46 S225 27 248 28 S266 33 277 21 Q288 12 310 10';
    return `<div class="plot"><svg viewBox="0 0 318 138" preserveAspectRatio="none">
      <defs><linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#42c799" stop-opacity=".41"/><stop offset="1" stop-color="#54d5b0" stop-opacity="0"/></linearGradient></defs>
      <path d="M4 13H310M4 52H310M4 91H310M4 130H310" fill="none" stroke="#cfe4de" stroke-dasharray="4 4"/>
      <path d="${d}V138H4Z" fill="url(#shade)"/><path d="${d}" fill="none" stroke="#018365" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="310" cy="${net?67:10}" r="8" fill="#048969" stroke="white" stroke-width="3"/>
      </svg><small class="spread"><span>${t('1 ديسمبر','Dec 1')}</span><span>${t('7 ديسمبر','Dec 7')}</span><span>${t('13 ديسمبر','Dec 13')}</span><span>${t('19 ديسمبر','Dec 19')}</span></small></div>`;
  };

  function chat(food) {
    const title = t('المساعد الذكي','AI assistant');
    const question = food ? t('صرفت كام على المطاعم؟','How much on dining?') : t('صرفت كام الشهر ده؟','How much did I spend this month?');
    const response = food ? t('صرفت على المطاعم خلال ديسمبر','You spent this much on dining in December') : t('إجمالي مصروفاتك من أول ديسمبر لحد النهارده','Your spending so far in December');
    return `<header>${icon('back',23)}${bot()}<div class="title"><h1>${title}</h1>
        <small><i class="online"></i>${t('متصل الآن','Online now')}</small></div>${round()}</header>
      <div style="padding:0 17px">
        <time>${t('اليوم، 10:00 ص','Today, 10:00 AM')}</time>
        <div class="bubble">${question}${icon('done',17)}</div>
        <div class="reply flex">${bot()}<b>${title}</b></div>
        <div class="message card">
          <p>${response}</p>
          <div class="spread">${money(food?'718.00':'6,701.24')}${food ? pill(t('7 عمليات','7 entries')) : ''}</div>
          ${food ? `<div class="dining">${row('coffee','gold',t('قهوة اليوم','Today’s coffee'),t('مصروف صوتي','Voice entry'),price('18.00'))}
          ${row('food','lilac',t('باقي المطاعم','Other dining'),t('6 عمليات','6 entries'),price('700.00'))}</div>` : chart()}
          <div class="action light" data-go="${food?'report':'analytics'}"><span class="flex">${icon('chart')}${t('عرض التقرير','View full report')}</span>${icon('arrow')}</div>
        </div>
        <div class="flex source">${icon('shield',17)}${t('من معاملاتك المسجّلة','Based on your transactions')}</div>
      </div>
      <div class="suggest">
        <div class="pill" data-go="${food?'chat':'answer'}">${icon(food?'chart':'food',18)}${food?t('كل المصروفات','All expenses'):t('مصروفات المطاعم','Dining expenses')}</div>
        <div class="pill" data-go="voice">${icon('voice',18)}${t('سجّل بصوتك','Log by voice')}</div>
      </div>
      <div class="composer flex">${icon('plus',24)}<span>${t('اسأل عن مصاريفك…','Ask about your spending…')}</span>${icon('mic',22)}${box('send')}</div>`;
  }
  function voice() {
    const bars=[8,15,19,10,14,29,39,22,14,11,22,32,26,13,33,47,62,38,18,31,53,44,28,61,70,32,16,28,39,63,47,25,21,15,27,36,44,22,12,20,10,14,22,15,7];
    return `${mesh()}<header>${round('back')}<h1>${t('تسجيل مصروف','Voice expense')}</h1>${round('shield')}</header>
      <div class="core">${[15,36,62,91].map((n,i)=>`<i style="inset:-${n}px;opacity:${1-i*.22}"></i>`).join('')}${icon('mic',69)}</div>
      <div class="timer" dir="ltr">00:06</div>
      <div class="live center"><i></i>${t('جارٍ الاستماع','Listening')}</div>
      <div class="wave">${bars.map(v=>`<i style="height:${v}px;opacity:${v<15?.55:1}"></i>`).join('')}</div>
      <div class="sheet">
        <div class="grip"></div>
        <div class="center up">${icon('voice',19)}${t('النص الملتقط','Live transcript')}</div>
        <div class="phrase">${t('«دفعت 18 ريال على قهوة»','“I spent 18 riyals on coffee”')}</div>
        <div class="action" data-go="coffee"><div class="stop"></div>${t('إيقاف ومراجعة','Stop and review')}</div>
        <div class="cancel" data-go="home">${t('إلغاء التسجيل','Cancel recording')}</div>
      </div>`;
  }
  function coffee() {
    return `${header(t('مراجعة المصروف','Review expense'),'edit')}
    <div class="stack">
      <div class="green card receipt">${mesh()}${box('coffee','gold')}
        <h2>${t('قهوة','Coffee')}</h2>${money('18.00')}
        <div class="center">${icon('voice')}${t('من التسجيل الصوتي','From your voice note')}</div>
      </div>
      <div class="card details">
        ${row('food','gold',t('التصنيف','Category'),t('اقتراح المساعد','AI suggestion'),t('المطاعم','Dining'))}
        ${row('wallet','',t('الحساب','Account'),t('الدفع من','Paid from'),t('مصاريفي','My expenses'))}
        ${row('calendar','sky',t('التاريخ','Date'),t('اليوم','Today'),t('19 ديسمبر','Dec 19'))}
      </div>
      <div class="flex note">${bot()}<p>${t('راجع المبلغ والتصنيف قبل حفظ العملية في حسابك.','Check the amount and category before saving this expense.')}</p></div>
    </div><footer><div class="action" data-go="answer">${icon('check')}${t('حفظ وسؤال المساعد','Save and ask AI')}</div></footer>`;
  }

  const monthFilter = () => `<div class="spread date"><span class="flex">${icon('calendar',19)}${month}</span>${icon('down',16)}</div>`;
  function analytics() {
    return `${header(t('التحليلات','Analytics'),'share')}<div class="stack">
    ${monthFilter()}
    <div class="card">
      <div class="spread"><h3>${t('صافي الثروة','Net worth')}</h3>${pill(t('كل الحسابات','All accounts'),'wallet')}</div>
      ${money('6,223.76')}
      <div class="flex up">${icon('trend',18)}${price('+5,798.76')} <small>${t('هذا الشهر','this month')}</small></div>
      ${chart(true)}
      <div class="range spread">${[t('أسبوع','Week'),t('شهر','Month'),t('3 أشهر','3 months'),t('سنة','Year')].map(v=>`<div>${v}</div>`).join('')}</div>
    </div>
    <h2>${t('التدفق المالي','Cash flow')}</h2>
    <div class="card flow">
      ${['trend','decline'].map((name,i)=>`<div class="spread"><span class="flex">${icon(name)}${i?t('المصروفات','Expenses'):t('الدخل','Income')}</span>
        <b>${price(i?'6,701.24':'12,500.00')}</b></div>${meter(i?53.61:100)}`).join('')}
    </div>
    </div><footer><div class="action" data-go="report">${icon('chart')}${t('تفاصيل المصروفات','Spending breakdown')}</div></footer>`;
  }
  function report() {
    return `${header(t('توزيع المصروفات','Spending breakdown'),'share')}<div class="stack">${monthFilter()}
      <div class="card centre">
        <div class="ring"><div><small>${t('إجمالي المصروفات','Total spent')}</small><b>6,701.24</b><small>${unit}</small></div></div>
      </div>
      <h2>${t('حسب الفئة','By category')}</h2>
      <div class="card details">
        ${row('bag','',t('التسوق','Shopping'),'17.9%',price('1,200.00'))}
        ${row('food','gold',t('المطاعم','Dining'),t('7 عمليات · 10.7%','7 purchases · 10.7%'),price('718.00'))}
        ${row('receipt','lilac',t('باقي الفئات','Other categories'),'71.4%',price('4,783.24'))}
      </div></div>
      <footer><div class="action" data-go="chat">${bot()}${t('اسأل المساعد','Ask the assistant')}</div></footer>`;
  }
  function cycle() {
    return `${header(t('دورة الراتب','Salary cycle'),'calendar')}
    <div class="stack">
      <div class="card green cycle-sum">${mesh()}
        <div class="spread">${t('المتاح حتى الراتب','Available until payday')}${pill(t('باقي 13 يوم','13 days left'),'clock')}</div>
        ${money('3,798.76')}
        <div class="spread days"><small>${t('1 ديسمبر','Dec 1')}</small><small>${t('الراتب القادم 1 يناير','Payday on Jan 1')}</small></div>
        <div class="ticks">${Array.from({length:31},(_,i)=>`<i class="${i<19?'filled':''}"></i>`).join('')}</div>
        <small>${t('اليوم 19 من 31','Day 19 of 31')}</small>
      </div>
      <div class="card">
        <div class="spread"><h3>${t('ميزانية اليوم','Today’s budget')}</h3>${box('wallet')}</div>
        ${money('292.21')}${meter(0)}
        <small>${t('لم تسجّل أي مصروفات اليوم','No expenses recorded today')}</small>
      </div>
      <div class="card forecast">
        <div class="flex loss">${box('decline','coral')}<h3>${t('العجز المتوقع','Projected shortfall')}</h3></div>
        ${money('1,325.72')}
        <p>${t('لو استمر متوسط الصرف عند 394.19 ريال يوميًا، هتحتاج المبلغ ده قبل الراتب القادم.','At your current daily average of SAR 394.19, you could run short before payday.')}</p>
      </div>
    </div>${footer(t('أقدر أتحمّل الشراء؟','Can I afford it?'),'bag')}`;
  }
  function transactions() {
    const list = [
      ['bag','gold',t('استرداد البطاقة','Card refund'),t('التسوق · اليوم','Shopping · Today'),'+25.00'],
      ['music','lilac',t('اشتراك البث','Streaming'),t('اشتراكات · أمس','Subscription · Yesterday'),'-49.99'],
      ['power','coral',t('فاتورة الكهرباء','Electricity bill'),t('الخدمات · 15 ديسمبر','Utilities · Dec 15'),'-159.00'],
      ['wallet','sky',t('شحن المحفظة','Wallet top-up'),t('تحويل · 12 ديسمبر','Transfer · Dec 12'),'+500.00'],
    ];
    return `${header(t('المعاملات','Transactions'),'search')}<div class="stack">
      ${monthFilter()}
      <div class="card green statement">${mesh()}<small>${t('صافي التدفق النقدي','Net cash flow')}</small>${money('5,798.76')}
        <div class="spread">${['trend','decline'].map((v,i)=>`<div><small class="flex">${icon(v,16)}${i?t('المصروفات','Spent'):t('الدخل','Income')}</small><b>${price(i?'6,701.24':'12,500.00')}</b></div>`).join('')}</div>
      </div>
      <div class="spread"><h2>${t('آخر العمليات','Recent activity')}</h2>${pill(t('كل الحسابات','All accounts'),'down')}</div>
      <div class="card details">${list.map(([name,color,label,time,n])=>row(name,color,label,time,price(n),n.startsWith('+')?'up':'loss')).join('')}</div>
    </div>${nav()}`;
  }


  function saving() {
    return `${header(t('هدف الادخار','Savings goal'),'edit')}
    <div class="stack">
      <div class="card green savings">${mesh()}
        <div class="spread"><div class="flex">${box('shield')}<h2>${t('صندوق الطوارئ','Emergency fund')}</h2></div>${pill('27.5%')}</div>
        <div class="target"><small>${t('مدخراتك حتى الآن','Saved so far')}</small>${money('5,500')}</div>
        ${meter(27.5)}
        <div class="spread">${t('الهدف','Goal')}<b>${price('20,000')}</b></div>
      </div>
      <div class="card">
        <div class="spread"><h2>${t('إضافة سريعة','Quick deposit')}</h2>${box('wallet')}</div>
        <p>${t('إلى المحفظة النقدية','To your cash wallet')}</p>
        <div class="choices">${['+100','+500',t('مبلغ آخر','Other')].map(v=>`<b dir="ltr">${v}</b>`).join('')}</div>
      </div>
      <div class="card details">${row('calendar','sky',t('موعد الهدف','Target date'),t('الوقت المستهدف','Savings plan'),t('19 أكتوبر 2027','Oct 19, 2027'))}
      ${row('shield','',t('المتبقي','Still to save'),t('لتحقيق هدفك','To reach your goal'),price('14,500'))}</div>
    </div>${footer(t('إضافة للمدخرات','Add to savings'))}`;
  }
  function credit() {
    return `${header(t('بطاقة الائتمان','Credit card'),'card')}
      <div class="stack"><div class="card green bank">${mesh()}
        <div class="spread"><div class="chip"></div><div class="circles"></div></div>
        <small>${t('الحد الائتماني','Credit limit')}</small>${money('5,000.00')}
        <div class="spread"><b dir="ltr">••••  ••••  ••••  4821</b>${icon('shield',21)}</div></div>
      <div class="card">
        <div class="spread"><h3>${t('الرصيد المستخدم','Credit used')}</h3>${pill('6.4%')}</div>
        ${meter(6.4)}
        <div class="spread"><div><small>${t('المستخدم','Used')}</small><b>${price('320.00')}</b></div><div><small>${t('المتاح','Available')}</small><b>${price('4,680.00')}</b></div></div>
      </div>
      <div class="card details">
        ${row('calendar','gold',t('مواعيد البطاقة','Billing dates'),t('موعد الكشف والاستحقاق','Statement and due dates'),icon('arrow'))}
        ${row('receipt','sky',t('سجل العمليات','Card activity'),t('المشتريات والمدفوعات','Purchases and payments'),icon('arrow'))}
      </div>
      </div>${footer(t('تسجيل سداد','Log a payment'),'card')}`;
  }
  function purchase() {
    return `${header(t('أقدر أتحمّل؟','Can I afford it?'),'bag')}
      <div class="stack">
        <div class="card buying">
          ${box('music','lilac')}<h2>${t('سماعات','Headphones')}</h2>
          ${money('250.00')}<div class="center">${pill(t('التسوق','Shopping'),'bag','lilac')}</div>
        </div>
        <div class="card">
          <div class="spread"><h2>${t('حد الصرف اليومي','Daily limit')}</h2>${pill(t('باقي 13 يوم','13 days left'),'calendar')}</div>
          <div class="comparison"><small>${t('قبل الشراء','Before')}</small><b>${price('292.21')}</b>${meter(100)}</div>
          <div class="comparison up"><small>${t('بعد الشراء','After')}</small><b>${price('272.98')}</b>${meter(93.42)}</div>
        </div>
        <div class="flex note">${bot()}<p>${t('لو اشتريت السماعات، هيقل حد الصرف اليومي بمقدار 19.23 ريال لحد الراتب القادم.','Buying these headphones would lower your daily limit by SAR 19.23 until payday.')}</p></div>
        <small class="center">${t('محاكاة فقط، لم يتم تسجيل عملية شراء.','Preview only. No purchase recorded.')}</small>
      </div>${footer(t('حساب مبلغ آخر','Try another amount'),'edit')}`;
  }
  function installments() {
    const months = [t('ديسمبر 2026','Dec 2026'),t('يناير 2027','Jan 2027'),t('فبراير 2027','Feb 2027')];
    return `${header(t('جدول الأقساط','Installment plan'),'edit')}
      <div class="stack"><div class="card green payments">${mesh()}
        <div class="spread"><div class="flex">${box('car')}<h2>${t('قسط السيارة','Car loan')}</h2></div>${pill(t('شهري','Monthly'))}</div>
        <div class="target"><small>${t('المبلغ المتبقي','Outstanding balance')}</small>${money('50,000')}</div>
        ${meter(100/6)}
        <div class="spread"><small>${t('تم سداد 10,000 من 60,000','10,000 paid of 60,000')}</small><b>16.7%</b></div>
      </div>
      <div class="spread"><h2>${t('الدفعات القادمة','Upcoming payments')}</h2>${pill(t('25 قسط','25 left'))}</div>
      <div class="card schedule">
        ${months.map((m,i)=>`<div class="flex payment"><div class="datebox">25</div><div><h3>${m}</h3><small>${i?t('مجدول','Scheduled'):t('الدفعة التالية','Next payment')}</small></div><b>${price('2,000')}</b></div>`).join('')}
      </div>
      </div>${footer(t('تسجيل دفعة','Log a payment'),'plus')}`;
  }

  return {chat:chat(false),answer:chat(true),voice:voice(),coffee:coffee(),saving:saving(),card:credit(),purchase:purchase(),installments:installments(),analytics:analytics(),report:report(),cycle:cycle(),transactions:transactions()};
};
