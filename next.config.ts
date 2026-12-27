import type { NextConfig } from 'next';

// Keep the original six card URLs stable even if the featured order changes.
const legacyWork = { a: 'veloce', b: 'daar', c: 'atlas', d: 'roast', e: 'khatt', f: 'orbit' };

const publishing = process.env.PORTFOLIO_INDEXING === 'enabled'
  && process.env.NEXT_PUBLIC_PORTFOLIO_MODE === 'public'
  && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production')
  && process.env.NODE_ENV === 'production';
if (publishing) {
  const url = new URL(process.env.PORTFOLIO_SITE_URL || '');
  if (url.protocol !== 'https:' || !url.hostname.includes('.') || url.hostname.endsWith('.localhost')
      || url.hostname === '127.0.0.1' || url.href !== url.origin + '/') {
    throw new Error('Indexing requires the final HTTPS site origin');
  }
}

const nextConfig: NextConfig = {
  env: { PORTFOLIO_IS_PUBLIC: publishing ? 'yes' : 'no' },
  async headers() {
    const hidden = publishing
      ? ['/preview/:path*', '/cv/:path*', '/ar/cv/:path*', '/work/:path*', '/ar/work/:path*', '/reviews/:path*']
      : ['/:path*'];
    return [
      ...hidden.map(source => ({ source, headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] })),
      { source: '/fonts/alexandria/alexandria.woff2', headers: [
        { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }
      ] },
      // Reuse artwork across the grid, case study, language switch and full-screen view.
      { source: '/work/:file*\\.(svg|webp|jpg)', headers: [
        { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' }
      ] },
    ];
  },
  async redirects() {
    return [
      ...['ar', 'en'].map(lang => ({
        source: `/cv/sample-${lang}.pdf`,
        destination: `/cv/abdullah-zordok-cv-${lang}.pdf`,
        permanent: false,
      })),
      ...['', '/ar'].flatMap(locale =>
        Object.entries(legacyWork).map(([key, slug]) => ({
          source: `${locale}/work/${key}`,
          destination: `${locale}/work/${slug}`,
          permanent: false,
        })),
      ),
      { source: '/about', destination: '/contact', permanent: true },
      { source: '/ar/about', destination: '/ar/contact', permanent: true },
      { source: '/preview/v8', destination: '/', permanent: false },
      { source: '/preview/v8/ar', destination: '/ar', permanent: false },
      { source: '/preview/v8/work/:id', destination: '/work/:id', permanent: false },
      { source: '/preview/v8/ar/work/:id', destination: '/ar/work/:id', permanent: false },
    ];
  },
};

// Pages serves the static export. Cloudflare reads headers and redirects from files.
if (process.env.CLOUDFLARE_EXPORT === 'yes') {
  nextConfig.output = 'export';
  nextConfig.images = { unoptimized: true };
  delete nextConfig.headers;
  delete nextConfig.redirects;
}

export default nextConfig;
