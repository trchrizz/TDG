// Headless screenshot helper for the TDG dev server.
// Usage: node scripts/screenshot.mjs [url] [outPath] [settleMs]
import puppeteer from "puppeteer-core";

const url = process.argv[2] || "http://localhost:5173/?seed=TDG";
const out = process.argv[3] || "screenshots/shot.png";
const settleMs = Number(process.argv[4] || 6000);

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
  args: ["--no-sandbox", "--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader"],
  defaultViewport: { width: 1280, height: 800 },
});

try {
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await page.waitForSelector("canvas", { timeout: 30000 });
  // Dismiss the main menu if it is up.
  try {
    await page.waitForSelector("#menu-start", { timeout: 15000 });
    await page.click("#menu-start");
  } catch {
    // menu not present — fine
  }
  // Let the scene build + a few frames render (swiftshader is slow).
  await new Promise((r) => setTimeout(r, settleMs));
  await page.screenshot({ path: out });
  console.log("saved " + out);
} finally {
  await browser.close();
}