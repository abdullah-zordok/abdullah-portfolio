import photo from '@/assets/portrait/384.webp';

import type { Offer } from '@/data/services';

type Kind = Offer['id'];

function SearchArt() {
  return <>
    <circle cx="146" cy="87" r="78" fill="#3999ed" opacity=".16"/>
    <circle cx="146" cy="87" r="69" stroke="#8ad6ff" fill="none"/>
    <g transform="rotate(-5 140 90)">
      <rect x="50" y="35" width="186" height="112" rx="16" fill="#102b4e"/>
      <rect x="50" y="29" width="186" height="112" rx="16" fill="#fff" stroke="#173655" strokeWidth="3"/>
      <rect x="66" y="45" width="154" height="23" rx="11" fill="#dbf0ff"/>
      <path d="M80 56h64M72 85h52m-52 24h78" stroke="#086dc9" strokeWidth="7" strokeLinecap="round"/>
      <path d="M72 96h89m-89 25h63" stroke="#90acca" strokeWidth="4" strokeLinecap="round"/>
    </g>
    <path d="m221 115 34 31" stroke="#122f52" strokeWidth="17" strokeLinecap="round"/>
    <circle cx="199" cy="92" r="37" stroke="#14395e" strokeWidth="10" fill="#f6fcff"/>
    <circle cx="199" cy="92" r="34" stroke="#51b6f7" strokeWidth="3" fill="none"/>
    <path d="M199 65q4 23 25 26-21 4-25 26-3-22-25-26 22-3 25-26" fill="#0878d6"/>
    <path d="m239 44 16-12m-5 26 17-3m-40-34 6-13" stroke="#f6bd32" strokeWidth="5" strokeLinecap="round"/>
  </>;
}

function SessionArt({priority}:{priority:boolean}) {
  return <div className="call">
    <div className="call-photo"><img alt="" loading={priority?'eager':'lazy'}
      fetchPriority={priority?'high':'auto'} src={photo.src} width="384" height="576"/></div>
    <svg viewBox="0 0 300 174" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M65 36 53 24m23 3-4-16M54 51l-19-5" stroke="#ffca47" strokeWidth="5"/>
      <g transform="rotate(9 232 53)">
        <path fill="#132961" opacity=".42" d="M210 29h49q12 0 12 12v23q0 12-12 12h-33l-17 13 3-13q-14 0-14-12V41q0-12 12-12Z"/>
        <path fill="#fff" d="M210 25h49q12 0 12 12v23q0 12-12 12h-33l-17 13 3-13q-14 0-14-12V37q0-12 12-12Z"/>
        <text x="234" y="57" fontSize="23" textAnchor="middle" fill="#3459be" fontWeight="800">1:1</text>
      </g>
      <g transform="translate(47 117) rotate(-8)">
        <rect width="54" height="41" y="4" rx="12" fill="#193672"/>
        <rect width="54" height="41" rx="12" fill="#fff"/>
        <path fill="#3d69d8" d="M11 12h21v18H11zm23 5 9-5v18l-9-5z"/>
      </g>
    </svg>
  </div>;
}

function WebArt() {
  return <>
    <circle cx="151" cy="89" r="76" fill="#4c83ec" opacity=".19"/>
    <circle cx="151" cy="89" r="70" stroke="#89bdff" strokeWidth="1" opacity=".55" fill="none"/>
    <ellipse cx="150" cy="150" rx="116" ry="6" fill="#08265d" opacity=".24"/>
    <g transform="translate(0 5)">
      <rect x="40" y="28" width="184" height="108" rx="9" fill="#101f48"/>
      <rect x="44" y="32" width="176" height="99" rx="6" fill="#e8f2ff"/>
      <path d="M50 32h164a6 6 0 0 1 6 6v10H44V38a6 6 0 0 1 6-6" fill="#3c60b6"/>
      <path d="M53 40h.1m7 0h.1m7 0h.1" stroke="#fff" strokeWidth="3.6" strokeLinecap="round"/>
      <rect x="55" y="59" width="66" height="59" rx="6" fill="#b7d4fc"/>
      <path d="m73 78-4 31h37l-4-31" fill="#4879d8"/>
      <path d="m102 78 9 31h-5" fill="#153986"/>
      <path d="M80 83v-7a8 8 0 0 1 16 0v7" stroke="#fff" strokeWidth="3" fill="none"/>
      <path d="M133 68h57m-57 12h41" stroke="#3359a8" strokeWidth="5" strokeLinecap="round"/>
      <rect x="131" y="96" width="44" height="14" rx="7" fill="#4b7af6"/>
      <path d="M26 135h211q-2 9-13 9H39q-10 0-13-9" fill="#a1bdee"/>
      <path d="M26 135h211M113 137h37" stroke="#f2f9ff" strokeWidth="3"/>
    </g>
    <g transform="rotate(9 223 97)">
      <rect x="190" y="46" width="64" height="111" rx="12" fill="#0c214c"/>
      <rect x="194" y="49" width="56" height="103" rx="9" fill="#fff"/>
      <rect x="212" y="53" width="20" height="4" rx="2" fill="#102140"/>
      <path d="M207 68h29a7 7 0 0 1 7 7v25a7 7 0 0 1-7 7h-20l-11 8 1-9q-5-2-5-8V75q0-7 6-7" fill="#4364de"/>
      <path d="M222 73q1 13 14 14-13 1-14 14-1-13-14-14 13-1 14-14" fill="#fff"/>
      <path d="M205 124h33m-22 8h22" stroke="#84a8e5" strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M213 146h18" stroke="#193467" strokeWidth="2.5" strokeLinecap="round"/>
    </g>
    <path d="m237 36 5-13m5 18 12-8" stroke="#67adff" strokeWidth="4" strokeLinecap="round"/>
  </>;
}

function SystemsArt() {
  return <>
    {[58,74,90].map(r=><circle key={r} cx="150" cy="86" r={r} stroke="#47cba7" opacity=".42" fill="none"/>)}
    <ellipse cx="144" cy="145" rx="114" ry="7" fill="#00342d" opacity=".24"/>
    <g transform="rotate(-5 148 88)">
      <rect x="49" y="33" width="196" height="111" rx="11" fill="#083d39"/>
      <rect x="49" y="28" width="196" height="111" rx="11" fill="#ecfff9"/>
      <path d="M60 28h174q11 0 11 11v10H49V39q0-11 11-11" fill="#128677"/>
      <path d="M60 39h.1m7 0h.1m7 0h.1" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <rect x="61" y="59" width="67" height="68" rx="6" fill="#c4eee0"/>
      <path d="M73 72h40m-40 13h27m-27 13h37m-37 13h30" stroke="#469d8b" strokeWidth="4" strokeLinecap="round"/>
      <path d="M145 123V99h14v24m7 0V84h14v39m7 0V96h14v27m7 0V72h14v51" fill="#24b18c"/>
      <path d="m146 88 24-17 23 10 28-21m-11 0h11v10" stroke="#126556" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </g>
    <g transform="rotate(10 65 107)">
      <rect x="27" y="85" width="74" height="54" rx="10" fill="#084935"/>
      <rect x="27" y="81" width="74" height="54" rx="10" fill="#53dcb2"/>
      <circle cx="50" cy="100" r="8" fill="#085f51"/>
      <path d="M36 121q2-12 14-12t14 12" fill="#085f51"/>
      <path d="m69 106 6 6 14-15" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round"/>
    </g>
  </>;
}

function AutomationArt() {
  return <>
    <path d="M12 111 153 11h22L34 111zm41 48L213 45h9L62 159z" fill="#f38757" opacity=".13"/>
    <g stroke="#f67849" fill="none" strokeWidth="3.8" strokeLinecap="round">
      <path className="flow-path" d="M60 86h24q13 0 13-13V57q0-14 14-14h30M60 86h24q13 0 13 13v16q0 14 14 14h30m19-86h29q13 0 13 13v17q0 13 13 13h22m-77 43h29q13 0 13-13V99q0-13 13-13h22"/>
    </g>
    <g transform="rotate(-8 47 85)">
      <rect x="12" y="61" width="68" height="56" rx="12" fill="#9f3827"/>
      <rect x="12" y="57" width="68" height="56" rx="12" fill="#fb7840"/>
      <rect x="24" y="71" width="44" height="29" rx="4" fill="#fff2d9"/>
      <path d="m24 75 22 15 22-15" stroke="#e86035" strokeWidth="3" fill="none"/>
    </g>
    <g transform="rotate(6 151 43)">
      <rect x="124" y="18" width="53" height="53" rx="11" fill="#a6422d"/>
      <rect x="124" y="15" width="53" height="53" rx="11" fill="#ffe0bb"/>
      <rect x="135" y="26" width="31" height="31" rx="4" fill="#c1482d"/>
      <path d="M135 37h31m-31 10h31m-20-21v31" stroke="#ffe8cf" strokeWidth="2.5"/>
    </g>
    <text x="150" y="94" fontSize="21" textAnchor="middle" fontWeight="800" fill="currentColor">n8n</text>
    <g transform="rotate(-6 150 130)">
      <rect x="123" y="109" width="54" height="52" rx="11" fill="#a4412c"/>
      <rect x="123" y="105" width="54" height="52" rx="11" fill="#ff955d"/>
      <path d="M138 137v-8a12 12 0 0 1 24 0v8l4 4h-32zM145 144h10q-5 8-10 0" fill="#fff3d6"/>
    </g>
    <circle cx="250" cy="89" r="30" fill="#a6422d"/>
    <circle cx="250" cy="85" r="30" fill="#f36b3f"/>
    <circle cx="250" cy="85" r="24" fill="none" stroke="#ffac78" strokeWidth="2"/>
    <path d="m237 85 9 9 17-20" stroke="#fff6e7" strokeWidth="6" strokeLinecap="round" fill="none"/>
  </>;
}

export function OfferArt({kind,priority=false}:{kind:Kind;priority?:boolean}) {
  return <div className="offer-art" aria-hidden="true" dir="ltr">
    {kind==='consultation' ? <SessionArt priority={priority}/> :
      <svg viewBox="0 0 300 174">
        {kind==='web' ? <WebArt/> : kind==='systems' ? <SystemsArt/> : kind==='search' ? <SearchArt/> : <AutomationArt/>}
      </svg>}
  </div>;
}
