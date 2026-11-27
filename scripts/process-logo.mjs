// One-off asset pipeline. Reads the untouched originals in brand-source/ and writes
// transparent, tightly cropped logos, favicons, and a dimensions manifest.
// Run with: npm run logo
import {
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = (name) => path.join(root, "brand-source", name);
const out = (name) => path.join(root, "public", "brand", name);

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const INK = hex("#0F1B2D");
const SLATE = hex("#4A5A6E");
const CORAL = hex("#D9644A");
const PAPER = hex("#F7F5F0");
const LIGHT_GRAY = hex("#C8CED6");
const BLACK = [0, 0, 0];

const LOGO_HEIGHT = 140;
const NOISE_FLOOR = 0.06;
const EDGE_THRESHOLD = 0.5;

async function loadRaw(file) {
  const { data, info } = await sharp(file)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

function estimateBackground({ data, width, height }) {
  const size = 16;
  const corners = [
    [0, 0],
    [width - size, 0],
    [0, height - size],
    [width - size, height - size],
  ];
  const sum = [0, 0, 0];
  let n = 0;
  for (const [cx, cy] of corners) {
    for (let y = cy; y < cy + size; y++) {
      for (let x = cx; x < cx + size; x++) {
        const i = (y * width + x) * 3;
        sum[0] += data[i];
        sum[1] += data[i + 1];
        sum[2] += data[i + 2];
        n++;
      }
    }
  }
  return sum.map((v) => v / n);
}

// Separates the flat-color artwork from its solid background. Each pixel is modelled
// as bg + alpha * (fg - bg) for the best-fitting known brand color, then re-emitted
// as the exact brand color with that alpha.
function matte(raw, foregrounds) {
  const bg = estimateBackground(raw);
  const { data, width, height } = raw;
  const rgba = Buffer.alloc(width * height * 4);
  for (let p = 0; p < width * height; p++) {
    const px = [data[p * 3], data[p * 3 + 1], data[p * 3 + 2]];
    let best = null;
    for (const fg of foregrounds) {
      const d = fg.map((v, k) => v - bg[k]);
      const dd = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
      const t = px.reduce((s, v, k) => s + (v - bg[k]) * d[k], 0) / dd;
      const a = Math.min(1, Math.max(0, t));
      const residual = px.reduce((s, v, k) => s + (v - (bg[k] + a * d[k])) ** 2, 0);
      if (!best || residual < best.residual) best = { fg, a, residual };
    }
    const alpha = best.a < NOISE_FLOOR ? 0 : best.a;
    rgba[p * 4] = best.fg[0];
    rgba[p * 4 + 1] = best.fg[1];
    rgba[p * 4 + 2] = best.fg[2];
    rgba[p * 4 + 3] = Math.round(alpha * 255);
  }
  return { data: rgba, width, height };
}

function boundingBox({ data, width, height }, maxX = width) {
  let minX = width;
  let minY = height;
  let maxXFound = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < maxX; x++) {
      if (data[(y * width + x) * 4 + 3] / 255 >= EDGE_THRESHOLD) {
        if (x < minX) minX = x;
        if (x > maxXFound) maxXFound = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return { left: minX, top: minY, width: maxXFound - minX + 1, height: maxY - minY + 1 };
}

async function exportTransparent({
  file,
  foregrounds,
  name,
  maxX,
  height = LOGO_HEIGHT,
  dir = out,
}) {
  const matted = matte(await loadRaw(src(file)), foregrounds);
  const box = boundingBox(matted, maxX);
  const resized = await sharp(matted.data, {
    raw: { width: matted.width, height: matted.height, channels: 4 },
  })
    .extract(box)
    .resize({ height })
    .png()
    .toBuffer();
  const margin = Math.round(height * 0.1);
  const cropped = await sharp(resized)
    .extend({
      top: margin,
      bottom: margin,
      left: margin,
      right: margin,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toBuffer({ resolveWithObject: true });
  writeFileSync(dir(name), cropped.data);
  return { width: cropped.info.width, height: cropped.info.height };
}

function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, buffer }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += buffer.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((i) => i.buffer)]);
}

function svgSize(file) {
  const text = readFileSync(file, "utf8");
  const viewBox = text.match(/viewBox="[\d.\-]+\s+[\d.\-]+\s+([\d.]+)\s+([\d.]+)"/);
  if (!viewBox) throw new Error(`Cannot read viewBox from ${file}`);
  return {
    width: Math.round(Number(viewBox[1])),
    height: Math.round(Number(viewBox[2])),
  };
}

async function main() {
  mkdirSync(path.join(root, "public", "brand"), { recursive: true });
  mkdirSync(path.join(root, "lib"), { recursive: true });

  const manifest = {};

  manifest.light = {
    png: await exportTransparent({
      file: "logo-primary.png",
      name: "logo-primary.png",
      foregrounds: [INK, SLATE, CORAL],
    }),
  };
  manifest.reverse = {
    png: await exportTransparent({
      file: "logo-reverse.png",
      name: "logo-reverse.png",
      foregrounds: [PAPER, LIGHT_GRAY, CORAL],
    }),
  };
  mkdirSync(path.join(root, "brand-source", "derived"), { recursive: true });
  await exportTransparent({
    file: "logo-reverse.png",
    name: "logo-reverse-hires.png",
    foregrounds: [PAPER, LIGHT_GRAY, CORAL],
    height: 400,
    dir: (name) => path.join(root, "brand-source", "derived", name),
  });
  manifest.black = {
    png: await exportTransparent({
      file: "logo-black.png",
      name: "logo-black.png",
      foregrounds: [BLACK],
    }),
  };
  manifest.monogram = {
    png: await exportTransparent({
      file: "monogram.png",
      name: "monogram.png",
      foregrounds: [INK, CORAL],
      maxX: 800,
    }),
  };

  await sharp(src("logo-square.png"))
    .resize(1024, 1024)
    .png({ compressionLevel: 9 })
    .toFile(out("logo-square.png"));
  await sharp(src("favicon-512.png"))
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(out("favicon-512.png"));
  copyFileSync(src("favicon-32.png"), out("favicon-32.png"));
  copyFileSync(src("favicon-16.png"), out("favicon-16.png"));

  const rgba = (file) => sharp(src(file)).ensureAlpha().png().toBuffer();
  const ico = buildIco([
    { size: 16, buffer: await rgba("favicon-16.png") },
    { size: 32, buffer: await rgba("favicon-32.png") },
  ]);
  writeFileSync(path.join(root, "app", "favicon.ico"), ico);
  await sharp(src("favicon-512.png"))
    .resize(180, 180)
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, "public", "apple-touch-icon.png"));
  await sharp(src("favicon-512.png"))
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, "public", "icon-512.png"));

  const svgFiles = {
    light: "logo-primary.svg",
    reverse: "logo-reverse.svg",
    monogram: "monogram.svg",
  };
  for (const [key, file] of Object.entries(svgFiles)) {
    if (existsSync(out(file))) manifest[key].svg = svgSize(out(file));
  }

  writeFileSync(
    path.join(root, "lib", "logo-assets.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  console.log("Logo assets written:", JSON.stringify(manifest));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
