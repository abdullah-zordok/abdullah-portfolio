// Run after replacing the cut-out. Match the Next image optimizer's WebP settings.
const { mkdir } = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

async function prepare() {
  const source = path.join(__dirname, '../public/media/owner-portrait/portrait-cutout-full.png');
  const dir = path.join(__dirname, '../src/assets/portrait');
  await mkdir(dir, { recursive: true });
  const { width, height } = await sharp(source).metadata();
  if (width < 832 || width * 3 !== height * 2) throw Error('The portrait frame needs a 2:3 cut-out at least 832px wide.');
  for (const size of [384, 640, 750, 832]) {
    await sharp(source).resize({ width: size }).webp({ quality: 75 }).toFile(path.join(dir, size + '.webp'));
  }
}

prepare().catch(error => { console.error(error); process.exitCode = 1; });
