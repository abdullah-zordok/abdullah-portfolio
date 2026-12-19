'use client';

import { useReportWebVitals } from 'next/web-vitals';
import { useEffect } from 'react';

type Reading =
  | { type: 'vital'; name: 'LCP' | 'INP' | 'CLS'; value: number }
  | { type: 'action'; name: 'open_project' | 'live_demo' | 'contact' };

export type PortfolioMetric = Reading & { device: 'mobile' | 'desktop' };

declare global {
  interface WindowEventMap {
    'portfolio:metric': CustomEvent<PortfolioMetric>;
  }
}

// Opt in with window.addEventListener('portfolio:metric', ({ detail }) => ...).
// LCP and INP use milliseconds. CLS is unitless. Actions count link activations.
function emit(reading: Reading) {
  const device = matchMedia('(min-width: 820px)').matches ? 'desktop' : 'mobile';
  window.dispatchEvent(new CustomEvent<PortfolioMetric>('portfolio:metric', {
    detail: { ...reading, device },
  }));
}

function reportVital({ name, value }: { name: string; value: number }) {
  if (name === 'LCP' || name === 'INP' || name === 'CLS') {
    emit({ type: 'vital', name, value });
  }
}

function reportAction(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const name = event.target.closest('a[data-metric]')?.getAttribute('data-metric');
  if (name === 'open_project' || name === 'live_demo' || name === 'contact') {
    emit({ type: 'action', name });
  }
}

export function PortfolioMetrics() {
  useReportWebVitals(reportVital);
  useEffect(() => {
    document.addEventListener('click', reportAction);
    return () => document.removeEventListener('click', reportAction);
  }, []);
  return null;
}
