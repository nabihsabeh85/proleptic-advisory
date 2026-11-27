// Placeholder Open Graph image: ink background, reverse logo, tagline.
// Replace public/og-image.png with the final artwork when it is ready.
// Run with: npm run og
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WIDTH = 1200;
const HEIGHT = 630;
const tagline = "Act before the future arrives.";

const logo = await sharp(
  path.join(root, "brand-source", "derived", "logo-reverse-hires.png"),
)
  .resize({ width: 640 })
  .toBuffer({ resolveWithObject: true });

const logoTop = Math.round(HEIGHT / 2 - logo.info.height / 2 - 40);
const textSvg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="120">
    <text x="50%" y="70" text-anchor="middle" font-family="Newsreader, Georgia, 'DejaVu Serif', serif" font-size="38" fill="#F7F5F0">${tagline}</text>
  </svg>`,
);

await sharp({
  create: { width: WIDTH, height: HEIGHT, channels: 3, background: "#0F1B2D" },
})
  .composite([
    { input: logo.data, left: Math.round((WIDTH - logo.info.width) / 2), top: logoTop },
    { input: textSvg, left: 0, top: logoTop + logo.info.height + 10 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, "public", "og-image.png"));

console.log("Wrote public/og-image.png");
