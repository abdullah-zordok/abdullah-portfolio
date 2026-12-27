# Bilingual project portfolio

Next.js portfolio with twelve project showcases and an interactive bilingual CV. Open / for English or /ar for Arabic. The project archive is available at /work and /ar/work. Feedback entries are still samples.

The bilingual Masarifi phone demo at /work/masarifi#demo and /ar/work/masarifi#demo shares one sample ledger across ten interactive screens. The demo stores amounts, categories and the savings goal in session storage for the current tab. Use More → Reset demo to start over. Voice input is simulated and chat replies use local rules and demo totals. No questions are stored, no microphone access is requested and no real payments are made. The Redmi timing compares test builds 19 and 20 on the return-home route after visiting other sections.

Run `node tests/masarifi.cjs` against the local server to test both languages. After changing the demo in `src/components/v8/masarifi`, refresh the gallery thumbnails with `node scripts/masarifi/render.cjs`. Both commands use `PREVIEW_URL` and default to `http://127.0.0.1:3000`. The expanded viewer uses the same interactive React components as the embedded phone.

## Run

`npm ci`, then `npm run dev`. Open http://127.0.0.1:3000.

Production: `npm run build`, then `npm start`.

Run `npm test` and `npm run typecheck`. With the production server running, use `npm run test:ui` for the homepage and `npm run test:owner-preview` for board playback. Run `node tests/ui-review.cjs` for the additional bilingual layout and navigation checks.

The pictures in `public/work/zurqa` show photographs by Diego Delso and others, CC BY-SA 4.0. See the asset credits in the zurqa repository.

## Replace content later

- After replacing `public/media/owner-portrait/portrait-cutout-full.png`, run `node scripts/prepare-portrait.cjs` and include the new WebP sizes in `src/assets/portrait`. The homepage serves these directly from the static build.
- Edit bilingual labels in `src/data/portfolio-v8.ts` and project data in `src/data/work.ts`. The first six projects appear on the homepage. Run `npm run test:work` against a running server to check the archive and both languages.
- Cards and detail banners share `public/work/<id>/detail.svg` and the colors in `src/components/v8/project-palette.css`. The gallery keeps original resolution for the zoom dialog.
- The site uses a variable Alexandria subset for Arabic and Latin. To rebuild from the original with FontTools and Brotli, run `python -m fontTools.subset public/fonts/alexandria/alexandria.ttf --unicodes=U+0020-007E,U+00A0-00FF,U+0600-0671,U+06F0-06F9,U+2000-206F,U+20AC,U+2122,U+2190-21FF,U+2212,U+FEFF --flavor=woff2 --output-file=public/fonts/alexandria/alexandria.woff2`.
- The homepage and project components live in `src/components/v8`. Styles live in `src/app/(site)/v8.css`.
- The approved board and video appear only at `/preview/owner-motion`. The 540×960 silent clip and stills in `public/media/owner-preview` come from the first five seconds of the owner's supplied `1124 - FINAL.mp4`.
- Shared approved motion geometry/timing: `docs/prototypes/board-sequence.mjs`, re-exported by `src/lib/motion/sequence.mjs` to keep the approved comparison prototype working without duplicating the evaluator.

## Local review

The CV is available in preview and public mode. Setting `NEXT_PUBLIC_PORTFOLIO_MODE=public` hides draft feedback. The CV uses the role, LinkedIn and optional contact email from `src/data/profile.ts`. Set `NEXT_PUBLIC_PORTFOLIO_EMAIL` only for an address intended to appear on the website and in generated PDFs.

Set `PORTFOLIO_SITE_URL` before building to generate absolute canonical, language and social preview links. Without an origin the build omits absolute links. Preview builds default to noindex. Only production builds with an HTTPS origin, `NEXT_PUBLIC_PORTFOLIO_MODE=public` and `PORTFOLIO_INDEXING=enabled` expose the 26 approved search pages. Project and CV pages retain their indexing restrictions.

`npm run build:cloudflare` prepares the Pages export in `.cache/cloudflare-build/out` for abdullahzordok.com without deploying. Pushing `main` runs `.github/workflows/deploy-cloudflare.yml`, which builds the same export and uploads it to the Cloudflare Pages project `abdullahzordok` (secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`); `npx wrangler pages deploy .cache/cloudflare-build/out --project-name abdullahzordok --branch main` does the same by hand. The site is not hosted on Vercel; `vercel.json` only keeps the old Vercel link from building. See [search operations](search/README.md) for validation, reporting and the optional n8n workflow.

For a local design build in PowerShell, use Node 24 with the project's Playwright browsers installed.

```powershell
$env:PORTFOLIO_SITE_URL = 'http://127.0.0.1:3719'
npm run build -- --webpack
node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3719
```

Run checks from a second terminal with the same origin.

```powershell
$env:PREVIEW_URL = 'http://127.0.0.1:3719'
npm run test:sharing
npm run test:links
npm run test:language
npm run test:accessibility
npm run test:metrics
npm run test:performance
```

- `npm run render:share` regenerates the bilingual share images from the running design build. Pass `-- --cv` to update just the CV cards. Rebuild after changing static assets.
- `npm run test:links -- --external` also checks the live demos and GitHub repositories with public GET requests. The default check validates the CV downloads and redirects locally.
- Set `CHROME_CHANNEL=chrome` to run with installed desktop Chrome, and `WEBKIT_EXECUTABLE` for a custom Playwright WebKit cache. These are simulations. A real iOS or Android screen reader still needs separate verification.
- `test:performance` saves three local runs per page and device class in `.cache/phase5/performance.json`. These measurements are for comparing local builds. Field reporting requires actual visits and separate mobile and desktop 75th percentiles.
- `npm run test:performance -- --home` limits the test to both homepages, runs five times per device class and saves `.cache/phase5/performance-home.json`. The last column is cumulative browser layout time in milliseconds.
- `PortfolioMetrics` emits `portfolio:metric` browser events with a device class and either a Web Vital (LCP, INP or CLS) or a link action (open_project, live_demo or contact). A contact event means the contact link was activated. There is no persistence or network transport.

## Interactive CV

Open /ar/cv or /cv. Update the bilingual text and selected projects in `src/data/cv.ts`. Project titles, stacks and live links come from `src/data/work.ts`. On screen the project links open the corresponding case studies. Print includes every section and links directly to the apps and demos.

Run `node scripts/render-cv.cjs` against the updated local site to refresh the two tagged A4 PDFs in `public/cv`. Run `node tests/cv-gallery.cjs` to check both downloads, screen and print states, gallery selection and zoom. PREVIEW_URL defaults to http://127.0.0.1:3000.
