// Turns public/images/nabih.jpg into two WebP sizes (480 and 960 wide, 4:5 crop).
// Run with: npm run headshot
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const input = path.join(root, "public", "images", "nabih.jpg");

if (!existsSync(input)) {
  console.error("public/images/nabih.jpg not found. Add the headshot first.");
  process.exit(1);
}

for (const width of [480, 960]) {
  const height = Math.round(width * 1.25);
  await sharp(input)
    .rotate()
    .resize(width, height, { fit: "cover", position: "attention" })
    .webp({ quality: 82 })
    .toFile(path.join(root, "public", "images", `nabih-${width}.webp`));
}
console.log("Wrote nabih-480.webp and nabih-960.webp");
