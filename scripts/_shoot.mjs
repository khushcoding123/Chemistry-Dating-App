import { chromium } from "@playwright/test";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
for (const f of process.argv.slice(2)) { await p.goto("file://" + process.cwd() + "/docs/concepts/" + f); await p.waitForTimeout(400); await p.screenshot({ path: "docs/screenshots/concept-" + f.replace(".html", ".png") }); }
await b.close();
