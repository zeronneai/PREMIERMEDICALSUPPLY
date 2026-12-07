import { chromium } from "playwright-core";
import fs from "node:fs";

const OUT = process.argv[2] || "/home/user/demo/shots";
fs.mkdirSync(OUT, { recursive: true });
const BASE = "http://localhost:3000";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--hide-scrollbars"] });

async function settle(page) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.addStyleTag({ content: ".intro-overlay{display:none!important} *{scrollbar-width:none} html.js .reveal{opacity:1!important;transform:none!important}" }).catch(() => {});
  // trigger reveal-on-scroll animations
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}

// ---------- Website, desktop ----------
if (!process.env.SKIP_SITE) {
const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const p = await desk.newPage();
// Intro frames (first visit in session)
await p.goto(BASE + "/", { waitUntil: "commit" });
for (const ms of [500, 1100, 1700]) { await p.waitForTimeout(ms === 500 ? 500 : 600); await p.screenshot({ path: `${OUT}/intro-${ms}.png` }); }
const site = [
  ["site-home", "/"], ["site-home-es", "/es"], ["site-products", "/products"], ["site-product-incont", "/products/incontinence-supplies"],
  ["site-request", "/request"], ["site-insurance", "/insurance"], ["site-referrals", "/referrals"], ["site-faq", "/es/faq"],
  ["site-guides", "/guides"], ["site-areas", "/service-areas"], ["site-area-horizon", "/service-areas/horizon-city"], ["site-about", "/about"], ["site-contact", "/contact"],
];
for (const [name, path] of site) {
  await p.goto(BASE + path);
  await settle(p);
  await p.screenshot({ path: `${OUT}/${name}.png` });
  await p.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
}

// ---------- Website, mobile ----------
const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const m = await mob.newPage();
for (const [name, path] of [["m-home-es", "/es"], ["m-home", "/"], ["m-request-es", "/es/request"], ["m-product", "/es/products/incontinence-supplies"]]) {
  await m.goto(BASE + path);
  await settle(m);
  await m.screenshot({ path: `${OUT}/${name}.png` });
  await m.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
}

}
// ---------- Portal ----------
const portal = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const q = await portal.newPage();
await q.goto(BASE + "/portal/login");
await settle(q);
await q.screenshot({ path: `${OUT}/portal-login.png` });
await q.fill("#email", "demo@premiermedical.example").catch(() => {});
const pw = await q.$("#password");
if (pw) await pw.fill("demo-password");
await q.screenshot({ path: `${OUT}/portal-login-filled.png` });
await q.getByRole("button", { name: "Sign in" }).click();
await q.waitForTimeout(250);
await q.screenshot({ path: `${OUT}/portal-login-loading.png` });
await q.waitForURL((u) => u.pathname === "/portal", { timeout: 20000 }).catch(() => {});
await settle(q);

const heroId = process.env.HERO;
if (process.env.SKIP_PORTAL) { await browser.close(); process.exit(0); }
const pages = [
  ["portal-dashboard", "/portal"], ["portal-inbox", "/portal/leads"], ["portal-inbox-new", "/portal/leads?status=new"],
  ["portal-lead", `/portal/leads/${heroId}`], ["portal-pipeline", "/portal/pipeline"], ["portal-calendar", "/portal/calendar"],
  ["portal-refills", "/portal/refills"], ["portal-referrers", "/portal/referrers"], ["portal-templates", "/portal/templates"],
  ["portal-analytics", "/portal/analytics"], ["portal-team", "/portal/team"], ["portal-newlead", "/portal/leads/new"],
];
for (const [name, path] of pages) {
  await q.goto(BASE + path);
  await settle(q);
  await q.screenshot({ path: `${OUT}/${name}.png` });
  await q.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });
}
// Help panel open on the lead page
await q.goto(BASE + `/portal/leads/${heroId}`);
await settle(q);
const help = q.locator('button[aria-label*="elp" i], button:has-text("?")').first();
if (await help.count()) { await help.click(); await q.waitForTimeout(600); await q.screenshot({ path: `${OUT}/portal-help.png` }); }

await browser.close();
console.log("done");
