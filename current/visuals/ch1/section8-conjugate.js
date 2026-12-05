/* Chapter 1 §8 lab: where the second root must sit for a real quadratic (conjugate roots). */
(() => {
  "use strict";

  const L = (zh, en) => window.LAI18n?.english ? en : zh;
  const M = () => window.Ch1Math;
  const U = () => window.Ch1UI;
  const tex = (value) => U().tex(String(value));
  const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => {
    const x = clamp(t);
    return x < 0.5 ? 4 * x * x * x : 1 - ((-2 * x + 2) ** 3) / 2;
  };
  const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  function roundedRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  /*
   * Canvas text with ᾱ: the bundled fonts have no precomposed ᾱ and set a combining
   * macron off-centre, so the bar is drawn over a plain α. Honours textAlign; with
   * stroke = true it paints the paper halo first.
   */
  const BAR = /\u1FB1|\u03B1\u0304/g;
  function fillBarText(ctx, text, x, y, stroke = false) {
    if (!BAR.test(text)) { BAR.lastIndex = 0; if (stroke) ctx.strokeText(text, x, y); ctx.fillText(text, x, y); return; }
    BAR.lastIndex = 0;
    const plain = text.replace(BAR, "\u03B1");
    const marks = [];
    let offset = 0;
    text.replace(BAR, (m, i) => { marks.push(i - offset); offset += m.length - 1; return m; });
    const align = ctx.textAlign;
    const total = ctx.measureText(plain).width;
    const left = align === "right" || align === "end" ? x - total : align === "center" ? x - total / 2 : x;
    ctx.save();
    ctx.textAlign = "left";
    if (stroke) ctx.strokeText(plain, left, y);
    ctx.fillText(plain, left, y);
    const size = parseFloat((ctx.font.match(/(\d+(?:\.\d+)?)px/) || [0, 13])[1]);
    const top = ctx.textBaseline === "middle" ? y - size * 0.42 : ctx.textBaseline === "top" ? y + size * 0.08 : y - size * 0.92;
    marks.forEach((i) => {
      const a = left + ctx.measureText(plain.slice(0, i)).width;
      const w = ctx.measureText("\u03B1").width;
      ctx.beginPath(); ctx.moveTo(a + w * 0.12, top); ctx.lineTo(a + w * 0.88, top);
      ctx.lineWidth = Math.max(1, size / 13); ctx.strokeStyle = ctx.fillStyle; ctx.stroke();
    });
    ctx.restore();
  }

  function drawPill(ctx, x, y, width, height, text, palette, options = {}) {
    ctx.save();
    ctx.globalAlpha = options.alpha ?? 1;
    roundedRect(ctx, x, y, width, height, height / 2);
    ctx.fillStyle = options.fill || palette.surface;
    ctx.fill();
    ctx.strokeStyle = options.stroke || palette.line;
    ctx.lineWidth = options.lineWidth || 1;
    ctx.stroke();
    ctx.fillStyle = options.textColor || palette.text;
    ctx.font = `${options.weight || 650} ${options.fontSize || 13}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    fillBarText(ctx, text, x + width / 2, y + height / 2 + 0.5);
    ctx.restore();
  }

  function setButtonState(root, selector, active) {
    root.querySelectorAll(selector).forEach((button) => {
      const isActive = button === active;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function mountConjugateMotion(root) {
    // starts unlocked: the student predicts where the second root goes, then drags β there
    const state = {
      mode: "C",
      alpha: { re: 1, im: 1.5 },
      beta: { re: -1, im: 0.75 },
      dragging: null,
      tween: null,
      raf: 0,
      cam: null,
      locking: false,
    };
    const bounds = { xMin: -3, xMax: 3, yMin: -3, yMax: 3 };
    const canvas = root.querySelector("[data-complex-canvas]");

    /*
     * Roots at rest sit on a quarter grid (drag, sliders and presets all snap to it),
     * so every reading is an exact rational: α = 1 + 3/2 i, β = −1 + 3/4 i give
     * α + β = 9/4 i and αβ = −17/8 − 3/4 i. While a preset or the conjugate lock
     * animates, the readings already show the end values (state.tween holds them).
     */
    const GRID = 4;
    const snap = (value) => Math.round(value * GRID) / GRID;
    const toR = (value) => M().R(Math.round(value * GRID) + 0, GRID);
    const exact = (z) => ({ re: toR(z.re), im: toR(z.im) });
    const text = (r) => M().formatRText(r);
    const rtex = (r) => M().formatRTex(r);
    const shown = () => state.tween || state;
    let gate = null;
    // a+bi without a zero part, in TeX: 2i, \frac{3}{2}, 1-\frac{3}{2}i
    function complexTex(z) {
      if (M().rIsZero(z.im)) return rtex(z.re);
      const absIm = M().rAbs(z.im);
      const imPart = `${M().rEq(absIm, M().R(1)) ? "" : rtex(absIm)}i`;
      const sign = z.im.n < 0 ? "-" : "+";
      if (M().rIsZero(z.re)) return `${sign === "-" ? "-" : ""}${imPart}`;
      return `${rtex(z.re)}${sign}${imPart}`;
    }
    const isConjugate = () => Math.abs(state.beta.re - state.alpha.re) < 1e-9 && Math.abs(state.beta.im + state.alpha.im) < 1e-9;

    function exactConjugate() {
      return { re: state.alpha.re, im: -state.alpha.im };
    }

    function realQuadraticTex(sum, product) {
      const absSum = M().rAbs(sum);
      const linear = M().rIsZero(sum) ? "" : `${sum.n > 0 ? "-" : "+"}${M().rEq(absSum, M().R(1)) ? "" : rtex(absSum)}x`;
      const constant = M().rIsZero(product) ? "" : `${product.n < 0 ? "-" : "+"}${rtex(M().rAbs(product))}`;
      return `x^2${linear}${constant}`;
    }

    // exact sum and product of the two roots that are being shown
    function coefficients() {
      const { alpha, beta } = shown();
      const a = exact(alpha);
      const b = exact(beta);
      return {
        alpha: a,
        beta: b,
        sum: { re: M().rAdd(a.re, b.re), im: M().rAdd(a.im, b.im) },
        product: {
          re: M().rSub(M().rMul(a.re, b.re), M().rMul(a.im, b.im)),
          im: M().rAdd(M().rMul(a.re, b.im), M().rMul(a.im, b.re)),
        },
      };
    }

    function mapFor(width, height) {
      const pad = width < 520 ? 38 : 52;
      const usableW = width - 2 * pad;
      const usableH = height - 2 * pad;
      return {
        toScreen(x, y) {
          return {
            x: pad + ((x - bounds.xMin) / (bounds.xMax - bounds.xMin)) * usableW,
            y: pad + ((bounds.yMax - y) / (bounds.yMax - bounds.yMin)) * usableH,
          };
        },
        toWorld(px, py) {
          return {
            x: bounds.xMin + ((px - pad) / usableW) * (bounds.xMax - bounds.xMin),
            y: bounds.yMax - ((py - pad) / usableH) * (bounds.yMax - bounds.yMin),
          };
        },
      };
    }

    function drawArrow(ctx, from, to, color) {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const length = Math.hypot(dx, dy) || 1;
      const ux = dx / length;
      const uy = dy / length;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(to.x, to.y);
      ctx.lineTo(to.x - ux * 8 - uy * 4, to.y - uy * 8 + ux * 4);
      ctx.lineTo(to.x - ux * 8 + uy * 4, to.y - uy * 8 - ux * 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawPoint(ctx, point, label, palette, options = {}) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(point.x, point.y, options.radius || 8, 0, Math.PI * 2);
      if (options.halo) {
        ctx.save();
        ctx.globalAlpha = 0.14;
        ctx.fillStyle = options.color;
        ctx.beginPath();
        ctx.arc(point.x, point.y, (options.radius || 8) + 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.beginPath();
        ctx.arc(point.x, point.y, options.radius || 8, 0, Math.PI * 2);
      }
      ctx.fillStyle = options.hollow ? palette.paper : options.color || palette.accent;
      ctx.fill();
      ctx.strokeStyle = options.color || palette.accent;
      ctx.lineWidth = options.hollow ? 3 : 2;
      ctx.stroke();
      ctx.fillStyle = palette.text;
      ctx.font = "700 13px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      fillBarText(ctx, label, point.x + 12, point.y + (options.labelBelow ? 16 : -12));
      ctx.restore();
    }

    function draw() {
      const { ctx, width, height } = M().setupCanvas(canvas);
      const palette = M().getPalette();
      const cam = mapFor(width, height);
      state.cam = cam;
      ctx.fillStyle = palette.paper;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.strokeStyle = palette.gridMajor;
      ctx.lineWidth = 1;
      for (let k = -2; k <= 2; k += 1) {
        const verticalA = cam.toScreen(k, bounds.yMin);
        const verticalB = cam.toScreen(k, bounds.yMax);
        const horizontalA = cam.toScreen(bounds.xMin, k);
        const horizontalB = cam.toScreen(bounds.xMax, k);
        ctx.beginPath();
        ctx.moveTo(verticalA.x, verticalA.y);
        ctx.lineTo(verticalB.x, verticalB.y);
        ctx.moveTo(horizontalA.x, horizontalA.y);
        ctx.lineTo(horizontalB.x, horizontalB.y);
        ctx.stroke();
      }
      ctx.restore();

      const origin = cam.toScreen(0, 0);
      const xEnd = cam.toScreen(bounds.xMax, 0);
      const yEnd = cam.toScreen(0, bounds.yMax);
      drawArrow(ctx, cam.toScreen(bounds.xMin, 0), xEnd, palette.axis);
      drawArrow(ctx, cam.toScreen(0, bounds.yMin), yEnd, palette.axis);
      ctx.fillStyle = palette.muted;
      ctx.font = "12px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
      ctx.fillText("Re", xEnd.x - 24, xEnd.y - 10);
      ctx.fillText("Im", yEnd.x + 10, yEnd.y + 18);

      const alpha = cam.toScreen(state.alpha.re, state.alpha.im);
      const beta = cam.toScreen(state.beta.re, state.beta.im);
      const projection = cam.toScreen(state.alpha.re, 0);

      const open = Boolean(!gate || gate.picked);
      const locked = state.mode === "R" || state.locking;
      const mid = cam.toScreen((state.alpha.re + state.beta.re) / 2, (state.alpha.im + state.beta.im) / 2);
      const midOnAxis = Math.abs(state.alpha.im + state.beta.im) < 1e-9;
      const halo = (text, x, y, color, align = "left") => {
        ctx.save(); ctx.font = "600 12.5px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif"; ctx.textAlign = align; ctx.textBaseline = "middle";
        ctx.lineWidth = 4; ctx.strokeStyle = palette.paper; ctx.fillStyle = color;
        const labelWidth = ctx.measureText(text).width;
        const offset = align === "right" ? labelWidth : align === "center" ? labelWidth / 2 : 0;
        const lx = Math.max(4 + offset, Math.min(width - 4 - (labelWidth - offset), x));
        const ly = Math.max(9, Math.min(height - 9, y));
        fillBarText(ctx, text, lx, ly, true); ctx.restore();
      };

      if (open) {
        /*
         * Where each coefficient is real (α = a+bi fixed):
         *   α+β ∈ ℝ  ⇔  Im β = −b          (horizontal line, purple like the midpoint)
         *   αβ  ∈ ℝ  ⇔  a·Im β + b·Re β = 0 ⇔ β = tᾱ, t ∈ ℝ  (line through 0 along ᾱ, green)
         * For b ≠ 0 the two lines meet only at ᾱ.
         */
        const { re: a, im: b } = state.alpha;
        const { re: x, im: y } = state.beta;
        const sumReal = Math.abs(b + y) < 1e-9;
        const productReal = Math.abs(a * y + b * x) < 1e-9;
        const tl = cam.toScreen(bounds.xMin, bounds.yMax);
        const br = cam.toScreen(bounds.xMax, bounds.yMin);
        const strokeLine = (p, q, color, dash, lit) => {
          ctx.save();
          ctx.beginPath(); ctx.rect(tl.x, tl.y, br.x - tl.x, br.y - tl.y); ctx.clip();
          if (lit) {
            ctx.globalAlpha = 0.18; ctx.strokeStyle = color; ctx.lineWidth = 7;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
          ctx.globalAlpha = lit ? 0.95 : 0.6; ctx.strokeStyle = color; ctx.lineWidth = lit ? 1.8 : 1.2; ctx.setLineDash(dash);
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          ctx.restore();
        };
        // the label goes to whichever end of the line is farther from the roots
        const endLabel = (ends, textValue, color) => {
          const score = (e) => Math.min(Math.hypot(e.x - alpha.x, e.y - alpha.y), Math.hypot(e.x - beta.x, e.y - beta.y), Math.hypot(e.x - mid.x, e.y - mid.y));
          const e = score(ends[0]) >= score(ends[1]) ? ends[0] : ends[1];
          const right = e.x > origin.x;
          halo(textValue, e.x + (right ? -4 : 4), e.y + (e.y < origin.y ? 14 : -14), color, right ? "right" : "left");
        };
        const realAlpha = Math.abs(b) < 1e-9;
        if (realAlpha) {
          // α real: both lines are the real axis
          strokeLine(cam.toScreen(bounds.xMin, 0), cam.toScreen(bounds.xMax, 0), palette.subspace, [], sumReal);
          endLabel([cam.toScreen(bounds.xMin + 0.2, 0), cam.toScreen(bounds.xMax - 0.2, 0)], L("β 为实数：和、积都是实数", "Both real on this axis"), palette.subspace);
        } else {
          const h0 = cam.toScreen(bounds.xMin, -b);
          const h1 = cam.toScreen(bounds.xMax, -b);
          strokeLine(h0, h1, palette.image, [6, 5], sumReal);
          const len = Math.hypot(a, b);
          const reach = 9 / len;
          strokeLine(cam.toScreen(-reach * a, reach * b), cam.toScreen(reach * a, -reach * b), palette.subspace, [], productReal);
          endLabel([cam.toScreen(bounds.xMin + 0.15, -b), cam.toScreen(bounds.xMax - 0.15, -b)], L("α+β 为实数", "Real sum"), palette.image);
          // the product label sits where the green line leaves the plotted square
          const k = Math.min(Math.abs(2.75 / a) || Infinity, Math.abs(2.75 / b));
          endLabel([cam.toScreen(k * a, -k * b), cam.toScreen(-k * a, k * b)], L("αβ 为实数（β = tᾱ）", "Real product"), palette.subspace);
          // their only common point, marked once the prediction has been checked
          if (gate?.revealed || locked) {
            const c = cam.toScreen(a, -b);
            ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = palette.subspace;
            ctx.beginPath(); ctx.arc(c.x, c.y, 15, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          }
        }
        ctx.save(); ctx.strokeStyle = palette.axis; ctx.setLineDash([2, 3]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(origin.x, origin.y); ctx.lineTo(alpha.x, alpha.y); ctx.stroke(); ctx.restore();
        // the segment between the two roots, and its midpoint (α+β)/2
        ctx.save();
        ctx.setLineDash([5, 6]); ctx.strokeStyle = palette.axis; ctx.globalAlpha = 0.7; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(alpha.x, alpha.y); ctx.lineTo(beta.x, beta.y); ctx.stroke();
        ctx.restore();
        if (!midOnAxis) {
          const foot = cam.toScreen((state.alpha.re + state.beta.re) / 2, 0);
          ctx.save(); ctx.strokeStyle = palette.image; ctx.setLineDash([2, 3]); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(mid.x, mid.y); ctx.lineTo(foot.x, foot.y); ctx.stroke(); ctx.restore();
        } else {
          ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = palette.image;
          ctx.beginPath(); ctx.arc(mid.x, mid.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
        ctx.save(); ctx.fillStyle = palette.image; ctx.strokeStyle = palette.paper; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(mid.x, mid.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
        const midText = locked ? "(α+ᾱ)/2 = a" : midOnAxis ? L("(α+β)/2 在实轴上", "Midpoint on axis") : L("(α+β)/2 离开实轴", "Midpoint off axis");
        // label on the side away from α, so it never sits on the root
        const leftSide = alpha.x > mid.x + 6;
        halo(midText, mid.x + (leftSide ? -12 : 12), mid.y + (mid.y >= origin.y - 4 ? 16 : -14), palette.image, leftSide ? "right" : "left");
        // ghost of ᾱ once the prediction has been checked, so β can be compared with it
        if (!locked && gate?.revealed && !isConjugate()) {
          const ghost = cam.toScreen(state.alpha.re, -state.alpha.im);
          ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = palette.image; ctx.lineWidth = 2; ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.arc(ghost.x, ghost.y, 8, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
          halo("ᾱ", ghost.x + 12, ghost.y + 14, palette.muted);
        }
      }

      drawPoint(ctx, alpha, "α", palette, { color: palette.drag, halo: true });
      if (open) drawPoint(ctx, beta, state.mode === "R" || state.locking ? "ᾱ" : "β", palette, {
        color: state.mode === "C" && !state.locking ? palette.v2 : palette.image,
        hollow: state.mode === "R" || state.locking,
        labelBelow: true,
      });

      if (state.mode === "R" && !state.locking && open) {
        // exact end values, also while α is still sliding to a preset
        const a = coefficients().alpha;
        const twiceRe = M().rMul(M().R(2), a.re);
        const modulusSquared = M().rAdd(M().rMul(a.re, a.re), M().rMul(a.im, a.im));
        /* compact pills in the lower-left corner, clear of the Im axis label and of α */
        const fontSize = width < 520 ? 11 : 12.5;
        const texts = [`α+ᾱ = 2a = ${text(twiceRe)}`, `αᾱ = |α|² = ${text(modulusSquared)}`];
        ctx.save();
        ctx.font = `650 ${fontSize}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`;
        const boxWidth = Math.min(width - 32, Math.max(...texts.map((t) => ctx.measureText(t).width)) + 28);
        ctx.restore();
        const y0 = height - 2 * 30 - 14;
        drawPill(ctx, 14, y0, boxWidth, 26, texts[0], palette, { stroke: palette.line, textColor: palette.text, fontSize });
        drawPill(ctx, 14, y0 + 32, boxWidth, 26, texts[1], palette, { stroke: palette.line, textColor: palette.text, fontSize });
      }
    }

    // KaTeX only re-renders when the formula changes (a tween repaints every frame)
    const rendered = new WeakMap();
    const setTex = (node, source) => {
      if (rendered.get(node) === source) return;
      rendered.set(node, source);
      node.innerHTML = tex(source);
    };
    const setText = (node, value) => {
      rendered.delete(node);
      node.textContent = value;
    };
    // text with formulas: built from a plain key, so a tween does not re-render KaTeX every frame
    const setHtml = (node, key, build) => {
      if (rendered.get(node) === key) return;
      rendered.set(node, key);
      node.innerHTML = build();
    };
    const alphaTex = tex("\\alpha");
    const betaTex = tex("\\beta");
    const geometryReal = window.LAI18n?.english ? `The conjugate ${tex("\\bar\\alpha")} lies on both guides. The purple dashes mark a real sum ${tex("2a")}; the green line marks a real product ${tex("|\\alpha|^2")}.` : `${tex("\\bar\\alpha")} 同时在两条线上：在紫色虚线上，根之和 ${tex("2a")} 是实数；在过原点的绿线上，根之积 ${tex("|\\alpha|^2")} 是实数。`;
    const geometryFree = window.LAI18n?.english ? `The sum ${tex("\\alpha+\\beta")} is real on the dashed purple line, and the product ${tex("\\alpha\\beta")} is real on the green line through the origin. Drag ${betaTex} onto the guides to check.` : `紫色虚线上 ${tex("\\alpha+\\beta")} 是实数，过原点的绿线上 ${tex("\\alpha\\beta")} 是实数。把 ${betaTex} 拖到两条线上看看。`;
    const hints = {
      closed: window.LAI18n?.english ? `Make a prediction above, then drag ${betaTex}.` : `先在上方猜一猜，再拖动 ${betaTex}`,
      real: window.LAI18n?.english ? `Drag ${alphaTex}; its conjugate follows as a reflection across the real axis.` : `拖动 ${alphaTex}：共轭根关于实轴镜像跟随，两条线始终交在共轭根处`,
      free: L("拖动离指针最近的根，看它何时落到两条线上", "Drag either root to see when it lies on the guide lines."),
    };

    function updateDom() {
      const c = coefficients();
      const view = shown();
      setTex(root.querySelector("[data-alpha]"), complexTex(c.alpha));
      setTex(root.querySelector("[data-beta]"), complexTex(c.beta));
      setTex(root.querySelector("[data-sum]"), complexTex(c.sum));
      setTex(root.querySelector("[data-product]"), complexTex(c.product));
      const exactReal = M().rIsZero(c.sum.im) && M().rIsZero(c.product.im);
      const status = root.querySelector("[data-real-status]");
      const open = Boolean(!gate || gate.picked);
      status.hidden = !open;
      status.className = `ch1-status ${state.locking ? "is-warn" : exactReal ? "is-ok" : "is-bad"}`;
      const statusKey = state.locking ? "locking" : exactReal ? "real" : `im:${text(c.sum.im)}:${text(c.product.im)}`;
      setHtml(status, statusKey, () => (state.locking
        ? (window.LAI18n?.english ? `${betaTex} is moving to the reflection of ${alphaTex} across the real axis.` : `${betaTex} 正在移到 ${alphaTex} 关于实轴的对称点`)
        : exactReal
          ? L("根之和与根之积都是实数", "The sum and product of the roots are real.")
          : (window.LAI18n?.english ? `The coefficients are not all real: ${tex(`\\operatorname{Im}(\\alpha+\\beta)=${rtex(c.sum.im)}`)}, ${tex(`\\operatorname{Im}(\\alpha\\beta)=${rtex(c.product.im)}`)}.` : `系数出现虚部：${tex(`\\operatorname{Im}(\\alpha+\\beta)=${rtex(c.sum.im)}`)}，${tex(`\\operatorname{Im}(\\alpha\\beta)=${rtex(c.product.im)}`)}`)));
      setTex(root.querySelector("[data-factor]"), exactReal
        ? realQuadraticTex(c.sum.re, c.product.re)
        : `x^2-\\left(${complexTex(c.sum)}\\right)x+\\left(${complexTex(c.product)}\\right)`);
      const geometryCopy = window.LAI18n?.english && M().rIsZero(c.alpha.im)
        ? (M().rIsZero(c.alpha.re)
          ? `When ${alphaTex} is zero, the product is always zero. The sum is real exactly when ${betaTex} is on the real axis.`
          : `When ${alphaTex} is nonzero and real, both the sum and the product are real exactly when ${betaTex} is on the real axis.`)
        : state.mode === "R" ? geometryReal : geometryFree;
      const geometryNode = root.querySelector("[data-geometry-copy]");
      if (geometryNode.dataset.copy !== geometryCopy) { geometryNode.dataset.copy = geometryCopy; geometryNode.innerHTML = geometryCopy; }
      if (!open) {
        setText(root.querySelector("[data-beta]"), L("猜过之后显示", "Shown after you predict"));
        setText(root.querySelector("[data-sum]"), "—");
        setText(root.querySelector("[data-product]"), "—");
        setText(root.querySelector("[data-factor]"), "—");
      }
      if (gate?.picked && !state.tween && !state.locking && exactReal && Math.abs(state.alpha.im) > 1e-9) gate.acted();
      root.querySelector("[data-beta-controls]").hidden = state.mode === "R";
      root.querySelector("[data-re]").value = view.alpha.re;
      root.querySelector("[data-im]").value = view.alpha.im;
      root.querySelector("[data-bre]").value = view.beta.re;
      root.querySelector("[data-bim]").value = view.beta.im;
      root.querySelector("[data-re-value]").textContent = text(c.alpha.re);
      root.querySelector("[data-im-value]").textContent = text(c.alpha.im);
      root.querySelector("[data-bre-value]").textContent = text(c.beta.re);
      root.querySelector("[data-bim-value]").textContent = text(c.beta.im);
      const hint = !open ? "closed" : state.mode === "R" ? "real" : "free";
      setHtml(root.querySelector("[data-canvas-hint]"), hint, () => hints[hint]);
      draw();
    }

    function cancelTween() {
      cancelAnimationFrame(state.raf);
      state.raf = 0;
      state.tween = null;
    }

    function tweenTo(alphaTarget, betaTarget, options = {}) {
      cancelTween();
      const fromA = { ...state.alpha };
      const fromB = { ...state.beta };
      const duration = reduceMotion() ? 0 : options.duration || 560;
      if (!duration) {
        state.alpha = { ...alphaTarget };
        state.beta = { ...betaTarget };
        state.locking = false;
        updateDom();
        options.after?.();
        return;
      }
      state.locking = Boolean(options.locking);
      // the readouts show where the roots are going, not the frames in between
      state.tween = { alpha: { ...alphaTarget }, beta: { ...betaTarget } };
      const start = performance.now();
      const frame = (now) => {
        const t = ease((now - start) / duration);
        state.alpha.re = lerp(fromA.re, alphaTarget.re, t);
        state.alpha.im = lerp(fromA.im, alphaTarget.im, t);
        state.beta.re = lerp(fromB.re, betaTarget.re, t);
        state.beta.im = lerp(fromB.im, betaTarget.im, t);
        updateDom();
        if (t < 1) {
          state.raf = requestAnimationFrame(frame);
          return;
        }
        state.raf = 0;
        state.locking = false;
        state.tween = null;
        options.after?.();
        updateDom();
      };
      state.raf = requestAnimationFrame(frame);
    }

    function choosePreset(key) {
      const targets = {
        pair: { re: 1, im: 1.5 },
        imag: { re: 0, im: 2 },
        real: { re: 1.5, im: 0 },
      };
      const alpha = targets[key] || targets.pair;
      const beta = state.mode === "R" ? { re: alpha.re, im: -alpha.im } : { ...state.beta };
      tweenTo(alpha, beta);
    }

    function setMode(mode, button) {
      cancelTween();
      setButtonState(root, "[data-mode]", button);
      if (mode === "R") {
        state.mode = "R";
        const target = exactConjugate();
        tweenTo({ ...state.alpha }, target, { locking: true });
      } else {
        state.mode = "C";
        state.locking = false;
        updateDom();
      }
    }

    function pointerWorld(event) {
      const rect = canvas.getBoundingClientRect();
      return state.cam.toWorld(event.clientX - rect.left, event.clientY - rect.top);
    }

    function setPoint(target, world) {
      target.re = clamp(snap(world.x), -2.5, 2.5);
      target.im = clamp(snap(world.y), -2.5, 2.5);
      if (state.mode === "R" && target === state.alpha) state.beta = exactConjugate();
      // β snaps onto ᾱ when it is within about one grid step of it
      if (target === state.beta && Math.hypot(state.beta.re - state.alpha.re, state.beta.im + state.alpha.im) < 0.11) state.beta = exactConjugate();
      updateDom();
    }

    canvas.addEventListener("pointerdown", (event) => {
      if (gate && !gate.picked) return;
      cancelTween();
      const world = pointerWorld(event);
      const da = Math.hypot(world.x - state.alpha.re, world.y - state.alpha.im);
      const db = Math.hypot(world.x - state.beta.re, world.y - state.beta.im);
      // until the answer is shown, α stays where the question puts it: only β moves freely
      const free = gate && !gate.revealed;
      state.dragging = state.mode === "R" ? "alpha" : free ? "beta" : da <= db ? "alpha" : "beta";
      canvas.setPointerCapture(event.pointerId);
      setPoint(state[state.dragging], world);
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!state.dragging) return;
      setPoint(state[state.dragging], pointerWorld(event));
    });
    const release = (event) => {
      state.dragging = null;
      if (event?.pointerId != null && canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    };
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);

    canvas.addEventListener("keydown", (event) => {
      const delta = event.shiftKey ? 0.5 : 0.25;
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      // the arrow keys move the root a drag would move: β while it is free, α under the lock
      const target = state.mode === "R" ? state.alpha : state.beta;
      const next = { x: target.re, y: target.im };
      if (event.key === "ArrowLeft") next.x -= delta;
      if (event.key === "ArrowRight") next.x += delta;
      if (event.key === "ArrowUp") next.y += delta;
      if (event.key === "ArrowDown") next.y -= delta;
      setPoint(target, next);
    });

    const lockables = [...root.querySelectorAll("[data-mode], [data-preset], [data-re], [data-im], [data-bre], [data-bim]")];
    gate = window.LAPredictGate?.mount(root.querySelector("[data-conj-gate]"), {
      root,
      manual: true,
      // the shuffle key keeps the old file name so the options stay in the same order
      key: "visuals/ch1/motion-upgrade.js#conjugate",
      question: window.LAI18n?.english ? `A real quadratic ${tex("x^2+px+q")} has the root ${tex("\\alpha=1+\\tfrac32 i")}. Where is its other root ${tex("\\beta")}?` : `实系数二次多项式 ${tex("x^2+px+q")} 有一个根 ${tex("\\alpha=1+\\tfrac32 i")}。另一个根 ${tex("\\beta")} 在哪里？`,
      options: [
        [(window.LAI18n?.english ? `${tex("\\bar\\alpha=1-\\tfrac32 i")}, the reflection across the real axis.` : `${tex("\\bar\\alpha=1-\\tfrac32 i")}：与 ${tex("\\alpha")} 关于实轴对称`), true, ""],
        [(window.LAI18n?.english ? `${tex("-\\alpha=-1-\\tfrac32 i")}, the reflection through the origin.` : `${tex("-\\alpha=-1-\\tfrac32 i")}：与 ${tex("\\alpha")} 关于原点对称`), false, (window.LAI18n?.english ? `If ${tex("\\beta=-\\alpha")}, then ${tex("\\alpha\\beta=-\\alpha^2=\\tfrac54-3i")}, so the constant term is not real.` : `若 ${tex("\\beta=-\\alpha")}，则 ${tex("\\alpha\\beta=-\\alpha^2=\\tfrac54-3i")}，常数项不是实数。`)],
        [L("实轴上的某一点", "Some point on the real axis"), false, (window.LAI18n?.english ? `With real ${tex("\\beta")}, the sum ${tex("\\alpha+\\beta")} still has imaginary part ${tex("\\tfrac32")}. The linear coefficient is not real.` : `β 是实数时 ${tex("\\alpha+\\beta")} 的虚部仍是 ${tex("\\tfrac32")}，一次项系数不是实数。`)],
        [(window.LAI18n?.english ? `${tex("-\\bar\\alpha=-1+\\tfrac32 i")}, the reflection across the imaginary axis.` : `${tex("-\\bar\\alpha=-1+\\tfrac32 i")}：与 ${tex("\\alpha")} 关于虚轴对称`), false, (window.LAI18n?.english ? `If ${tex("\\beta=-\\bar\\alpha")}, then ${tex("\\alpha+\\beta=3i")}, so the linear coefficient is not real.` : `若 ${tex("\\beta=-\\bar\\alpha")}，则 ${tex("\\alpha+\\beta=3i")}，一次项系数不是实数。`)],
      ],
      right: window.LAI18n?.english ? `✓ The real sum ${tex("-p")} puts ${tex("\\beta")} on the horizontal line ${tex("\\operatorname{Im}\\beta=-\\tfrac32")}. The real product ${tex("q")} puts it on the line ${tex("\\beta=t\\bar\\alpha")}, with ${tex("t")} real. These guides meet only at ${tex("\\bar\\alpha")}, where ${tex("q=\\alpha\\bar\\alpha=|\\alpha|^2")}.` : `✓ 根之和 ${tex("-p")} 是实数，${tex("\\beta")} 在水平线 ${tex("\\operatorname{Im}\\beta=-\\tfrac32")} 上；根之积 ${tex("q")} 是实数，${tex("\\beta")} 在过原点、方向为 ${tex("\\bar\\alpha")} 的直线上（${tex("\\beta=t\\bar\\alpha")}，${tex("t")} 为实数）。两条线只交于 ${tex("\\bar\\alpha")}，此时 ${tex("q=\\alpha\\bar\\alpha=|\\alpha|^2")}。`,
      onPick: () => { lockables.forEach((node) => { node.disabled = false; }); updateDom(); },
    });
    if (gate) lockables.forEach((node) => { node.disabled = true; });
    root.querySelectorAll("[data-mode]").forEach((button) => button.addEventListener("click", () => setMode(button.dataset.mode, button)));
    root.querySelectorAll("[data-preset]").forEach((button) => button.addEventListener("click", () => choosePreset(button.dataset.preset)));
    [["re", "alpha", "re"], ["im", "alpha", "im"], ["bre", "beta", "re"], ["bim", "beta", "im"]].forEach(([key, object, prop]) => {
      root.querySelector(`[data-${key}]`).addEventListener("input", (event) => {
        cancelTween();
        state[object][prop] = Number(event.target.value);
        if (state.mode === "R" && object === "alpha") state.beta = exactConjugate();
        updateDom();
      });
    });

    const resizeCleanup = M().observeCanvas(root.querySelector(".ch1-complex-canvas-shell"), draw);
    window.ch1UseCleanup?.(() => {
      cancelTween();
      resizeCleanup?.();
    });
    updateDom();
  }

  function interactiveConjugate(el, section) {
    el.innerHTML = `<h2>${L("交互实验", "Interactive Lab")}</h2>
      <div class="ch1-lab ch1-motion-lab ch1-conjugate-motion">
        <header class="ch1-motion-head ch1-lab-head">
          <h3>${L("另一个根放在哪里，系数才是实数", "Where Does the Other Root Go?")}</h3>
          <p>${section.interactive.description}</p>
        </header>
        <div data-conj-gate></div>
        <div class="ch1-controls ch1-motion-toolbar" role="group" aria-label="${L("选择系数模式与根的预设", "Coefficient modes and root presets")}">
          <button type="button" data-mode="C" class="is-active" aria-pressed="true">${L("自由移动 ", "Move ")}${tex("\\beta")}</button>
          <button type="button" data-mode="R" aria-pressed="false">${L("实系数：共轭锁", "Real coefficients: conjugate lock")}</button>
          <span class="ch1-control-separator"></span>
          <button type="button" data-preset="pair">${L("一般共轭对", "Conjugate pair")}</button>
          <button type="button" data-preset="imag">${L("纯虚根", "Pure imaginary roots")}</button>
          <button type="button" data-preset="real">${L("虚部为 0", "Zero imaginary part")}</button>
        </div>
        <div class="ch1-motion-grid ch1-complex-grid">
          <section class="ch1-complex-canvas-shell">
            <canvas data-complex-canvas tabindex="0" aria-label="${L("可拖动的复根共轭平面", "Complex plane with draggable roots")}"></canvas>
            <p class="ch1-canvas-caption" data-canvas-hint></p>
          </section>
          <aside class="ch1-motion-aside">
            <div class="ch1-focus-note">
              <span>${L("图上真正要看懂的关系", "What the guides show")}</span>
              <strong data-geometry-copy></strong>
            </div>
            <label class="ch1-slider-row"><span>${tex("\\operatorname{Re}(\\alpha)")}</span><input data-re type="range" min="-2.5" max="2.5" step="0.25"><output data-re-value></output></label>
            <label class="ch1-slider-row"><span>${tex("\\operatorname{Im}(\\alpha)")}</span><input data-im type="range" min="-2.5" max="2.5" step="0.25"><output data-im-value></output></label>
            <div data-beta-controls hidden>
              <label class="ch1-slider-row"><span>${tex("\\operatorname{Re}(\\beta)")}</span><input data-bre type="range" min="-2.5" max="2.5" step="0.25"><output data-bre-value></output></label>
              <label class="ch1-slider-row"><span>${tex("\\operatorname{Im}(\\beta)")}</span><input data-bim type="range" min="-2.5" max="2.5" step="0.25"><output data-bim-value></output></label>
            </div>
            <div class="ch1-equation-grid is-compact">
              <div><span>${tex("\\alpha")}</span><strong data-alpha></strong></div>
              <div><span>${L("第二个根", "Second root")}</span><strong data-beta></strong></div>
              <div><span>${L("根之和", "Sum of roots")}</span><strong data-sum></strong></div>
              <div><span>${L("根之积", "Product of roots")}</span><strong data-product></strong></div>
            </div>
            <div data-real-status class="ch1-status"></div>
            <div class="ch1-result-band is-compact">
              <div><span>${L("由根得到的二次因式", "Quadratic factor")}</span><strong data-factor></strong></div>
            </div>
          </aside>
        </div>
      </div>`;
    mountConjugateMotion(el);
  }

  defineLessonRenderer("ch1", "complex-real-factorization", { interactive: interactiveConjugate });
})();
