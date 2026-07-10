import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });

await page.goto("http://127.0.0.1:4173/our-way-of-skating", { waitUntil: "networkidle" });

const roles = await page.locator("[data-heavy-motion]").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-heavy-motion")));
for (const role of ["hero", "opening", "philosophy", "experience", "difference", "footer"]) {
  assert.ok(roles.includes(role), `missing heavyweight motion owner: ${role}`);
}

const photosDecode = await page.locator("img[src*='/images/our-way/']").evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0));
assert.equal(photosDecode, true, "all SUMMON photos must remain decodable");

const philosophy = page.getByRole("heading", { name: /How we think/ }).locator("xpath=ancestor::section");
await philosophy.scrollIntoViewIfNeeded();
const firstActive = await philosophy.locator("[data-philosophy-image][data-active='true']").getAttribute("src");
await page.evaluate(() => window.scrollBy(0, window.innerHeight * 1.55));
await page.waitForTimeout(650);
const laterActive = await philosophy.locator("[data-philosophy-image][data-active='true']").getAttribute("src");
assert.notEqual(laterActive, firstActive, "philosophy photo must change with scroll progress");

assert.deepEqual(errors, [], "page must have a clean console");
console.log(JSON.stringify({ roles, firstActive, laterActive, errors }, null, 2));
await browser.close();
