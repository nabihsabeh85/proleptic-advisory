// Runs pa11y (axe + htmlcs) against every page of the running preview server.
// Start the server first: npm run build && npm run preview
// Then: npm run a11y   (set CHROME_PATH if Chrome is not at the default location)
import pa11y from "pa11y";

const base = process.env.BASE_URL ?? "http://localhost:4821";
const chrome = process.env.CHROME_PATH ?? "/usr/local/bin/google-chrome";
const paths = [
  "/",
  "/scorecard",
  "/solutions",
  "/training",
  "/support",
  "/case-studies",
  "/about",
  "/contact",
  "/privacy",
  "/404.html",
];
const widths = [375, 1280];

let failures = 0;
for (const path of paths) {
  for (const width of widths) {
    const result = await pa11y(`${base}${path}`, {
      standard: "WCAG2AA",
      runners: ["axe", "htmlcs"],
      viewport: { width, height: 900 },
      chromeLaunchConfig: { executablePath: chrome, args: ["--no-sandbox"] },
      timeout: 60000,
    });
    const serious = result.issues.filter((issue) => issue.type === "error");
    failures += serious.length;
    console.log(
      `${path} @${width}px: ${serious.length} error(s), ${result.issues.length - serious.length} other`,
    );
    for (const issue of serious) {
      console.log(`  - ${issue.code}: ${issue.message}\n    ${issue.selector}`);
    }
  }
}
process.exit(failures > 0 ? 1 : 0);
