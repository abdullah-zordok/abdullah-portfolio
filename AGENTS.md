# Project Rules

Current phase: Design Foundation Phase. Focus only on building the Remotion Personal design system, layout, pages, reusable components, responsive behavior, and animation foundation. Do not invent or finalize personal content, projects, testimonials, CV details, work history, links, or statistics. Use clearly labeled placeholder content only. Real personal content will be added in a later phase.

## Approved motion direction

The user approved the motion of the original Remotion tilted-board video at https://www.remotion.dev/img/what-is-remotion.webm, together with the previously agreed tactile buttons, subtle card tilt, short reveals, mobile press feedback, and reduced-motion behavior. The original video is the motion reference for perspective, physical depth, pacing, and transitions between code and visual output. The existing CSS/SVG motion-study prototype is an approximation and is NOT the approved fidelity target. Do not substitute that approximation for the approved sequence or claim a faithful match without comparing the complete moving result to the original. Keep reference footage separate from personal portfolio content; this approval does not authorize presenting another person's footage as the owner's work.

On 2026-10-18 the user approved the implemented `board-motion` placeholder sequence and authorized homepage integration. Preserve that sequence's geometry and timing. Remove the person/figure from its media face; keep a clearly labeled empty video slot for the owner's future video. Do not ship the Remotion reference footage or a substitute person in the homepage. Keep the comparison prototype separate from the production page.

Following review of `/preview/owner-motion`, the homepage now uses that same silent five-second excerpt of the owner's API video. This supplied clip and its stills are the only personal content in the Design Foundation Phase. Keep all other personal content clearly labeled as placeholders.

## Current homepage (approved 2026-12-02)

The user approved the v8.2 storyboard (`docs/design/portfolio-storyboard-v8.2.png`) and its merge into the homepage. The site now serves `/` (English), `/ar` (Arabic, RTL), `/work/[id]` and `/ar/work/[id]`. Old `/preview/v8` links redirect.

Rules:
- **Colour:** blue marks what you can use; blue tint marks reactions; yellow is for hand-drawn marks only.
- **Supplied content:** the owner's cut-out portrait. The API clip stays at `/preview/owner-motion` and is no longer on the homepage.
- **Everything else** (name, role, bio, projects, feedback, services, links) stays a clearly labelled placeholder.

DESIGN.md describes the system. The sections below are earlier history.

## Earlier design revision (superseded by v8.2)

The latest requested homepage design uses a typography-led hero with contact-link slots. The owner will add a portrait later. Use a simple full-width header with plain navigation, a thin separator and a small blue top line. Simplify the earlier Remotion styling with lighter borders and less physical depth while retaining tactile buttons, subtle card tilt, short reveals, touch feedback and reduced-motion support. Use Cairo for Arabic and Space Grotesk for English. Projects show only a placeholder logo and name, linking to a simple project detail page with information and a project-link slot. Client feedback supports screenshot, video and audio layouts. Include a Services header link to its section. The latest storyboard is `docs/design/portfolio-storyboard-v3.png`. This revision is currently a design proposal awaiting implementation. All unsupplied content stays clearly labeled placeholder.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
