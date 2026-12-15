'use client';

import { useEffect, useRef } from 'react';
import rough from 'roughjs';

/*
 * Hand-drawn card frame (approved style "A", 2026-12-07): one calm ink outline and a solid ink shadow,
 * both drawn with a light wobble. The card's contents stay clean.
 *
 * Place <Sketch /> as a child of a card. Until it draws (server render, no JavaScript), the card keeps
 * its normal CSS border and shadow. After drawing it sets data-sketch="on" on the card, and the CSS
 * hands the border, shadow and fill over to the SVG. The card reads three custom properties:
 * --sk-shadow (shadow depth in px), --sk-fill (fill colour, changes on hover) and its border-radius.
 */

const INK = '#111318';
const CALM = { roughness: 0.75, bowing: 0.6, disableMultiStroke: true, preserveVertices: true } as const;
const BOIL_MS = 150;

const roundedRect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

let nextSeed = 7;

export function Sketch() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const card = svg?.parentElement;
    if (!svg || !card) return;
    const generator = rough.generator();
    const baseSeed = (nextSeed += 13);
    let timer = 0;
    let step = 0;

    function draw(seed: number) {
      if (!svg || !card) return;
      const w = card.offsetWidth;
      const h = card.offsetHeight;
      if (!w || !h) return;
      const style = getComputedStyle(card);
      const depth = parseFloat(style.getPropertyValue('--sk-shadow')) || 5;
      const radius = Math.min(parseFloat(style.borderTopLeftRadius) || 14, h / 2);
      const pad = 8;
      // the svg box is set in CSS: 8px of bleed on each side plus the shadow depth below
      svg.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + depth + pad * 2}`);
      const shadow = generator.path(roundedRect(1, depth, w - 2, h - 1, radius), { ...CALM, seed: seed + 1, stroke: 'none', fill: INK, fillStyle: 'solid' });
      const frame = generator.path(roundedRect(1, 1, w - 2, h - 2, radius), { ...CALM, seed, stroke: INK, strokeWidth: 2.4, fill: INK, fillStyle: 'solid' });
      const paths = (drawable: ReturnType<typeof generator.path>, kind: 'shadow' | 'frame') =>
        generator.toPaths(drawable).map(p => {
          const role = kind === 'shadow' ? 'sk-shadow' : p.fill && p.fill !== 'none' ? 'sk-fill' : 'sk-line';
          return `<path class="${role}" d="${p.d}"${role === 'sk-line' ? ` stroke-width="${p.strokeWidth}"` : ''}/>`;
        }).join('');
      svg.innerHTML = `<g class="sk-shadow-g">${paths(shadow, 'shadow')}</g>${paths(frame, 'frame')}`;
      card.dataset.sketch = 'on';
    }

    const motion = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
    const boil = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || timer || !motion.matches) return;
      timer = window.setInterval(() => { step = (step + 1) % 3; draw(baseSeed + step * 101); }, BOIL_MS);
    };
    const settle = () => { window.clearInterval(timer); timer = 0; step = 0; draw(baseSeed); };

    draw(baseSeed);
    const observer = new ResizeObserver(() => draw(baseSeed + step * 101));
    observer.observe(card);
    document.fonts?.ready.then(() => draw(baseSeed));
    motion.addEventListener('change', settle);
    card.addEventListener('pointerenter', boil);
    card.addEventListener('pointerleave', settle);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', settle);
      window.clearInterval(timer);
      card.removeEventListener('pointerenter', boil);
      card.removeEventListener('pointerleave', settle);
      delete card.dataset.sketch;
    };
  }, []);

  return <svg ref={svgRef} className="sk" aria-hidden="true" focusable="false" />;
}
