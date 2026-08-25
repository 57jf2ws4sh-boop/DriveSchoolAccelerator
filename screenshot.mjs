/**
 * Screenshot helper for design QA.
 *
 *   node screenshot.mjs <url> [label] [width] [height] [--full]
 *
 * Saves to ./temporary screenshots/screenshot-N[-label].png (auto-incremented).
 */
import puppeteer from "puppeteer-core";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const [, , url = "http://localhost:3000", label = "", w = "1440", h = "900"] =
  process.argv;
const fullPage = process.argv.includes("--full");

const outDir = join(process.cwd(), "temporary screenshots");
mkdirSync(outDir, { recursive: true });

const next =
  readdirSync(outDir)
    .map((f) => Number(/^screenshot-(\d+)/.exec(f)?.[1] ?? 0))
    .reduce((a, b) => Math.max(a, b), 0) + 1;

const file = join(outDir, `screenshot-${next}${label ? `-${label}` : ""}.png`);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});

const page = await browser.newPage();
await page.setViewport({
  width: Number(w),
  height: Number(h),
  deviceScaleFactor: 2,
});

const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
// Let reveal-on-scroll animations settle for whatever is in view.
await new Promise((r) => setTimeout(r, 900));

if (fullPage) {
  // Scroll through the page so every reveal has fired before capturing.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 160));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 700));
}

await page.screenshot({ path: file, fullPage });
await browser.close();

writeFileSync(
  join(outDir, "last-console.log"),
  errors.length ? errors.join("\n") : "no console errors"
);

console.log(`saved ${file}`);
console.log(
  errors.length ? `console errors:\n${errors.join("\n")}` : "no console errors"
);
