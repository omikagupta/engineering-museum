import { preview } from "vite";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const server = await preview({ preview: { port: 4280 } });
const browser = await chromium.launch({
  channel: process.env.BROWSER_PATH || process.env.CI ? undefined : "chrome",
  executablePath: process.env.BROWSER_PATH || undefined,
  args: process.env.BROWSER_PATH ? ["--no-sandbox", "--disable-dev-shm-usage"] : undefined,
});
const baseURL = process.env.SITE || server.resolvedUrls.local[0];
try {
  for (const width of [1440, 390, 820, 320]) {
    const ctx = await browser.newContext({
      baseURL,
      viewport: { width, height: width === 1440 ? 900 : 844 },
      reducedMotion: width === 820 ? "reduce" : "no-preference",
      hasTouch: width === 390,
    });
    const p = await ctx.newPage();
    p.setDefaultTimeout(5500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.addInitScript(() => {
      window.timings = [];
      new MutationObserver((rows) => {
        for (let r of rows)
          if (r.target.id === "reel") window.timings.push(performance.now());
      }).observe(document, {
        attributes: true,
        attributeFilter: ["open"],
        subtree: true,
      });
    });
    await p.goto("/");
    const intro = p.locator("#reel");
    async function capture(label) {
      if (!process.env.PREVIEWS || ![1440, 390].includes(width)) return;
      const bytes = await p.screenshot();
      await sharp(bytes)
        .resize(Math.min(1080, width))
        .jpeg({ quality: 92 })
        .toFile("../work/" + label + width + ".jpg");
    }
    if (width === 820) assert(!(await intro.isVisible()));
    else if (width === 320) {
      await intro.locator("button").click();
      assert(!(await intro.isVisible()));
    } else {
      assert(await intro.locator("button").isVisible());
      await p.waitForTimeout(2010);
      await capture("opening");
      await intro.waitFor({ state: "hidden" });
      const [a, b] = await p.evaluate(() => window.timings);
      console.log(width, "opening ms", b - a);
      assert(b - a < 3000);
    }
    await p.reload();
    assert(!(await intro.isVisible()));
    await p.evaluate(() => document.fonts.ready);
    await capture("hero");
    console.log(
      width,
      "overflow",
      await p.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    );
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.locator("#repobrain").scrollIntoViewIfNeeded();
    await p.waitForTimeout(width === 820 ? 100 : 3100);
    await capture("exhibit");
    for (const b of await p.locator(".graph button").all()) {
      await b.focus();
      await b.press("Enter");
      assert.equal(
        await p.locator("#fileInfo strong").textContent(),
        await b.getAttribute("data-title"),
      );
    }
    await p.locator("#repobrain .still summary").click();
    await p.waitForFunction(
      () => document.querySelector("#repobrain .still img").naturalWidth > 0,
    );
    if (width !== 320) {
      const v = (
        await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze()
      ).violations;
      for (const x of v)
        console.log(x.id, x.nodes[0].target, x.nodes[0].failureSummary);
      if (v.length) process.exitCode = 1;
    }
    await p.locator('.feature a[href="/projects/repobrain"]').click();
    await p.waitForURL("**/projects/repobrain");
    await p.locator(".brand").click();
    assert(!(await intro.isVisible()));
    assert.deepEqual(errors, []);
    await ctx.close();
  }
  const p = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await p.goto("/");
  assert(!(await p.locator("#reel").isVisible()));
  assert(await p.locator('.feature a[href="/projects/repobrain"]').isVisible());
  console.log("Complete", process.exitCode || 0);
} finally {
  await browser.close();
  await server.close();
}
