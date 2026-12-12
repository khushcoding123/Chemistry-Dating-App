// PDF export of /print, touch-emulated swipe on /discover, reduced-motion check.
import { chromium, devices } from "@playwright/test";
const base = "http://localhost:3100";
const b = await chromium.launch();
// 1. PDF
const p = await b.newPage();
await p.goto(base + "/print/", { waitUntil: "networkidle" });
await p.emulateMedia({ media: "print" });
await p.pdf({ path: process.argv[2] ?? "docs/screenshots/print.pdf", format: "Letter", printBackground: true });
console.log("pdf written");
// 2. Touch swipe (CDP touch events through a mobile-emulated context)
const ctx = await b.newContext({ ...devices["iPhone 13"] });
const t = await ctx.newPage();
await t.goto(base + "/discover/", { waitUntil: "networkidle" });
await t.locator(".swipecard").scrollIntoViewIfNeeded();
const card = await t.locator(".swipecard").boundingBox();
const name0 = await t.locator(".cardlayer .profile h2").first().textContent();
const cdp = await ctx.newCDPSession(t);
const y = card.y + Math.min(card.height / 2, 420), x0 = card.x + card.width / 2;
await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: x0, y, id: 1 }] });
for (let i = 1; i <= 12; i++) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x0 + i * 20, y, id: 1 }] }); await t.waitForTimeout(16); }
await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
await t.waitForTimeout(900);
const slot = await t.locator(".slot.filled").count();
console.log("touch swipe right on", name0, "-> filled slots:", slot);
// 3. Reduced motion: match reveal appears without transforms pending
const r = await b.newContext({ reducedMotion: "reduce" });
const rp = await r.newPage();
await rp.goto(base + "/discover/", { waitUntil: "networkidle" });
await rp.getByRole("button", { name: /^Bond with/ }).click();
await rp.getByRole("button", { name: /^Bond with/ }).click();
console.log("reduced-motion match visible:", await rp.locator(".match h2").isVisible());
// 4. keyboard focus visible on first link
await rp.keyboard.press("Tab");
console.log("focus outline:", await rp.evaluate(() => getComputedStyle(document.activeElement).outlineStyle));
await b.close();
