/**
 * Génère les images optimisées (AVIF/WebP + fallback) et l'image Open Graph.
 * Photos de galerie : déposer photos/<id-album>.jpg puis `npm run images`.
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const SRC = 'src/assets/source';
const OUT = 'src/assets/img';
await mkdir(OUT, { recursive: true });
await mkdir('public/img/galerie', { recursive: true });

async function variants(input, base, widths, fallback) {
  for (const w of widths) {
    const img = () => sharp(input).resize({ width: w, withoutEnlargement: true });
    await img().avif({ quality: 55 }).toFile(`${base}-${w}.avif`);
    await img().webp({ quality: 78 }).toFile(`${base}-${w}.webp`);
    if (fallback === 'jpg')
      await img().jpeg({ quality: 80, mozjpeg: true }).toFile(`${base}-${w}.jpg`);
    else await img().png({ palette: true }).toFile(`${base}-${w}.png`);
  }
}

await variants(`${SRC}/logo.jpg`, `${OUT}/logo`, [64, 128, 192], 'png');
await variants(`${SRC}/avis-alex-schaefli.jpg`, `${OUT}/avis`, [480, 760, 1254], 'jpg');

await sharp(`${SRC}/logo.jpg`).resize(48).png().toFile('public/favicon.png');
const logo = await sharp(`${SRC}/logo.jpg`).resize(200).png().toBuffer();
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><radialGradient id="g" cx="0.85" cy="0.1" r="0.8"><stop offset="0" stop-color="#34765b"/><stop offset="0.7" stop-color="#34765b" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#102c24"/><rect width="1200" height="630" fill="url(#g)"/>
<g font-family="Arial, sans-serif" font-weight="bold"><text x="1180" y="600" text-anchor="end" font-size="420" letter-spacing="-40" fill="#fff" fill-opacity="0.05">27</text>
<text x="80" y="330" font-size="26" letter-spacing="4" fill="#d8f6a0">MEYRIN / GENÈVE — SAISON 2027</text>
<text x="76" y="440" font-size="96" letter-spacing="-5" fill="#fff">Meyrin Pétanque</text>
<text x="80" y="520" font-size="32" font-weight="normal" fill="#fff">La passion du jeu.</text></g></svg>`;
await sharp(Buffer.from(og))
  .composite([{ input: logo, left: 76, top: 60 }])
  .png({ palette: true })
  .toFile('public/og.png');

const albumsPath = 'src/content/albums.json';
const albums = JSON.parse(await readFile(albumsPath, 'utf8'));
let changed = false;
for (const album of albums) {
  const file = `photos/${album.id}.jpg`;
  if (!existsSync(file)) continue;
  const meta = await sharp(file).rotate().metadata();
  const input = await sharp(file).rotate().toBuffer();
  const widths = [480, 800, 1200]
    .filter((w) => w < meta.autoOrient.width)
    .concat(Math.min(1600, meta.autoOrient.width));
  await variants(input, `public/img/galerie/${album.id}`, widths, 'jpg');
  album.image = {
    base: `/img/galerie/${album.id}`,
    widths,
    width: meta.autoOrient.width,
    height: meta.autoOrient.height,
    alt: album.image?.alt ?? `Photo de l’album ${album.title}`,
  };
  changed = true;
}
if (changed) await writeFile(albumsPath, `${JSON.stringify(albums, null, 2)}\n`);
console.log('Images générées.');
