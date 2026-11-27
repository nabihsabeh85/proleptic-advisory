// Lists every TODO(owner) marker in content/ and components/.
// Run with: npm run todos
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIRS = ["content", "components"];
const MARKER = "TODO(owner)";

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (/\.(ts|tsx|md|mdx)$/.test(name)) yield full;
  }
}

const found = [];
for (const dir of DIRS) {
  for (const file of walk(path.join(root, dir))) {
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, index) => {
        if (line.includes(MARKER)) {
          found.push(`${path.relative(root, file)}:${index + 1}  ${line.trim()}`);
        }
      });
  }
}

if (found.length === 0) {
  console.log("No TODO(owner) items remain.");
} else {
  console.log(found.join("\n"));
  console.warn(`\n${found.length} TODO(owner) item(s) need the owner's input.`);
}
