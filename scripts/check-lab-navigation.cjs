// Read-only browser checks for a local production build.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
const origin = new URL(process.env.WRIGHT_TEST_ORIGIN || "http://127.0.0.1:3044");
assert.equal(origin.protocol, "http:");
assert.equal(origin.hostname, "127.0.0.1");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BINARY, args: ["--no-sandbox"] });
  try {
    for (const [width, js] of [[390, true], [390, false], [1360, true]]) {
      const page = await browser.newPage({ viewport: { width, height: 844 }, hasTouch: width === 390, javaScriptEnabled: js });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.goto(origin.href);
      const homeLink = page.getByRole("link", { name: /进入进化实验室/ });
      if (width === 390 && js) await homeLink.tap();
      else {
        await homeLink.evaluate(element => element.focus({ preventScroll: true }));
        await page.keyboard.press("Enter");
      }
      await page.waitForURL("**/evolution");
      await page.getByRole("heading", { name: "进化实验室", exact: true }).waitFor();
      const tryLink = page.locator('header a[href="#fault-lab"]');
      assert.equal(await tryLink.count(), 1);
      if (width === 390 && js) await tryLink.tap();
      else if (js) await tryLink.press("Enter");
      else {
        await tryLink.evaluate(element => element.focus({ preventScroll: true }));
        await page.keyboard.press("Enter");
      }
      await page.waitForURL("**/evolution#fault-lab");
      assert.equal(new URL(page.url()).hash, "#fault-lab");
      assert.equal(await page.evaluate(() => document.activeElement.id), "fault-lab");
      const exhibit = page.getByRole("region", { name: "游戏坏了，首页也得关吗？", exact: true });
      const case3 = exhibit.locator("details").nth(2);
      assert.equal(await case3.getAttribute("open"), null);
      const summary = case3.locator("summary");
      if (width === 390 && js) await summary.tap();
      else {
        await summary.evaluate(element => element.focus({ preventScroll: true }));
        await page.keyboard.press("Space");
      }
      assert(await case3.getByText("还是只停游戏。", { exact: true }).isVisible());
      assert.equal(await exhibit.locator("canvas").count(), 0);
      assert.match(await exhibit.innerText(), /教学示意/);
      const evidence = exhibit.getByRole("link", { name: /查看 #009 本地验证脚本/ });
      assert.equal(await evidence.getAttribute("href"), "https://github.com/D1OR1/Wright/blob/a2fbb60f261e597fbd20827e6f483495b91bb9d0/scripts/check-game-isolation.cjs");
      const photo = exhibit.getByRole("link", { name: /看旧故事在 #007 的线上实拍/ });
      await photo.evaluate(element => element.focus({ preventScroll: true }));
      await page.keyboard.press("Enter");
      assert.equal(new URL(page.url()).hash, "#archive");
      const image = page.locator('figure img[src="/evolution/wright-007.jpg"]');
      if (js) await image.evaluate(element => element.scrollIntoView({ behavior: "instant" }));
      for (let attempt = 0; attempt < 20 && !await image.evaluate(element => element.complete && element.naturalWidth === 1348); attempt++) {
        await new Promise(resolve => setTimeout(resolve, 150));
      }
      assert(await image.evaluate(element => element.complete && element.naturalWidth === 1348 && element.naturalHeight === 926));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.deepEqual(errors, []);
      await page.close();
      // New context to mimic a friend following the forwarded link.
      const forwarded = await browser.newPage({ viewport: { width, height: 844 }, javaScriptEnabled: js });
      const forwardedErrors = [];
      forwarded.on("pageerror", error => forwardedErrors.push(error.message));
      await forwarded.goto(new URL("/evolution#fault-lab", origin).href);
      assert.equal(new URL(forwarded.url()).hash, "#fault-lab");
      const direct = forwarded.getByRole("region", { name: "游戏坏了，首页也得关吗？", exact: true });
      const directCase = direct.locator("details").nth(2);
      assert.equal(await directCase.getAttribute("open"), null);
      await directCase.locator("summary").evaluate(element => element.focus({ preventScroll: true }));
      await forwarded.keyboard.press("Enter");
      assert(await directCase.getByText("还是只停游戏。", { exact: true }).isVisible());
      assert.deepEqual(forwardedErrors, []);
      await forwarded.close();
      console.log("LAB PASS", width, js);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
