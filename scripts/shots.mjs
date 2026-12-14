// Screenshots + layout checks at many screen sizes.
// Usage: node scripts/shots.mjs <outdir> [--all]   (dev server on :3100)
// Set PW_CHROMIUM to a Chromium binary if Playwright's own browser isn't installed.
import { chromium } from "@playwright/test";
const out = process.argv[2] ?? "shots", base = "http://localhost:3100";
const all = process.argv.includes("--all");
const sizes = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768], [768, 1024], [390, 844], [375, 667], [360, 640], [320, 568], [844, 390], [667, 375]];
const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const problems = [];
const overlap = (a, c) => a && c && a.x < c.x + c.width - 1 && c.x < a.x + a.width - 1 && a.y < c.y + c.height - 1 && c.y < a.y + a.height - 1;
for (const [w, h] of sizes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900 });
  const p = await ctx.newPage();
  p.on("console", (m) => m.type() === "error" && problems.push(`${w}x${h} console: ${m.text()}`));
  await p.addInitScript(() => localStorage.setItem("cm.me.v1", JSON.stringify("Na")));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.waitForSelector(".pcard");
  await p.waitForTimeout(400);
  // The swipe screen must fit with nothing overlapping.
  const boxes = await p.evaluate(() => {
    const r = (s) => { const e = [...document.querySelectorAll(s)].find((x) => getComputedStyle(x).display !== "none"); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height }; };
    const card = document.querySelector(".cardlayer.front .pcard").getBoundingClientRect();
    const kids = [...document.querySelectorAll(".cardlayer.front .pinfo > *, .cardlayer.front .pinfo h2")].filter((e) => getComputedStyle(e).display !== "none");
    const spill = kids.some((e) => e.getBoundingClientRect().bottom > card.bottom + 1 || e.getBoundingClientRect().right > card.right + 1);
    return { top: r(".topbar"), bar: r(".gamebar"), deck: r(".deck"), status: r(".status"), actions: r(".actions"), tabbar: r(".tabbar"), spill, sw: document.documentElement.scrollWidth, sh: document.querySelector("main").scrollHeight - document.querySelector("main").clientHeight };
  });
  const parts = ["top", "bar", "deck", "status", "actions", "tabbar"];
  for (let i = 0; i < parts.length; i++)
    for (let j = i + 1; j < parts.length; j++)
      if (overlap(boxes[parts[i]], boxes[parts[j]])) problems.push(`${w}x${h} overlap ${parts[i]} / ${parts[j]}`);
  for (const k of parts) { const x = boxes[k]; if (x && (x.y + x.height > h + 1 || x.x + x.width > w + 1)) problems.push(`${w}x${h} ${k} off screen`); }
  if (boxes.spill) problems.push(`${w}x${h} card text spills out of the card`);
  if (boxes.sw > w) problems.push(`${w}x${h} horizontal scroll`);
  if (boxes.sh > 2) problems.push(`${w}x${h} swipe screen scrolls by ${boxes.sh}px`);
  if (boxes.deck && boxes.deck.height < 150) problems.push(`${w}x${h} card only ${Math.round(boxes.deck.height)}px tall`);
  await p.screenshot({ path: `${out}/swipe-${w}x${h}.png` });
  if (all || [1440, 390, 844].includes(w)) {
    for (const r of ["/matches/", "/elements/", "/elements/Cl/", "/learn/"]) {
      await p.goto(base + r, { waitUntil: "networkidle" });
      if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.push(`${w}x${h} ${r} horizontal scroll`);
      await p.screenshot({ path: `${out}/${r.replace(/\//g, "_").replace(/^_|_$/g, "")}-${w}x${h}.png`, fullPage: true });
    }
  }
  await ctx.close();
}
await b.close();
console.log(problems.join("\n") || "no overlap, overflow or console errors");
