import type { NextConfig } from 'next';

// Keep the original six card URLs stable even if the featured order changes.
const legacyWork = { a: 'veloce', b: 'daar', c: 'atlas', d: 'roast', e: 'khatt', f: 'orbit' };

const nextConfig: NextConfig = {
  // Keep the review build and static downloads out of search results.
  async headers() {
    return [
      { source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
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
      { source: '/preview/v8', destination: '/', permanent: false },
      { source: '/preview/v8/ar', destination: '/ar', permanent: false },
      { source: '/preview/v8/work/:id', destination: '/work/:id', permanent: false },
      { source: '/preview/v8/ar/work/:id', destination: '/ar/work/:id', permanent: false },
    ];
  },
};

export default nextConfig;
