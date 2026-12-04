/* Chapter 1 §3 lab: polynomial long division, animated step by step, and where it stops. */
(() => {
  "use strict";

  const L = (zh, en) => window.LAI18n?.english ? en : zh;
  const M = () => window.Ch1Math;
  const U = () => window.Ch1UI;
  const tex = (value) => U().tex(String(value));
  const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
  const ease = (value) => {
    const t = clamp(value);
    return t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
  };
  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const superscripts = ["", "", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
  const svgEscape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
  })[char]);

  function setActive(root, selector, selected) {
    root.querySelectorAll(selector).forEach((button) => {
      const active = button === selected;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function coefficient(poly, degree) {
    return poly[degree] || M().R(0);
  }

  function variable(degree) {
    if (degree === 0) return "";
    if (degree === 1) return "x";
    return `x${superscripts[degree] || `^${degree}`}`;
  }

  function term(poly, degree) {
    if (M().isZeroPoly(poly) || degree > M().deg(poly)) return "";
    const value = coefficient(poly, degree);
    if (M().rIsZero(value)) return "";
    const raw = M().formatR(value);
    const negative = raw.startsWith("-");
    const absolute = negative ? raw.slice(1) : raw;
    const body = degree > 0 && absolute === "1" ? variable(degree) : `${absolute}${variable(degree)}`;
    const first = degree === M().deg(poly);
    if (first) return `${negative ? "−" : ""}${body}`;
    return `${negative ? "− " : "+ "}${body}`;
  }

  function polynomial(poly) {
    if (M().isZeroPoly(poly)) return "0";
    const parts = [];
    for (let degree = M().deg(poly); degree >= 0; degree -= 1) {
      const text = term(poly, degree);
      if (text) parts.push(text);
    }
    return parts.join(" ") || "0";
  }

  /*
   * In the SVG a coefficient p/q is a small stacked fraction (“1/2x” reads as 1/(2x)).
   * A term with a fraction becomes tspans: segments (sign, variable) and data-num/data-den
   * pairs; layoutFractions() measures them and places them, and draws the bar.
   */
  const SVG_NS = "http://www.w3.org/2000/svg";

  function termPieces(poly, degree, first) {
    const value = coefficient(poly, degree);
    if (M().rIsZero(value)) return null;
    const negative = value.n < 0;
    const n = Math.abs(value.n);
    const sign = negative ? "−" : first ? "" : "+";
    const pieces = [];
    if (sign) pieces.push({ text: sign, gap: first ? 0.04 : 0.3 });
    if (value.d !== 1) pieces.push({ num: String(n), den: String(value.d) });
    else if (degree === 0 || n !== 1) pieces.push({ text: String(n) });
    if (degree > 0) pieces.push({ text: variable(degree) });
    return pieces;
  }

  // markup for the inside of a <text>; `fraction` tells whether it needs layoutFractions()
  function svgPieces(pieces) {
    const fraction = pieces.some((piece) => piece.den);
    if (!fraction) {
      return { fraction, markup: svgEscape(pieces.map((piece) => `${piece.text}${piece.gap > 0.1 ? " " : ""}`).join("")) };
    }
    const markup = pieces.map((piece) => (piece.den
      ? `<tspan class="ch1-ld-frac" data-num>${piece.num}</tspan><tspan class="ch1-ld-frac" data-den data-gap="${piece.gap || 0}">${piece.den}</tspan>`
      : `<tspan data-gap="${piece.gap || 0}">${svgEscape(piece.text)}</tspan>`)).join("");
    return { fraction, markup };
  }

  // a whole polynomial (divisor, product label) as the inside of one <text>
  function svgPolynomial(poly, suffix = "") {
    if (M().isZeroPoly(poly)) return svgPieces([{ text: `0${suffix}` }]);
    const pieces = [];
    for (let degree = M().deg(poly); degree >= 0; degree -= 1) {
      const term = termPieces(poly, degree, pieces.length === 0);
      if (!term) continue;
      if (pieces.length) pieces.at(-1).gap = Math.max(pieces.at(-1).gap || 0, 0.3);
      pieces.push(...term);
    }
    if (suffix) {
      pieces.at(-1).gap = Math.max(pieces.at(-1).gap || 0, 0.25);
      pieces.push({ text: suffix });
    }
    return svgPieces(pieces);
  }

  function svgText(attrs, content, anchorEnd = false) {
    if (!content.fraction) return `<text ${attrs}${anchorEnd ? ' text-anchor="end"' : ""}>${content.markup}</text>`;
    // every piece gets its own x, so the anchor is applied by the layout, not by the browser
    return `<text ${attrs} data-frac${anchorEnd ? ' data-anchor="end"' : ""}>${content.markup}</text>`;
  }

  function layoutFractions(svg) {
    if (!svg?.isConnected) return;
    svg.querySelectorAll(".ch1-ld-frac-bar").forEach((bar) => bar.remove());
    svg.querySelectorAll("text[data-frac]").forEach((text) => {
      const size = parseFloat(getComputedStyle(text).fontSize) || 25;
      const y = Number(text.getAttribute("y"));
      const kids = [...text.children];
      const items = [];
      for (let i = 0; i < kids.length; i += 1) {
        const node = kids[i];
        if (node.hasAttribute("data-num")) {
          const den = kids[i + 1];
          i += 1;
          const wn = node.getComputedTextLength();
          const wd = den.getComputedTextLength();
          items.push({ num: node, den, wn, wd, inner: Math.max(wn, wd), w: Math.max(wn, wd) + (0.2 + Number(den.dataset.gap || 0)) * size });
        } else {
          items.push({ seg: node, w: node.getComputedTextLength() + Number(node.dataset.gap || 0) * size });
        }
      }
      const total = items.reduce((sum, item) => sum + item.w, 0);
      let x = Number(text.getAttribute("x")) - (text.dataset.anchor === "end" ? total : 0);
      items.forEach((item) => {
        if (item.seg) {
          item.seg.setAttribute("x", x.toFixed(2));
          item.seg.setAttribute("y", y);
        } else {
          const left = x + 0.1 * size;
          item.num.setAttribute("x", (left + (item.inner - item.wn) / 2).toFixed(2));
          item.num.setAttribute("y", (y - 0.4 * size).toFixed(2));
          item.den.setAttribute("x", (left + (item.inner - item.wd) / 2).toFixed(2));
          item.den.setAttribute("y", (y + 0.26 * size).toFixed(2));
          // the bar is a filled path with the text's classes, so it has the same fill in both themes
          const bar = document.createElementNS(SVG_NS, "path");
          const bx = (left - 0.03 * size).toFixed(2);
          const bw = (item.inner + 0.06 * size).toFixed(2);
          const bh = Math.max(1.2, 0.055 * size).toFixed(2);
          bar.setAttribute("class", `${text.getAttribute("class")} ch1-ld-frac-bar`);
          bar.setAttribute("d", `M${bx} ${(y - 0.3 * size).toFixed(2)}h${bw}v${bh}h-${bw}z`);
          text.after(bar);
        }
        x += item.w;
      });
    });
  }

  function termRow(poly, maxDegree, y, config) {
    if (M().isZeroPoly(poly)) {
      const x = config.x0 + maxDegree * config.columnWidth;
      return `<text class="ch1-ld-term${config.newDegree === 0 ? " is-new-quotient" : ""}" x="${x}" y="${y}"${config.newDegree === 0 ? " data-new-quotient" : ""}>0</text>`;
    }
    const output = [];
    const top = M().deg(poly);
    for (let degree = maxDegree; degree >= 0; degree -= 1) {
      const pieces = degree > top ? null : termPieces(poly, degree, degree === top);
      if (!pieces) continue;
      const x = config.x0 + (maxDegree - degree) * config.columnWidth;
      const isFocus = degree === config.focusDegree;
      const isNew = degree === config.newDegree;
      const classes = ["ch1-ld-term", isFocus ? "is-focus" : "", isNew ? "is-new-quotient" : ""].filter(Boolean).join(" ");
      const text = svgText(`class="${classes}" x="${x}" y="${y}"`, svgPieces(pieces));
      // the new quotient term fades in as a group, so a fraction bar moves with it
      output.push(isNew ? `<g data-new-quotient>${text}</g>` : text);
    }
    return output.join("");
  }

  function mount(root) {
    const presets = {
      default: { f: M().poly([-1, 0, 0, 0, 1]), g: M().poly([1, 1, 1]), name: "x^4-1\\div(x^2+x+1)", math: true },
      divides: { f: M().poly([-1, 0, 0, 1]), g: M().poly([-1, 1]), name: "x^3-1\\div(x-1)", math: true },
      fraction: { f: M().poly(["1/2", "-1/2", 0, 1]), g: M().poly(["1/2", 1]), name: L("分数系数示例", "Fractional coefficients") },
    };
    // a preset name is a formula (rendered by KaTeX) or plain words
    const nameHtml = (example) => (example.math ? tex(example.name) : svgEscape(example.name));
    const state = {
      example: presets.default,
      steps: [],
      index: 0,
      animation: null,
      raf: 0,
      timer: 0,
      playing: false,
    };

    const svgNode = () => root.querySelector("[data-division-svg]");
    let gate = null;

    // f, then one bar per remainder reached; the dashed level is deg g, where the division stops
    function stairs(index, example = state.example, steps = state.steps) {
      const bars = [{ label: "f", deg: M().deg(example.f), role: "f" }];
      let k = 0;
      steps.forEach((entry, stepIndex) => {
        if (entry.kind !== "eliminate" || stepIndex > index) return;
        k += 1;
        bars.push({ label: `r${window.Ch1Stairs.sub(k)}`, deg: M().isZeroPoly(entry.r) ? null : M().deg(entry.r), role: "r" });
      });
      const done = steps[index]?.kind === "done";
      const last = bars.at(-1);
      const degG = M().deg(example.g);
      return window.Ch1Stairs.degreeStairs(bars, {
        maxDeg: M().deg(example.f),
        line: { deg: degG, label: `deg g = ${degG}` },
        highlight: done ? bars.length - 1 : -1,
        highlightLabel: done ? (last.deg == null ? L("r = 0，停止", "r = 0: stop") : (window.LAI18n?.english ? `${last.deg} < ${degG}: stop` : `${last.deg} < ${degG}，停止`)) : "",
      });
    }
    /*
     * Once a division is finished, the opposite case is drawn beside it: a run that stops at the
     * zero polynomial (g | f) next to one that stops at a remainder of degree < deg g.
     */
    function stairsPair(index, divides) {
      const mine = stairs(index);
      const other = divides ? presets.default : presets.divides;
      const otherSteps = M().divisionSteps(other.f, other.g);
      const caption = (d, example) => `<figcaption><b>${d ? L("整除", "Exact division") : L("不整除", "Non-exact division")}</b> ${nameHtml(example)}</figcaption>`;
      const otherDivides = M().isZeroPoly(otherSteps.at(-1).r);
      return `<div class="ch1-stairs-pair"><figure>${caption(divides, state.example)}${mine}</figure><figure class="is-compare">${caption(otherDivides, other)}${stairs(otherSteps.length - 1, other, otherSteps)}</figure></div>`;
    }
    const eliminations = () => state.steps
      .map((step, index) => ({ step, index }))
      .filter(({ step }) => step.kind === "eliminate");

    function scene(index, animatedIndex = null) {
      const maxDegree = Math.max(1, M().deg(state.example.f));
      const columnWidth = 112;
      const x0 = 224;
      const width = x0 + (maxDegree + 1) * columnWidth + 34;
      const visible = eliminations().filter((entry) => entry.index <= index);
      const height = Math.max(320, 206 + visible.length * 124 + 58);
      const active = animatedIndex == null ? null : state.steps[animatedIndex];
      const activeDegree = active?.kind === "eliminate" ? M().deg(active.before) : null;
      const newQuotientDegree = active?.kind === "eliminate" ? M().deg(active.term) : null;
      const quotient = state.steps[index]?.q || M().zeroPoly();
      const rows = [];

      visible.forEach(({ step, index: stepIndex }, rowIndex) => {
        const productY = 207 + rowIndex * 124;
        const lineY = productY + 22;
        const remainderY = productY + 67;
        const isNew = stepIndex === animatedIndex;
        const lineStart = x0 + (maxDegree - M().deg(step.before)) * columnWidth - 10;
        // the new product slides in from just above its row, clear of the remainder above it
        rows.push(`<g${isNew ? ' data-new-product opacity="0" transform="translate(0,-18)"' : ""}>`);
        rows.push(svgText(`class="ch1-ld-product-label" x="22" y="${productY}"`, svgPolynomial(step.term, "· g(x)")));
        rows.push(`<text class="ch1-ld-minus" x="195" y="${productY}">−</text>`);
        rows.push(termRow(step.product, maxDegree, productY, { x0, columnWidth, focusDegree: isNew ? activeDegree : null }));
        rows.push("</g>");
        rows.push(`<path class="ch1-ld-subtract-line" d="M${lineStart} ${lineY} H${width - 34}" pathLength="1"${isNew ? ' data-new-line stroke-dasharray="1" stroke-dashoffset="1"' : ""}></path>`);
        rows.push(`<g${isNew ? ' data-new-remainder opacity="0" transform="translate(0,-22)"' : ""}>`);
        rows.push(termRow(step.r, maxDegree, remainderY, { x0, columnWidth }));
        rows.push("</g>");
      });

      // stacked fractions are no wider than whole numbers, so the glyphs keep their size on phones
      return `<svg data-division-svg data-animation-progress="0" viewBox="0 0 ${width} ${height}" role="img" aria-label="${L("标准多项式长除法", "Polynomial long division")}">
        <text class="ch1-ld-label" x="174" y="57" text-anchor="end">${L("商", "Quotient")}</text>
        ${state.steps[index]?.kind === "start" ? "" : termRow(quotient, maxDegree, 59, { x0, columnWidth, newDegree: newQuotientDegree })}
        <path class="ch1-ld-bracket" d="M188 91 H${width - 34} M188 91 V154"></path>
        <text class="ch1-ld-label is-role" x="174" y="113" text-anchor="end">${L("除式", "Divisor")}</text>
        <text class="ch1-ld-label is-role" x="${x0 - 10}" y="113">${L("被除式", "Dividend")}</text>
        ${svgText('class="ch1-ld-divisor-text" x="174" y="141"', svgPolynomial(state.example.g), true)}
        ${termRow(state.example.f, maxDegree, 141, { x0, columnWidth, focusDegree: activeDegree })}
        ${rows.join("")}
      </svg>`;
    }

    function updateText(index) {
      const step = state.steps[index];
      const done = step.kind === "done";
      const divides = done && M().isZeroPoly(step.r);
      root.querySelector("[data-title]").innerHTML = nameHtml(state.example);
      root.querySelector("[data-step]").textContent = `${index + 1}/${state.steps.length}`;
      root.querySelector("[data-f]").innerHTML = tex(M().formatPolyTex(state.example.f));
      root.querySelector("[data-g]").innerHTML = tex(M().formatPolyTex(state.example.g));
      root.querySelector("[data-q]").innerHTML = tex(M().formatPolyTex(step.q));
      root.querySelector("[data-r]").innerHTML = tex(M().formatPolyTex(step.r));
      root.querySelector("[data-invariant]").innerHTML = tex(`${M().formatPolyTex(state.example.f)}=(${M().formatPolyTex(step.q)})(${M().formatPolyTex(state.example.g)})+(${M().formatPolyTex(step.r)})`);
      const status = root.querySelector("[data-status]");
      status.className = `ch1-status ${done ? (divides ? "is-ok" : "is-bad") : "is-warn"}`;
      status.textContent = done ? (divides ? L("余式为 0，整除成立", "Zero remainder: exact division") : L("余式非零，不整除", "Nonzero remainder: division is not exact")) : L("长除法进行中", "Division in progress");
      if (step.kind === "start") {
        root.querySelector("[data-focus]").textContent = L("先比较被除式和除式的最高次项。", "First, compare the leading terms of the dividend and divisor.");
        const lead = M().deg(state.example.f) - M().deg(state.example.g);
        root.querySelector("[data-note]").innerHTML = (window.LAI18n?.english ? `Use ${tex(M().formatPolyTex(eliminations()[0].step.term))} as the first quotient term to cancel the leading term.` : `用 ${tex(lead > 1 ? `x^{${lead}}` : "x")} 消去当前最高次项。`);
      } else if (step.kind === "eliminate") {
        root.querySelector("[data-focus]").innerHTML = (window.LAI18n?.english ? `Add ${tex(M().formatPolyTex(step.term))} to the quotient. Multiply by the divisor and align like powers.` : `商中加入 ${tex(M().formatPolyTex(step.term))}，乘回除式并在同次项下方对齐。`);
        root.querySelector("[data-note]").innerHTML = M().isZeroPoly(step.r) ? L("相减后余式归零。", "Subtracting leaves zero remainder.") : (window.LAI18n?.english ? `Subtract to obtain ${tex(M().formatPolyTex(step.r))}, now of degree ${M().deg(step.r)}.` : `相减后得到 ${tex(M().formatPolyTex(step.r))}，余式次数降为 ${M().deg(step.r)}。`);
      } else {
        root.querySelector("[data-focus]").textContent = divides ? L("余式归零，除法结束。", "The remainder is zero. Stop.") : L("余式次数已经低于除式次数，除法结束。", "The remainder has smaller degree than the divisor. Stop.");
        root.querySelector("[data-note]").innerHTML = divides ? (window.LAI18n?.english ? `Thus ${tex("f(x)=q(x)g(x)")}.` : `因此 ${tex("f(x)=q(x)g(x)")}。`) : (window.LAI18n?.english ? `At the last step, ${tex(`\\deg r=${M().deg(step.r)}<\\deg g=${M().deg(state.example.g)}`)}.` : `最终 ${tex(`\\deg r=${M().deg(step.r)}<\\deg g=${M().deg(state.example.g)}`)}。`);
      }
      root.querySelector("[data-stairs]").innerHTML = done ? stairsPair(index, divides) : stairs(index);
      root.querySelector("[data-stairs-note]").innerHTML = done
        ? (divides ? (window.LAI18n?.english ? `The remainder is zero, so ${tex("g")} divides ${tex("f")}.` : `余式降成 0 多项式，${tex("g")} 整除 ${tex("f")}。`) : (window.LAI18n?.english ? `The remainder has degree ${M().deg(step.r)}, below ${tex(`\\deg g=${M().deg(state.example.g)}`)}. There is no further polynomial quotient term.` : `余式次数降到 ${M().deg(step.r)}，低于 ${tex(`\\deg g=${M().deg(state.example.g)}`)}，不能再用 ${tex("g")} 的首项去除了。`))
        : L("每一步消去当前最高次项，余式次数严格下降。", "Each step cancels the leading term, leaving zero or a remainder of smaller degree.");
      if (done) gate?.acted();
      root.querySelector("[data-progress]").innerHTML = state.steps.map((_, stepIndex) => `<span class="${stepIndex < index ? "is-done" : stepIndex === index ? "is-current" : ""}" aria-label="${L(`第 ${stepIndex + 1} 步`, `Step ${stepIndex + 1}`)}"></span>`).join("");
    }

    function updateButtons() {
      const busy = Boolean(state.animation);
      root.querySelector("[data-prev]").disabled = busy || state.index === 0;
      root.querySelector("[data-next]").disabled = busy || state.index === state.steps.length - 1;
      root.querySelector("[data-reset]").disabled = busy || state.index === 0;
      root.querySelector("[data-play]").textContent = state.playing ? L("暂停", "Pause") : L("自动播放", "Play");
      // stepping waits for a prediction; the gate itself unlocks the primary button
      if (gate && !gate.picked) root.querySelector("[data-play]").disabled = true;
      else if (!busy) root.querySelector("[data-play]").disabled = false;
      gate?.relock?.();
    }

    function render() {
      svgNode().outerHTML = scene(state.index);
      layoutFractions(svgNode());
      updateText(state.index);
      updateButtons();
    }

    function stop() {
      state.playing = false;
      clearTimeout(state.timer);
      state.timer = 0;
      updateButtons();
    }

    function go(targetIndex, after) {
      if (state.animation || targetIndex === state.index) return;
      const target = state.steps[targetIndex];
      if (target.kind !== "eliminate" || reducedMotion()) {
        state.index = targetIndex;
        render();
        after?.();
        return;
      }
      svgNode().outerHTML = scene(targetIndex, targetIndex);
      layoutFractions(svgNode());
      updateText(targetIndex);
      state.animation = { targetIndex };
      updateButtons();
      const live = svgNode();
      const quotient = live.querySelector("[data-new-quotient]");
      const product = live.querySelector("[data-new-product]");
      const line = live.querySelector("[data-new-line]");
      const remainder = live.querySelector("[data-new-remainder]");
      const started = performance.now();
      const duration = 1150;
      const frame = (now) => {
        const progress = clamp((now - started) / duration);
        live.dataset.animationProgress = progress.toFixed(3);
        const q = ease(progress / 0.22);
        if (quotient) {
          quotient.setAttribute("opacity", String(q));
          quotient.setAttribute("transform", `translate(0,${-16 * (1 - q)})`);
        }
        const p = ease(progress / 0.48);
        if (product) {
          product.setAttribute("opacity", String(p));
          product.setAttribute("transform", `translate(0,${-18 * (1 - p)})`);
        }
        const l = ease((progress - 0.37) / 0.22);
        if (line) line.setAttribute("stroke-dashoffset", String(1 - l));
        const r = ease((progress - 0.57) / 0.43);
        if (remainder) {
          remainder.setAttribute("opacity", String(r));
          remainder.setAttribute("transform", `translate(0,${-22 * (1 - r)})`);
        }
        if (progress < 1) {
          state.raf = requestAnimationFrame(frame);
          return;
        }
        state.animation = null;
        state.raf = 0;
        state.index = targetIndex;
        render();
        after?.();
      };
      state.raf = requestAnimationFrame(frame);
    }

    function auto() {
      if (!state.playing) return;
      if (state.index >= state.steps.length - 1) {
        stop();
        return;
      }
      state.timer = setTimeout(() => go(state.index + 1, auto), 260);
    }

    function choose(key, button) {
      stop();
      cancelAnimationFrame(state.raf);
      state.animation = null;
      state.raf = 0;
      state.example = presets[key];
      state.steps = M().divisionSteps(state.example.f, state.example.g);
      state.index = 0;
      setActive(root, "[data-preset]", button);
      render();
    }

    root.querySelector("[data-prev]").addEventListener("click", () => {
      stop();
      state.index = Math.max(0, state.index - 1);
      render();
    });
    root.querySelector("[data-next]").addEventListener("click", () => {
      stop();
      go(Math.min(state.steps.length - 1, state.index + 1));
    });
    root.querySelector("[data-reset]").addEventListener("click", () => {
      stop();
      state.index = 0;
      render();
    });
    root.querySelector("[data-play]").addEventListener("click", () => {
      if (state.playing) {
        stop();
        return;
      }
      if (state.index >= state.steps.length - 1) state.index = 0;
      state.playing = true;
      render();
      auto();
    });
    root.querySelectorAll("[data-preset]").forEach((button) => button.addEventListener("click", () => choose(button.dataset.preset, button)));
    window.ch1UseCleanup?.(() => {
      stop();
      cancelAnimationFrame(state.raf);
    });
    document.fonts?.ready.then(() => layoutFractions(svgNode()));
    window.ch1Listen?.(window, "resize", () => layoutFractions(svgNode()), { passive: true });
    gate = window.LAPredictGate?.mount(root.querySelector("[data-division-gate]"), {
      root,
      manual: true,
      // the shuffle key keeps the old file name so the options stay in the same order
      key: "visuals/ch1/repair-pass-v2.js#stop",
      question: (window.LAI18n?.english ? `Divide ${tex("f=x^4-1")} by ${tex("g=x^2+x+1")}. When should long division stop?` : `用 ${tex("g=x^2+x+1")} 去除 ${tex("f=x^4-1")}，每一步余式次数都下降。长除法做到什么时候停？`),
      options: [
        [(window.LAI18n?.english ? `When the remainder is zero or has degree less than ${tex("\\deg g=2")}` : `余式次数低于 ${tex("\\deg g=2")}，或余式为 0`), true, ""],
        [L("只有余式变成 0 才停", "Stop only when the remainder is zero"), false, (window.LAI18n?.english ? `Non-exact division ends with a nonzero remainder: here, ${tex("r=x-1")}.` : `不整除时余式永远不会是 0：这里停在 ${tex("r=x-1")}。`)],
        [L("余式变成常数时才停", "Stop only when the remainder is constant"), false, (window.LAI18n?.english ? `${tex("x-1")} already has degree 1, less than 2. There is no need to reach a constant remainder.` : `${tex("x-1")} 的次数是 1，已经低于 2，不必等到常数。`)],
        [(window.LAI18n?.english ? `After exactly ${tex("\\deg f=4")} steps` : `一共做 ${tex("\\deg f=4")} 步`), false, (window.LAI18n?.english ? `The quotient ${tex("x^2-x")} has only two terms. The algorithm stops after two subtractions.` : `商 ${tex("x^2-x")} 只有两项，消去两次就停了。`)],
      ],
      right: (window.LAI18n?.english ? `✓ Divide the leading terms of the remainder and ${tex("g")}. At termination, ${tex("f=qg+r")} with ${tex("r=0")} or ${tex("\\deg r<\\deg g")}.` : `✓ 每次用余式首项除以 ${tex("g")} 的首项；一旦 ${tex("\\deg r<\\deg g")}，就无法再除。停下时 ${tex("f=qg+r")}，且 ${tex("r=0")} 或 ${tex("\\deg r<\\deg g")}。`),
      onPick: () => updateButtons(),
    });
    choose("default", root.querySelector('[data-preset="default"]'));
  }

  function interactive(el, section) {
    el.innerHTML = `<h2>${L("交互实验", "Interactive Lab")}</h2>
      <div class="ch1-lab ch1-long-division-lab">
        <div class="ch1-lab-head">
          <h3>${L("长除法：余式次数降到哪里停", "Long Division: When to Stop")}</h3>
          <p>${section.interactive.description}</p>
        </div>
        <div data-division-gate></div>
        <div class="ch1-controls" role="group" aria-label="${L("长除法示例与播放控制", "Long-division presets and playback controls")}">
          <button type="button" data-preset="default" class="is-active" aria-pressed="true">${L("非整除", "Non-exact division")}</button>
          <button type="button" data-preset="divides" aria-pressed="false">${L("整除", "Exact division")}</button>
          <button type="button" data-preset="fraction" aria-pressed="false">${L("分数系数", "Fractional coefficients")}</button>
          <span class="ch1-control-separator"></span>
          <button type="button" data-prev>${L("上一步", "Previous")}</button>
          <button type="button" data-play>${L("自动播放", "Play")}</button>
          <button type="button" class="is-primary" data-next>${L("下一步", "Next")}</button>
          <button type="button" data-reset>${L("重置", "Reset")}</button>
        </div>
        <div class="ch1-ld-progress" data-progress aria-label="${L("长除法步骤进度", "Long-division progress")}"></div>
        <div class="ch1-long-division-layout">
          <section class="ch1-long-division-stage">
            <div class="ch1-long-division-scroll">
              <svg data-division-svg data-animation-progress="0" viewBox="0 0 900 320" role="img" aria-label="${L("标准多项式长除法", "Polynomial long division")}"></svg>
            </div>
            <p class="ch1-ld-caption">${L("商写在横线上方；乘回结果写在当前余式下方；同次项纵向对齐后相减。", "Write the quotient above the bar. Place each product below the current remainder, align like powers, and subtract.")}</p>
          </section>
          <aside class="ch1-ld-side">
            <div class="ch1-ld-summary">
              <div><span>${L("示例", "Example")}</span><strong data-title></strong></div>
              <div><span>${L("步骤", "Step")}</span><strong data-step></strong></div>
              <div><span>${tex("f(x)")}</span><strong data-f></strong></div>
              <div><span>${tex("g(x)")}</span><strong data-g></strong></div>
              <div><span>${tex("q(x)")}</span><strong data-q></strong></div>
              <div><span>${tex("r(x)")}</span><strong data-r></strong></div>
            </div>
            <section class="ch1-stairs-card">
              <h4>${L("余式次数", "Degree of the remainder")}</h4>
              <div class="ch1-stairs" data-stairs></div>
              <p class="ch1-stairs-note" data-stairs-note></p>
            </section>
            <div data-status class="ch1-status"></div>
            <div class="ch1-ld-focus"><span>${L("当前只看这一件事", "Focus for this step")}</span><strong data-focus></strong><p data-note></p></div>
            <div class="ch1-ld-invariant"><span>${L("全过程保持不变", "Invariant throughout")}</span><strong data-invariant></strong></div>
          </aside>
        </div>
      </div>`;
    mount(el);
  }

  defineLessonRenderer("ch1", "polynomial-divisibility", { interactive });
})();
