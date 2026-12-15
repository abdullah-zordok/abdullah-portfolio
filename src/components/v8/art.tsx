import { useId, type SVGProps } from 'react';
import type { MarkKind } from '@/data/portfolio-v8';

const INK = '#111318';
const BLUE = '#0B84F3';
const YELLOW = '#FFC83D';

/* Project illustrations: Bitly-style palette (approved 2026-12-09 for these marks only). */
const PN = '#031F39', PO = '#F36600', PSKY = '#4FCAFF', PG = '#96DE94', PY = '#FFBF3C', PC = '#FFFDF8';
const pl = { stroke: PN, strokeWidth: 2.2, vectorEffect: 'non-scaling-stroke' as const, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const phl = { fill: 'none', stroke: PC, strokeWidth: 2.4, vectorEffect: 'non-scaling-stroke' as const, strokeLinecap: 'round' as const };

/**
 * Placeholder project illustrations, drawn in Bitly's style (navy outline, flat fills, navy offset depth,
 * cream highlights, light wobble). Each one lives with its own small loop, always on
 * (classes `i-*`, keyframes in v8.css). Reduced motion stops every loop. Placeholders: they do not describe a real project.
 */
export function ProjectMark({ kind, size = 84, transitionId }: { kind: MarkKind; size?: number; transitionId?: string }) {
  const art: Record<MarkKind, React.ReactNode> = {
    browser: <>
      <polygon points="46 46 142 46 132 118 36 118" fill={PN} />
      <polygon points="40 40 136 40 126 112 30 112" fill={PC} {...pl} />
      <polygon points="40 40 136 40 133.6 57 37.6 57" fill={PN} {...pl} />
      <circle cx="48" cy="48.5" r="2.6" fill={PC} /><circle cx="57" cy="48.5" r="2.6" fill={PC} /><circle cx="66" cy="48.5" r="2.6" fill={PC} />
      <polygon points="46 66 80 66 76 98 42 98" fill={PO} {...pl} /><path d="M52 92l8-10 6 6 6-9" {...phl} />
      <path className="i-line" d="M90 70h26" fill="none" {...pl} pathLength={30} /><path className="i-line" d="M88.6 80h20" fill="none" {...pl} pathLength={30} /><path className="i-line" d="M87.2 90h12" fill="none" {...pl} pathLength={30} />
      <g className="i-cursor"><path d="M108 94v30l8-7.5 6 13 6-2.8-6-12.6 11-1z" fill={PSKY} {...pl} /></g>
    </>,
    phone: <>
      <g className="i-float"><g className="rot" transform="rotate(-10 80 80)">
        <rect x="58" y="30" width="54" height="98" rx="11" fill={PN} />
        <rect x="52" y="24" width="54" height="98" rx="11" fill={PC} {...pl} />
        <rect x="59" y="36" width="40" height="72" rx="4" fill={PSKY} {...pl} />
        <path d="M72 30h14" fill="none" {...pl} /><circle cx="79" cy="115" r="3" fill={PN} />
        <rect x="64" y="70" width="24" height="9" rx="4.5" fill={PC} {...pl} /><rect x="70" y="84" width="24" height="9" rx="4.5" fill={PC} {...pl} /><path d="M64 46l7 0" {...phl} />
      </g></g>
      <g className="i-beat"><path d="M110 72c-15-10-24-18-24-28 0-7 5-12 11.5-12 5.5 0 9 3.5 12.5 8 3.5-4.5 7-8 12.5-8 6.5 0 11.5 5 11.5 12 0 10-9 18-24 28z" fill={PO} {...pl} /><path d="M94 42a6 6 0 0 1 5-4" {...phl} /></g>
    </>,
    bulb: <>
      <g className="i-rays"><path d="M80 6v9M40 20l6 7M120 20l-6 7M22 58h9M129 58h9" fill="none" {...pl} /></g>
      <g className="i-sway">
        <path d="M85 28c-22 0-38 16-38 37 0 14 7 23 15 31 5 5 7 10 7 15h32c0-5 2-10 7-15 8-8 15-17 15-31 0-21-16-37-38-37z" fill={PN} />
        <path d="M80 23c-22 0-38 16-38 37 0 14 7 23 15 31 5 5 7 10 7 15h32c0-5 2-10 7-15 8-8 15-17 15-31 0-21-16-37-38-37z" fill={PY} {...pl} />
        <path d="M54 56a26 26 0 0 1 15-19" {...phl} /><path d="M70 78l5 11 5-11 5 11 5-11" fill="none" {...pl} /><path d="M75 89v17M85 89v17" fill="none" {...pl} />
        <rect x="62" y="106" width="36" height="10" rx="3" fill={PC} {...pl} /><rect x="64" y="116" width="32" height="9" rx="3" fill={PC} {...pl} /><path d="M70 125h20l-4 8h-12z" fill={PN} {...pl} />
      </g>
    </>,
    rocket: <>
      <g className="i-speed"><path d="M24 86l-12 4M30 100l-14 8M44 112l-10 10" fill="none" {...pl} pathLength={20} /></g>
      <g className="i-rocket"><g className="rot" transform="rotate(38 80 80)">
        <g className="i-flame"><path d="M66 110c0 15 8 27 14 35 6-8 14-20 14-35z" fill={PY} {...pl} /><path d="M73 110c0 9 3 15 7 21 4-6 7-12 7-21z" fill={PO} /></g>
        <rect x="61" y="102" width="38" height="9" rx="2" fill={PN} {...pl} />
        <path d="M54 82l-17 22v11l17-6zM106 82l17 22v11l-17-6z" fill={PO} {...pl} />
        <path d="M84 22c18 14 26 36 26 60v22h-52v-22c0-24 8-46 26-60z" fill={PN} />
        <path d="M80 18c18 14 26 36 26 60v24h-52v-24c0-24 8-46 26-60z" fill={PC} {...pl} />
        <path d="M80 18c8 6 14 14 18 24h-36c4-10 10-18 18-24z" fill={PO} {...pl} />
        <circle cx="80" cy="64" r="11" fill={PSKY} {...pl} /><path d="M74 60a7 7 0 0 1 4-4" {...phl} />
      </g></g>
    </>,
    chart: <>
      <rect x="34" y="36" width="104" height="94" rx="9" fill={PN} />
      <rect x="28" y="30" width="104" height="94" rx="9" fill={PC} {...pl} />
      <path d="M40 112h80" fill="none" {...pl} />
      <g className="i-bar"><rect x="46" y="88" width="18" height="24" rx="2" fill={PG} {...pl} /></g>
      <g className="i-bar"><rect x="71" y="74" width="18" height="38" rx="2" fill={PSKY} {...pl} /></g>
      <g className="i-bar"><rect x="96" y="60" width="18" height="52" rx="2" fill={PO} {...pl} /><path d="M100 66v10" {...phl} /></g>
      <path className="i-trend" d="M44 72l20-14 18 6 30-24" fill="none" {...pl} pathLength={40} /><path className="i-trend-head" d="M101 40h11v11" fill="none" {...pl} />
    </>,
    pencil: <>
      <path className="i-scribble" d="M14 136c8-14 16-2 22-11 5-8 8-11 12-13" fill="none" {...pl} pathLength={40} />
      <g className="i-pencil"><g className="rot" transform="rotate(40 80 80)">
        <rect x="73" y="18" width="24" height="16" rx="4" fill={PN} />
        <path d="M73 106h24l-12 26z" fill={PN} />
        <rect x="73" y="44" width="24" height="62" fill={PN} />
        <rect x="68" y="14" width="24" height="16" rx="4" fill={PO} {...pl} />
        <rect x="68" y="30" width="24" height="10" fill={PC} {...pl} /><path d="M74 30v10M80 30v10M86 30v10" fill="none" {...pl} />
        <rect x="68" y="40" width="24" height="62" fill={PY} {...pl} /><path d="M80 40v62" fill="none" {...pl} /><path d="M73 48v30" {...phl} />
        <path d="M68 102h24l-12 26z" fill={PC} {...pl} /><path d="M76.6 120l3.4 8 3.4-8z" fill={PN} {...pl} />
      </g></g>
    </>,
  };
  const wobble = `pm-wobble-${kind}-${useId()}`;
  return <svg className="pm" style={transitionId ? { viewTransitionName: `illustration-${transitionId}` } : undefined} width={size} height={size} viewBox="0 0 160 160" aria-hidden="true" focusable="false">
    <defs><filter id={wobble} x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed={kind.length} /><feDisplacementMap in="SourceGraphic" scale="2.5" xChannelSelector="R" yChannelSelector="G" /></filter></defs>
    <g filter={`url(#${wobble})`}>{art[kind]}</g>
  </svg>;
}

/** Hand-drawn yellow line under a word. */
export function Scribble({ flip = false }: { flip?: boolean }) {
  return <svg className="v8-scribble" viewBox="0 0 240 18" preserveAspectRatio="none" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M4 12C40 6 80 11 118 8.5S196 6 236 9" fill="none" stroke={YELLOW} strokeWidth="10" strokeLinecap="round" />
  </svg>;
}

/** Section title with one word under a hand-drawn pastel marker (colour from the section's --sec-mark). */
export function MarkedTitle({ parts }: { parts: readonly [string, string, string] }) {
  return <>{parts[0]}<span className="v8-mk">{parts[1]}<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M4 13C40 8 82 14 122 10S178 8 196 11" fill="none" strokeWidth="16" strokeLinecap="round" />
  </svg></span>{parts[2]}</>;
}

/** Hand-drawn yellow strokes with a thin ink outline. */
/** Yellow hand-drawn strokes: slightly curved, tapered, no outline. */
export function Strokes({ variant = 'burst', className }: { variant?: 'burst' | 'pair'; className?: string }) {
  const burst = [
    { d: 'M62 66 Q46 44 20 22', w: 6 },
    { d: 'M78 60 Q76 34 72 8', w: 5 },
    { d: 'M54 78 Q32 74 6 72', w: 5 },
  ];
  const pair = [
    { d: 'M6 8 Q34 18 62 36', w: 4.5 },
    { d: 'M14 26 Q34 34 50 48', w: 4 },
  ];
  const lines = variant === 'burst' ? burst : pair;
  const box = variant === 'burst' ? '0 0 90 90' : '0 0 70 56';
  return <svg className={className} viewBox={box} aria-hidden="true" fill="none" stroke={YELLOW} strokeLinecap="round">
    {lines.map(line => <path key={line.d} d={line.d} strokeWidth={line.w} />)}
  </svg>;
}

type IconName = 'link' | 'mail' | 'network' | 'arrow' | 'up' | 'menu' | 'close' | 'brand' | 'globe' | 'zoom' | 'desktop' | 'phone' | 'image' | 'problem' | 'solution' | 'person' | 'download' | 'document';
const icons: Record<IconName, React.ReactNode> = {
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  network: <><circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9" /></>,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  up: <path d="M12 19V5m-5 5 5-5 5 5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  brand: <path d="M7 6 1 12l6 6M17 6l6 6-6 6M14 3l-4 18" />,
  globe: <><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></>,
  zoom: <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" />,
  image: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m3 17 5-4 4 3 4-5 5 6"/></>,
  desktop: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M7 21h10"/></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></>,
  problem: <><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v3m0 3v.1"/></>,
  solution: <path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 22h4m-2-4v-6l3-3m-3 3L9 9" />,
  person: <><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 7 0 0 1 16 0v2Z"/></>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5" />,
  document: <path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4" />,
};

export function V8Icon({ name, size = 18, ...props }: SVGProps<SVGSVGElement> & { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{icons[name]}</svg>;
}

/** Empty media slots use format illustrations, without playback controls. */
export function FeedbackArt({ kind }: { kind: 'image' | 'audio' | 'video' }) {
  const art = {
    image: <>
      <rect x="38" y="13" width="65" height="47" rx="5" transform="rotate(9 70 37)" fill={INK} />
      <g transform="rotate(-6 62 42)">
        <rect x="22" y="16" width="72" height="53" rx="5" fill="#fff" />
        <rect x="29" y="23" width="58" height="37" rx="2" fill="#e8e8e3" />
        <path d="m30 52 13-13 10 9 12-12 21 18v5H30Z" fill="#fff" />
        <circle cx="53" cy="33" r="4" fill={INK} />
      </g>
    </>,
    audio: <>
      <path d="M13 38v4m6-12v20m6-25v30m6-22v14m6-9v4m54-4v4m6-11v18m6-24v30m6-24v18m6-11v4" strokeWidth="3" />
      <rect x="52" y="11" width="26" height="41" rx="13" fill={INK} />
      <rect x="49" y="9" width="26" height="41" rx="13" fill="#fff" />
      <path d="M50 24h6m-6 7h6m12-7h6m-6 7h6M42 37a20 20 0 0 0 40 0M62 57v13m-11 0h22" />
    </>,
    video: <g transform="rotate(-4 64 40)">
      <rect x="32" y="31" width="72" height="40" rx="5" fill={INK} />
      <rect x="29" y="29" width="72" height="39" rx="5" fill="#fff" />
      <path d="M29 29h72v11H29Z" fill={INK} />
      <g transform="rotate(-13 29 29)">
        <path d="M29 29V18h72v11Z" fill={INK} />
        <path d="m40 28 7-9m10 9 7-9m10 9 7-9m10 9 7-9" stroke="#fff" strokeWidth="4" />
      </g>
      <path d="m40 30 7 9m10-9 7 9m10-9 7 9m10-9 7 9" stroke="#fff" strokeWidth="4" />
      <path d="M40 51h49M40 59h30" />
    </g>,
  };
  return <svg viewBox="0 0 128 80" width="148" height="94" aria-hidden="true" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    {art[kind]}
  </svg>;
}


export function PortraitArrow() {
  return <svg className="curl" viewBox="0 0 138 82" fill="none" stroke="#111318" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 17C38 4 85 24 71 51C58 74 35 49 58 32C83 12 112 32 127 62M109 56Q122 60 129 66L130 47"/></svg>;
}

export function ServiceArt({ kind }: { kind: 'window' | 'code' | 'flow' }) {
  const drawings = {
    window: <><rect x="6" y="13" width="49" height="36" rx="5" fill="white"/><path d="M6 23h49M12 18h1m4 0h1m4 0h1"/><path d="M13 30h16v12H13z" fill="#0B84F3"/><path d="M35 31h12m-12 6h7"/><path className="moving" d="M40 38v19l5-5 4 7 5-3-4-7h8z" fill="white"/></>,
    code: <><g transform="rotate(-7 32 32)"><rect x="9" y="11" width="46" height="42" rx="6" fill="white"/><path d="M9 21h46M15 16h1m4 0h1"/><path d="m24 30-8 7 8 6m16-13 8 7-8 6" strokeWidth="3"/><path className="moving" d="m35 27-6 19" stroke="#0B84F3" strokeWidth="4"/></g></>,
    flow: <><path d="M32 19v12M12 42V31h40v11"/><rect x="3" y="41" width="18" height="15" rx="4" fill="white"/><rect x="43" y="41" width="18" height="15" rx="4" fill="white"/><g className="moving"><rect x="20" y="5" width="24" height="17" rx="4" fill="#0B84F3"/><path d="M26 13h12" stroke="white"/></g></>,
  };
  return <svg viewBox="0 0 64 64" fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{drawings[kind]}</svg>;
}

