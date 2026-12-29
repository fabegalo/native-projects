// Rebuild repository screenshots and banners for the static site.
// npm run images -- <clones-dir> [--shots-only] [project ...]
// src/data/media.json lists the sources relative to each repository.
// Normal builds use the committed assets and require no local clones.
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
const shotsOnly = args.includes('--shots-only');
const [src, ...projects] = args.filter(arg => arg !== '--shots-only');
const root = path.resolve(import.meta.dirname, '..');
const manifestPath = path.join(root, 'src', 'data', 'media.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
if (!src || projects.some(slug => !Object.hasOwn(manifest, slug))) {
  console.error('usage: node scripts/optimize-images.mjs <clones-dir> [--shots-only] [project ...]');
  process.exit(1);
}

for (const [slug, entry] of Object.entries(manifest)) {
  if (projects.length && !projects.includes(slug)) continue;
  const repo = path.join(src, slug === 'x360-native' && existsSync(path.join(src, 'x360')) ? 'x360' : slug);
  const dir = path.join(root, 'public', 'media', slug);
  await mkdir(dir, { recursive: true });

  if (!shotsOnly && entry.banner) {
    const input = path.join(repo, entry.banner.source);
    const { width, height } = await sharp(input)
      .resize({ width: 2000, withoutEnlargement: true })
      .webp({ quality: 88 }).toFile(path.join(dir, 'banner.webp'));
    await sharp(input).resize({ width: 960 }).webp({ quality: 84 }).toFile(path.join(dir, 'banner-960.webp'));
    await sharp(input)
      .resize({ width: 1200, height: 630, fit: 'contain', background: '#05070a' })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(path.join(dir, 'og.jpg'));
    Object.assign(entry.banner, { width, height });
  }

  for (const [id, shot] of Object.entries(entry.shots)) {
    const input = path.join(repo, shot.source);
    // Only raw console frames with non-square pixels need display correction.
    // Keep the entire frame, including the original borders.
    const resize = shot.displayAspect === '4:3'
      ? { width: 1280, height: 960, fit: 'fill', kernel: sharp.kernel.nearest }
      : { width: 1920, withoutEnlargement: true };
    const image = sharp(input).resize(resize);
    const { width, height } = await image.clone().webp({ quality: 86 }).toFile(path.join(dir, `${id}.webp`));
    if (width > 640) {
      const preview = shot.displayAspect === '4:3'
        ? { width: 640, height: 480, fit: 'fill', kernel: sharp.kernel.nearest }
        : { width: 640 };
      await sharp(input).resize(preview).webp({ quality: 80 }).toFile(path.join(dir, `${id}-640.webp`));
    }
    Object.assign(shot, { width, height });
  }
  console.log(`${slug}: ${Object.keys(entry.shots).length} captures`);
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
