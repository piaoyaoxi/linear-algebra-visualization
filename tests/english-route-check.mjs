import assert from "node:assert/strict";
import { chromium } from "playwright";

// Run against the combined foundation plus translated chapter. Limit the check
// with ENGLISH_CHAPTER or ENGLISH_ROUTES while draft chapters are in progress.
const url = new URL(process.env.ENGLISH_LEARN_URL || "http://127.0.0.1:4173/learn.html");
url.searchParams.set("lang", "en");
const chapter = process.env.ENGLISH_CHAPTER;
const filter = process.env.ENGLISH_ROUTES ? new RegExp(process.env.ENGLISH_ROUTES) : null;
const widths = (process.env.ENGLISH_WIDTHS || "1440,390,375").split(",").map(Number);
const browser = await chromium.launch();
const failures = [];
try {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: "reduce" });
    await page.addInitScript(() => {
      window.englishCanvasLabels = new Set();
      for (const method of ["fillText", "strokeText"]) {
        const original = CanvasRenderingContext2D.prototype[method];
        CanvasRenderingContext2D.prototype[method] = function (text, ...args) {
          if (/\p{Script=Han}/u.test(text)) window.englishCanvasLabels.add(String(text));
          return original.call(this, text, ...args);
        };
      }
    });
    await page.goto(url.href);
    await page.locator("nav.chapter-nav a[href^='#ch']").first().waitFor({ state: "attached" });
    const routes = await page.locator('nav.chapter-nav a[href^="#ch"]').evaluateAll(
      (links) => [...new Set(links.map((a) => a.getAttribute("href")).filter((h) => h.includes("/")))],
    );
    assert.equal(routes.length, 73, "Expected all 73 registered section links");
    for (const route of routes) {
      if (chapter && !route.startsWith(`#ch${chapter}/`)) continue;
      if (filter && !filter.test(route)) continue;
      const errors = [];
      const onError = (e) => errors.push(e.message);
      const onConsole = (m) => { if (m.type() === "error") errors.push(m.text()); };
      page.on("pageerror", onError);
      page.on("console", onConsole);
      try {
        await page.evaluate(() => window.englishCanvasLabels.clear());
        url.hash = route;
        await page.goto(url.href);
        await page.locator(`main [data-complete="${route.split("/")[1]}"]`).waitFor();
        const sample = await page.evaluate(() => {
          const main = document.querySelector("main");
          const visible = (el) => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden";
          const visibleText = main.innerText;
          const accessibility = new Set();
          const decorative = new Set();
          for (const el of main.querySelectorAll("*")) {
            if (!visible(el) || el.closest(".katex")) continue;
            for (const a of ["aria-label", "title", "placeholder", "alt"]) {
              const value = el.getAttribute(a);
              if (value && /\p{Script=Han}/u.test(value)) accessibility.add(value);
            }
            // These pseudo-elements include the mobile show/hide and reveal-copy labels.
            if (el.matches("summary")) {
              for (const pseudo of ["::before", "::after"]) {
                const value = getComputedStyle(el, pseudo).content;
                if (/\p{Script=Han}/u.test(value)) decorative.add(value);
              }
            }
          }
          return {
            lang: document.documentElement.lang,
            scroll: document.documentElement.scrollWidth,
            tex: main.querySelectorAll(".katex-error").length,
            chinese: [...new Set(visibleText.split("\n").filter((line) => /\p{Script=Han}/u.test(line)))],
            accessibility: [...accessibility],
            decorative: [...decorative],
            canvasLabels: [...window.englishCanvasLabels],
          };
        });
        assert.equal(sample.lang, "en");
        assert.ok(sample.scroll <= width + 1, `page scrollWidth=${sample.scroll}`);
        assert.equal(sample.tex, 0);
        assert.deepEqual([...sample.chinese, ...sample.accessibility, ...sample.decorative, ...sample.canvasLabels], []);
        assert.deepEqual(errors, []);
      } catch (error) {
        failures.push(`${width} ${route}: ${error.message}`);
      } finally {
        page.off("pageerror", onError);
        page.off("console", onConsole);
      }
    }
    await page.close();
  }
} finally { await browser.close(); }
assert.deepEqual(failures, [], failures.join("\n") || "English route audit passed");
console.log("PASS English route audit");
