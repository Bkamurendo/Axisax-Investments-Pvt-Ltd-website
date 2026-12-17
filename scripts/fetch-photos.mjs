// Downloads the stock photos listed in src/data/photos.js into
// src/assets/img/photos/ as cropped 3:2 WebP files (480, 800 and, for wide
// photos, 1600 pixels wide). Existing files are kept, so your own photos are
// never overwritten; delete a file to fetch it again.
// Run: node scripts/fetch-photos.mjs
import { mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { photos } from '../src/data/photos.js';

const dir = fileURLToPath(new URL('../src/assets/img/photos/', import.meta.url));
await mkdir(dir, { recursive: true });

for (const [key, p] of Object.entries(photos)) {
  for (const w of p.wide ? [480, 800, 1600] : [480, 800]) {
    const file = `${dir}${key}-${w}.webp`;
    try { await access(file); continue; } catch {}
    const url = `https://images.unsplash.com/photo-${p.id}?w=${w}&h=${Math.round((w * 2) / 3)}&fit=crop&crop=entropy&fm=webp&q=${w > 800 ? 62 : 70}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${key}: HTTP ${res.status} for ${url}`);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    console.log('saved', `${key}-${w}.webp`);
  }
}
