import { chromium } from "playwright";
import { preview } from "vite";
import sharp from "sharp";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { copyFileSync } from "node:fs";
const server = process.env.SITE
  ? null
  : await preview({ preview: { port: 4199 } });
const base = process.env.SITE || server.resolvedUrls.local[0];
const capture = !process.env.SITE && process.env.CAPTURE;
const browser = await chromium.launch({
  channel: process.env.BROWSER_PATH || process.env.CI ? undefined : "chrome",
  executablePath: process.env.BROWSER_PATH || undefined,
  args: process.env.BROWSER_PATH ? ["--no-sandbox", "--disable-dev-shm-usage"] : undefined,
});
const cases = [
  "repobrain",
  "signal-check",
  "razorrecon",
  "api-gateway",
  "distributed-crawler",
  "atlas-os",
].map((s) => "/projects/" + s);
const paths = [
  ...cases.slice(3),
  "/journey",
  "/lab",
  "/command-center",
  "/recruiter",
  "/resume",
  "/",
  "/projects",
  "/projects/repobrain",
  "/projects/razorrecon",
  "/projects/signal-check",
  "/about",
  "/research",
  "/experience",
  "/skills",
  "/contact",
];
const links = new Set();
try {
  for (const width of [1440, 390, 820]) {
    const context = await browser.newContext({
      baseURL: base,
      viewport: { width, height: 900 },
      hasTouch: width === 390,
      reducedMotion: width === 820 ? "reduce" : "no-preference",
    });
    const p = await context.newPage();
    p.setDefaultTimeout(25000);
    p.on("pageerror", (e) => {
      console.log(e);
      process.exitCode = 1;
    });
    const titles = new Set();
    for (const path of paths) {
      console.log(width, path);
      assert.equal((await p.goto(path)).status(), 200);
      assert.equal(new URL(p.url()).pathname, path);
      assert.equal((await p.reload()).status(), 200);
      await p.evaluate(() => document.fonts.ready);
      assert.equal(await p.locator("h1").count(), 1);
      assert.equal(
        new URL(await p.locator("link[rel=canonical]").getAttribute("href"))
          .pathname,
        path,
      );
      titles.add(await p.title());
      if (path === "/") {
        assert.equal(await p.locator(".feature").count(), 4);
        for (const [index, code] of [
          "200",
          "200",
          "403",
          "429",
          "503",
        ].entries()) {
          await p.locator(".switches button").nth(index).click();
          assert(
            (await p.locator(".gateway strong").innerText()).includes(code),
          );
        }
        await p.locator(".notice button").last().click();
        assert.match(await p.locator(".notice p").innerText(), /destination/);
        for (const [index, text] of [
          "Matched",
          "Short",
          "Missing",
          "Invalid",
        ].entries()) {
          await p.locator(".balances button").nth(index).click();
          assert(
            (await p.locator(".balances strong").innerText()).includes(text),
          );
        }
        await p.locator(".graph button").first().click();
        assert.match(await p.locator("#fileInfo").innerText(), /Package entry/);
        await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      }

      if (path === "/resume") {
        const cv = await p.locator(".cv").innerText();
        assert.match(cv, /Signal Check\s*· Sep – Nov 2026/);
        assert.match(cv, /RazorRecon AI\s*· Aug – Oct 2026/);
        assert(cv.includes("API Gateway"));
      }
      assert(
        await p.locator('meta[name="description"]').getAttribute("content"),
      );
      assert(
        (await p
          .locator('meta[property="og:title"]')
          .getAttribute("content")) === (await p.title()),
      );
      assert.deepEqual(
        await p.evaluate(() =>
          Array.from(document.links)
            .filter(
              (a) =>
                a.origin === location.origin &&
                a.pathname === location.pathname &&
                a.hash &&
                !document.getElementById(a.hash.slice(1)),
            )
            .map((a) => a.hash),
        ),
        [],
      );
      if (path === "/command-center") {
        const cmd = p.locator("#cmd");
        await cmd.fill("help");
        await cmd.press("Enter");
        await p.waitForFunction(() =>
          document
            .querySelector("#response")
            .textContent.includes("open signal-check"),
        );
        await cmd.fill("unknown");
        await cmd.press("Enter");
        assert.match(await p.locator("#response").innerText(), /Unknown/);
        await cmd.press("ArrowUp");
        assert.equal(await cmd.inputValue(), "unknown");
        await cmd.fill("open rep");
        await cmd.press("Tab");
        assert.equal(await cmd.inputValue(), "open repobrain");
        await cmd.press("Enter");
        await p.waitForURL("**/projects/repobrain");
        await p.goBack();
      }
      if (path === "/research" || path.endsWith("repobrain")) {
        const group = p.locator(".sequence").first();
        await group.locator("button").last().click();
        assert.equal(
          await group.locator("p").innerText(),
          await group.locator("button").last().getAttribute("data-note"),
        );
      }
      if (path === "/skills")
        await p.locator(".network summary").last().click();
      if (path === "/lab") await p.locator("main summary").first().click();
      if (path.endsWith("razorrecon")) {
        await p.locator("#batch button").click();
        assert.match(
          await p.locator("#batch output").innerText(),
          /Invalid precision/,
        );
      }
      if (path.endsWith("signal-check")) {
        await p.selectOption("#preset", "prompt");
        assert.equal(
          await p.locator("#signalResult mark").innerText(),
          "Click here",
        );
        await p.selectOption("#preset", "rush");
      }
      if (path === "/research")
        assert.equal(await p.locator(".chart tbody tr").count(), 5);
      for (const href of await p
        .locator("a")
        .evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
        links.add(href);
      if (
        !process.env.SITE &&
        process.env.PRINT_CV &&
        width === 1440 &&
        path === "/resume"
      ) {
        await p.pdf({
          path: "public/omika-gupta.pdf",
          format: "A4",
          margin: { top: "14mm", bottom: "14mm", left: "15mm", right: "15mm" },
        });
        copyFileSync("public/omika-gupta.pdf", "dist/omika-gupta.pdf");
      }
      if (capture && width !== 820) {
        await p.waitForTimeout(570);
        const shot = await p.screenshot();
        await sharp(shot)
          .resize(Math.min(width, 750))
          .toFile("../work/new" + width + path.replaceAll("/", "-") + ".jpg");
        if (path === "/" && width === 1440) {
          await sharp(shot).resize(1200, 630).toFile("public/cover.jpg");
          copyFileSync("public/cover.jpg", "dist/cover.jpg");
        }
      }
      if (
        !(await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ))
      ) {
        console.log("overflow", path, width);
        process.exitCode = 1;
      }
      if (width !== 820) {
        const { violations } = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze();
        for (const v of violations)
          console.log(v.id, v.nodes[0].target, v.nodes[0].failureSummary);
        if (violations.length) process.exitCode = 1;
      }
      if (path.startsWith("/projects/")) {
        const index = cases.indexOf(path);
        assert.equal(
          await p.locator(".previous").getAttribute("href"),
          cases[(index + 5) % 6],
        );
        assert.equal(
          await p.locator(".next").getAttribute("href"),
          cases[(index + 1) % 6],
        );
        if (index >= 3) {
          for (const b of await p.locator(".sequence button").all()) {
            await b.focus();
            await b.press("Enter");
            assert.equal(
              await p.locator("#explanation").innerText(),
              await b.getAttribute("data-note"),
            );
          }
          assert.equal(await p.locator(".adapt figure img").count(), 2);
          await p.locator(".inspection").scrollIntoViewIfNeeded();
          await p.waitForFunction(() =>
            Array.from(document.querySelectorAll(".adapt img")).every(
              (i) => i.naturalWidth > 0,
            ),
          );
          assert(
            await p.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          );
        }
      }
      if (cases.slice(0, 3).includes(path)) {
        assert.equal(await p.locator(".contents a").count(), 6);
        await p.locator('.contents a[href="#demo"]').click();
        await p.waitForTimeout(width === 820 ? 50 : 850);
        if (path.endsWith("/repobrain")) {
          for (const item of await p.locator(".trace summary").all())
            await item.click();
          assert(await p.locator(".trace svg").isVisible());
        } else if (path.endsWith("/signal-check")) {
          await p.locator("#signals input").first().uncheck();
          assert.match(await p.locator("#signalResult").innerText(), /Low/);
          await p.locator("#signals input").last().check();
          assert.match(
            await p.locator("#signalResult").innerText(),
            /Link prompt/,
          );
        } else {
          await p.locator("#payment").selectOption({ index: 1 });
          assert.match(
            await p.locator("#matchResult").innerText(),
            /300.00 short/,
          );
          await p.locator("#payment").selectOption({ index: 2 });
          assert.match(await p.locator("#matchResult").innerText(), /Missing/);
          for (const [v, expect] of [
            ["3200.001", "Invalid"],
            ["3200", "Matched"],
            ["3200.01", "0.01 over"],
            ["0", "3200.00 short"],
          ]) {
            await p.locator("#settled").fill(v);
            assert(
              (await p.locator("#matchResult").innerText()).includes(expect),
            );
          }
        }
        if (capture && width !== 820)
          await sharp(await p.screenshot())
            .resize(Math.min(width, 850))
            .toFile("../work/demo" + width + path.split("/").pop() + ".jpg");
        for (const seq of await p.locator(".sequence").all()) {
          if (!(await seq.isVisible()))
            await seq.locator("..").locator("summary").click();
          const btn = seq.locator("button").last();
          await btn.click();
          assert.equal(
            await seq.locator("p").textContent(),
            await btn.getAttribute("data-note"),
          );
        }
        await p.locator("#evidence summary").click();
        assert((await p.locator(".record").count()) >= 10);
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      }
      await p.locator(".map").click();
      assert(await p.locator("#plan").isVisible());
      await p.keyboard.press("Escape");
      assert(!(await p.locator("#plan").isVisible()));
    }
    assert.equal(titles.size, paths.length);
    await p.locator(".map").click();
    await p.locator('#plan a[href="/"]').click();
    await p.locator(".rule .button").click();
    await p.waitForURL("**/projects");
    assert.equal(await p.locator("article").count(), 6);
    for (const [i, a] of (await p.locator("article .button").all()).entries())
      assert.equal(await a.getAttribute("href"), cases[i]);
    for (const b of (await p.locator(".filters button").all()).slice(1)) {
      await b.click();
      assert.equal(await p.locator("article:visible").count(), 1);
    }
    await p.locator(".filters button").first().click();
    const search = p.locator("input");
    await search.fill("FastAPI");
    assert.equal(await p.locator("article:visible").count(), 2);
    await search.fill("no match");
    assert(await p.locator("#empty").isVisible());
    await search.fill("");
    await p.locator(".filters button").last().click();
    assert.equal(await p.locator("article:visible").count(), 1);
    await p.locator(".filters button").first().click();
    if (width === 1440) {
      await p.locator(".modes button").last().click();
      assert(await p.locator(".tiles").isVisible());
      await p.locator(".modes button").first().click();
      await p.locator(".controls a").first().click();
      await p.waitForTimeout(900);
      await p.keyboard.press("ArrowRight");
      await p.waitForFunction(
        () =>
          document.querySelector(".track").scrollLeft >
          document.querySelector(".track").clientWidth * 0.95,
      );
      await p.locator(".controls button").last().click();
      await p.waitForTimeout(900);
      await p.locator(".controls button").first().click();
      await p.waitForTimeout(900);
    }
    const link = p.locator("#room1 .button");
    if (width === 390) await link.tap();
    else await link.click();
    await p.waitForURL("**/projects/signal-check");
    await p.locator(".note .next").click();
    await p.waitForURL("**/projects/razorrecon");
    await p.goBack();
    assert.equal(new URL(p.url()).pathname, "/projects/signal-check");
    await context.close();
  }
  const imageContext = await browser.newContext({ baseURL: base });
  async function contextImage(l) {
    const res = await imageContext.request.get(l);
    return res.headers()["content-type"]?.split(";")[0];
  }
  for (const l of links)
    if (l === "/tomli-license.txt")
      assert.equal((await imageContext.request.get(l)).status(), 200);
    else if (l.endsWith(".webp")) {
      const res = await contextImage(l);
      assert.equal(res, "image/webp");
    } else if (l.startsWith("/") && !l.endsWith(".pdf"))
      assert(paths.includes(l.split("#")[0]), l);
  console.log(
    "Links",
    Array.from(links).filter((l) => l.startsWith("http")),
  );
  const ctx = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: base,
  });
  const pdf = await ctx.request.get("/omika-gupta.pdf");
  assert.equal((await pdf.body()).subarray(0, 4).toString(), "%PDF");
  const p = await ctx.newPage();
  await p.goto("/projects");
  assert.equal(await p.locator("article").count(), 6);
  console.log("Complete", process.exitCode || 0);
} finally {
  await browser.close();
  await server?.close();
}
