/**
 * Converts the site's PNG/JPG photos to WebP (≈90% smaller) and updates every
 * reference in app/, components/ and lib/ to use the new .webp files.
 *
 * Run once from the project folder:   node scripts/optimize-images.mjs
 * Preview without changing anything:   node scripts/optimize-images.mjs --dry
 *
 * - Originals are kept, so nothing breaks if a reference is missed.
 * - Uses "sharp", which Next.js already installs.
 * - Safe to run again: images that already have an up-to-date .webp are skipped.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const IMG_DIR = path.join(ROOT, 'public', 'images');
const CODE_DIRS = ['app', 'components', 'lib'].map((d) => path.join(ROOT, d));
const CODE_EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.css', '.mjs']);
const DRY = process.argv.includes('--dry');
const QUALITY = 80;
const MAX_WIDTH = 1920;

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
};
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

if (!fs.existsSync(IMG_DIR)) {
  console.error('public/images not found. Run this from the project folder.');
  process.exit(1);
}

/* ---------- 1. convert ---------- */
const sources = walk(IMG_DIR).filter((f) => /\.(png|jpe?g)$/i.test(f));
const converted = [];
let before = 0;
let after = 0;

for (const src of sources) {
  const out = src.replace(/\.(png|jpe?g)$/i, '.webp');
  const rel = path.relative(path.join(ROOT, 'public'), src).split(path.sep).join('/');
  const srcSize = fs.statSync(src).size;
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) {
    converted.push(rel);
    before += srcSize;
    after += fs.statSync(out).size;
    console.log(`skip   ${rel} (webp already up to date)`);
    continue;
  }
  if (DRY) {
    console.log(`would convert  ${rel}  (${kb(srcSize)})`);
    converted.push(rel);
    continue;
  }
  const img = sharp(src);
  const meta = await img.metadata();
  await img
    .resize({ width: Math.min(meta.width || MAX_WIDTH, MAX_WIDTH), withoutEnlargement: true })
    .webp({ quality: QUALITY, alphaQuality: 90, effort: 5 })
    .toFile(out);
  const outSize = fs.statSync(out).size;
  before += srcSize;
  after += outSize;
  converted.push(rel);
  console.log(`webp   ${rel}  ${kb(srcSize)} -> ${kb(outSize)}`);
}

/* ---------- 2. update references in code ---------- */
// match file names in paths like hero/hero-1.png, `${IMG}/abt-us.png` and IMG + 'tile-adhesives.png'
const names = converted.map((rel) => {
  const parts = rel.split('/');
  return { file: parts.at(-1), parent: parts.at(-2) };
});
const fileCount = names.reduce((m, n) => m.set(n.file, (m.get(n.file) || 0) + 1), new Map());

let edits = 0;
for (const file of CODE_DIRS.flatMap((d) => walk(d)).filter((f) => CODE_EXT.has(path.extname(f)))) {
  let text = fs.readFileSync(file, 'utf8');
  const orig = text;
  for (const { file: name, parent } of names) {
    const webp = name.replace(/\.(png|jpe?g)$/i, '.webp');
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // unique file name: "/name.png" or "'name.png" (e.g. IMG + 'name.png'); duplicate name: require its folder too
    const re =
      fileCount.get(name) === 1
        ? new RegExp(`(?<=[/'"\`])${esc(name)}(?=['"\`)\\s?#])`, 'g')
        : new RegExp(`/${esc(parent)}/${esc(name)}(?=['"\`)\\s?#])`, 'g');
    text = text.replace(re, (m) => m.replace(name, webp));
  }
  if (text !== orig) {
    edits++;
    console.log(`${DRY ? 'would update' : 'updated'}  ${path.relative(ROOT, file)}`);
    if (!DRY) fs.writeFileSync(file, text);
  }
}

console.log(
  DRY
    ? `\nDry run: ${converted.length} images, ${edits} code files would change.`
    : `\nDone: ${converted.length} images (${kb(before)} -> ${kb(after)}), ${edits} code files updated.`
);
