import { clamp, spring, sceneAt, projectPoint, rotatePoint, takeOff } from '../../lib/motion/sequence.mjs';

export function mountBoardScene(world, ownerPreview = false) {
const faceFill = '#374151';
const codeTokens = [
  [2, '#f87683', 'const '], [4, '#b392f0', 'Demo '], [6, '#f87683', '= () '], [8, '#f87683', '=> {\n'],
  [10, '#f87683', '  return '], [12, '#fff', '(\n'], [14, '#79b8ff', '    <Frame>\n'],
  [16, '#79b8ff', '      <Media\n'], [18, '#b392f0', '        src='], [20, '#fff', '{sample('],
  [22, '#9ecbff', "'placeholder'"], [24, '#fff', ')}\n      />\n'],
  [26, '#79b8ff', '      <Sequence'], [28, '#b392f0', ' from'], [30, '#79b8ff', '={60}>\n'],
  [32, '#79b8ff', '        <Graphic />\n'], [34, '#79b8ff', '      </Sequence>\n'],
  [36, '#79b8ff', '      <Overlay>\n'], [38, '#79b8ff', '        <Captions sample />\n'],
  [40, '#79b8ff', '      </Overlay>\n    </Frame>\n'], [42, '#fff', '  );\n'], [44, '#fff', '};'],
];

function createSlab(className, content, label) {
  const element = document.createElement('div');
  element.className = 'slab';
  element.innerHTML = '<svg class="solid" viewBox="0 0 540 540" aria-hidden="true"><path fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round"/></svg><div class="face ' + className + '">' + content + '</div><div class="edge">' + label + '</div>';
  world.append(element);
  return { element, body: element.querySelector('path'), face: /** @type {HTMLDivElement} */ (element.querySelector('.face')), edge: element.querySelector('.edge') };
}

const mediaGraphic = '<div class="empty-video"><svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg><strong>Your video here</strong><span>PLACEHOLDER · NO VIDEO ADDED</span></div>';

const codeContent = '<pre>' + codeTokens.map(([delay, color, text]) => {
  const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return '<span data-delay="' + delay + '" style="color:' + color + '">' + escaped + '</span>';
}).join('') + '</pre>';

const main = createSlab('media-face', ownerPreview ? '' : mediaGraphic, '&lt;Media /&gt;');
const code = createSlab('code-face', codeContent, '');
const graphics = createSlab('graphics-face', '<svg viewBox="0 0 394 700" aria-hidden="true"><rect width="394" height="700" fill="white"/><g class="graphic-tiles"></g></svg>', '&lt;Graphic /&gt;');
const caption = createSlab('caption-face', ownerPreview ? 'API' : '<span></span><span></span><span></span>', ownerPreview ? '' : '&lt;Captions /&gt;');
const endBoard = createSlab('', '', '&lt;EndCard /&gt;');
const tileIcons = [
  '<path d="M24 16v40l31-20z"/>',
  '<rect x="12" y="12" width="48" height="48" rx="10"/><circle cx="36" cy="36" r="12"/>',
  '<path d="m25 20-16 16 16 16m22-32 16 16-16 16M40 15 31 57"/>',
  '<rect x="12" y="12" width="48" height="48" rx="5"/><path d="M12 28h48M30 28v32"/>',
];
const tiles = tileIcons.map(icon => createSlab('tile-face', '<svg viewBox="0 0 72 72" aria-hidden="true">' + icon + '</svg>', ''));
const ending = createSlab('cta-face', '@placeholder', '');
const graphicGroup = world.querySelector('.graphic-tiles');
for (let i = 0; i < 7; i++) {
  const tile = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  const tint = ['#0b84f3', '#3096f6', '#59a9f7', '#82bdf9', '#aacffb', '#d5e5fd', '#edf5ff'][i];
  tile.innerHTML = '<rect x="7" y="15" width="102" height="104" rx="25" fill="black"/><rect width="102" height="104" rx="25" fill="' + tint + '" stroke="black" stroke-width="3"/>';
  graphicGroup.append(tile);
}

function hull(points) {
  const sorted = points.map(p => p.slice(0, 2)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const half = vertices => {
    const chain = [];
    for (const point of vertices) {
      while (chain.length > 1 && cross(chain.at(-2), chain.at(-1), point) <= 0) chain.pop();
      chain.push(point);
    }
    return chain.slice(0, -1);
  };
  return [...half(sorted), ...half([...sorted].reverse())];
}

function affine(element, points, width, height) {
  const [origin, right, , bottom] = points;
  const matrix = [(right[0] - origin[0]) / width, (right[1] - origin[1]) / width,
    (bottom[0] - origin[0]) / height, (bottom[1] - origin[1]) / height, origin[0], origin[1]];
  element.style.width = width + 'px';
  element.style.height = height + 'px';
  element.style.transform = 'matrix(' + matrix.join(',') + ')';
}

function paintSlab(slab, { width, height = 700, depth = 60, angle, x = 0, y = 0, z = 0, visible = true, edgeOpacity = 1 }) {
  slab.element.hidden = !visible;
  if (!visible) return;
  const front = Math.cos(angle) >= 0;
  const point = (localX, localY, localZ) => projectPoint([localX + x, localY + y, localZ + z], angle);
  const corners = localZ => [[-width / 2, -height / 2], [width / 2, -height / 2], [width / 2, height / 2], [-width / 2, height / 2]].map(([px, py]) => point(px, py, localZ));
  const boundary = hull([...corners(-depth / 2), ...corners(depth / 2)]);
  slab.body.setAttribute('d', 'M' + boundary.map(p => p.join(',')).join('L') + 'Z');
  const facePoints = corners(front ? -depth * .48 : depth * .48);
  if (!front) [facePoints[0], facePoints[1], facePoints[2], facePoints[3]] = [facePoints[1], facePoints[0], facePoints[3], facePoints[2]];
  affine(slab.face, facePoints, width, height);
  const edgePoints = [point(-width / 2, height / 2, -depth / 2), point(width / 2, height / 2, -depth / 2), point(width / 2, height / 2, depth / 2), point(-width / 2, height / 2, depth / 2)];
  affine(slab.edge, edgePoints, width, depth);
  slab.edge.style.opacity = front ? clamp(edgeOpacity) : 0;
  slab.element.style.zIndex = String(Math.round(5000 - rotatePoint([x, y, z], angle)[2]));
}

const captionGroups = [
  ['Original', 'demo', 'content'], ['Placeholder', 'motion', 'study'],
  ['Layers', 'create', 'depth'], ['Sample', 'caption', 'only'],
];

function draw(frame) {
  const state = sceneAt(frame);
  const backVisible = Math.cos(state.angle) < 0;
  const mediaVisible = frame < 200;
  const mainPose = { width: state.width, angle: state.angle, x: state.mediaX, z: state.mediaZ, visible: mediaVisible };
  paintSlab(main, { ...mainPose, visible: mediaVisible && !backVisible });
  paintSlab(code, { ...mainPose, visible: mediaVisible && backVisible });
  for (const token of code.face.querySelectorAll('[data-delay]')) token.style.opacity = frame >= Number(token.dataset.delay) ? 1 : 0;
  paintSlab(graphics, { width: 393.75, angle: state.angle, y: state.graphicsY, visible: frame >= 105 && frame < 170 });
  const captionBox = ownerPreview ? { width: 88, height: 44, depth: 12, x: -145, y: -238 } : { width: 300, height: 60, y: 190 };
  paintSlab(caption, { ...captionBox, angle: state.captionAngle, z: state.captionZ, visible: frame >= 56 && frame < 200 });
  if (ownerPreview && mediaVisible && !backVisible) {
    caption.element.style.zIndex = String(Math.max(Number(caption.element.style.zIndex), Number(main.element.style.zIndex) + 1));
  }
  const captionTime = Math.max(0, frame - 55);
  const groupIndex = Math.min(3, Math.floor(captionTime / 30));
  [...caption.face.children].forEach((word, i) => {
    word.textContent = captionGroups[groupIndex][i];
    word.classList.toggle('active', i === Math.floor(captionTime % 30 / 10));
  });
  [...graphicGroup.children].forEach((tile, i) => {
    const drift = Math.sin((frame - 105) / 17 + i * .3);
    tile.setAttribute('transform', 'translate(' + (35 + i * 36) + ',' + (58 + i * 83) + ') rotate(' + (-12 + drift * 13) + ',50,50)');
  });
  paintSlab(endBoard, { width: state.endWidth, angle: state.endAngle, x: state.endX, visible: frame >= 175, edgeOpacity: 1 - state.returnFlip });
  endBoard.face.style.background = Math.cos(state.endAngle) >= 0 ? 'white' : faceFill;
  tiles.forEach((tile, i) => {
    const delay = [0, 2, 4, 6][i];
    const depth = Math.max(.01, 40 * spring(frame - 100, { delay: 87 + delay, duration: 20 }));
    paintSlab(tile, { width: 150, height: 150, depth, angle: -.4, x: state.endX - 81.875 + (i % 2) * 220, y: -290 + Math.floor(i / 2) * 220, z: takeOff(frame - 230 - delay), visible: frame >= 175 });
    // End-card pieces are a foreground group, not objects behind the backing board.
    tile.element.style.zIndex = String(Number(endBoard.element.style.zIndex) + 10 + i);
  });
  paintSlab(ending, { width: 300, height: 100, depth: Math.max(.01, 40 * spring(frame - 100, { delay: 95, duration: 20 })), angle: -.4, x: state.endX + 33.125, y: 190, z: takeOff(frame - 238), visible: frame >= 175 });
  ending.element.style.zIndex = String(Number(endBoard.element.style.zIndex) + 20);
  world.dataset.motionFrame = String(frame);
  return mediaVisible && !backVisible;
}


return { draw, mediaFace: main.face };
}

