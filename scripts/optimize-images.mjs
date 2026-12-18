// Makes resized WebP copies of every JPG/PNG in public/ so pages download an image that fits the
// screen instead of the original. Copies go to public/_opt/ and are listed in
// src/lib/image-manifest.json, which <SiteImage> reads. The originals are never changed.
// Run with `npm run images`. It only does work for new or edited images; `npm run dev` and
// `npm run build` run it first. public/_opt is not committed: it is rebuilt on every deploy.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative, posix } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const outDir = join(publicDir, "_opt");
const manifestPath = join(root, "src", "lib", "image-manifest.json");

const WIDTHS = [480, 960, 1600];
const QUALITY = 78;
const MIN_BYTES = 30 * 1024; // smaller files are not worth a copy
const SOURCE = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (full === outDir) continue;
    if (statSync(full).isDirectory()) yield* walk(full);
    else yield full;
  }
}

const manifest = {};
const keep = new Set();
let made = 0;
let before = 0;
let after = 0;

for (const file of walk(publicDir)) {
  if (!SOURCE.has(extname(file).toLowerCase())) continue;
  const bytes = statSync(file).size;
  if (bytes < MIN_BYTES) continue;

  const src = "/" + relative(publicDir, file).split("\\").join("/");
  const meta = await sharp(file).metadata();
  const sourceWidth = meta.width ?? 0;
  const sourceHeight = meta.height ?? 0;
  if (sourceWidth < WIDTHS[0]) continue;

  const hash = createHash("sha1").update(readFileSync(file)).digest("hex").slice(0, 8);
  // Standard widths the image can fill, plus its own width when that is in between.
  const widths = WIDTHS.filter((w) => w <= sourceWidth);
  if (sourceWidth < WIDTHS[WIDTHS.length - 1] && !widths.includes(sourceWidth)) widths.push(sourceWidth);

  const noExt = src.slice(0, src.length - extname(src).length);
  before += bytes;
  for (const w of widths) {
    const rel = `${noExt}.${hash}-${w}.webp`;
    const target = join(outDir, rel);
    keep.add(target);
    if (!existsSync(target)) {
      mkdirSync(dirname(target), { recursive: true });
      await sharp(file)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: QUALITY, effort: 5 })
        .toFile(target);
      made++;
    }
  }
  after += statSync(join(outDir, `${noExt}.${hash}-${widths[Math.min(1, widths.length - 1)]}.webp`)).size;
  manifest[src] = { w: sourceWidth, h: sourceHeight, hash, widths };
}

// Remove copies of images that were edited or deleted.
if (existsSync(outDir)) {
  for (const file of walk(outDir)) if (!keep.has(file)) rmSync(file);
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(manifestPath, JSON.stringify(sorted, null, 2) + "\n");
console.log(
  `${Object.keys(sorted).length} images, ${made} new copies. ` +
    `Typical size on a phone or laptop: ${(before / 1048576).toFixed(1)} MB originals -> ${(after / 1048576).toFixed(1)} MB.`,
);
