import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { initialTheme } from '@/components/theme';
import './globals.css';
import './theme.css';

export const metadata: Metadata = {
  title: 'Portfolio — Design Foundation',
  description: 'Bilingual portfolio design foundation. Personal details are placeholders.',
  robots: { index: false, follow: false },
};

const directionContract = `<!-- THESIS: A typography-led bilingual portfolio with Remotion-style physical edges.
OWN-WORLD: Paper and white, ink outlines, blue for what you can use, blue tint for reactions, yellow only for hand-drawn marks. Alexandria for Arabic and English.
STORY: Meet the owner, open a project, come back to the same tile, reach services and contact.
FIRST VIEWPORT: Boxed header; name with yellow scribble; cut-out portrait over a blue disc; on phones the first project row is visible.
FORM: v8.2 storyboard approved 2026-12-02; owner portrait supplied; all other personal content is placeholder. -->`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: initialTheme }} /></head>
    <body className={GeistSans.variable}>
      <div hidden dangerouslySetInnerHTML={{ __html: directionContract }} />
      <a className="skip-link" href="#main">Skip to content</a>
      {children}
    </body>
  </html>;
}
