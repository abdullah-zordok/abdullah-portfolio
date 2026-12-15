'use client';

import { useEffect, useRef, useState } from 'react';
import { FPS, FRAME_COUNT } from '../../lib/motion/sequence.mjs';
import { Icon } from '../ui/icon';
import { mountBoardScene } from './board-scene.mjs';
import { mountOwnerClip } from './owner-clip';
import './board-motion.css';

const posterFrame = 84;

export function BoardMotion({ ownerPreview = false }: { ownerPreview?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const toggle = useRef(() => {});
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const world = root.current!;
    const stage = viewport.current!;
    const scene = mountBoardScene(world, ownerPreview);
    const clip = ownerPreview ? mountOwnerClip(scene.mediaFace) : null;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let wanted = !preference.matches;
    let visible = false;
    let running = false;
    let raf = 0;
    let previous = 0;
    let elapsed = posterFrame * 1000 / FPS;
    let lastFrame = -1;
    let visibleFace = false;

    function render() {
      const frame = Math.floor(elapsed * FPS / 1000) % FRAME_COUNT;
      if (frame !== lastFrame) {
        visibleFace = scene.draw(frame);
        lastFrame = frame;
      }
      clip?.sync(frame, running, visibleFace);
    }

    function tick(now: number) {
      if (previous) elapsed += Math.min(now - previous, 100);
      previous = now;
      render();
      raf = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(raf);
      previous = 0;
      running = wanted && visible && !document.hidden;
      setPlaying(running);
      render();
      if (running) raf = requestAnimationFrame(tick);
    }

    toggle.current = () => {
      wanted = !wanted;
      if (wanted) clip?.retry();
      sync();
    };

    function onPreferenceChange() {
      wanted = false;
      elapsed = posterFrame * 1000 / FPS;
      sync();
      clip?.resetPoster();
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const scale = (width: number) => { world.style.transform = `scale(${width / 540})`; };
    const resize = new ResizeObserver(([entry]) => scale(entry.contentRect.width));
    scale(stage.clientWidth);
    render();
    let mounted = true;
    if (ownerPreview) {
      const poster = new Image();
      poster.src = '/media/owner-preview/api-intro.jpg';
      poster.decode().then(() => { if (mounted) stage.dataset.ready = 'true'; }).catch(() => {});
    } else {
      stage.dataset.ready = 'true';
    }
    intersection.observe(stage);
    resize.observe(stage);
    preference.addEventListener('change', onPreferenceChange);
    document.addEventListener('visibilitychange', sync);
    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
      intersection.disconnect();
      resize.disconnect();
      preference.removeEventListener('change', onPreferenceChange);
      document.removeEventListener('visibilitychange', sync);
      clip?.dispose();
      world.replaceChildren();
      delete stage.dataset.ready;
    };
  }, [ownerPreview]);

  const description = ownerPreview
    ? 'Tilted board showing the creator explaining an API on camera, followed by animated graphics.'
    : 'Approved animated board with an empty placeholder for your future video';

  return <div className="board-motion">
    <div ref={viewport} className="board-viewport" role="img" aria-label={description}>
      {ownerPreview && <img className="board-still" src="/media/owner-preview/board-poster.png" alt="" width="540" height="540" />}
      <div ref={root} className="board-world" aria-hidden="true" />
    </div>
    <div className="board-controls">
      <span>{ownerPreview ? 'API · Silent excerpt' : 'Placeholder · your video goes here'}</span>
      <button type="button" onClick={() => toggle.current()} aria-label={playing ? 'Pause animation' : 'Play animation'}>
        <Icon name={playing ? 'pause' : 'play'} />{playing ? 'Pause' : 'Play'}
      </button>
    </div>
  </div>;
}
