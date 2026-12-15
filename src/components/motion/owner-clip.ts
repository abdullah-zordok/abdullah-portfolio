import { FPS, FRAME_COUNT, sceneAt } from '../../lib/motion/sequence.mjs';

const clipBase = '/media/owner-preview/api-intro';
const revealFrame = Array.from({ length: FRAME_COUNT }, (_, frame) => frame)
  .find(frame => Math.cos(sceneAt(frame).angle) >= 0)!;

export function mountOwnerClip(face: HTMLElement) {
  face.classList.add('owner-media');
  const video = document.createElement('video');
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.preload = 'none';
  video.poster = clipBase + '.jpg';
  video.hidden = true;
  face.append(video);

  let target = 0;
  let active = false;
  let blocked = false;
  let generation = 0;

  function align() {
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA &&
        !video.seeking && Math.abs(video.currentTime - target) > 0.12) {
      video.currentTime = target;
    }
  }

  function showDecodedFrame() {
    if (active && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        !video.paused && !video.seeking && Math.abs(video.currentTime - target) < 0.15) {
      video.hidden = false;
    }
  }

  function play() {
    const attempt = ++generation;
    if (!video.hasAttribute('src')) video.src = clipBase + '.mp4';
    align();
    video.play().then(showDecodedFrame).catch(() => {
      if (generation !== attempt) return;
      blocked = true;
      video.hidden = true;
    });
  }

  video.addEventListener('loadedmetadata', align);
  video.addEventListener('playing', showDecodedFrame);
  video.addEventListener('seeked', showDecodedFrame);
  const onError = () => { video.hidden = true; blocked = true; };
  video.addEventListener('error', onError);

  return {
    sync(frame: number, running: boolean, visibleFace: boolean) {
      target = Math.max(0, (frame - revealFrame) / FPS);
      const shouldPlay = running && visibleFace;
      if (shouldPlay !== active) {
        active = shouldPlay;
        if (active && !blocked) play();
        if (!active) { generation++; video.pause(); }
      }
      if (!visibleFace) video.hidden = true;
      if (active && !blocked) {
        align();
        showDecodedFrame();
      }
    },
    resetPoster() { video.hidden = true; },
    retry() { blocked = false; },
    dispose() {
      generation++;
      active = false;
      video.removeEventListener('loadedmetadata', align);
      video.removeEventListener('playing', showDecodedFrame);
      video.removeEventListener('seeked', showDecodedFrame);
      video.removeEventListener('error', onError);
      video.pause();
      video.removeAttribute('src');
      video.load();
    },
  };
}
