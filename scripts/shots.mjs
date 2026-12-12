// Usage: node scripts/shots.mjs <outdir> [base]
import { chromium } from "@playwright/test";
const out = process.argv[2], base = process.argv.slice(3).find(a => a.startsWith("http")) ?? "http://localhost:3100";
const routes = ["/", "/discover/", "/how-it-works/", "/ionic/", "/covalent/", "/metallic/", "/attraction/", "/names/", "/profile/Na/", "/success-stories/", "/sources/", "/rubric/", "/print/"];
const sizes = [[1920,1080],[1440,900],[1280,800],[1024,768],[768,1024],[390,844],[360,800]];
const full = process.argv.includes("--all");
const b = await chromium.launch();
const errs = [];
for (const [w,h] of sizes) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on("console", m => m.type() === "error" && errs.push(`${w} ${p.url()} ${m.text()}`));
  for (const r of routes) {
    if (!full && ![1440,390].includes(w) && r !== "/" && r !== "/discover/") continue;
    await p.goto(base + r, { waitUntil: "networkidle" });
    await p.waitForTimeout(r === "/" ? 1800 : 300);
    const name = (r.replace(/\//g, "_").replace(/^_|_$/g, "") || "home") + `-${w}.png`;
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (overflow) errs.push(`OVERFLOW ${w} ${r}`);
    await p.screenshot({ path: `${out}/${name}`, fullPage: r !== "/print/" });
  }
  await p.close();
}
await b.close();
console.log(errs.join("\n") || "no console errors / overflow");
