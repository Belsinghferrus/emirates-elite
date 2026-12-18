import sharp from "sharp";
import { readdir, mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const SRC = "images-src";
const OUT = "public/images";
const MANIFEST = "src/content/image-manifest.json";
const EXT = /\.(jpe?g|png|webp|tiff?)$/i;
// Full-width images get more pixels
const WIDE = /(hero|closing|standards|contact|banner|why)/i;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (EXT.test(entry.name)) yield p;
  }
}

const manifest = JSON.parse(await readFile(MANIFEST, "utf8").catch(() => "{}"));
let count = 0;

for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).replace(EXT, "").split(path.sep).join("/");
  const out = path.join(OUT, `${rel}.webp`);
  await mkdir(path.dirname(out), { recursive: true });

  const maxWidth = WIDE.test(rel) ? 2560 : 1800;
  const info = await sharp(file)
    .rotate() // respect camera orientation
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);

  const blur = await sharp(file).rotate().resize(16).webp({ quality: 40 }).toBuffer();

  manifest[`/images/${rel}.webp`] = {
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  count++;
  console.log(`✓ ${rel}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`\nDone: ${count} images → ${OUT}`);