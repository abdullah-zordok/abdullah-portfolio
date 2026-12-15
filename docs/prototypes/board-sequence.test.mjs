import assert from 'node:assert/strict';
import { FRAME_COUNT, spring, sceneAt, projectPoint, takeOff, easeInOut } from './board-sequence.mjs';

assert.equal(spring(54, { delay: 55 }), 0);
assert.equal(spring(100, { delay: 55, duration: 28, critical: true }), 1);
assert.ok(spring(65, { delay: 55 }) > 1, 'The flip must retain its measured spring overshoot');
assert.equal(sceneAt(-20).frame, 0);
assert.equal(sceneAt(300).frame, 272);
for (const [frame, phase] of [[54, 'كتابة الكود'], [55, 'قلب اللوحة'], [105, 'فصل طبقة الرسومات'], [145, 'رفع طبقة الرسومات'], [175, 'دخول كارت الختام'], [250, 'العودة للبداية']]) {
  assert.equal(sceneAt(frame).phase, phase, 'Wrong motion phase at frame ' + frame);
}
assert.equal(takeOff(-1), 0);
assert.ok(takeOff(40) < takeOff(10));
assert.ok(Math.abs(easeInOut(.5) - .5) < .00001);

// Source-frame outer corners include rounded borders; analytical corners should be within 5px.
const sourceCorners = [[20, 148], [350, 57], [523, 369], [192, 459]];
const codeCorners = [[295.3125, -350, 28.8], [-295.3125, -350, 28.8], [-295.3125, 350, 28.8], [295.3125, 350, 28.8]];
codeCorners.forEach((point, index) => {
  const projected = projectPoint(point, Math.PI - .4);
  assert.ok(Math.hypot(projected[0] - sourceCorners[index][0], projected[1] - sourceCorners[index][1]) < 5);
});
for (let frame = 0; frame < FRAME_COUNT; frame++) {
  for (const entry of Object.values(sceneAt(frame))) if (typeof entry === 'number') assert.ok(Number.isFinite(entry));
}
console.log('Motion sequence checks passed: timing, spring overshoot, scene boundaries, projection, finite full-cycle geometry.');
