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
  <rect x="6" y="13" width="9" height="6" rx="1.4" fill="#3ee8a3"/>
  <rect x="17" y="13" width="9" height="6" rx="1.4" fill="#6e8bff"/>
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

// Home OG image: the eight official banners, each letterboxed (never cropped),
// in a 3 + 2 + 3 grid under a title band.
const W = 1200, H = 630, PAD = 28, GAP = 12, TOP = 150;
const rowH = (H - TOP - PAD - GAP * 2) / 3;
const layout = [
  { slug: 'x360-native', cols: 3, col: 0, row: 0 },
  { slug: 'ps2-native', cols: 3, col: 1, row: 0 },
  { slug: 'megadrive-native', cols: 3, col: 2, row: 0 },
  { slug: 'xone-native', cols: 2, col: 0, row: 1 },
  { slug: 'ps3-native', cols: 2, col: 1, row: 1 },
  { slug: 'snes-native', cols: 3, col: 0, row: 2 },
  { slug: 'psp-native', cols: 3, col: 1, row: 2 },
  { slug: 'psvita-native', cols: 3, col: 2, row: 2 },
].map((t) => {
  const w = (W - PAD * 2 - GAP * (t.cols - 1)) / t.cols;
  return { ...t, w, left: PAD + t.col * (w + GAP), top: TOP + t.row * (rowH + GAP) };
});
const tiles = await Promise.all(
  layout.map((t) =>
    sharp(path.join(pub, 'media', t.slug, 'banner.webp'))
      .resize({ width: Math.round(t.w), height: Math.round(rowH), fit: 'contain', background: '#030405' })
      .png()
      .toBuffer(),
  ),
);
const title = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${TOP}">
  <text x="${PAD}" y="56" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="22" letter-spacing="4" fill="#8693a3">NATIVE PROJECTS</text>
  <text x="${PAD}" y="114" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-weight="700" font-size="54" fill="#e9eef4">Eight consoles. One native vision.</text>
</svg>`);
await sharp({ create: { width: W, height: H, channels: 3, background: '#05070a' } })
  .composite([
    { input: title, top: 0, left: 0 },
    ...tiles.map((input, i) => ({ input, left: Math.round(layout[i].left), top: Math.round(layout[i].top) })),
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(pub, 'og-image.jpg'));

console.log('brand assets written', (await readFile(path.join(pub, 'og-image.jpg'))).length, 'bytes og');
