// Checks a launch page should pass before it ships: layout at three widths, anchors, accessibility basics, contrast, weight, and the form.
import { chromium } from "/workspace/nextwork-portfolio/tools-node/node_modules/playwright-core/index.mjs";
import { statSync } from "node:fs";
const url = process.argv[2]; let pass = 0, total = 0; const ok = (c, m) => { total++; if (c) pass++; console.log(c ? "ok  " : "FAIL", m); };
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
for (const [w, h] of [[375, 740], [768, 1000], [1280, 800]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(url);
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no sideways scroll at ${w}px`);
  await p.screenshot({ path: `docs/page-${w}.png`, fullPage: w !== 1280 }); await p.close();
}
const p = await b.newPage(); await p.goto(url);
ok(await p.$$eval("h1", e => e.length) === 1, "exactly one h1");
ok(await p.$$eval('a[href^="#"]', as => as.every(a => document.getElementById(a.getAttribute("href").slice(1)))), "every in-page link has a target");
ok(await p.$$eval("input", is => is.every(i => document.querySelector(`label[for="${i.id}"]`))), "every input has a label");
ok(await p.$$eval("img, svg", es => es.every(e => e.getAttribute("alt") || e.querySelector("title"))), "images have text alternatives");
ok(await p.$eval("html", h => !!h.lang) && !!(await p.$('meta[name="description"]')) && !!(await p.$('meta[name="viewport"]')), "lang, description, viewport");
const ratio = await p.evaluate(() => {
  const lum = c => { const [r, g, b] = c.match(/\d+/g).slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const pairs = [[".lead", "body"], [".cta", ".cta"], ["body", "body"], [".card p", ".card"]];
  const bgOf = el => { while (el && getComputedStyle(el).backgroundColor === "rgba(0, 0, 0, 0)") el = el.parentElement; return getComputedStyle(el || document.body).backgroundColor; };
  return Math.min(...pairs.map(([f]) => { const el = document.querySelector(f), a = lum(getComputedStyle(el).color), c = lum(bgOf(el));
    return (Math.max(a, c) + .05) / (Math.min(a, c) + .05); }));
});
ok(ratio >= 4.5, `text contrast at least 4.5:1 (lowest ${ratio.toFixed(1)})`);
const kb = statSync("index.html").size / 1024;
ok(kb < 30, `page weight ${kb.toFixed(1)} KB (single file, no build step)`);
await p.fill("#email", "not-an-email"); await p.click("#wl button");
ok((await p.textContent("#msg")).includes("valid") && await p.getAttribute("#email", "aria-invalid") === "true", "bad email is rejected with a message");
await p.fill("#email", "reader@example.com"); await p.click("#wl button");
ok((await p.textContent("#msg")).includes("Thanks") && (await p.evaluate(() => localStorage.getItem("waitlist"))).includes("reader@example.com"), "good email is stored locally");
await b.close(); console.log(`PAGE ${pass}/${total}`); if (pass === total) console.log("PAGE OK");
