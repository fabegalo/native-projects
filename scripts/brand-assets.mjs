// One-shot generator for favicons, the web manifest and the home Open Graph
// image. Outputs are committed under public/. Run after scripts/optimize-images.mjs.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const pub = path.join(root, 'public');

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect x="1.5" y="1.5" width="29" height="29" rx="7" fill="#0b0f15" stroke="#3a4250"/>
  <rect x="6" y="6" width="5.6" height="6" rx="1.4" fill="#5bd95b"/>
  <rect x="13.2" y="6" width="5.6" height="6" rx="1.4" fill="#4cc9f0"/>
  <rect x="20.4" y="6" width="5.6" height="6" rx="1.4" fill="#ff6b5e"/>
  <rect x="6" y="13" width="5.6" height="6" rx="1.4" fill="#3ee8a3"/>
  <rect x="13.2" y="13" width="5.6" height="6" rx="1.4" fill="#6e8bff"/>
  <rect x="20.4" y="13" width="5.6" height="6" rx="1.4" fill="#a3e635"/>
  <rect x="6" y="20" width="5.6" height="6" rx="1.4" fill="#c084fc"/>
  <rect x="13.2" y="20" width="5.6" height="6" rx="1.4" fill="#f472b6"/>
  <rect x="20.4" y="20" width="5.6" height="6" rx="1.4" fill="#fbbf24"/>
</svg>
`;
await writeFile(path.join(pub, 'favicon.svg'), mark);
await sharp(Buffer.from(mark)).resize(32, 32).png().toFile(path.join(pub, 'favicon-32.png'));
await sharp(Buffer.from(mark)).resize(180, 180).flatten({ background: '#05070a' }).png().toFile(path.join(pub, 'apple-touch-icon.png'));
await sharp(Buffer.from(mark)).resize(512, 512).png().toFile(path.join(pub, 'icon-512.png'));

await writeFile(
  path.join(pub, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'Native Projects',
      short_name: 'Native',
      start_url: '/native-projects/',
      scope: '/native-projects/',
      display: 'browser',
      background_color: '#05070a',
      theme_color: '#05070a',
      icons: [
        { src: '/native-projects/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
        { src: '/native-projects/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
    },
    null,
    2,
  ) + '\n',
);

// Home OG image: the official banners, each letterboxed (never cropped), in a
// 3 + 3 + 4 grid under a title band. A project without a banner gets a name plate.
const W = 1200, H = 630, PAD = 28, GAP = 12, TOP = 150;
const rowH = (H - TOP - PAD - GAP * 2) / 3;
const layout = [
  { slug: 'x360-native', cols: 3, col: 0, row: 0 },
  { slug: 'ps2-native', cols: 3, col: 1, row: 0 },
  { slug: 'megadrive-native', cols: 3, col: 2, row: 0 },
  { slug: 'xone-native', cols: 3, col: 0, row: 1 },
  { slug: 'ps3-native', cols: 3, col: 1, row: 1 },
  { slug: 'n64-native', cols: 3, col: 2, row: 1 },
  { slug: 'snes-native', cols: 4, col: 0, row: 2 },
  { slug: 'psp-native', cols: 4, col: 1, row: 2 },
  { slug: 'psvita-native', cols: 4, col: 2, row: 2 },
  { slug: 'ps1-native', cols: 4, col: 3, row: 2, plate: { soft: '#3d4654', accent: '#cbd5e1', isa: 'MIPS' } },
].map((t) => {
  const w = (W - PAD * 2 - GAP * (t.cols - 1)) / t.cols;
  return { ...t, w, left: PAD + t.col * (w + GAP), top: TOP + t.row * (rowH + GAP) };
});
const plate = (t) => {
  const w = Math.round(t.w), h = Math.round(Math.min(rowH, t.w / 3)); // 3:1, like the banners
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.plate.soft}"/><stop offset="1" stop-color="#07090b"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <text x="50%" y="${h / 2 + 6}" text-anchor="middle" font-family="Arial Black, Segoe UI, sans-serif" font-weight="900" font-size="46" fill="none" stroke="${t.plate.accent}" stroke-width="1.5">${t.plate.isa}</text>
  <text x="50%" y="${h / 2 + 34}" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-weight="700" font-size="17" fill="#e9eef4">${t.slug}</text>
</svg>`);
};
const tiles = await Promise.all(
  layout.map((t) =>
    sharp(t.plate ? plate(t) : path.join(pub, 'media', t.slug, 'banner.webp'))
      .resize({ width: Math.round(t.w), height: Math.round(rowH), fit: 'contain', background: '#030405' })
      .png()
      .toBuffer(),
  ),
);
const title = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${TOP}">
  <text x="${PAD}" y="56" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="22" fill="#8693a3">Native Projects</text>
  <text x="${PAD}" y="114" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-weight="700" font-size="46" fill="#e9eef4">Console games, recompiled to run natively on PC.</text>
</svg>`);
await sharp({ create: { width: W, height: H, channels: 3, background: '#05070a' } })
  .composite([
    { input: title, top: 0, left: 0 },
    ...tiles.map((input, i) => ({ input, left: Math.round(layout[i].left), top: Math.round(layout[i].top) })),
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(pub, 'og-image.jpg'));

console.log('brand assets written', (await readFile(path.join(pub, 'og-image.jpg'))).length, 'bytes og');
