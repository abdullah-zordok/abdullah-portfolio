import Link from 'next/link';
import { Scribble } from '@/components/v8/art';
import SiteFonts from '@/components/v8/site-fonts';
import { ThemeToggle } from '@/components/theme-toggle';

export default function NotFound() {
  return <SiteFonts>
    <div className="v8">
      <main className="v8-missing v8-wrap" id="main">
        <ThemeToggle />
        <div>
          <h1 className="v8-name"><span className="v8-last">404<Scribble /></span></h1>
          <h2>Page not found</h2>
          <h2 lang="ar" dir="rtl">الصفحة غير موجودة</h2>
          <div className="v8-actions">
            <Link className="v8-btn v8-btn--primary" href="/">Home</Link>
            <Link className="v8-btn v8-btn--secondary" href="/ar" lang="ar" dir="rtl">الرئيسية</Link>
          </div>
        </div>
      </main>
    </div>
  </SiteFonts>;
}

