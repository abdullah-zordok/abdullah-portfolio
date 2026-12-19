'use client';

import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { initialTheme } from './theme';

const subscribe = () => () => {};

export function SiteDocument({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const isArabic = () => path === '/ar' || path.startsWith('/ar/');
  // Unknown Arabic routes initially use Next's single, statically generated 404.
  const arabic = useSyncExternalStore(subscribe, isArabic, () =>
    typeof document === 'undefined' ? isArabic() : document.documentElement.lang === 'ar');
  return <html lang={arabic ? 'ar' : 'en'} dir={arabic ? 'rtl' : 'ltr'} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: initialTheme }} /></head>
    <body>
      <a className="skip-link" href="#main">{arabic ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a>
      {children}
    </body>
  </html>;
}
