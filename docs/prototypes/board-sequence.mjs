// Shared evaluator: preserve the user-approved geometry and 273-frame timing.
export const FPS = 30;
export const FRAME_COUNT = 273;
export const DURATION = FRAME_COUNT / FPS;
export const SCALE = 1.13 * 1.1 / 2;

export const milestones = [
  { frame: 0, title: 'كتابة الكود' },
  { frame: 55, title: 'قلب اللوحة' },
  { frame: 105, title: 'فصل طبقة الرسومات' },
  { frame: 145, title: 'رفع طبقة الرسومات' },
  { frame: 175, title: 'دخول كارت الختام' },
  { frame: 250, title: 'العودة للبداية' },
];

export const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
export const mix = (a, b, progress) => a + (b - a) * progress;

// Closed-form unit step response; the reference uses these two spring regimes.
export function spring(frame, { delay = 0, duration, critical = false, threshold = .005 } = {}) {
  const elapsed = Math.max(0, frame - delay);
  if (duration !== undefined && elapsed > duration) return 1;
  const natural = critical ? (threshold === .0001 ? 36 : 23) : 28;
  const seconds = elapsed / FPS * (duration === undefined ? 1 : natural / duration);
  if (critical) return 1 - Math.exp(-10 * seconds) * (1 + 10 * seconds);
  const frequency = Math.sqrt(75);
  return 1 - Math.exp(-5 * seconds) * (Math.cos(frequency * seconds) + 5 / frequency * Math.sin(frequency * seconds));
}

export function easeInOut(progress) {
  const target = clamp(progress);
  let left = 0;
  let right = 1;
  let parameter = target;
  for (let i = 0; i < 20; i++) {
    const inverse = 1 - parameter;
    const x = 3 * inverse * inverse * parameter * .42 + 3 * inverse * parameter * parameter * .58 + parameter ** 3;
    if (x < target) left = parameter;
    else right = parameter;
    parameter = (left + right) / 2;
  }
  return 3 * (1 - parameter) * parameter * parameter + parameter ** 3;
}

export function sceneAt(inputFrame) {
  const frame = clamp(inputFrame, 0, FRAME_COUNT - 1);
  const flip = spring(frame, { delay: 55 });
  const widthProgress = spring(frame, { delay: 55, duration: 28, critical: true });
  const rise = spring(frame, { delay: 105, duration: 25, critical: true, threshold: .0001 });
  const leave = spring(frame, { delay: 145, duration: 25, critical: true, threshold: .0001 });
  const swap = easeInOut((frame - 175) / 25);
  const returnFlip = spring(frame, { delay: 250, duration: 20, critical: true });
  return {
    frame,
    angle: Math.PI * (1 - flip) - .4,
    width: mix(590.625, 393.75, widthProgress),
    mediaZ: 90 * (clamp(rise * 2) - clamp((leave - .5) * 2)),
    mediaX: -1500 * Math.max(0, (swap - .7) / .3),
    graphicsY: 1900 * (1 - rise - leave),
    captionZ: mix(-120, -2120, swap),
    captionAngle: Math.PI * (1 - spring(frame, { delay: 56 })) - .4,
    endX: 1500 * (1 - swap),
    endAngle: -.4 + Math.PI * returnFlip,
    endWidth: mix(393.75, 590.625, returnFlip),
    returnFlip,
    swap,
    phase: milestones.findLast(event => frame >= event.frame).title,
  };
}

export function rotatePoint([x, y, z], angleY) {
  const rx = x * Math.cos(angleY) + z * Math.sin(angleY);
  const rz = -x * Math.sin(angleY) + z * Math.cos(angleY);
  const ry = y * Math.cos(-.6) - rz * Math.sin(-.6);
  const depth = y * Math.sin(-.6) + rz * Math.cos(-.6);
  return [rx * Math.cos(-.5) - ry * Math.sin(-.5), rx * Math.sin(-.5) + ry * Math.cos(-.5), depth];
}

export function projectPoint(point, angleY) {
  const [x, y, z] = rotatePoint(point, angleY);
  return [270 + x * SCALE, 270 + y * SCALE, z];
}

export function takeOff(frame) {
  if (frame < 0) return 0;
  const ratio = 10 ** (5 / 120);
  const distance = .1 * (ratio ** (Math.floor(frame) + 1) - 1) / (ratio - 1);
  return -1400 * distance / 30;
}
