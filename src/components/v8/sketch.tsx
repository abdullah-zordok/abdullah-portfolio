'use client';

import { useEffect, useRef } from 'react';

/*
 * Hand-drawn card frame (approved style "A", 2026-12-07): one calm ink outline and a solid ink shadow,
 * both drawn with a light wobble. The card's contents stay clean.
 *
 * Place <Sketch /> as a child of a card. Until it draws (server render, no JavaScript), the card keeps
 * its normal CSS border and shadow. After drawing it sets data-sketch="on" on the card, and the CSS
 * hands the border, shadow and fill over to the SVG. The card reads three custom properties:
 * --sk-shadow (shadow depth in px), --sk-fill (fill colour, changes on hover) and its border-radius.
 */

const BOIL_MS = 150;
let nextSeed = 7;

// Read every card's geometry before updating any SVG. Alternating reads and
// writes forces a new layout for each frame in the project grid.
type MeasureFrame = () => (() => void) | undefined;
const measurements = new WeakMap<Element, MeasureFrame>();
let frameObserver: ResizeObserver | undefined;

function observeFrame(card: HTMLElement, measure: MeasureFrame) {
  frameObserver ??= new ResizeObserver(entries => {
    const updates = entries.map(entry => measurements.get(entry.target)?.());
    for (const update of updates) update?.();
  });
  measurements.set(card, measure);
  frameObserver.observe(card, { box: 'border-box' });
  return () => {
    frameObserver?.unobserve(card);
    measurements.delete(card);
  };
}

// Four slightly bowed lines and four rounded corners. Keep the vertices fixed
// so the ink can move on hover without the card or its hit area moving.
function makeFrame(w: number, h: number, depth: number, radius: number, seed: number) {
  const wobble = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.round((seed / 4294967296 - .5) * 32) / 10;
  };
  function path(top: number, bottom: number) {
    const left = 1, right = w - 1, r = radius;
    const dx = Math.round((w - 2 - 2*r) / 3);
    const dy = Math.round((bottom - top - 2*r) / 3);
    return [
      `M${left+r} ${top}`,
      `C${left+r+dx} ${top+wobble()} ${right-r-dx} ${top+wobble()} ${right-r} ${top}`,
      `Q${right} ${top} ${right} ${top+r}`,
      `C${right+wobble()} ${top+r+dy} ${right+wobble()} ${bottom-r-dy} ${right} ${bottom-r}`,
      `Q${right} ${bottom} ${right-r} ${bottom}`,
      `C${right-r-dx} ${bottom+wobble()} ${left+r+dx} ${bottom+wobble()} ${left+r} ${bottom}`,
      `Q${left} ${bottom} ${left} ${bottom-r}`,
      `C${left+wobble()} ${bottom-r-dy} ${left+wobble()} ${top+r+dy} ${left} ${top+r}`,
      `Q${left} ${top} ${left+r} ${top}Z`,
    ].join(' ');
  }
  return { shadow: path(depth, h + depth - 1), line: path(1, h - 1) };
}

export function Sketch({ trace = false }: { trace?: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const card = svg?.parentElement;
    if (!svg || !card) return;
    const [shade, fill, line, highlight] = svg.querySelectorAll('path');
    const baseSeed = (nextSeed += 13);
    const frames: ReturnType<typeof makeFrame>[] = [];
    let geometry = '';
    let width = 0, height = 0, shadowDepth = 0, corner = 0;
    let timer = 0;
    let step = 0;

    const draw = () => {
      if (!geometry) return;
      // Only a mouse hover needs the other two frames. Keep the SVG nodes stable.
      const frame = frames[step] ??= makeFrame(width, height, shadowDepth, corner, baseSeed + step * 101);
      shade.setAttribute('d', frame.shadow);
      fill.setAttribute('d', frame.line);
      line.setAttribute('d', frame.line);
      highlight?.setAttribute('d', frame.line);
    };

    const resize = () => {
      const w = card.offsetWidth;
      const h = card.offsetHeight;
      if (!w || !h) return;
      const style = getComputedStyle(card);
      const depth = parseFloat(style.getPropertyValue('--sk-shadow')) || 5;
      const radius = Math.min(parseFloat(style.borderTopLeftRadius) || 14, h / 2);
      const key = `${w} ${h} ${depth} ${radius}`;
      if (key === geometry) return;
      geometry = key;
      frames.length = 0;
      width = w;
      height = h;
      shadowDepth = depth;
      corner = radius;
      const pad = 8;
      // the svg box is set in CSS: 8px of bleed on each side plus the shadow depth below
      return () => {
        svg.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + depth + pad * 2}`);
        draw();
        card.dataset.sketch = 'on';
      };
    };

    const motion = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
    const boil = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || timer || !motion.matches) return;
      timer = window.setInterval(() => { step = (step + 1) % 3; draw(); }, BOIL_MS);
    };
    const settle = () => {
      window.clearInterval(timer);
      timer = 0;
      if (step === 0) return;
      step = 0;
      draw();
    };

    // ResizeObserver delivers the initial measurement too.
    const stopObserving = observeFrame(card, resize);
    motion.addEventListener('change', settle);
    card.addEventListener('pointerenter', boil);
    card.addEventListener('pointerleave', settle);
    return () => {
      stopObserving();
      motion.removeEventListener('change', settle);
      window.clearInterval(timer);
      card.removeEventListener('pointerenter', boil);
      card.removeEventListener('pointerleave', settle);
      delete card.dataset.sketch;
    };
  }, []);

  return <svg ref={svgRef} className="sk" aria-hidden="true" focusable="false">
    <g className="sk-shadow-g"><path className="sk-shadow" /></g>
    <path className="sk-fill" />
    <path className="sk-line" strokeWidth={2.4} />
    {trace && <path className="review-trace" pathLength="1" fill="none" />}
  </svg>;
}
