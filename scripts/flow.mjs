// End-to-end check of the Discover journey plus axe scan. Usage: node scripts/flow.mjs
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const base = "http://localhost:3100";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto(base + "/discover/", { waitUntil: "networkidle" });
await p.getByRole("button", { name: /^Bond with/ }).click();
await p.waitForTimeout(400);
await p.locator(".deck").focus();
await p.keyboard.press("ArrowLeft");
await p.waitForTimeout(400);
await p.getByRole("button", { name: /^Bond with/ }).click();
await p.waitForTimeout(900);
const h = await p.locator(".match h2").textContent();
console.log("match headline:", h, "|", await p.locator(".matchkind").textContent());
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(900);
await p.screenshot({ path: process.argv[2] ?? "docs/screenshots/after/discover-match-1440.png" });
await p.getByRole("button", { name: "Keep swiping" }).click();
console.log("reset ok:", await p.getByRole("button", { name: /^Bond with/ }).isVisible());
const routes = ["/", "/discover/", "/how-it-works/", "/ionic/", "/covalent/", "/metallic/", "/attraction/", "/names/", "/profile/Na/", "/success-stories/", "/sources/", "/rubric/"];
for (const r of routes) {
  await p.goto(base + r, { waitUntil: "networkidle" });
  const res = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
  console.log("axe", r, res.violations.map(v => `${v.id}(${v.nodes.length})`).join(" ") || "clean");
}
await b.close();
