import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const failures = [];
page.on("response", (response) => {
  if (response.url().includes("/images/our-way/") && !response.ok()) {
    failures.push({ url: response.url(), status: response.status() });
  }
});
page.on("console", (message) => {
  if (message.type() === "error") failures.push({ console: message.text() });
});

await page.goto("http://127.0.0.1:4173/our-way-of-skating", { waitUntil: "networkidle" });

const sections = [
  ["philosophy", "text=How we think"],
  ["reality", "img[alt*='城市滑行']"],
  ["experience", "text=What this means"],
  ["defines", "text=What defines"],
];

const results = [];
for (const [name, selector] of sections) {
  await page.locator(selector).first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const images = await page.locator("img[src*='/images/our-way/']").evaluateAll((nodes) => nodes.map((node) => {
    const image = /** @type {HTMLImageElement} */ (node);
    const rect = image.getBoundingClientRect();
    const style = getComputedStyle(image);
    const parentStyle = image.parentElement ? getComputedStyle(image.parentElement) : null;
    return {
      src: image.getAttribute("src"),
      complete: image.complete,
      natural: [image.naturalWidth, image.naturalHeight],
      rect: [Math.round(rect.x), Math.round(rect.y), Math.round(rect.width), Math.round(rect.height)],
      opacity: style.opacity,
      visibility: style.visibility,
      display: style.display,
      parentOpacity: parentStyle?.opacity,
      inViewport: rect.bottom > 0 && rect.top < innerHeight,
    };
  }));
  results.push({ name, images: images.filter((image) => image.inViewport) });
  await page.screenshot({ path: `docs/design-references/diagnose-${name}.png` });
}

console.log(JSON.stringify({ failures, results }, null, 2));
await browser.close();
