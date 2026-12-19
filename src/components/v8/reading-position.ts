// The language switch is the only navigation that should carry a reading position.
type Place = {
  destination: string;
  y: number;
  remaining: number;
  key?: string;
  offset?: number;
  keyboard: boolean;
};

let pending: Place | undefined;
// A small upward swipe to reveal the header should keep the footer in view.
const bottomMargin = 32;

function landmarks() {
  return document.querySelectorAll<HTMLElement>('main section[id], main [data-place], .v8-footer');
}

function key(element: HTMLElement) {
  return element.dataset.place || element.id || 'footer';
}

// Layout coordinates ignore card tilt and the short scroll-entry animation.
function topOf(element: HTMLElement) {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) {
    top += node.offsetTop;
  }
  return top;
}

export function rememberPlace(destination: string) {
  const y = window.scrollY;
  const remaining = document.documentElement.scrollHeight - innerHeight - y;
  const keyboard = !!document.querySelector('.v8-lang:focus-visible');
  pending = { destination, y, remaining, keyboard };
  if (y < 2 || remaining <= bottomMargin) return;
  const readingLine = Math.min(150, innerHeight / 3);
  let closest = Infinity;
  for (const element of landmarks()) {
    if (!element.offsetHeight) continue;
    const offset = topOf(element) - y;
    const distance = Math.abs(offset - readingLine);
    if (distance < closest) {
      closest = distance;
      pending.key = key(element);
      pending.offset = offset;
    }
  }
}

export function restorePlace(header: HTMLElement, onRestore: (y: number) => void) {
  const place = pending;
  if (!place || place.destination !== location.pathname) {
    pending = undefined;
    return;
  }
  const frame = requestAnimationFrame(() => {
    if (!header.isConnected || pending !== place) return;
    pending = undefined;
    const anchor = Array.from(landmarks()).find(el => key(el) === place.key);
    let top = place.y;
    if (place.y > 1 && place.remaining <= bottomMargin) {
      top = document.documentElement.scrollHeight - innerHeight - place.remaining;
    }
    else if (anchor && place.offset !== undefined) top = topOf(anchor) - place.offset;
    window.scrollTo({ top, behavior: 'instant' });
    onRestore(window.scrollY);
    if (place.keyboard) header.querySelector<HTMLElement>('.v8-lang')?.focus({ preventScroll: true });
  });
  return () => cancelAnimationFrame(frame);
}
