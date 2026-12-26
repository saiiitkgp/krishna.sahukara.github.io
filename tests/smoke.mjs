import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { preview } from "vite";

const server = process.env.URL
  ? null
  : await preview({ preview: { host: "127.0.0.1", port: 4194 } });
const url = process.env.URL || server.resolvedUrls.local[0];
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
  headless: true,
});
const failures = [];
try {
  for (const width of [1440, 390, 768, 320]) {
    const context = await browser.newContext({
      viewport: { width, height: width > 800 ? 900 : 844 },
      reducedMotion: width === 1440 ? "no-preference" : "reduce",
      hasTouch: width < 600,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(7500);
    page.on("pageerror", (e) => failures.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) failures.push(r.url() + " " + r.status());
    });
    await page.goto(url, { waitUntil: "networkidle" });
    const click = async (name) =>
      page.getByRole("button", { name, exact: true }).first().click();
    const check = async (label) => {
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      assert.equal(overflow, 0, "Overflow in " + label);
      if (process.env.SHOTS)
        await page.screenshot({
          path: "../" + label + width + ".jpg",
          quality: 85,
        });
      if (width === 1440 || width === 390) {
        const a = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        for (const v of a.violations)
          failures.push([
            width,
            label,
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]),
          ]);
      }
    };
    await check("home");
    const cv = page.getByRole("link", { name: "Download CV" });
    const res = await context.request.get(await cv.evaluate((a) => a.href));
    assert.ok((await res.body()).toString("ascii", 0, 4) === "%PDF");
    await page.getByText("View projects").click();
    await page.waitForTimeout(1200);
    await check("gallery");
    await click("Next project");
    await page.getByText("Which companies", { exact: false }).first().waitFor();
    await click("Open case study");
    await page.getByRole("dialog").waitFor();
    await click("Explanation");
    await check("dialog");
    await click("Next case study");
    await page
      .getByRole("dialog")
      .getByText("Recurring forecasts", { exact: true })
      .waitFor();
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    await click("Open menu");
    await page.getByRole("link", { name: /Expertise/ }).click();
    await page.waitForTimeout(1000);
    await page.locator(".skill-switch button").nth(1).click();
    await page.waitForTimeout(500);
    await check("stack");
    await click("Quick View");
    await page.waitForTimeout(500);
    await check("summary");
    await page.locator("#projects button").last().click();
    await page
      .getByRole("dialog")
      .getByText("Motor fault detection", { exact: true })
      .waitFor();
    await click("Close case study");
    await click("Explore");
    await page.waitForTimeout(500);
    assert.ok(await page.evaluate(() => scrollY > 0));
    await context.close();
    console.log("Verified width", width);
  }
} finally {
  await browser.close();
  await server?.close();
}
if (failures.length) {
  console.error(JSON.stringify(failures));
  process.exitCode = 1;
}
