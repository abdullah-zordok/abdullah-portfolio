import type { NextConfig } from 'next';

// Keep the original six card URLs stable even if the featured order changes.
const legacyWork = { a: 'veloce', b: 'daar', c: 'atlas', d: 'roast', e: 'khatt', f: 'orbit' };

const nextConfig: NextConfig = {
  async redirects() {
    return [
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
