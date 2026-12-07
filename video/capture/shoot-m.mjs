import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--hide-scrollbars"] });
const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const m = await mob.newPage();
for (const [name, path] of [["m-request-es", "/es/request"]]) {
  await m.goto("http://localhost:3000" + path);
  await m.waitForLoadState("networkidle");
  await m.addStyleTag({ content: ".intro-overlay{display:none!important} html.js .reveal{opacity:1!important;transform:none!important} .fixed.bottom-0{display:none!important}" });
  await m.waitForTimeout(800);
  await m.screenshot({ path: `shots/${name}-full.png`, fullPage: true });
}
await browser.close();
