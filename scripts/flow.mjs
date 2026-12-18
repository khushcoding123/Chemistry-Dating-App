// Plays one full round and checks every screen. Usage: node scripts/flow.mjs <outdir>
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const out = process.argv[2] ?? "shots", base = "http://localhost:3100";
const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  const p = await ctx.newPage();
  const errs = [];
  p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.screenshot({ path: `${out}/flow-picker-${w}.png` });
  await p.getByRole("button", { name: /^Sodium/ }).click();
  await p.getByRole("button", { name: "Start Matching" }).click();
  await p.waitForSelector(".pcard");
  let pops = 0, shotPop = false;
  for (let i = 0; i < 10; i++) {
    const name = (await p.locator(".cardlayer.front h2").textContent()).replace(/\d+/, "").trim();
    await p.getByRole("button", { name: /^Like: bond with/ }).click();
    await p.waitForTimeout(450);
    if (await p.locator(".matchpop[open]").count()) {
      pops++;
      if (!shotPop) {
        await p.screenshot({ path: `${out}/flow-match-${w}.png` });
        await p.getByRole("button", { name: "See the date" }).click();
        await p.waitForTimeout(1500);
        await p.screenshot({ path: `${out}/flow-date-${w}.png` });
        await p.keyboard.press("Escape");
        shotPop = true;
      } else await p.getByRole("button", { name: "Keep swiping" }).click();
      await p.waitForTimeout(250);
    } else if (i === 1) await p.screenshot({ path: `${out}/flow-nospark-${w}.png` });
    if (i < 9) console.log(w, "liked", name, "->", (await p.locator(".status").textContent()).replace("Why?", ""));
  }
  await p.waitForSelector(".results");
  await p.screenshot({ path: `${out}/flow-results-${w}.png`, fullPage: true });
  console.log(w, "matches popped:", pops, "| results:", (await p.locator(".bigscore").textContent()));
  await p.goto(base + "/matches/", { waitUntil: "networkidle" });
  console.log(w, "saved matches listed:", await p.locator(".matchlist li").count());
  await p.screenshot({ path: `${out}/flow-matches-${w}.png`, fullPage: true });
  for (const r of ["/", "/matches/", "/elements/", "/elements/Na/", "/learn/"]) {
    await p.goto(base + r, { waitUntil: "networkidle" });
    const res = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
    console.log(w, "axe", r, res.violations.map((v) => `${v.id}(${v.nodes.length})`).join(" ") || "clean");
  }
  console.log(w, "console errors:", errs.length ? errs : "none");
  await ctx.close();
}
await b.close();
