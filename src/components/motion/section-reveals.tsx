'use client';

import { useEffect } from 'react';

const visibleFraction = 0.32;

export function SectionReveals() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const targets = document.querySelectorAll<HTMLElement>('main [data-reveal]');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!motion.matches) continue;
        const el = entry.target;
        const rect = entry.boundingClientRect;
        if (rect.top >= window.innerHeight) {
          // Replay only after the whole card has passed below the screen.
          el.classList.remove('section-entered');
          el.classList.add('section-waiting');
        } else if (el.classList.contains('section-waiting') &&
          (entry.intersectionRatio >= visibleFraction || rect.top <= 0)) {
          el.classList.remove('section-waiting');
          if (entry.isIntersecting && !el.matches(':focus-within, :target') && !el.querySelector(':target')) {
            el.classList.add('section-entered');
          }
        }
      }
    }, { threshold: [0, visibleFraction] });

    function finish(event: AnimationEvent) {
      if (event.animationName === 'section-arrival' && event.target instanceof Element) {
        event.target.classList.remove('section-entered');
      }
    }
    function update() {
      observer.disconnect();
      // Leave the initial viewport still, including cards already readable.
      for (const element of targets) element.classList.remove('section-entered', 'section-waiting');
      if (!motion.matches) return;
      // Measure the entire grid before changing any transforms.
      const waiting = Array.from(targets).filter(element => {
        const rect = element.getBoundingClientRect();
        return rect.top + rect.height * visibleFraction > window.innerHeight;
      });
      for (const element of waiting) element.classList.add('section-waiting');
      for (const element of targets) observer.observe(element);
    }
    update();
    motion.addEventListener('change', update);
    document.addEventListener('animationend', finish);
    document.addEventListener('animationcancel', finish);
    return () => {
      motion.removeEventListener('change', update);
      document.removeEventListener('animationend', finish);
      document.removeEventListener('animationcancel', finish);
      observer.disconnect();
      for (const element of targets) element.classList.remove('section-entered', 'section-waiting');
    };
  }, []);
  return null;
}
