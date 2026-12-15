import localFont from 'next/font/local';
import '@/app/(site)/v8.css';

const alexandria = localFont({
  src: '../../../public/fonts/alexandria/alexandria.ttf',
  weight: '100 900',
  display: 'swap',
});

export default function SiteFonts({ children }: { children: React.ReactNode }) {
  return <div className={alexandria.className}>{children}</div>;
}

