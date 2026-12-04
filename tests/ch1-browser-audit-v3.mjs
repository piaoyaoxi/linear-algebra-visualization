import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const baseUrl = process.env.CH1_BASE_URL || "http://127.0.0.1:4173";
const outputDir = process.env.CH1_EVIDENCE_DIR || "browser-evidence";
const sections = [
  "number-fields", "univariate-polynomials", "polynomial-divisibility", "gcd-polynomials",
  "factorization-theorem", "multiple-factors", "polynomial-functions", "complex-real-factorization",
  "rational-polynomials", "multivariate-polynomials", "symmetric-polynomials",
];
// These sections are text + stepped example only; they must not render an interactive band.
const textOnly = new Set(["number-fields", "factorization-theorem", "rational-polynomials", "symmetric-polynomials"]);
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 820, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
const themes = ["light", "dark"];

await fs.mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = [];
const ensure = (condition, message) => { if (!condition) throw new Error(message); };

async function clickIf(page, selector) {
  const target = page.locator(selector).first();
  if (await target.count()) await target.click();
}

async function checkMath(page, section) {
  const result = await page.evaluate((sectionId) => {
    const lab = document.querySelector(`#${CSS.escape(sectionId)}-interactive .ch1-lab`);
    const wrappers = [...(lab?.querySelectorAll(".tex.tex-inline") || [])];
    const boxed = wrappers.filter((node) => {
      const style = getComputedStyle(node);
      const numeric = [
        style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth,
        style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft, style.borderTopLeftRadius,
      ].map((value) => parseFloat(value) || 0);
      return Math.max(...numeric) > 0.1 || !["transparent", "rgba(0, 0, 0, 0)"].includes(style.backgroundColor);
    }).length;
    const outsideMath = lab?.cloneNode(true);
    outsideMath?.querySelectorAll(".tex").forEach((node) => node.remove());
    return { boxed, wrappers: wrappers.length, raw: /\\frac|\^\{|_\{/.test(outsideMath?.textContent || "") };
  }, section);
  ensure(result.boxed === 0, `${section}: ${result.boxed}/${result.wrappers} formulas still have chip styling`);
  ensure(!result.raw, `${section}: raw LaTeX exists outside rendered formulas`);
}

async function checkVisibleText(page, section) {
  const result = await page.evaluate((sectionId) => {
    const lab = document.querySelector(`#${CSS.escape(sectionId)}-interactive .ch1-lab`);
    if (!lab) return { clipped: ["lab missing"] };
    const candidates = [...lab.querySelectorAll("h3, h4, p, strong, output, [data-title], [data-step]")];
    const clipped = candidates.filter((node) => {
      const style = getComputedStyle(node);
      const hidden = ["hidden", "clip"].includes(style.overflowX) || ["hidden", "clip"].includes(style.overflow);
      return hidden && node.scrollWidth > node.clientWidth + 2;
    }).slice(0, 8).map((node) => `${node.tagName}:${(node.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80)}`);
    return { clipped };
  }, section);
  ensure(result.clipped.length === 0, `${section}: clipped visible text ${result.clipped.join(" | ")}`);
}

async function division(page, verifyAnimation) {
  const lab = page.locator("#polynomial-divisibility-interactive");
  const next = lab.locator("[data-next]");
  ensure(await lab.locator("[data-division-svg]").count(), "§3: long-division SVG missing");
  ensure((await lab.locator("[data-division-svg] rect").count()) === 0, "§3: boxed coefficients remain in the SVG");
  ensure((await lab.locator(".ch1-strip-cell").count()) === 0, "§3: old coefficient cards remain mounted");

  if (verifyAnimation) {
    await lab.locator(".ch1-lab").screenshot({ path: path.join(outputDir, "desktop-light-division-initial.png") });
    const before = await lab.locator("[data-division-svg]").evaluate((node) => node.outerHTML);
    await next.click();
    await page.waitForTimeout(230);
    const progress = Number(await lab.locator("[data-division-svg]").getAttribute("data-animation-progress"));
    ensure(progress > 0 && progress < 1, `§3: intermediate frame missing (${progress})`);
    await lab.locator(".ch1-lab").screenshot({ path: path.join(outputDir, "desktop-light-division-mid-animation.png") });
    const middle = await lab.locator("[data-division-svg]").evaluate((node) => node.outerHTML);
    ensure(before !== middle, "§3: animation did not change the scene");
    await page.waitForFunction(() => {
      const root = document.querySelector("#polynomial-divisibility-interactive");
      return !root?.querySelector("[data-next]")?.disabled && Number(root?.querySelector("[data-division-svg]")?.dataset.animationProgress || 0) === 0;
    }, null, { timeout: 2800 });
    const after = await lab.locator("[data-division-svg]").evaluate((node) => node.outerHTML);
    ensure(middle !== after, "§3: middle and final frames are identical");
    await lab.locator("[data-prev]").click();
    ensure((await lab.locator("[data-step]").textContent())?.startsWith("1/"), "§3: previous did not restore the initial scene");
    await next.click();
    await page.waitForFunction(() => !document.querySelector("#polynomial-divisibility-interactive [data-next]")?.disabled, null, { timeout: 2800 });
  }

  for (let i = 0; i < 8; i += 1) {
    if (await next.isDisabled()) break;
    await next.click();
    await page.waitForFunction(() => {
      const root = document.querySelector("#polynomial-divisibility-interactive");
      return /整除成立|不整除/.test(root?.querySelector("[data-status]")?.textContent || "") || !root?.querySelector("[data-next]")?.disabled;
    }, null, { timeout: 2800 });
  }
  ensure(/整除成立|不整除/.test((await lab.locator("[data-status]").textContent()) || ""), "§3: no final division conclusion");
  ensure(await lab.locator(".ch3l-predict.is-done").count(), "§3: finishing the division did not reveal the prediction");
  ensure((await lab.locator(".ch1-stairs-bar").count()) >= 2 && (await lab.locator(".ch1-stairs-glow").count()) === 1, "§3: staircase did not mark the final remainder");
  if (verifyAnimation) {
    await lab.locator('[data-preset="divides"]').click();
    ensure((await lab.locator("[data-step]").textContent())?.startsWith("1/"), "§3: preset did not reset the process");
  }
}

async function checkDivisionSummary(page, viewport) {
  const result = await page.evaluate(() => {
    const title = document.querySelector("#polynomial-divisibility-interactive [data-title]");
    const first = title?.parentElement;
    return {
      text: title?.textContent || "",
      titleOverflow: title ? title.scrollWidth - title.clientWidth : 999,
      parentOverflow: first ? first.scrollWidth - first.clientWidth : 999,
      overflowX: title ? getComputedStyle(title).overflowX : "missing",
    };
  });
  ensure(result.text.includes("x^2+x+1"), `§3: example formula is incomplete: ${result.text}`);
  if (viewport.width >= 760) {
    ensure(result.titleOverflow <= 2 && result.parentOverflow <= 2, `§3: example formula is visually clipped (${result.titleOverflow}/${result.parentOverflow})`);
  } else {
    ensure(result.titleOverflow <= 2 || ["auto", "scroll"].includes(result.overflowX), "§3 mobile: formula overflow has no readable scroll path");
  }
}

async function dragConjugate(page) {
  const canvas = page.locator("[data-complex-canvas]");
  const box = await canvas.boundingBox();
  ensure(box, "§8: complex canvas not visible");
  const pad = box.width < 520 ? 38 : 52;
  const point = (x, y) => ({
    x: box.x + pad + ((x + 3) / 6) * (box.width - 2 * pad),
    y: box.y + pad + ((3 - y) / 6) * (box.height - 2 * pad),
  });
  const start = point(1, 1.5), end = point(1.55, 0.9);
  await page.mouse.move(start.x, start.y); await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 8 }); await page.mouse.up();
  const v = await page.evaluate(() => ["re", "im", "bre", "bim"].map((key) => Number(document.querySelector(`[data-${key}]`)?.value)));
  ensure(Math.abs(v[0] - v[2]) < 1e-9 && Math.abs(v[1] + v[3]) < 1e-9, "§8: conjugate mirroring failed");
}

async function checkMultivariateLayout(page, viewport) {
  // phones show the layer module on its own tab (mobile-lab.js): open it before measuring
  const layerTab = page.locator("#multivariate-polynomials-interactive .la-tabs > button", { hasText: "按次数分层" });
  if (await layerTab.count()) await layerTab.click();
  const result = await page.evaluate(() => {
    const primary = document.querySelector("#multivariate-polynomials-interactive .ch1-multivariate-primary");
    const stage = primary?.querySelector(".ch1-multivariate-stage");
    const inspector = primary?.querySelector(".ch1-multivariate-inspector");
    const support = document.querySelector("#multivariate-polynomials-interactive [data-support-module]");
    const p = primary?.getBoundingClientRect();
    const s = stage?.getBoundingClientRect();
    const i = inspector?.getBoundingClientRect();
    const m = support?.getBoundingClientRect();
    return {
      primary: Boolean(primary),
      stage: Boolean(stage),
      inspector: Boolean(inspector),
      support: Boolean(support),
      sameRow: s && i ? Math.abs(s.top - i.top) <= 3 : false,
      heightDiff: s && i ? Math.abs(s.height - i.height) : 999,
      supportBelow: p && m ? m.top >= p.bottom - 2 : false,
      legacyGrid: Boolean(document.querySelector("#multivariate-polynomials-interactive .ch1-lab-grid")),
    };
  });
  ensure(result.primary && result.stage && result.inspector && result.support, "§10: rebuilt workspace is incomplete");
  ensure(!result.legacyGrid, "§10: legacy two-column lab grid still mounted");
  ensure(result.supportBelow, "§10: explanation modules still compete beside the main graph");
  if (viewport.width > 1040) {
    ensure(result.sameRow && result.heightDiff <= 4, `§10 desktop: main graph and inspector are unbalanced (${result.heightDiff}px)`);
  } else {
    ensure(!result.sameRow, "§10 tablet/mobile: graph and inspector should stack instead of squeezing");
  }
  if (await layerTab.count()) await page.locator("#multivariate-polynomials-interactive .la-tabs > button").first().click();
}

async function operate(page, section, viewport, theme) {
  const detail = (viewport.name === "desktop" && theme === "light") || (viewport.name === "mobile" && theme === "dark");
  if (section === "univariate-polynomials") {
    ensure(!(await page.locator("#univariate-polynomials-interactive .ch1-more-ops").evaluate((d) => d.open)), "§2: the operations workbench should start folded");
    await page.locator("#univariate-polynomials-interactive .ch1-more-ops > summary").click();
    const initialRows = await page.locator("[data-contributions] tr td:not([colspan])").count();
    ensure(initialRows > 0, "§2: contribution table is empty on load (multiplication should be the default view)");
    await clickIf(page, '[data-mode="mul"]'); if (await page.locator("[data-k]").count()) await page.locator("[data-k]").fill("4");
    await clickIf(page, '[data-preset="fraction"]'); await clickIf(page, '[data-mode="mul"]');
  } else if (section === "polynomial-divisibility") {
    await checkDivisionSummary(page, viewport);
    ensure(await page.locator("#polynomial-divisibility-interactive [data-next]").isDisabled(), "§3: stepping must wait for a prediction");
    ensure(await page.locator("#polynomial-divisibility-interactive .ch1-live-conclusion").isHidden(), "§3: conclusion shown before predicting");
    await page.locator('[data-division-gate] [data-ok="true"]').click();
    ensure((await page.locator("#polynomial-divisibility-interactive .ch1-stairs-bar").count()) === 1, "§3: staircase should start with f only");
    await division(page, viewport.name === "desktop" && theme === "light");
  } else if (section === "gcd-polynomials") {
    ensure(!(await page.locator("[data-gcd] .katex").count()), "§4: gcd shown before the last step");
    ensure((await page.locator("#gcd-polynomials-interactive [data-ledger] > div").count()) === 1, "§4: future ledger rows shown");
    await page.locator('[data-gcd-gate] [data-ok="true"]').click();
    const next = page.locator("[data-next]"); for (let i = 0; i < 8 && !(await next.isDisabled()); i += 1) await next.click();
    ensure(await page.locator("#gcd-polynomials-interactive .ch3l-predict.is-done").count(), "§4: the last step did not reveal the prediction");
    ensure((await page.locator("#gcd-polynomials-interactive .ch1-stairs-glow").count()) === 1, "§4: last nonzero remainder not marked");
    ensure((await page.locator("[data-verify] .tex-inline").count()) === 1, "§4: Bezout identity is fragmented");
  } else if (section === "multiple-factors") {
    if (detail) await page.locator("#multiple-factors-interactive .ch1-lab").screenshot({ path: path.join(outputDir, `${viewport.name}-${theme}-multiple-factors-formulas.png`) });
    ensure(await page.locator('[data-mode="merge"].is-active').count(), "§6: root-merge mode is not the default");
    ensure(await page.locator("[data-merge-exact]").isDisabled(), "§6: merge must wait for a prediction");
    ensure(await page.locator("#multiple-factors-interactive .ch1-live-conclusion").isHidden(), "§6: conclusion shown before predicting");
    await page.locator('[data-merge-gate] [data-ok="true"]').click();
    ensure(await page.locator("#multiple-factors-interactive .ch1-live-conclusion").isHidden(), "§6: conclusion shown before acting");
    await clickIf(page, "[data-merge-exact]");
    ensure(await page.locator("#multiple-factors-interactive .ch3l-predict.is-done").count(), "§6: merge did not reveal the prediction");
    ensure(await page.locator("#multiple-factors-interactive .ch1-live-conclusion").isVisible(), "§6: conclusion missing after merge");
    ensure((await page.locator("[data-gcd] .katex").count()) === 1, "§6: gcd(f,f′) not shown after merge");
    ensure(/二重根/.test((await page.locator("[data-status]").textContent()) || ""), "§6: exact merge did not produce a double root");
    await clickIf(page, '[data-preset-m="3"]');
    await page.locator("[data-a]").fill("-1");
    ensure(/4\s重根/.test((await page.locator("[data-status]").textContent()) || ""), "§6: a=−1 must merge with the factor x+1 into a 4-fold root");
  } else if (section === "polynomial-functions") {
    if (detail) await page.locator("#polynomial-functions-interactive .ch1-lab").screenshot({ path: path.join(outputDir, `${viewport.name}-${theme}-horner.png`) });
    await clickIf(page, '[data-mode="roots"]'); await clickIf(page, '[data-mode="interp"]');
  } else if (section === "complex-real-factorization") {
    ensure((await page.locator("[data-beta]").textContent())?.includes("猜过之后"), "§8: second root shown before predicting");
    ensure(await page.locator("#complex-real-factorization-interactive .ch1-live-conclusion").isHidden(), "§8: conclusion shown before predicting");
    await page.locator('[data-conj-gate] [data-ok="true"]').click();
    ensure(!(await page.locator("#complex-real-factorization-interactive .ch3l-predict.is-done").count()), "§8: revealed before acting");
    await page.locator("[data-bre]").fill("1"); await page.locator("[data-bim]").fill("-1.5");
    ensure(await page.locator("#complex-real-factorization-interactive .ch3l-predict.is-done").count(), "§8: β = ᾱ did not reveal the prediction");
    ensure(await page.locator("#complex-real-factorization-interactive .ch1-live-conclusion").isVisible(), "§8: conclusion missing after acting");
    await clickIf(page, '[data-mode="R"]'); await page.waitForTimeout(700);
    if (detail) await dragConjugate(page); await clickIf(page, '[data-mode="C"]');
    // the roots move in quarters: Re(α) = 2 differs from wherever the drag left α
    if (await page.locator("[data-re]").count()) await page.locator("[data-re]").fill("2");
    ensure(/虚部/.test((await page.locator("[data-real-status]").textContent()) || ""), "§8: unlocked coefficient explanation missing");
  } else if (section === "multivariate-polynomials") {
    await checkMultivariateLayout(page, viewport);
    if (detail) await page.locator("#multivariate-polynomials-interactive .ch1-lab").screenshot({ path: path.join(outputDir, `${viewport.name}-${theme}-multivariate-support.png`) });
    ensure(await page.locator('[data-lattice-mode="multiply"]').isDisabled(), "§10: multiplication must wait for a prediction");
    await page.locator('[data-lattice-gate] [data-ok="true"]').click();
    await clickIf(page, '[data-lattice-mode="multiply"]');
    ensure(await page.locator("#multivariate-polynomials-interactive .ch3l-predict.is-done").count(), "§10: multiplication did not reveal the prediction");
    await clickIf(page, `[data-first='{"i":1,"j":2}']`);
    await clickIf(page, `[data-second='{"i":0,"j":1}']`);
    ensure(!(await page.locator("[data-multiply-module]").getAttribute("hidden")), "§10: multiply module did not open");
  }
  await page.waitForTimeout(100);
}

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const consoleErrors = [], pageErrors = [], failed = [];
  page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("response", (response) => { if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`); });

  for (const theme of themes) {
    for (const section of sections) {
      consoleErrors.length = pageErrors.length = failed.length = 0;
      await page.goto(`${baseUrl}/learn.html?lang=zh#ch1/${section}`, { waitUntil: "networkidle" });
      await page.locator(`#${section}-formal`).waitFor({ state: "visible" });
      if ((theme === "dark") !== Boolean(await page.locator("body.dark").count())) await page.locator("#themeToggle").click();
      const formal = await page.evaluate((id) => {
        const node = document.querySelector(`#${CSS.escape(id)}-formal`);
        const equation = node?.querySelector(".ch1-formal-equation");
        return {
          heroBox: Boolean(node?.querySelector(".operation-map, .lesson-meta-list, .lesson-card-grid")),
          equation: Boolean(equation?.querySelector(".katex")),
          equationFits: equation ? equation.scrollWidth - equation.clientWidth <= 2 || ["auto", "scroll"].includes(getComputedStyle(equation).overflowX) : false,
          definitions: node?.querySelectorAll(".definition-row").length ?? 99,
          katexErrors: document.querySelectorAll("#mainContent .katex-error").length,
        };
      }, section);
      ensure(!formal.heroBox, `${section}: formal section still renders the boxed map or card grid`);
      ensure(formal.equation && formal.equationFits, `${section}: display equation missing or clipped`);
      ensure(formal.definitions <= 3, `${section}: more than three definitions`);
      ensure(formal.katexErrors === 0, `${section}: KaTeX errors on page`);
      if (textOnly.has(section)) {
        const leftover = await page.locator(`#${section}-interactive`).count();
        ensure(leftover === 0, `${section}: interactive band should be removed`);
        const docOverflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        ensure(docOverflow <= 2, `${viewport.name}/${theme}/${section}: horizontal overflow`);
        ensure(!consoleErrors.length && !pageErrors.length && !failed.length, `${viewport.name}/${theme}/${section}: browser errors ${[...consoleErrors, ...pageErrors, ...failed].join(" | ")}`);
        report.push({ viewport: viewport.name, theme, section, textOnly: true, documentOverflow: docOverflow });
        continue;
      }
      const lab = page.locator(`#${section}-interactive .ch1-lab`);
      await lab.waitFor({ state: "visible" });
      await checkMath(page, section); await checkVisibleText(page, section); await operate(page, section, viewport, theme); await checkMath(page, section); await checkVisibleText(page, section);
      const layout = await page.evaluate((id) => {
        const node = document.querySelector(`#${CSS.escape(id)}-interactive .ch1-lab`);
        return {
          documentOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          labOverflow: node ? node.scrollWidth - node.clientWidth : 999,
          task: Boolean(node?.querySelector(".ch1-lab-head .ch1-lab-task")?.textContent.trim()),
          boilerplate: Boolean(node?.querySelector(".ch1-learning-guide, .ch1-control-module")) || /本实验要回答|选择实验情境|把现象说成一句数学结论/.test(node?.textContent || ""),
          conclusion: Boolean(node?.querySelector(".ch1-live-conclusion")?.textContent.trim()),
          placeholder: /开发中|占位/.test(node?.textContent || ""),
        };
      }, section);
      ensure(layout.documentOverflow <= 2 && layout.labOverflow <= 2, `${viewport.name}/${theme}/${section}: horizontal overflow`);
      ensure(layout.task && layout.conclusion && !layout.boilerplate && !layout.placeholder, `${viewport.name}/${theme}/${section}: lab task/conclusion structure failed`);
      ensure(!consoleErrors.length && !pageErrors.length && !failed.length, `${viewport.name}/${theme}/${section}: browser errors ${[...consoleErrors, ...pageErrors, ...failed].join(" | ")}`);
      if ((viewport.name === "desktop" && theme === "light") || (viewport.name === "mobile" && theme === "dark")) {
        await lab.screenshot({ path: path.join(outputDir, `${viewport.name}-${theme}-${section}.png`) });
      }
      report.push({ viewport: viewport.name, theme, section, ...layout });
    }
  }
  await context.close();
}

const regression = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await regression.goto(`${baseUrl}/learn.html?lang=zh#ch4/matrix-language`, { waitUntil: "networkidle" });
ensure(await regression.locator("#matrix-language-formal").count(), "Chapter 4 regression failed");
await regression.screenshot({ path: path.join(outputDir, "regression-ch4-matrix-language.png"), fullPage: true });
await regression.close();
await fs.writeFile(path.join(outputDir, "report.json"), JSON.stringify(report, null, 2));
await browser.close();
console.log(`Chapter 1 browser audit passed: ${report.length} states.`);
