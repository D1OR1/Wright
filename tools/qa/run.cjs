// Local QA runner. Nothing in this directory is imported by the application.
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join, resolve } = require("node:path");
const { spawnSync } = require("node:child_process");
const assert = require("node:assert/strict");

async function main() {
  const url = new URL(process.env.WRIGHT_TEST_ORIGIN || "http://127.0.0.1:3044");
  assert.equal(url.protocol, "http:");
  assert.equal(url.hostname, "127.0.0.1", "Tests are local only.");
  const scratch = mkdtempSync(join(tmpdir(), "wright-qa-"));
  try {
    process.env.TMPDIR = scratch;
    const binary = process.env.CHROMIUM_BINARY || await require("@sparticuz/chromium").executablePath();
    const version = spawnSync(binary, ["--version"], { encoding: "utf8" });
    assert.equal(version.status, 0, version.stderr);
    console.log("QA runner:", require("playwright/package.json").version, version.stdout.trim(), process.platform, process.arch);
    const paths = ["check-game-isolation.cjs"];
    if (!process.argv.includes("--game-only")) paths.push("check-lab-navigation.cjs", "check-shift.cjs");
    for (const name of paths) {
      const result = spawnSync(process.execPath, [resolve(__dirname, "../../scripts", name)], {
        env: { ...process.env, CHROMIUM_BINARY: binary, PLAYWRIGHT_MODULE: require.resolve("playwright") },
        stdio: "inherit",
        timeout: 180000,
      });
      assert.equal(result.status, 0, result.error?.message || name);
    }
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
