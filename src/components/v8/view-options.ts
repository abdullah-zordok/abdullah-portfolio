'use client';

import { useSyncExternalStore } from 'react';

const change = 'portfolio:viewchange';

function subscribe(sync: () => void) {
  window.addEventListener('popstate', sync);
  window.addEventListener(change, sync);
  return () => {
    window.removeEventListener('popstate', sync);
    window.removeEventListener(change, sync);
  };
}

const read = () => window.location.search;

// Keep the static HTML available without waiting for the client router.
export function useViewOptions() {
  return new URLSearchParams(useSyncExternalStore(subscribe, read, () => ''));
}

export function updateView(options: Record<string, string | null>, hash?: string) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(options)) {
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  if (hash !== undefined) url.hash = hash;
  if (url.href === window.location.href) return;
  window.history.replaceState(null, '', url);
  window.dispatchEvent(new Event(change));
}
