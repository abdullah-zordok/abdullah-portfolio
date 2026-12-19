const paths = {
  back: 'M9 5l7 7-7 7', arrow: 'M20 12H4m7-7-7 7 7 7', send:'M12 20V4m-7 7 7-7 7 7',
  check: 'M4 12l5 5L20 6', done:'M1 12l5 5L17 6m-7 9 2 2L23 6', plus: 'M12 5v14M5 12h14',
  mic: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6',
  chart:'M4 19V9m5 10V4m5 15v-7m5 7V7', down:'M6 9l6 6 6-6',
  trend:'M3 17l7-7 4 4 7-9m-6 0h6v6', decline:'M3 6l7 7 4-4 7 9m-6 0h6v-6',
  wallet:'M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6m18 6h-5a2 2 0 0 0 0 4h5',
  receipt:'M5 3l2 1.5L9 3l3 1.5L15 3l2 1.5L19 3v18l-3-2-4 2-4-2-3 2ZM9 9h6m-6 5h4',
  bag:'M5 7h14l2 14H3ZM9 9V6a3 3 0 1 1 6 0v3',
  food:'M4 3v5a3 3 0 0 0 6 0V3M7 3v18m12 0V3c-4 1-5 7-5 11h5',
  coffee:'M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 10h1a3 3 0 1 1 0 6h-1M7 5V3m4 2V2m4 3V3',
  car:'M4 10l2-5h12l2 5m-16 0h16l2 3v5H2v-5zm0 8v2m16-2v2M6 14h2m8 0h2',
  card:'M5 5h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M6 15h4',
  calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 15h1m5 0h1',
  power:'M14 2 4 14h7l-1 8 10-12h-7z',
  shield:'M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5zM8 11l3 3 5-5',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  edit:'M4 16 16 4l4 4L8 20l-5 1zM14 6l4 4',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  music:'M3 15v-4a9 9 0 1 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z',
  voice:'M3 10v4m4-8v12m5-16v20m5-15v10m4-8v6',
  home:'M3 10l9-7 9 7v10H3zM10 20v-6h4v6',
  swap:'M3 8h18l-5-5m5 13H3l5 5', bolt:'M12 3v18m-8-9h16',
  share:'M5 11v9h14v-9M12 14V2m-5 5 5-5 5 5',
};
function icon(name, size = 20) {
  if (!paths[name]) throw Error(name);
  return `<svg class="icon i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}

function bot() {
  return `<div class="bot"><svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <rect x="3" y="9" width="30" height="23" rx="11" fill="#f2fffc" stroke="#8ddccd"/>
    <rect x="6" y="12" width="24" height="16" rx="8" fill="#073d34"/>
    <path d="M13 18v3m10-3v3" stroke="#75ffd3" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M16 24q2 1.6 4 0" stroke="#c3fff4" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M18 9V6" stroke="#176959" stroke-width="2"/>
    <circle cx="18" cy="5" r="2.8" fill="#00a685" stroke="#fff"/>
  </svg></div>`;
}

function mesh() {
  return `<svg class="mesh" viewBox="0 0 390 280" preserveAspectRatio="none">
    ${Array.from({length:24},(_,i)=>`<path d="M-10 ${75+i*8}C95 ${300-i*3} 170 ${110+i*7} 252 ${100+i*6} S356 ${5+i*10} 414 ${24+i*7}" fill="none" stroke="currentColor" stroke-width=".8"/>`).join('')}
  </svg>`;
}
module.exports = { icon, bot, mesh };
