import type { SVGProps } from 'react';

export type IconName = 'arrow' | 'arrow-up-right' | 'menu' | 'close' | 'play' | 'pause' | 'replay' | 'video' | 'image' | 'audio' | 'quote' | 'mail' | 'code' | 'layers';

const paths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  'arrow-up-right': <path d="M6 18 18 6M6 6h12v12" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  play: <path d="m9 5 11 7-11 7z" />,
  pause: <><path d="M8 5v14M16 5v14" /></>,
  replay: <><path d="M4 10a8 8 0 1 1 .7 6M4 4v6h6" /></>,
  video: <><rect x="3" y="5" width="13" height="14" rx="2" /><path d="m16 10 5-3v10l-5-3" /></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8" cy="8" r="1" /><path d="m3 17 6-6 4 4 3-3 5 5" /></>,
  audio: <><path d="M5 9v6m4-10v14m4-16v18m4-15v12m4-9v6" /></>,
  quote: <><path d="M10 7H4v6h6V7Zm10 0h-6v6h6V7ZM10 13c0 4-2 5-4 5m14-5c0 4-2 5-4 5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  code: <><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" /></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" /></>,
};

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
