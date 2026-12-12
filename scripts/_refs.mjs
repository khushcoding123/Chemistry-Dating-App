import { chromium } from "@playwright/test";
const out = "/private/tmp/claude-501/s/669835116454/scratchpad/refs";
const urls = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
for (const u of urls) {
  const p = await ctx.newPage();
  try {
    const r = await p.goto(u, { waitUntil: "domcontentloaded", timeout: 30000 });
    await p.waitForTimeout(6000);
    const name = u.replace(/^https?:\/\//, "").replace(/[^a-z0-9]+/gi, "_").slice(0, 60);
    await p.screenshot({ path: `${out}/${name}.png` });
    console.log(r?.status(), name, (await p.title()).slice(0, 60));
  } catch (e) { console.log("FAIL", u, e.message.slice(0, 80)); }
  await p.close();
}
await b.close();
