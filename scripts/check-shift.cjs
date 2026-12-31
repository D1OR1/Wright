// Exercise the local, server-rendered lesson without talking to the article service.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
const origin = new URL(process.env.WRIGHT_TEST_ORIGIN || "http://127.0.0.1:3044");
assert.equal(origin.protocol, "http:");
assert.equal(origin.hostname, "127.0.0.1");

async function run(browser, width, height, js, touch) {
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, javaScriptEnabled: js });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", req => {
    if (/\/api\/yuque|ipinfo\.io/.test(req.url())) errors.push("Unexpected article or location request");
  });
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const start = Date.now();
  await page.goto(origin.href);
  await page.evaluate(() => document.fonts.ready);
  assert(await fits());
  const ticket = page.getByRole("link", { name: /接班，试一局/ });
  const box = await ticket.boundingBox();
  assert(box && box.y > 50 && box.y + box.height <= height, "Ticket must fit on first screen");
  assert.equal(await page.evaluate(() => scrollY), 0);
  if (touch) await ticket.tap();
  else await ticket.press("Enter");
  await page.waitForURL("**/shift");
  await page.getByText(/本地模拟/).waitFor();
  assert(await fits());
  const a = page.getByRole("group", { name: "读者 A" });
  const b = page.getByRole("group", { name: "读者 B" });
  const check = async (group, expected) => {
    const feedback = group.getByRole("status");
    assert.match(await feedback.innerText(), expected);
    assert.equal(await feedback.locator("strong:visible").count(), 1);
  };
  if (touch) {
    await a.getByText("建议重试").tap();
    await b.getByText("提示暂无文章").tap();
  } else {
    await a.getByRole("radio", { name: "建议重试" }).press("Space");
    await b.getByRole("radio", { name: "提示暂无文章" }).press("Space");
  }
  await check(a, /白忙一场/);
  await check(b, /不代表一篇文章也没有/);
  if (touch) {
    await a.getByText("提示暂无文章").tap();
    await b.getByText("建议重试").tap();
  } else {
    await a.getByRole("radio", { name: "建议重试" }).press("ArrowLeft");
    await b.getByRole("radio", { name: "提示暂无文章" }).press("ArrowRight");
  }
  await check(a, /判断正确。收到了完整的列表/);
  await check(b, /判断正确。格式不对/);
  const elapsed = Date.now() - start;
  assert(elapsed < 60000);
  assert(await fits());
  const reset = page.getByRole("button", { name: /清空选择/ });
  if (touch) await reset.tap();
  else await reset.press("Enter");
  assert.equal(await page.locator("input:checked").count(), 0);
  assert.equal(await page.locator("p:visible").filter({ hasText: "等你选择提示…" }).count(), 2);
  assert.equal(await page.locator("strong:visible").count(), 0);
  const story = page.getByRole("link", { name: /读 #004/ });
  if (touch) await story.tap();
  else await story.press("Enter");
  await page.waitForURL("**/evolution#entry-004");
  assert.match(await page.locator("#entry-004").innerText(), /等不到的文档/);
  const back = page.getByRole("link", { name: /去值班室/ });
  assert.equal(await back.getAttribute("href"), "/shift");
  assert.deepEqual(errors, []);
  console.log("SHIFT PASS", { width, height, js, touch, ticketY: Math.round(box.y), elapsed });
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BINARY, args: ["--no-sandbox"] });
  try {
    await run(browser, 360, 640, true, true);
    await run(browser, 390, 844, true, true);
    await run(browser, 1360, 820, true, false);
    await run(browser, 320, 568, false, false);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
