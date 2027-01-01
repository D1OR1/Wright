// Exercise the local, server-rendered lesson without talking to the article service.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
const origin = new URL(process.env.WRIGHT_TEST_ORIGIN || "http://127.0.0.1:3044");
assert.equal(origin.protocol, "http:");
assert.equal(origin.hostname, "127.0.0.1");

// DOM visibility alone does not mean the explanation was inside the viewport.
async function checkFirstReply(page) {
  const feedback = page.getByRole("group", { name: "读者 A" }).getByRole("status");
  for (const selector of ["strong:visible", "p:visible"]) {
    const box = await feedback.locator(selector).boundingBox();
    assert(box && box.y >= 0 && box.y + box.height <= page.viewportSize().height,
      "First reader's message and explanation must fit without scrolling");
  }
  assert.equal(await page.evaluate(() => scrollY), 0);
}

// Start at a shared link, with no locator-directed focus or click to help Tab.
async function directEntry(browser, js) {
  const page = await browser.newPage({ viewport: { width: 320, height: 568 }, javaScriptEnabled: js });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(new URL("/shift", origin).href);
  await page.evaluate(() => document.fonts.ready);
  const key = async (name, target) => {
    await page.keyboard.press(name);
    assert(await page.locator(target + ":focus-visible").count(), "Expected focus on " + target);
  };
  const statuses = page.getByRole("status");
  await key("Tab", 'a[href="/"]');
  await key("Tab", "#A-empty");
  await key("ArrowRight", "#A-retry");
  await checkFirstReply(page);
  assert.match(await statuses.nth(0).ariaSnapshot(), /白忙一场/);
  await key("ArrowLeft", "#A-empty");
  await checkFirstReply(page);
  const revised = await statuses.nth(0).ariaSnapshot();
  assert.match(revised, /判断正确/);
  assert.doesNotMatch(revised, /白忙一场/);
  await key("Tab", "#B-empty");
  await key("Space", "#B-empty");
  assert.match(await statuses.nth(1).ariaSnapshot(), /不代表一篇文章也没有/);
  await key("ArrowRight", "#B-retry");
  assert.match(await statuses.nth(1).ariaSnapshot(), /判断正确/);
  await key("Tab", 'button[type="reset"]');
  await key("Enter", 'button[type="reset"]');
  assert.equal(await page.locator("input:checked").count(), 0);
  for (const status of await statuses.all()) {
    assert.match(await status.ariaSnapshot(), /等你选择提示/);
  }
  await key("Tab", "summary");
  await key("Enter", "summary");
  assert.match(await page.locator("details[open]").innerText(), /没读到/);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await key("Tab", 'a[href="/evolution#entry-004"]');
  await page.keyboard.press("Enter");
  await page.waitForURL("**/evolution#entry-004");
  assert.equal(await page.evaluate(() => document.activeElement.id), "entry-004");
  assert.deepEqual(errors, []);
  await page.close();
  console.log("SHIFT DIRECT PASS", { js });
}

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
    await checkFirstReply(page);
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
    await directEntry(browser, true);
    await directEntry(browser, false);
    await run(browser, 320, 568, true, true);
    await run(browser, 360, 640, true, true);
    await run(browser, 390, 844, true, true);
    await run(browser, 1360, 820, true, false);
    await run(browser, 320, 568, false, false);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
