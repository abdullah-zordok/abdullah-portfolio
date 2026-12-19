# Portfolio — Design Foundation (v8.2)

Light-only, bilingual (English LTR at `/`, Arabic RTL at `/ar`) portfolio shell. It follows the approved storyboard `docs/design/portfolio-storyboard-v8.2.png`. The owner's portrait is supplied. Everything else personal is a labelled placeholder, as AGENTS.md specifies.

## Colour rule

Each colour has one job:

- **Ink #111318** is used for text, 2px outlines, hard bottom edges, the primary button and the footer.
- **Blue #0B84F3** marks what you can use: the last name, the portrait disc, links and focus. Link text uses #0970CF.
- **Blue tint #EAF3FE** marks reactions: hover, press and selected states.
- **Yellow #FFC83D** is for hand-drawn marks: the name scribble, the strokes around the portrait and the contact-heading scribble. It is never used for text. Its only fill is the Services pill (see below).
- **Section pastels (approved 2026-12-07)** mark sections only and are never used on anything clickable. Each section has a pill colour (the eyebrow chip), a dot colour (the chip's dot) and a marker colour (a hand-drawn stroke under one word of the section title, `<MarkedTitle />` in `art.tsx`):
  - Work: pill #CFE1EA, dot #0B84F3, marker #BFDCEB.
  - Feedback: pill #F6D8CF, dot #DF4429, marker #F6CBBE.
  - Services: pill yellow #FFC83D, dot ink #111318, marker yellow #FFC83D. The marker is the same yellow as the hand-drawn marks; it changed from #D8CCF2 on 2026-12-07 at the owner's request. On 2026-12-09, also at the owner's request, the pill changed from #DDD3F0 to the same yellow and the dot from purple #6E4FC2 to ink.
  - Contact keeps the yellow scribble. Pastel yellow is not used, and no pill other than Services is yellow.
- **Project illustrations (approved 2026-12-09)** have their own palette, taken from Bitly's spot illustrations, and use it nowhere else: navy outline #031F39, orange #F36600, sky #4FCAFF, green #96DE94, yellow #FFBF3C and cream #FFFDF8. Apart from the Services pill, this is the only place where yellow is a fill.
- **Surfaces:** paper #FFFFFF (changed from #FAFAF7 on 2026-12-07; the grid at the top of the page is unchanged), white cards, media #F1F1EC, muted text #5C5F66.

## Typography and spacing

- Fonts: Space Grotesk for English and Cairo for Arabic.
- Sizes: hero name 44–80px (38px on phones); section headings 30–44px; body 14–17px.
- Content width: at most 1040px.
- Section padding: 44px on desktop, 28px on phones.

## Components (`src/components/v8`)

- **Header:**
  - A boxed bar holding the mark, Work, Feedback, Services, Contact and the language switch.
  - On phones it becomes a disclosure menu. Escape, an outside click, a link click or widening the window closes it, and focus returns to the menu button.
- **Portrait:**
  - The cut-out PNG (`public/media/owner-portrait/portrait-cutout.png`) sits over a blue disc.
  - A mask lets the head rise above the disc while the disc clips the body.
- **Buttons and tiles:**
  - Remotion-style physical edges: a 2px ink outline and a 4–6px hard bottom shadow.
  - On hover a button lifts 2px; when pressed it sinks 4px.
  - Tiles tilt at most 2°, and only with a mouse.
- **Hand-drawn card frames (style A, approved 2026-12-07):**
  - Applies to project tiles, feedback cards, service cards, the contact box and the project gallery. Buttons, the header bar and small chips keep straight CSS edges.
  - `<Sketch />` (`src/components/v8/sketch.tsx`, using `roughjs` 4.6.6) draws one calm ink outline with a light wobble and a solid ink shadow. It uses a single stroke and keeps the corners closed. What sits inside a card stays clean.
  - Each card sets `--sk-shadow` (shadow depth) and `--sk-fill` (fill colour, blue tint on hover). Until the frame has drawn, the card keeps its CSS border and shadow.
  - With a mouse, hovering makes the lines "boil" by redrawing every 150ms. Reduced motion turns this off.
- **Projects:**
  - Each tile shows only a placeholder mark and name, and links to `/work/[id]`.
  - **Living illustrations (Bitly-style drawing and motion, approved 2026-12-09, always on).** Each project has a placeholder spot illustration, `<ProjectMark />` in `art.tsx`. They are drawn on a 160 grid with a 2.2px navy outline, flat fills, a navy offset for depth, cream highlights, a sparkle with a dot or plus, and a light wobble (`feTurbulence` 0.028 / displacement 2.5). Each one has its own loop:
    - **Browser:** the cursor glides in and clicks, then the lines write on.
    - **Phone:** the phone floats and the heart beats.
    - **Bulb:** the bulb sways from its base and the rays flicker.
    - **Rocket:** the rocket floats, the flame flickers and the speed lines run.
    - **Chart:** the bars grow one after another, then the trend arrow draws.
    - **Pencil:** the pencil writes a squiggle.
  - The loop lengths differ, so the six never move in sync. Reduced motion stops them all.
  - Size: 84px in tiles (50px on phones) and 62px on the detail page (44px on phones).
  - The illustrations are placeholders and do not describe real projects. The reference is `docs/design/reference-bitly-stats.md`.
  - The detail page has a back link to `/#project-[id]`, information placeholders, a dashed project-link slot and previous/next links.
- **Feedback:** image, audio and video layouts are empty placeholders. Players appear only once real files exist.
- **Link slots:** these are not links. Screen readers announce them as "added later".

## Motion

The homepage portrait, disc, marks and text appear in their final positions on load. The hero stays in the normal page flow. Home illustrations are still at rest and enter with their cards. Project detail illustrations retain their individual loops when motion is enabled.

## Responsive grammar

Below 820px:

- The menu collapses and the hero stacks with the portrait first.
- Projects use two columns.
- Feedback and services become rows.
- The contact section stacks.

At 390×844 the first project row is visible without scrolling (tested in `tests/homepage.cjs`).

## Archive

The earlier board-motion homepage is kept as text in `docs/archive/`. The owner's API clip remains at `/preview/owner-motion`.

## Approved UI update · 2026-12-12

At the owner's request, the approved UI preview was applied to the portfolio. These changes supersede the corresponding sizes and layouts above. The original blue and yellow palette remains in use. Colour studies are separate from the site.

- The language switch displays the full language name at every width. The mobile menu shows the four section links and softens the page behind them.
- Section notes share the eyebrow row. Headings have the full width on phones. Muted contact icons have no button border or hard shadow.
- Project cards have visible directional arrows, 94px illustrations on desktop and 56–84px illustrations on smaller screens. Feedback uses static media symbols without player controls. Service rows keep their hand-drawn frame.
- Project details place three placeholder facts together, use the project illustration inside the unfilled screenshot area, and put previous and next links below the whole layout. The footer reaches the bottom on tall screens.
- The 404 screen links back to both homepages. Project page titles reflect their locale and placeholder name.
- A reduced-motion preference change also stops an active sketch redraw. The board geometry and timing are unchanged.
- Run node tests/ui-review.cjs alongside the usual checks. The default server uses port 3000.

## Approved project layout and interactive sample CV · 2026-12-12

At the owner's request, the interactive concept is now on the main site with the existing palette and fonts. The following details supersede the earlier card and gallery specifications.

- The header returns on upward scroll. The hero includes an ink arrow on larger screens. Services use static line drawings.
- At the owner's request, the project tiles use the original fading dot pattern behind the illustration only, with 16px spacing on desktop and 13px on mobile. The divider, name and arrow stay clear. Stars, decorative circles and plus signs remain removed. Keep the marks' intrinsic details, movement and hand-drawn frames.
- Where supported, normal same-origin navigation moves the illustration between the tile and gallery. The gallery offers an illustration, desktop frame, phone frame and a zoom dialog. The project story uses placeholder problem, solution and role sections.
- The CV link opens /cv or /ar/cv. Sample entries can be filtered and expanded. Print always includes every section. The download is explicitly a sample in the active language. No personal history, skill, employer or qualification is supplied.
- The two A4 sample files use the CV page's print layout. Regenerate them with node scripts/render-cv.cjs after changes. The script only writes sample-ar.pdf and sample-en.pdf.

## Homepage hero update · 2026-12-12

The Arabic and English homepages share the selected sky-blue hero. A 36px grid (#CEE6FA on #E5F4FF) runs behind the header and ends at a cut-paper edge above Work. The portrait has a white cutout edge over a dotted blue disc with a hard ink shadow. The role appears on a slightly tilted white label. The primary hero button uses #096BCF and the name accent uses #006DE0. These colours are scoped to the hero. The project cards keep their white surfaces and fading dot pattern.

## Scroll motion

The browser controls wheel and touch scrolling. When about a third of an incoming element is visible, it rises 28px and fades in over 600ms. Cards in the same row follow reading order with 90ms between starts. A reveal resets only when the element moves completely below the viewport. The heading and marker enter together. Project stories and CV entries use the same reveal. Content remains visible without JavaScript, in print and with reduced motion. Run `node tests/scroll.cjs` against the local server.
