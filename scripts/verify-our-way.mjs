import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:4173";
const outputDir = "docs/design-references/final";
const viewports = [
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "390x844", width: 390, height: 844 },
];

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto(`${baseUrl}/our-way-of-skating`, { waitUntil: "networkidle" });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += Math.max(420, Math.floor(viewport.height * 0.72))) {
    await page.evaluate((nextY) => window.scrollTo(0, nextY), y);
    await page.waitForTimeout(35);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(120);

  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
    h1: document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim(),
    sidebarVisible: getComputedStyle(document.querySelector(".sidebar-nav")).display !== "none",
    mobileNavVisible: getComputedStyle(document.querySelector(".mobile-nav")).display !== "none",
  }));

  await page.screenshot({ path: `${outputDir}/our-way-${viewport.name}.png`, fullPage: true });
  results.push({ viewport: viewport.name, errors, metrics });
  await page.close();
}

const reducedPage = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const reducedErrors = [];
reducedPage.on("pageerror", (error) => reducedErrors.push(error.message));
await reducedPage.goto(`${baseUrl}/our-way-of-skating`, { waitUntil: "networkidle" });
const reducedVisible = await reducedPage.locator("h1, h2").evaluateAll((elements) => elements.every((element) => {
  const style = getComputedStyle(element);
  return style.visibility !== "hidden" && Number(style.opacity) > 0;
}));
await reducedPage.close();

const regressionPage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const routeResults = [];
for (const route of ["/", "/summon-space", "/community", "/contact"]) {
  const routeErrors = [];
  const listener = (error) => routeErrors.push(error.message);
  regressionPage.on("pageerror", listener);
  const response = await regressionPage.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
  routeResults.push({ route, status: response?.status(), errors: routeErrors, hasMain: await regressionPage.locator("main").count() === 1 });
  regressionPage.off("pageerror", listener);
}
await regressionPage.close();
await browser.close();

console.log(JSON.stringify({ results, reducedMotion: { errors: reducedErrors, headingsVisible: reducedVisible }, routeResults }, null, 2));
