'use client';

import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';

export function Tactile({ children, className = '', kind = 'button', limit: maxTilt }: { children: ReactNode; className?: string; kind?: 'button' | 'card'; limit?: number }) {
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return;
    const { currentTarget: element, clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return;
      const bounds = element.getBoundingClientRect();
      const limit = maxTilt ?? (kind === 'button' ? 7 : 2.5);
      const horizontal = Math.max(-1, Math.min(1, (clientX - bounds.left) / bounds.width * 2 - 1));
      const vertical = Math.max(-1, Math.min(1, (clientY - bounds.top) / bounds.height * 2 - 1));
      element.style.setProperty('--tilt-x', `${-vertical * limit}deg`);
      element.style.setProperty('--tilt-y', `${horizontal * limit}deg`);
    });
  }

  function reset(event: PointerEvent<HTMLElement>) {
    cancelAnimationFrame(frame.current);
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  }

  const props = { className: `tactile tactile--${kind} ${className}`, onPointerMove: tilt, onPointerLeave: reset, onPointerCancel: reset };
  return kind === 'card' ? <div {...props}>{children}</div> : <span {...props}>{children}</span>;
}
