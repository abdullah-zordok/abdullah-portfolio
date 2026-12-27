# Bilingual project portfolio

Next.js portfolio with eleven project showcases and an interactive sample CV. Open / for English or /ar for Arabic. The project archive is available at /work and /ar/work. The personal bio, services, contact links and feedback still use placeholders.

## Run

`npm ci`, then `npm run dev`. Open http://127.0.0.1:3000.

Production: `npm run build`, then `npm start`.

Run `npm test` and `npm run typecheck`. With the production server running, use `npm run test:ui` for the homepage and `npm run test:owner-preview` for board playback. Run `node tests/ui-review.cjs` for the additional bilingual layout and navigation checks.

The pictures in `public/work/zurqa` show photographs by Diego Delso and others, CC BY-SA 4.0. See the asset credits in the zurqa repository.

## Replace content later

- Edit bilingual labels in `src/data/portfolio-v8.ts` and project data in `src/data/work.ts`. The first seven projects appear on the homepage. Run `npm run test:work` against a running server to check the archive and both languages.
- The homepage and project components live in `src/components/v8`. Styles live in `src/app/(site)/v8.css`.
- The approved board and video appear only at `/preview/owner-motion`. The 540×960 silent clip and stills in `public/media/owner-preview` come from the first five seconds of the owner's supplied `1124 - FINAL.mp4`.
- Shared approved motion geometry/timing: `docs/prototypes/board-sequence.mjs`, re-exported by `src/lib/motion/sequence.mjs` to keep the approved comparison prototype working without duplicating the evaluator.

The site is marked noindex while it contains placeholders. Contact links are inactive.

## Interactive sample CV

Open /ar/cv or /cv. The CV and downloadable PDFs contain clearly labelled sample content from src/data/cv.ts. The interactive filters only affect the screen. The print layout includes all entries.

Run node scripts/render-cv.cjs against the running site to refresh the one-page A4 samples in public/cv. Use node tests/cv-gallery.cjs to check both downloads, screen and print states, gallery selection and zoom. PREVIEW_URL defaults to http://127.0.0.1:3000.
