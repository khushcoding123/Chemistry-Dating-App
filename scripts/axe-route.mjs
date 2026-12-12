import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
await p.goto("http://localhost:3100" + (process.argv[2] || "/attraction/"), { waitUntil: "networkidle" });
const r = await new AxeBuilder({ page: p }).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
for (const v of r.violations) for (const n of v.nodes.slice(0, 6)) console.log(v.id, n.target.join(" "), (n.any[0]?.message || "").slice(0, 110));
await b.close();
