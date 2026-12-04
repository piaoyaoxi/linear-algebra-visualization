/*
 * Chapter 10 (双线性函数与辛空间) labs and theorem blocks.
 *   §1 linear-functional — a linear function drawn as a family of parallel level lines
 *   §2 dual-space        — a skew basis and its dual basis as coordinate readers
 *   §3 bilinear-form     — fixing y turns B(x, y) = xᵀAy into a linear function of x
 *   §4 symplectic-space  — ω(x, y) = x₁y₂ − x₂y₁ as signed area, kept by det-1 maps
 * Built on the Chapter 7 kit (lab shell, prediction gate, 2D plane). Every
 * reading and every decision uses exact rationals; floats only draw.
 */
(() => {
  const K = window.Ch7Kit;
  if (!K) return;
  const { tex, texD, F, num, lf, el } = K;
  const M = () => window.Ch3Math;

  /* ---------- exact helpers ---------- */

  /* Handles snap to quarters; read them back as exact rationals. */
  const fq = (x) => M().parseF(`${Math.round(x * 4)}/4`);
  const fv = (p) => p.map(fq);
  const dot = (u, v) => K.dotF(u, v);
  const isZero = (x) => M().isZero(x);
  const det2 = (a, b) => M().sub(M().mul(a[0], b[1]), M().mul(a[1], b[0]));
  const minus = (s) => String(s).replace(/^-/, "−");

  /* "3x₁ − x₂" style linear form in LaTeX from coefficients. */
  function formTex(coeffs, names) {
    const out = [];
    coeffs.forEach((c, i) => {
      if (isZero(c)) return;
      const mag = M().absF(c);
      const body = `${M().eq(mag, F(1)) ? "" : lf(mag)}${names[i]}`;
      out.push(out.length ? `${c.n < 0 ? "-" : "+"}${body}` : `${c.n < 0 ? "-" : ""}${body}`);
    });
    return out.join("") || "0";
  }

  /* fractions inside a matrix at full size, with room between the rows */
  const roomy = (t) => (t.includes("\\frac") ? t.replace(/\\frac/g, "\\dfrac").replace(/\\\\(?!\[)/g, "\\\\[4pt]") : t);

  const paren = (x) => (x.n < 0 ? `(${lf(x)})` : lf(x));

  /* ---------- drawing helpers ---------- */

  /*
   * The level lines c·x = k (k a multiple of the chosen step) of the linear
   * function with coefficient row c, plus labels along one side.
   */
  function levelLines(d, c, opts = {}) {
    const len = Math.hypot(c[0], c[1]);
    if (len < 1e-9) return;
    const color = opts.color || "subspace";
    const R = Math.hypot(d.halfW, d.halfH);
    const step = Math.max(1, Math.ceil((opts.minGap || 0.22) * len));
    const kMax = Math.floor((R * len) / step) * step;
    let u = [-c[1] / len, c[0] / len];
    if (u[1] < -1e-9 || (Math.abs(u[1]) < 1e-9 && u[0] < 0)) u = [-u[0], -u[1]];
    const ks = [];
    for (let k = -kMax; k <= kMax; k += step) {
      ks.push(k);
      const p = [(k * c[0]) / (len * len), (k * c[1]) / (len * len)];
      const zero = k === 0;
      if (zero && opts.zeroColor) d.line(p, u, opts.zeroColor, { width: 2.4 });
      else d.line(p, u, color, { width: zero ? 1.8 : 1.1, alpha: zero ? 0.85 : 0.5 });
      if (zero && opts.zeroLabel) {
        const r = -Math.min(d.halfW, d.halfH) * 0.72;
        d.text([u[0] * r, u[1] * r], opts.zeroLabel, opts.zeroColor || color, { dx: 10, align: "left", font: "700 12.5px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" });
      }
    }
    if (!opts.label) return;
    /*
     * Labels sit where the lines cross one edge (right or top). The edge where
     * the lines are spread out more wins; the other edge is used only when the
     * first one would carry fewer than two labels.
     */
    const X0 = d.halfW * 0.95;
    const Y0 = d.halfH * 0.88;
    const labelsOn = (edge) => {
      const coef = edge === "right" ? c[1] : c[0];
      if (Math.abs(coef) < 1e-9) return [];
      const every = Math.max(1, Math.ceil((56 * Math.abs(coef)) / (step * d.scale)));
      return ks
        .filter((k) => (k !== 0 || !opts.zeroLabel) && (k / step) % every === 0)
        .map((k) => ({ k, q: edge === "right" ? [X0, (k - c[0] * X0) / c[1]] : [(k - c[1] * Y0) / c[0], Y0] }))
        .filter(({ q }) => Math.abs(q[1]) <= d.halfH * 0.92 && (edge === "right" || Math.abs(q[0]) <= d.halfW - 26 / d.scale))
        /* keep clear of the axis names x₁ (right end of the x₁ axis) and x₂ (top of the x₂ axis) */
        .filter(({ q }) => (edge === "right" ? Math.abs(q[1]) * d.scale > 22 : Math.abs(q[0]) * d.scale > 34));
    };
    const first = opts.edge || (Math.abs(c[1]) <= Math.abs(c[0]) ? "right" : "top");
    let edge = first;
    let labels = labelsOn(first);
    if (labels.length < 2) {
      edge = first === "right" ? "top" : "right";
      labels = labelsOn(edge);
    }
    labels.forEach(({ k, q }) =>
      d.text(q, `${opts.label}=${minus(k)}`, color, { align: edge === "right" ? "right" : "center", dy: -8, font: "650 12px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" }),
    );
  }

  /*
   * Numbers on the integer level lines c·x = k, placed in a row across the
   * lines (perpendicular to them) in the lower part of the canvas. `strong`
   * holds the values to emphasise.
   */
  function numberLines(d, c, strong, color = "subspace") {
    const len2 = c[0] * c[0] + c[1] * c[1];
    if (len2 < 1e-9) return;
    const len = Math.sqrt(len2);
    let u = [-c[1] / len, c[0] / len];
    if (u[1] < -1e-9 || (Math.abs(u[1]) < 1e-9 && u[0] < 0)) u = [-u[0], -u[1]];
    const off = -d.halfH * 0.42;
    const kMax = Math.ceil(Math.hypot(d.halfW, d.halfH) * len);
    // keep at least 28px between numbers; a plain number gives way to a nearby emphasised one
    const every = Math.max(1, Math.ceil((28 * len) / d.scale));
    // crossed values keep the same spacing; the first and last crossed value always show
    const ends = strong.size ? [Math.min(...strong), Math.max(...strong)] : [];
    const nearEnd = (k) => ends.some((t) => t !== k && Math.abs(t - k) < every);
    for (let k = -kMax; k <= kMax; k += 1) {
      const isStrong = strong.has(k);
      const isEnd = ends.includes(k);
      if (!isEnd && (k % every || nearEnd(k))) continue;
      const q = [(k * c[0]) / len2 + u[0] * off, (k * c[1]) / len2 + u[1] * off];
      if (Math.abs(q[0]) > d.halfW - 12 / d.scale || Math.abs(q[1]) > d.halfH - 10 / d.scale) continue;
      d.text(q, minus(k), color, { align: "center", font: `${isStrong ? 750 : 600} ${isStrong ? 13.5 : 12}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif` });
    }
  }

  /* Integer values k met by a path (exact f values at its vertices), leaving out the start value. */
  function crossedValues(fs) {
    if (fs.length < 2) return [];
    const lo = Math.min(...fs.map(num));
    const hi = Math.max(...fs.map(num));
    const start = fs[0].d === 1 ? fs[0].n : null;
    const out = [];
    for (let k = Math.ceil(lo - 1e-9); k <= Math.floor(hi + 1e-9); k += 1) if (k !== start) out.push(k);
    return out;
  }

  const waitNote = (what) => `<p class="ch7l-muted">先在上方猜一猜，再动手操作一次，${what}随后出现。</p>`;

  /* A reading next to a point, flipped to the left side near the right edge. */
  function pointLabel(d, p, text, color, dy) {
    // stay on the right of the point unless it is close to the right edge
    const left = p[0] > d.halfW * 0.6;
    d.text(p, text, color, { dx: left ? -14 : 14, dy, align: left ? "right" : "left" });
  }

  function rangeRow(label, key, value, min, max, aria = label.replace(/<[^>]+>/g, "")) {
    return `<label class="ch10l-range"><span>${label}</span><input type="range" min="${min}" max="${max}" step="1" value="${value}" data-${key} aria-label="${aria}" /><b data-${key}-v>${minus(value)}</b></label>`;
  }

  /* ================= §1 线性函数 ================= */

  const lfCopy = (zh, en) => window.LAI18n?.english ? en : zh;
  const FUNCTIONAL_PRESETS = {
    p31: {
      label: tex(String.raw`f(\varepsilon_1)=3,\ f(\varepsilon_2)=1`),
      a: [3, 1],
      predict: {
        question: lfCopy(`${tex("f(\\varepsilon_1)=3,\\ f(\\varepsilon_2)=1")}。${tex("f=0")} 的直线是哪一条？`, `Suppose ${tex("f(\\varepsilon_1)=3,\\ f(\\varepsilon_2)=1")}. Which line is ${tex("f=0")}?`),
        options: [
          { text: lfCopy(`过原点、方向为 ${tex("(1,-3)")} 的直线`, `The line through the origin in direction ${tex("(1,-3)")}`), correct: true },
          { text: lfCopy(`过原点、方向为 ${tex("(3,1)")} 的直线`, `The line through the origin in direction ${tex("(3,1)")}`), why: lfCopy("f(3,1)=10，沿这个方向读数增长最快。", "f(3,1) = 10, so this direction is not in the kernel.") },
          { text: lfCopy(`过 ${tex(String.raw`\varepsilon_1`)}、${tex(String.raw`\varepsilon_2`)} 两个端点的直线`, `The line through the tips of ${tex(String.raw`\varepsilon_1`)} and ${tex(String.raw`\varepsilon_2`)}`), why: lfCopy("这条线上 f(ε₁)=3、f(ε₂)=1，读数不相同。", "On that line f(ε₁) = 3 and f(ε₂) = 1, so the value is not constant.") },
          { text: lfCopy("没有这样的直线", "There is no such line"), why: lfCopy("f(0)=0，零向量总在 f=0 上。", "The origin always lies on f = 0. Here f is nonzero, so its kernel is a line.") },
        ],
        conclusion: lfCopy(`${tex(String.raw`f(\varepsilon_1)=3`)}、${tex(String.raw`f(\varepsilon_2)=1`)} 时 ${tex("f(x)=3x_1+x_2")}，${tex("f=0")} 是过原点的直线 ${tex("3x_1+x_2=0")}，方向 ${tex("(1,-3)")}。其余等值线都与它平行：${tex("x")} 沿一条等值线移动，读数不变；相邻两条整数等值线的读数相差 1。`, `With ${tex(String.raw`f(\varepsilon_1)=3`)} and ${tex(String.raw`f(\varepsilon_2)=1`)}, we have ${tex("f(x)=3x_1+x_2")}. The level line ${tex("f=0")} is ${tex("3x_1+x_2=0")}, through the origin in direction ${tex("(1,-3)")}. All other level lines are parallel to it. Moving ${tex("x")} along a level line leaves its value unchanged; successive integer level lines have values that differ by 1.`),
      },
    },
    p11: {
      label: tex(String.raw`f(\varepsilon_1)=1,\ f(\varepsilon_2)=1`),
      a: [1, 1],
      predict: {
        question: lfCopy(`${tex("f(\\varepsilon_1)=f(\\varepsilon_2)=1")}。让 ${tex("x")} 沿着它所在的等值线移动，读数怎样变？`, `Suppose ${tex("f(\\varepsilon_1)=f(\\varepsilon_2)=1")}. What happens to the value when ${tex("x")} moves along its level line?`),
        options: [
          { text: lfCopy("保持不变", "It stays the same"), correct: true },
          { text: lfCopy("离原点越远越大", "It increases with distance from the origin"), why: lfCopy("等值线上的点可以离原点很远，读数仍然相同。", "Points far from the origin can still lie on the same level line.") },
          { text: lfCopy("先变大后变小", "It increases, then decreases"), why: lfCopy("按定义，f 在同一条等值线上取常值。", "By definition, the value is constant along a level line.") },
          { text: lfCopy(`取决于 ${tex("x")} 的长度`, `It depends on the length of ${tex("x")}`), why: lfCopy("(2,0) 与 (1,1) 长度不同，读数都是 2。", "The vectors (2,0) and (1,1) have different lengths, but both give 2.") },
        ],
        conclusion: lfCopy(`${tex(String.raw`f(\varepsilon_1)=f(\varepsilon_2)=1`)} 时 ${tex("f(x)=x_1+x_2")}，它在每条直线 ${tex("x_1+x_2=c")} 上取常值 ${tex("c")}。读数只取决于 ${tex("x")} 落在哪一条等值线上，与 ${tex("x")} 的长度无关。`, `With ${tex(String.raw`f(\varepsilon_1)=f(\varepsilon_2)=1`)}, we have ${tex("f(x)=x_1+x_2")}. It takes the constant value ${tex("c")} on each line ${tex("x_1+x_2=c")}. The value at ${tex("x")} depends on which level line it lies on, not on the length of ${tex("x")}.`),
      },
    },
    p20: {
      label: tex(String.raw`f(\varepsilon_1)=2,\ f(\varepsilon_2)=0`),
      a: [2, 0],
      predict: {
        question: lfCopy(`${tex("f(\\varepsilon_1)=2,\\ f(\\varepsilon_2)=0")}。等值线是什么方向？`, `Suppose ${tex("f(\\varepsilon_1)=2,\\ f(\\varepsilon_2)=0")}. Which way do the level lines run?`),
        options: [
          { text: lfCopy(`竖直，与 ${tex(String.raw`\varepsilon_2`)} 平行`, `Vertically, parallel to ${tex(String.raw`\varepsilon_2`)}`), correct: true },
          { text: lfCopy(`水平，与 ${tex(String.raw`\varepsilon_1`)} 平行`, `Horizontally, parallel to ${tex(String.raw`\varepsilon_1`)}`), why: lfCopy("f(ε₁)=2≠0，沿 ε₁ 移动读数会变。", "Since f(ε₁) = 2 ≠ 0, moving along ε₁ changes the value.") },
          { text: lfCopy("斜 45°", "At a 45° angle"), why: lfCopy("f(x)=2x₁ 与 x₂ 无关。", "The value f(x) = 2x₁ does not depend on x₂.") },
          { text: lfCopy(`只有 ${tex("f=0")} 这一条`, `There is only one line, ${tex("f=0")}`), why: lfCopy("每个值 c 都有自己的等值线 x₁=c/2。", "Each value c has its own level line x₁ = c/2.") },
        ],
        conclusion: lfCopy(`${tex(String.raw`f(\varepsilon_1)=2`)}、${tex(String.raw`f(\varepsilon_2)=0`)} 时 ${tex("f(x)=2x_1")}。${tex(String.raw`f(\varepsilon_2)=0`)} 说明 ${tex(String.raw`\varepsilon_2\in\ker f`)}，${tex(String.raw`\ker f`)} 就是 ${tex("x_2")} 轴，所以等值线都是竖直的，相邻两条整数等值线相距 ${tex(String.raw`\tfrac12`)}。`, `With ${tex(String.raw`f(\varepsilon_1)=2`)} and ${tex(String.raw`f(\varepsilon_2)=0`)}, we have ${tex("f(x)=2x_1")}. Since ${tex(String.raw`f(\varepsilon_2)=0`)}, we know ${tex(String.raw`\varepsilon_2\in\ker f`)}. The kernel ${tex(String.raw`\ker f`)} is the ${tex("x_2")}-axis, so the level lines are vertical. Successive integer level lines are ${tex(String.raw`\tfrac12`)} unit apart.`),
      },
    },
  };

  function functionalLab(root) {
    const lab = K.labShell(root, {
      title: lfCopy(`等值线读出 ${tex("f(x)")}`, `Read ${tex("f(x)")} from its level line`),
      task: lfCopy(`每条绿色直线上 ${tex("f")} 取同一个值，直线上的数字就是这个值，加粗的那条是 ${tex("f=0")}，也就是 ${tex(String.raw`\ker f`)}。拖动金色的 ${tex("x")} 读出 ${tex("f(x)")}，它走过的路径越过哪几条直线会被加亮；用滑块改变 ${tex(String.raw`f(\varepsilon_1)`)}、${tex(String.raw`f(\varepsilon_2)`)}，看整族直线怎样跟着变。`, `Each green line shows a constant value of ${tex("f")}. Its label gives that value. The thick line is ${tex("f=0")}, the kernel ${tex(String.raw`\ker f`)}. Drag the gold vector ${tex("x")} to read ${tex("f(x)")} and highlight the integer level lines you cross. Use the sliders to vary ${tex(String.raw`f(\varepsilon_1)`)} and ${tex(String.raw`f(\varepsilon_2)`)} and watch the whole family change.`),
    });
    const state = { key: "p31", a: [3, 1], x: [1, 0.5], path: [], dragging: false };
    const toolbar = el("div", "ch7l-toolbar");
    const gateHost = el("div");
    const body = el("div", "ch7l-body");
    const stage = el("div", "ch7l-stage");
    const side = el("aside", "ch7l-side");
    const controls = el("div", "ch7l-card");
    const info = el("div", "ch7l-card");
    side.append(controls, info);
    body.append(stage, side);
    const result = el("div", "ch7l-result");
    lab.append(toolbar, gateHost, body, result);
    const plane = K.plane2d(stage, { extent: 3.2, hint: lfCopy("拖动 x（每次四分之一格）", "Drag x in quarter-unit steps"), label: lfCopy("线性函数的等值线", "Level lines of a linear functional") });
    let flow = null;
    gateHost.addEventListener("click", () => redraw());

    controls.innerHTML = `<h4>${lfCopy(`${tex("f")} 在基上的值`, `Basis values of ${tex("f")}`)}</h4>${rangeRow(tex(String.raw`f(\varepsilon_1)`), "a1", 3, -3, 3, "f(ε₁)")}${rangeRow(tex(String.raw`f(\varepsilon_2)`), "a2", 1, -3, 3, "f(ε₂)")}`;
    const sliders = [controls.querySelector("[data-a1]"), controls.querySelector("[data-a2]")];

    function syncSliders() {
      sliders.forEach((s, i) => {
        s.value = state.a[i];
        controls.querySelector(`[data-a${i + 1}-v]`).textContent = minus(state.a[i]);
      });
    }

    function redraw() {
      const a = state.a.map(F);
      const x = fv(state.x);
      const value = dot(a, x);
      const zeroFn = a.every(isZero);
      // answer lines and readouts wait until the student has predicted and acted
      const open = Boolean(flow?.revealed);
      const pathF = state.path.map((q) => dot(a, fv(q)));
      const crossed = open && !zeroFn ? crossedValues(pathF) : [];
      plane.setDraw((d) => {
        d.grid(undefined, { alpha: 0.4 });
        d.axes();
        if (open && !zeroFn) {
          const len2 = state.a[0] ** 2 + state.a[1] ** 2;
          const dir = [-state.a[1], state.a[0]];
          // lines the path of x crossed: the same green with a glow underneath
          crossed.forEach((k) => d.line([(k * state.a[0]) / len2, (k * state.a[1]) / len2], dir, "subspace", { width: 7, alpha: 0.16 }));
          levelLines(d, state.a, { zeroColor: "subspace", zeroLabel: lfCopy("f=0（ker f）", "f = 0 (ker f)") });
          numberLines(d, state.a, new Set(crossed));
          d.line(state.x, dir, "drag", { width: 1.6, dash: [6, 5], alpha: 0.75 });
          if (state.path.length > 1) {
            d.polyline(state.path, "drag", { width: 2, dash: [2, 4], alpha: 0.8 });
            // where the path first meets each crossed line
            crossed.forEach((k) => {
              for (let i = 1; i < state.path.length; i += 1) {
                const f0 = num(pathF[i - 1]);
                const f1 = num(pathF[i]);
                if ((f0 - k) * (f1 - k) <= 0 && f0 !== f1) {
                  const t = (k - f0) / (f1 - f0);
                  const [p0, p1] = [state.path[i - 1], state.path[i]];
                  d.point([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t], "subspace", { r: 3.5 });
                  break;
                }
              }
            });
          }
        }
        d.arrow([0, 0], [1, 0], "v1", { width: 2.4, label: "ε₁", ldy: 6 });
        d.arrow([0, 0], [0, 1], "v2", { width: 2.4, label: "ε₂", ldx: -8 });
        d.segment([0, 0], [state.x[0], 0], "axis", { width: 1.2, dash: [3, 4] });
        d.segment([state.x[0], 0], state.x, "axis", { width: 1.2, dash: [3, 4] });
        d.arrow([0, 0], state.x, "drag", { width: 2.8 });
        if (open) pointLabel(d, state.x, `f(x)=${minus(M().formatF(value))}`, "drag", -14);
      });
      if (!open) {
        info.innerHTML = `<h4>${lfCopy("读数", "Value")}</h4><p class="ch7l-muted">${lfCopy("先在上方猜一猜，再动手操作一次，等值线和读数随后出现。", "Make a prediction above, then interact to reveal the level lines and the value.")}</p>`;
        return;
      }
      nowNote(a, zeroFn);
      const sum = `${paren(x[0])}\\cdot${paren(a[0])}+${paren(x[1])}\\cdot${paren(a[1])}`;
      let html = `<h4>${lfCopy("读数", "Value")}</h4><div>${texD(`f(x)=x_1f(\\varepsilon_1)+x_2f(\\varepsilon_2)`)}${texD(`=${sum}=${lf(value)}`)}</div>`;
      if (zeroFn) {
        html += lfCopy(`<p class="ch7l-muted">${tex(String.raw`f(\varepsilon_1)=f(\varepsilon_2)=0`)}：${tex("f")} 是零函数，整个平面都是 ${tex("f=0")}。</p>`, `<p class="ch7l-muted">Both basis values vanish: ${tex(String.raw`f(\varepsilon_1)=f(\varepsilon_2)=0`)}. Therefore ${tex("f")} is the zero functional and the entire plane satisfies ${tex("f=0")}.</p>`);
      } else {
        html += `<p>${tex(`f(x)=${formTex(a, ["x_1", "x_2"])}`)}${lfCopy("，", "; ")}${tex(`\\ker f:\\ ${formTex(a, ["x_1", "x_2"])}=0`)}</p>`;
        html += isZero(value)
          ? lfCopy(`<p class="ch7l-ok">${tex("x")} 落在 ${tex(String.raw`\ker f`)} 上。</p>`, `<p class="ch7l-ok">The vector ${tex("x")} lies in ${tex(String.raw`\ker f`)}.</p>`)
          : lfCopy(`<p class="ch7l-muted">${tex("x")} 所在的等值线（金色虚线）与 ${tex(String.raw`\ker f`)} 平行。</p>`, `<p class="ch7l-muted">The gold dashed line through ${tex("x")} is parallel to ${tex(String.raw`\ker f`)}.</p>`);
        if (pathF.length > 1) {
          const f0 = pathF[0];
          const change = M().sub(value, f0);
          html += `<p data-lf-path>${tex(`f:\\ ${lf(f0)}\\to ${lf(value)}`)}${lfCopy(`，读数改变 ${tex(lf(change))}。`, ` (change: ${tex(lf(change))}). `)}${
            crossed.length ? lfCopy(`路径经过 ${crossed.length} 条整数等值线（${crossed.map(minus).join("、")}），已加亮。`, `Highlighted integer level values crossed: ${crossed.map(minus).join(", ")}.`) : lfCopy("路径没有越过整数等值线。", "The path did not cross an integer level line.")
          }</p>`;
        }
      }
      info.innerHTML = html;
    }

    /*
     * The conclusion explains the preset that was predicted; once the sliders
     * move f away from it, one more line describes the f now on screen.
     */
    function nowNote(a, zeroFn) {
      result.querySelector("[data-lf-now]")?.remove();
      const preset = FUNCTIONAL_PRESETS[state.key].a;
      if (result.hidden || (state.a[0] === preset[0] && state.a[1] === preset[1])) return;
      const [a1, a2] = state.a;
      let text;
      if (zeroFn) text = lfCopy(`现在 ${tex(String.raw`f(\varepsilon_1)=f(\varepsilon_2)=0`)}：${tex("f")} 是零函数，整个平面都是 ${tex(String.raw`\ker f`)}。`, `Now ${tex(String.raw`f(\varepsilon_1)=f(\varepsilon_2)=0`)}. Therefore ${tex("f")} is zero, and the whole plane is its kernel ${tex(String.raw`\ker f`)}.`);
      else {
        const g = window.LAExact.gcd(a1, a2) || 1;
        let d = [-a2 / g, a1 / g];
        if (d[0] < 0 || (d[0] === 0 && d[1] < 0)) d = [-d[0], -d[1]];
        text = lfCopy(`现在 ${tex(`f(\\varepsilon_1)=${a1}`)}、${tex(`f(\\varepsilon_2)=${a2}`)}：${tex(`f(x)=${formTex(a, ["x_1", "x_2"])}`)}，${tex("\\ker f")} 是过原点、方向为 ${tex(`(${d.join(",")})`)} 的直线，其余等值线都与它平行。`, `Now ${tex(`f(\\varepsilon_1)=${a1}`)} and ${tex(`f(\\varepsilon_2)=${a2}`)}. The functional is ${tex(`f(x)=${formTex(a, ["x_1", "x_2"])}`)}. Its kernel is the line through the origin in direction ${tex(`(${d.join(",")})`)}; the other level lines are parallel to it.`);
      }
      result.insertAdjacentHTML("beforeend", `<p data-lf-now>${text}</p>`);
    }

    plane.setHandles([
      {
        name: "x",
        color: "drag",
        snap: 0.25,
        limit: 3,
        get: () => state.x,
        set: (p) => {
          // a new drag starts a new path of x
          if (!state.dragging) {
            state.dragging = true;
            state.path = [state.x.slice()];
          }
          state.x = p;
          const last = state.path[state.path.length - 1];
          if (last[0] !== p[0] || last[1] !== p[1]) state.path.push(p.slice());
          redraw();
        },
        end: () => {
          state.dragging = false;
          flow?.acted();
        },
      },
    ]);

    sliders.forEach((s, i) =>
      s.addEventListener("input", () => {
        state.path = [];
        state.a[i] = Number(s.value);
        syncSliders();
        redraw();
        flow?.acted();
      }),
    );

    function newFlow() {
      const p = FUNCTIONAL_PRESETS[state.key].predict;
      flow = K.predictFlow(gateHost, result, { ...p, actHint: lfCopy("记下了你的猜测。拖动 x 或移动滑块，结论随后出现。", "Prediction recorded. Drag x or move a slider to reveal the result."), onReveal: () => redraw() });
    }

    K.chips(
      toolbar,
      Object.entries(FUNCTIONAL_PRESETS).map(([k, v]) => [k, v.label]),
      (k) => {
        state.key = k;
        state.a = FUNCTIONAL_PRESETS[k].a.slice();
        state.path = [];
        syncSliders();
        newFlow();
        redraw();
      },
      state.key,
    );
    newFlow();
    redraw();
    return () => plane.destroy();
  }

  /* ================= §2 对偶空间 ================= */

  const dualCopy = (zh, en) => window.LAI18n?.english ? en : zh;
  function dualLab(root) {
    const lab = K.labShell(root, {
      title: dualCopy("斜基与它的对偶基", "An oblique basis and its dual"),
      task: dualCopy(`${tex(String.raw`\eta_1`)}、${tex(String.raw`\eta_2`)} 是一组斜的基，${tex("g_1")}、${tex("g_2")} 是它的对偶基：${tex(String.raw`g_1(\eta_1)=1`)}，${tex(String.raw`g_1(\eta_2)=0`)}，${tex("g_2")} 反过来。拖动 ${tex(String.raw`\eta_1`)}、${tex(String.raw`\eta_2`)} 看等值线族怎样跟着变（蓝线属于 ${tex("g_1")}，朱线属于 ${tex("g_2")}）；拖动金色的 ${tex("x")}，读出它的两个坐标。`, `The oblique basis ${tex(String.raw`\eta_1`)}, ${tex(String.raw`\eta_2`)} has dual basis ${tex("g_1")}, ${tex("g_2")}. The first functional satisfies ${tex(String.raw`g_1(\eta_1)=1`)} and ${tex(String.raw`g_1(\eta_2)=0`)}; ${tex("g_2")} has the roles reversed. Drag ${tex(String.raw`\eta_1`)} or ${tex(String.raw`\eta_2`)} to see how their level lines change (blue for ${tex("g_1")}, red for ${tex("g_2")}). Drag the gold point ${tex("x")} to read its coordinates.`),
    });
    const state = { view: "g1", eta: [[1.5, 0.5], [0.5, 1.5]], x: [1.75, 1.25] };
    const toolbar = el("div", "ch7l-toolbar");
    const gateHost = el("div");
    const body = el("div", "ch7l-body");
    const stage = el("div", "ch7l-stage");
    const side = el("aside", "ch7l-side");
    const readCard = el("div", "ch7l-card");
    const matCard = el("div", "ch7l-card");
    side.append(readCard, matCard);
    body.append(stage, side);
    const result = el("div", "ch7l-result");
    lab.append(toolbar, gateHost, body, result);
    const plane = K.plane2d(stage, { extent: 3.2, hint: dualCopy("拖动 η₁、η₂（每次半格）与 x", "Drag η₁ or η₂ in half-unit steps, or drag x."), label: dualCopy("对偶基的等值线", "Level lines of the dual basis"), spreadLabels: true });
    let flow = null;
    gateHost.addEventListener("click", () => redraw());

    function compute() {
      const X = [[F(state.eta[0][0]), F(state.eta[1][0])], [F(state.eta[0][1]), F(state.eta[1][1])]];
      const Xi = K.inv(X);
      return { X, Xi, rows: Xi ? [Xi[0], Xi[1]] : null };
    }

    function redraw() {
      const { X, Xi, rows } = compute();
      const x = fv(state.x);
      const [e1, e2] = state.eta;
      const reads = rows ? rows.map((r) => dot(r, x)) : null;
      // answer lines and readouts wait until the student has predicted and acted
      const open = Boolean(flow?.revealed);
      plane.setDraw((d) => {
        d.grid(undefined, { alpha: 0.3 });
        d.axes();
        if (rows && open) {
          const rn = rows.map((r) => r.map(num));
          const both = state.view === "both";
          /*
           * gᵢ vanishes on the other basis vector, so every level line of g₁ is
           * parallel to η₂ (and g₂'s to η₁): the zero line through that vector
           * glows, and a dashed copy of it lies along the line gᵢ=1 through ηᵢ's tip.
           */
          const parallel = (own, other, color, otherColor) => {
            if (!both) {
              d.line([0, 0], other, color, { width: 8, alpha: 0.16 });
              d.segment([0, 0], other, otherColor, { width: 9, alpha: 0.18 });
            }
            d.arrow(own, [own[0] + other[0], own[1] + other[1]], otherColor, { width: 2, dash: [5, 4], alpha: 0.5 });
          };
          if (state.view !== "g2") parallel(e1, e2, "v1", "v2");
          if (state.view !== "g1") parallel(e2, e1, "v2", "v1");
          if (state.view !== "g2") levelLines(d, rn[0], { label: "g₁", color: "v1", zeroColor: both ? null : "v1", zeroLabel: both ? null : "g₁=0", edge: both ? "right" : undefined });
          if (state.view !== "g1") levelLines(d, rn[1], { label: "g₂", color: "v2", zeroColor: both ? null : "v2", zeroLabel: both ? null : "g₂=0", edge: both ? "top" : undefined });
          const r = reads.map(num);
          const corner = [r[0] * e1[0], r[0] * e1[1]];
          d.segment([0, 0], corner, "v1", { width: 1.4, dash: [4, 4] });
          d.segment(corner, state.x, "v2", { width: 1.4, dash: [4, 4] });
        }
        d.arrow([0, 0], e1, "v1", { width: 3, label: "η₁" });
        d.arrow([0, 0], e2, "v2", { width: 3, label: "η₂" });
        d.point(state.x, "drag", { r: 4 });
        d.text(state.x, "x", "drag", { dx: -14, dy: 12, align: "right", font: "700 14px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" });
        if (reads && open) pointLabel(d, state.x, `(${minus(M().formatF(reads[0]))}, ${minus(M().formatF(reads[1]))})`, "drag", -14);
      });
      if (rows && !open) {
        readCard.innerHTML = `<h4>${dualCopy("读数", "Coordinates")}</h4>${dualCopy(waitNote("等值线和读数"), `<p class="ch7l-muted">Make a prediction, then drag a handle to reveal the level lines and coordinates.</p>`)}`;
        matCard.innerHTML = `<h4>${dualCopy("过渡矩阵", "Change-of-basis matrix")}</h4><p class="ch10l-arrow">${tex("\\varepsilon\\to\\eta")}${dualCopy("：", ": ")}${tex("(\\eta_1,\\eta_2)=(\\varepsilon_1,\\varepsilon_2)A")}</p><div>${texD(`A=${roomy(K.latexMatrix(X))}`)}</div>`;
        return;
      }
      if (!rows) {
        readCard.innerHTML = `<h4>${dualCopy("读数", "Coordinates")}</h4><p class="ch7l-bad">${dualCopy(`${tex(String.raw`\eta_1`)}、${tex(String.raw`\eta_2`)} 共线，不构成基，没有对偶基。`, `${tex(String.raw`\eta_1`)} and ${tex(String.raw`\eta_2`)} are collinear. They do not form a basis, so there is no dual basis.`)}</p>`;
        matCard.innerHTML = `<h4>${dualCopy("过渡矩阵", "Change-of-basis matrix")}</h4><div>${texD(`A=${roomy(K.latexMatrix(X))},\\quad |A|=0`)}</div>`;
        return;
      }
      const parNote = {
        g1: dualCopy(`${tex(String.raw`g_1(\eta_2)=0`)}：${tex(String.raw`\eta_2`)} 躺在 ${tex("g_1=0")} 上，${tex("g_1")} 的每条等值线都与 ${tex(String.raw`\eta_2`)} 平行（虚线是平移到 ${tex(String.raw`\eta_1`)} 终点的 ${tex(String.raw`\eta_2`)}）。`, `Since ${tex(String.raw`g_1(\eta_2)=0`)}, ${tex(String.raw`\eta_2`)} lies on ${tex("g_1=0")}. Every level line of ${tex("g_1")} is parallel to ${tex(String.raw`\eta_2`)}. The dashed copy starts at the tip of ${tex(String.raw`\eta_1`)} and points in direction ${tex(String.raw`\eta_2`)}.`),
        g2: dualCopy(`${tex(String.raw`g_2(\eta_1)=0`)}：${tex(String.raw`\eta_1`)} 躺在 ${tex("g_2=0")} 上，${tex("g_2")} 的每条等值线都与 ${tex(String.raw`\eta_1`)} 平行（虚线是平移到 ${tex(String.raw`\eta_2`)} 终点的 ${tex(String.raw`\eta_1`)}）。`, `Since ${tex(String.raw`g_2(\eta_1)=0`)}, ${tex(String.raw`\eta_1`)} lies on ${tex("g_2=0")}. Every level line of ${tex("g_2")} is parallel to ${tex(String.raw`\eta_1`)}. The dashed copy starts at the tip of ${tex(String.raw`\eta_2`)} and points in direction ${tex(String.raw`\eta_1`)}.`),
        both: dualCopy(`${tex("g_1")} 的等值线平行于 ${tex(String.raw`\eta_2`)}，${tex("g_2")} 的等值线平行于 ${tex(String.raw`\eta_1`)}，两族合成 ${tex(String.raw`\eta_1`)}、${tex(String.raw`\eta_2`)} 的斜网格。`, `The level lines of ${tex("g_1")} are parallel to ${tex(String.raw`\eta_2`)}; those of ${tex("g_2")} are parallel to ${tex(String.raw`\eta_1`)}. Together they form the oblique grid for the basis ${tex(String.raw`\eta_1`)}, ${tex(String.raw`\eta_2`)}.`),
      }[state.view];
      readCard.innerHTML = `<h4>${dualCopy("读数", "Coordinates")}</h4><ul class="ch10l-readout">
        <li>${tex(`g_1(x)=${lf(reads[0])},\\quad g_2(x)=${lf(reads[1])}`)}</li>
        <li>${tex(`x=${formTex(reads, ["\\eta_1", "\\eta_2"])}`)}</li></ul>
        <p class="ch7l-muted" data-dual-par>${parNote}</p>
        <p class="ch7l-muted">${dualCopy(`${tex("x")} 所在格点的两个编号就是它在 ${tex("\\eta_1")}、${tex("\\eta_2")} 下的坐标。`, `The two grid values at ${tex("x")} are its coordinates in the basis ${tex("\\eta_1")}, ${tex("\\eta_2")}.`)}</p>`;
      const B = K.transpose(Xi);
      matCard.innerHTML = `<h4>${dualCopy("两个过渡矩阵", "Two change-of-basis matrices")}</h4>
        <p class="ch10l-arrow">${tex("\\varepsilon\\to\\eta")}${dualCopy("：", ": ")}${tex("(\\eta_1,\\eta_2)=(\\varepsilon_1,\\varepsilon_2)A")}</p>
        <div>${texD(`A=${roomy(K.latexMatrix(X))}`)}</div>
        <p class="ch10l-arrow">${tex("f\\to g")}${dualCopy("：", ": ")}${tex("(g_1,g_2)=(f_1,f_2)(A^T)^{-1}")}</p>
        <div>${texD(`(A^T)^{-1}=${roomy(K.latexMatrix(B))}`)}</div>
        <ul class="ch10l-readout"><li>${tex(`g_1=${formTex(rows[0], ["f_1", "f_2"])}`)}</li><li>${tex(`g_2=${formTex(rows[1], ["f_1", "f_2"])}`)}</li></ul>`;
    }

    const etaHandle = (i, color) => ({
      name: `η${"₁₂"[i]}`,
      color,
      snap: 0.5,
      limit: 2.5,
      get: () => state.eta[i],
      set: (p) => {
        if (Math.abs(p[0]) + Math.abs(p[1]) < 1e-9) return;
        state.eta[i] = p;
        redraw();
      },
      end: () => flow?.acted(),
    });
    plane.setHandles([
      etaHandle(0, "drag"),
      etaHandle(1, "drag"),
      {
        name: "x",
        color: "drag",
        snap: 0.25,
        limit: 3,
        get: () => state.x,
        set: (p) => {
          state.x = p;
          redraw();
        },
        end: () => flow?.acted(),
      },
    ]);

    K.chips(
      toolbar,
      [
        ["g1", dualCopy(`${tex("g_1")} 的等值线`, `Level lines of ${tex("g_1")}`)],
        ["g2", dualCopy(`${tex("g_2")} 的等值线`, `Level lines of ${tex("g_2")}`)],
        ["both", dualCopy("两族一起", "Both families")],
      ],
      (k) => {
        state.view = k;
        redraw();
      },
      state.view,
    );
    flow = K.predictFlow(gateHost, result, {
      question: dualCopy(`${tex("\\eta_1")} 不动，只拖动 ${tex("\\eta_2")} 并保持它们构成一组基。${tex("g_1")} 的等值线方向怎样变？`, `Hold ${tex("\\eta_1")} fixed and drag ${tex("\\eta_2")} while keeping a basis. How does the direction of the level lines of ${tex("g_1")} change?`),
      options: [
        { text: dualCopy(`始终与 ${tex(String.raw`\eta_2`)} 平行，跟着 ${tex(String.raw`\eta_2`)} 转`, `They stay parallel to ${tex(String.raw`\eta_2`)} and rotate with ${tex(String.raw`\eta_2`)}.`), correct: true },
        { text: dualCopy(`始终与 ${tex(String.raw`\eta_1`)} 平行`, `They stay parallel to ${tex(String.raw`\eta_1`)}.`), why: dualCopy("g₁(η₁)=1≠0，沿 η₁ 方向读数在变。", "Since g₁(η₁) = 1, moving along η₁ changes the value.") },
        { text: dualCopy(`始终与 ${tex(String.raw`\eta_1`)} 垂直`, `They stay perpendicular to ${tex(String.raw`\eta_1`)}.`), why: dualCopy("只有 η₂ 恰好与 η₁ 垂直时才如此。", "Only if η₂ happens to be perpendicular to η₁.") },
        { text: dualCopy(`不变，${tex("g_1")} 只由 ${tex(String.raw`\eta_1`)} 决定`, `They do not change: ${tex("g_1")} depends only on ${tex(String.raw`\eta_1`)}.`), why: dualCopy("g₁ 还要满足 g₁(η₂)=0。", "The condition g₁(η₂) = 0 also involves η₂.") },
      ],
      actHint: dualCopy("记下了你的猜测。拖动 η₂，结论随后出现。", "Prediction recorded. Drag η₂ to reveal the result."),
      onReveal: () => redraw(),
      conclusion: dualCopy(`${tex(String.raw`g_1(\eta_2)=0`)}，所以 ${tex("g_1")} 的零线就是 ${tex(String.raw`\eta_2`)} 所在的直线，${tex("g_1=1")} 的线经过 ${tex(String.raw`\eta_1`)} 的终点；同理 ${tex("g_2")} 的等值线都与 ${tex(String.raw`\eta_1`)} 平行。两族等值线织成 ${tex(String.raw`\eta_1`)}、${tex(String.raw`\eta_2`)} 的斜网格，${tex("x")} 所在格点的编号 ${tex("(g_1(x),g_2(x))")} 就是 ${tex("x")} 在这组基下的坐标。`, `Since ${tex(String.raw`g_1(\eta_2)=0`)}, the zero line of ${tex("g_1")} passes through ${tex(String.raw`\eta_2`)} and the line ${tex("g_1=1")} passes through the tip of ${tex(String.raw`\eta_1`)}. Similarly, the level lines of ${tex("g_2")} are parallel to ${tex(String.raw`\eta_1`)}. The two families form an oblique grid for ${tex(String.raw`\eta_1`)}, ${tex(String.raw`\eta_2`)}. Reading the grid at ${tex("x")} gives ${tex("(g_1(x),g_2(x))")}, the coordinates of ${tex("x")} in this basis.`),
    });
    redraw();
    return () => plane.destroy();
  }

  /* ================= §3 双线性函数 ================= */

  const bilCopy = (zh, en) => window.LAI18n?.english ? en : zh;
  const BILINEAR_PRESETS = {
    ns: {
      label: bilCopy("不对称", "Nonsymmetric"),
      A: [[1, 2], [0, 1]],
      x: [1, 1],
      y: [1, 0],
      predict: {
        question: bilCopy(`现在 ${tex("y=\\varepsilon_1")}。${tex("f(x,\\varepsilon_1)")} 作为 ${tex("x")} 的线性函数，系数由 ${tex("A")} 的哪一部分给出？`, `Set ${tex("y=\\varepsilon_1")}. Which part of ${tex("A")} gives the coefficients of ${tex("f(x,\\varepsilon_1)")} as a linear functional in ${tex("x")}?`),
        options: [
          { text: bilCopy(`${tex("A")} 的第 1 列`, `The first column of ${tex("A")}`), correct: true },
          { text: bilCopy(`${tex("A")} 的第 1 行`, `The first row of ${tex("A")}`), why: bilCopy("第 1 行给出 f(ε₁,y) 的系数，那是固定 x=ε₁ 的情形。", "The first row gives the coefficients of f(ε₁,y), with x = ε₁ held fixed.") },
          { text: bilCopy(`只有 ${tex("a_{11}")}`, `Only ${tex("a_{11}")}`), why: bilCopy("f(x,ε₁)=a₁₁x₁+a₂₁x₂，a₂₁ 也参与。", "Since f(x,ε₁) = a₁₁x₁ + a₂₁x₂, both entries matter.") },
          { text: bilCopy(`${tex("A")} 的行列式`, `The determinant of ${tex("A")}`), why: bilCopy("行列式只是一个数，定不出一族直线的方向。", "The determinant does not determine the direction of the level lines.") },
        ],
        conclusion: bilCopy(`${tex("f(x,y)=x^T(Ay)")}，固定 ${tex("y")} 后系数是 ${tex("Ay")}。${tex(String.raw`y=\varepsilon_1`)} 时 ${tex("Ay")} 就是 ${tex("A")} 的第 1 列 ${tex("(a_{11},a_{21})^T=(1,0)^T")}，等值线是竖直的。${tex("y")} 一动，系数 ${tex("Ay")} 跟着变，等值线可能转动，间距也可能改变。`, `Write ${tex("f(x,y)=x^T(Ay)")}. Holding ${tex("y")} fixed gives coefficient vector ${tex("Ay")}. At ${tex(String.raw`y=\varepsilon_1`)}, ${tex("Ay")} is the first column of ${tex("A")}, namely ${tex("(a_{11},a_{21})^T=(1,0)^T")}, so the level lines are vertical. Changing ${tex("y")} changes ${tex("Ay")} and can rotate the lines or change their spacing.`),
      },
    },
    sym: {
      label: bilCopy("对称", "Symmetric"),
      A: [[2, 1], [1, 2]],
      x: [0.5, 1.5],
      y: [1, 0.5],
      predict: {
        question: bilCopy(`${tex("A=A^T")}。交换 ${tex("x")} 与 ${tex("y")}，读数 ${tex("f(x,y)")} 怎样变？`, `Suppose ${tex("A=A^T")}. What happens to ${tex("f(x,y)")} if you swap ${tex("x")} and ${tex("y")}?`),
        options: [
          { text: bilCopy("不变", "It stays the same"), correct: true },
          { text: bilCopy("变号", "It changes sign"), why: bilCopy("变号是反对称的情形，这里 A=Aᵀ。", "That is the skew-symmetric case; here A = Aᵀ.") },
          { text: bilCopy("一般会变", "It generally changes"), why: bilCopy("A 对称时 xᵀAy=(xᵀAy)ᵀ=yᵀAx。", "For symmetric A, xᵀAy = (xᵀAy)ᵀ = yᵀAx.") },
          { text: bilCopy("变成 0", "It becomes zero"), why: bilCopy("f(y,x)=f(x,y)，一般不为 0。", "We have f(y,x) = f(x,y), which need not be zero.") },
        ],
        conclusion: bilCopy(`${tex("f(y,x)=y^TAx")} 是一个数，等于它的转置 ${tex("x^TA^Ty")}，而 ${tex("A^T=A")}，所以 ${tex("f(y,x)=x^TAy=f(x,y)")}。${tex("A")} 对称时，固定 ${tex("y")} 看 ${tex("x")} 与固定 ${tex("x")} 看 ${tex("y")} 用的是同一个矩阵；切换到“不对称”并交换预设向量，可以看到读数不同。`, `The scalar ${tex("f(y,x)=y^TAx")} equals its transpose ${tex("x^TA^Ty")}. Since ${tex("A^T=A")}, we obtain ${tex("f(y,x)=x^TAy=f(x,y)")}. With symmetric ${tex("A")}, the same matrix determines the coefficients whether you fix ${tex("y")} and vary ${tex("x")} or fix ${tex("x")} and vary ${tex("y")}. Try switching to Nonsymmetric and swapping the preset vectors: the values then differ.`),
      },
    },
    deg: {
      label: bilCopy("退化", "Degenerate"),
      A: [[1, 1], [1, 1]],
      x: [1, 1],
      y: [1, 0.5],
      predict: {
        question: bilCopy(`${tex("A=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}")}。是否有非零的 ${tex("y")}，使 ${tex("f(x,y)")} 对一切 ${tex("x")} 都等于 0？`, `For ${tex("A=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}")}, does some nonzero ${tex("y")} make ${tex("f(x,y)")} zero for every ${tex("x")}?`),
        options: [
          { text: bilCopy(`有，${tex("y")} 沿 ${tex("(1,-1)")} 方向`, `Yes, if ${tex("y")} points in direction ${tex("(1,-1)")}.`), correct: true },
          { text: bilCopy(`没有，因为 ${tex(String.raw`A\ne0`)}`, `No, because ${tex(String.raw`A\ne0`)}.`), why: bilCopy("A≠0 不够，这里 |A|=0。", "A nonzero matrix can be singular: here |A| = 0.") },
          { text: bilCopy(`有，${tex("y")} 沿 ${tex("(1,1)")} 方向`, `Yes, if ${tex("y")} points in direction ${tex("(1,1)")}.`), why: bilCopy("f(x,(1,1))=2x₁+2x₂，不恒为 0。", "With y = (1,1), the form is 2x₁ + 2x₂, which is not identically zero.") },
          { text: bilCopy(`只有 ${tex("y=0")}`, `Only ${tex("y=0")}.`), why: bilCopy("把 y 拖到 (1,−1) 看看。", "Try dragging y to (1,−1).") },
        ],
        conclusion: bilCopy(`${tex("Ay=0")} 有非零解 ${tex("y=(1,-1)^T")}，这时 ${tex(String.raw`f(\cdot,y)`)} 是零函数，画面上的等值线全部消失。${tex("|A|=0")}，${tex("f")} 退化；${tex(String.raw`|A|\ne0`)} 时只有 ${tex("y=0")} 才会这样。`, `The equation ${tex("Ay=0")} has the nonzero solution ${tex("y=(1,-1)^T")}. Then ${tex(String.raw`f(\cdot,y)`)} is identically zero, and the diagram has no separate level lines. Here ${tex("|A|=0")} and ${tex("f")} is degenerate. If ${tex(String.raw`|A|\ne0`)}, this occurs only at ${tex("y=0")}.`),
      },
    },
  };

  function bilinearLab(root) {
    const lab = K.labShell(root, {
      title: bilCopy("固定一个变量，得到一个线性函数", "Fix one argument to get a linear functional"),
      task: bilCopy(`${tex("f(x,y)=x^TAy")}。固定朱色的 ${tex("y")}，${tex(String.raw`f(\cdot,y)`)} 就是 ${tex("x")} 的线性函数，绿色直线是它的等值线，紫色箭头 ${tex("Ay")} 是它们的法向。拖动 ${tex("y")} 看这族直线怎样转动，拖动 ${tex("x")} 读出 ${tex("f(x,y)")}。`, `Write ${tex("f(x,y)=x^TAy")}. With the red vector ${tex("y")} held fixed, ${tex(String.raw`f(\cdot,y)`)} is a linear functional in ${tex("x")}. The green lines are its level lines; the purple vector ${tex("Ay")} is normal to them when nonzero. Drag ${tex("y")} to change the level lines, or drag ${tex("x")} to read ${tex("f(x,y)")}.`),
    });
    const state = { key: "ns", mode: "fixY", x: [1, 1], y: [1, 0] };
    const toolbar = el("div", "ch7l-toolbar");
    // the two mode chips form one segmented control; the swap action sits beside it as a plain button
    const modeRow = el("div", "ch10l-moderow");
    const modes = el("div", "ch7l-toolbar");
    modeRow.append(modes);
    const gateHost = el("div");
    const body = el("div", "ch7l-body");
    const stage = el("div", "ch7l-stage");
    const side = el("aside", "ch7l-side");
    const readCard = el("div", "ch7l-card");
    const matCard = el("div", "ch7l-card");
    side.append(readCard, matCard);
    body.append(stage, side);
    const result = el("div", "ch7l-result");
    // title → prediction → the mode switches and the picture
    lab.append(toolbar, gateHost, modeRow, body, result);
    const plane = K.plane2d(stage, { extent: 3.2, hint: bilCopy("拖动 x、y（每次四分之一格）", "Drag x or y in quarter-unit steps."), label: bilCopy("双线性函数的等值线", "Level lines of a bilinear form"), spreadLabels: true });
    let flow = null;
    gateHost.addEventListener("click", () => redraw());

    const A = () => K.mat(BILINEAR_PRESETS[state.key].A);

    function redraw() {
      const a = A();
      const x = fv(state.x);
      const y = fv(state.y);
      const fixY = state.mode === "fixY";
      const coef = fixY ? K.matVec(a, y) : K.matVec(K.transpose(a), x);
      const value = dot(x, K.matVec(a, y));
      const free = fixY ? "x" : "y";
      // answer lines and readouts wait until the student has predicted and acted
      const open = Boolean(flow?.revealed);
      plane.setDraw((d) => {
        d.grid(undefined, { alpha: 0.35 });
        d.axes();
        if (open && !K.isZeroVec(coef)) {
          levelLines(d, coef.map(num), { label: "f", color: "subspace", zeroColor: "subspace", zeroLabel: "f=0" });
          /*
           * The coefficient vector Ay (or Aᵀx) is normal to the level lines: a
           * right-angle mark where it leaves the line f=0. A long vector is
           * drawn shortened, keeping its direction.
           */
          const c = coef.map(num);
          const L = Math.hypot(c[0], c[1]);
          // a long vector stops short of the edge band where the level lines are numbered
          const room = Math.min(d.halfW, d.halfH) * 0.74;
          const k = L > room ? room / L : 1;
          const tip = [c[0] * k, c[1] * k];
          const n = [c[0] / L, c[1] / L];
          const t = [-n[1], n[0]];
          const m = 14 / d.scale;
          d.polyline([[t[0] * m, t[1] * m], [t[0] * m + n[0] * m, t[1] * m + n[1] * m], [n[0] * m, n[1] * m]], "subspace", { width: 1.5 });
          d.arrow([0, 0], tip, "image", { width: 2.8, dash: k < 1 ? [7, 4] : undefined, label: k < 1 ? bilCopy(`${fixY ? "Ay" : "Aᵀx"} 的方向`, `dir. ${fixY ? "Ay" : "Aᵀx"}`) : fixY ? "Ay" : "Aᵀx" });
        }
        d.arrow([0, 0], state.y, "v2", { width: fixY ? 3.4 : 2.4, label: "y" });
        d.arrow([0, 0], state.x, "v1", { width: fixY ? 2.4 : 3.4, label: "x" });
        if (open) pointLabel(d, fixY ? state.x : state.y, `f(x,y)=${minus(M().formatF(value))}`, "text", 16);
      });
      const fixedName = fixY ? "y" : "x";
      const coefTex = fixY ? "Ay" : "A^Tx";
      let html = `<h4>${bilCopy(`固定 ${tex(fixedName)}，${tex("f")} 是 ${tex(free)} 的线性函数`, `Fix ${tex(fixedName)} to make ${tex("f")} linear in ${tex(free)}`)}</h4>
        <ul class="ch10l-readout"><li>${tex(`${coefTex}=${K.latexVec(coef)}`)}</li>`;
      html += K.isZeroVec(coef)
        ? `<li class="ch7l-bad">${bilCopy(`${tex(coefTex)} 是零向量：对一切 ${tex(free)}，${tex("f(x,y)=0")}。`, `The coefficient vector ${tex(coefTex)} is zero: ${tex("f(x,y)=0")} for every ${tex(free)}.`)}</li>`
        : `<li>${tex(`f(x,y)=${formTex(coef, [`${free}_1`, `${free}_2`])}`)}</li><li class="ch7l-muted" data-bil-normal>${bilCopy(`紫色箭头 ${tex(coefTex)} 与每条等值线垂直；沿它的方向 ${tex("f")} 增长最快。`, `The purple vector ${tex(coefTex)} is perpendicular to each level line. The value of ${tex("f")} increases fastest in its direction.`)}</li>`;
      html += `<li>${tex(`f(x,y)=x^TAy=${lf(value)}`)}</li></ul>`;
      readCard.innerHTML = open ? html : `<h4>${bilCopy(`固定 ${tex(fixedName)}，${tex("f")} 是 ${tex(free)} 的线性函数`, `Fix ${tex(fixedName)} to make ${tex("f")} linear in ${tex(free)}`)}</h4><p class="ch7l-muted">${bilCopy("先在上方猜一猜，再动手操作一次，等值线和读数随后出现。", "Make a prediction, then interact to reveal the level lines and value.")}</p>`;
      const detA = K.det(a);
      matCard.innerHTML = `<h4>${bilCopy("度量矩阵", "Matrix of the bilinear form")}</h4><div>${texD(`A=${K.latexMatrix(a)},\\quad |A|=${lf(detA)}`)}</div>
        <p><span class="ch10l-badge${isZero(detA) ? " is-off" : ""}">${isZero(detA) ? bilCopy("退化", "Degenerate") : bilCopy("非退化", "Nondegenerate")}</span> <span class="ch7l-muted">${K.eqMat(a, K.transpose(a)) ? bilCopy(`${tex("A=A^T")}，${tex("f")} 对称`, `${tex("A=A^T")}, so ${tex("f")} is symmetric.`) : bilCopy(`${tex("A\\ne A^T")}，${tex("f(x,y)")} 与 ${tex("f(y,x)")} 一般不同`, `${tex("A\\ne A^T")}, so ${tex("f(x,y)")} and ${tex("f(y,x)")} need not agree.`)}</span></p>`;
    }

    const handle = (key, color) => ({
      name: key,
      color,
      snap: 0.25,
      limit: 2.75,
      get: () => state[key],
      set: (p) => {
        state[key] = p;
        redraw();
      },
      end: () => flow?.acted(),
    });
    plane.setHandles([handle("x", "drag"), handle("y", "drag")]);

    function newFlow() {
      flow = K.predictFlow(gateHost, result, {
        ...BILINEAR_PRESETS[state.key].predict,
        actHint: {
          sym: bilCopy("记下了你的猜测。点“交换 x、y”，结论随后出现。", "Prediction recorded. Swap x and y to reveal the result."),
          ns: bilCopy("记下了你的猜测。拖动 x 或 y，结论随后出现；点“y=ε₁”让 y 回到 ε₁。", "Prediction recorded. Drag x or y to reveal the result, or use y = ε₁ to reset y."),
        }[state.key] || bilCopy("记下了你的猜测。拖动 y，结论随后出现。", "Prediction recorded. Drag y to reveal the result."),
        onReveal: () => redraw(),
      });
    }

    function setMode(mode) {
      state.mode = mode;
      modeChips.forEach((b) => b.classList.toggle("is-active", b.dataset.key === mode));
      redraw();
    }

    modes.innerHTML = `<button type="button" class="ch7l-chip is-active" data-key="fixY">${bilCopy(`固定 ${tex("y")}，看 ${tex("x")}`, `Fix ${tex("y")}; vary ${tex("x")}`)}</button><button type="button" class="ch7l-chip" data-key="fixX">${bilCopy(`固定 ${tex("x")}，看 ${tex("y")}`, `Fix ${tex("x")}; vary ${tex("y")}`)}</button>`;
    modeRow.insertAdjacentHTML("beforeend", `<button type="button" class="ch7l-btn" data-swap>${bilCopy(`交换 ${tex("x")}、${tex("y")}`, `Swap ${tex("x")} and ${tex("y")}`)}</button><button type="button" class="ch7l-btn" data-yeps>${tex("y=\\varepsilon_1")}</button>`);
    const modeChips = [...modes.querySelectorAll(".ch7l-chip")];
    modeChips.forEach((b) => b.addEventListener("click", () => setMode(b.dataset.key)));
    modeRow.querySelector("[data-swap]").addEventListener("click", () => {
      [state.x, state.y] = [state.y, state.x];
      redraw();
      flow?.acted();
    });
    // the prediction asks about y=ε₁: one click brings y back there after a drag
    modeRow.querySelector("[data-yeps]").addEventListener("click", () => {
      state.y = [1, 0];
      redraw();
      flow?.acted();
    });

    K.chips(
      toolbar,
      Object.entries(BILINEAR_PRESETS).map(([k, v]) => [k, v.label]),
      (k) => {
        const p = BILINEAR_PRESETS[k];
        state.key = k;
        state.x = p.x.slice();
        state.y = p.y.slice();
        newFlow();
        redraw();
      },
      state.key,
    );
    newFlow();
    redraw();
    return () => plane.destroy();
  }

  /* ================= ＊§4 辛空间 ================= */

  const symCopy = (zh, en) => window.LAI18n?.english ? en : zh;
  const SYMPLECTIC_MAPS = {
    shear: { label: symCopy("剪切", "Shear"), K: [[1, 1], [0, 1]] },
    squeeze: { label: symCopy("挤压", "Squeeze"), K: [[2, 0], [0, "1/2"]] },
    rotate: { label: symCopy("旋转 90°", "Rotate 90°"), K: [[0, -1], [1, 0]] },
    stretch: { label: symCopy("横向拉伸", "Horizontal stretch"), K: [[2, 0], [0, 1]] },
    swap: { label: symCopy("交换坐标", "Swap coordinates"), K: [[0, 1], [1, 0]] },
  };

  function symplecticLab(root) {
    const lab = K.labShell(root, {
      title: symCopy("保持有向面积的变换", "Transformations that preserve signed area"),
      task: symCopy(`${tex(String.raw`\omega(x,y)=x_1y_2-x_2y_1`)} 是 ${tex("x")}、${tex("y")} 张成的平行四边形的有向面积。选一个线性变换 ${tex("K")}，比较虚线框（${tex("x")}、${tex("y")}）与实色框（${tex("Kx")}、${tex("Ky")}）：长度、夹角、${tex(String.raw`\omega`)} 各变了没有。剪切时可以拖动滑块 ${tex("s")}，让上边沿水平线滑动。`, `${tex(String.raw`\omega(x,y)=x_1y_2-x_2y_1`)} is the signed area spanned by ${tex("x")} and ${tex("y")}. Choose a linear map ${tex("K")}, then compare the dashed original (${tex("x")}, ${tex("y")}) with the solid image (${tex("Kx")}, ${tex("Ky")}). What happens to lengths, the angle, and ${tex(String.raw`\omega`)}? With Shear selected, vary ${tex("s")} to slide the top edge horizontally when the base lies on the horizontal axis.`),
    });
    const state = { key: "shear", x: [1.5, 0], y: [0.5, 1.25], t: 1, s: 1 };
    const toolbar = el("div", "ch7l-toolbar");
    const gateHost = el("div");
    const body = el("div", "ch7l-body");
    const stage = el("div", "ch7l-stage");
    const side = el("aside", "ch7l-side");
    const readCard = el("div", "ch7l-card");
    const matCard = el("div", "ch7l-card");
    const shearCard = el("div", "ch7l-card");
    shearCard.innerHTML = `<label class="ch10l-range"><span>${symCopy(`剪切量 ${tex("s")}`, `Shear parameter ${tex("s")}`)}</span><input type="range" min="-2" max="2" step="0.25" value="1" data-shear aria-label="${symCopy("剪切量 s", "Shear parameter s")}" /><b data-shear-v>1</b></label>`;
    // swapping x and y reverses the orientation of the parallelogram: ω(y,x)=−ω(x,y)
    const swapRow = el("div", "ch7l-actions");
    swapRow.innerHTML = `<button type="button" class="ch7l-btn" data-swapxy>${symCopy(`交换 ${tex("x")}、${tex("y")}`, `Swap ${tex("x")} and ${tex("y")}`)}</button>`;
    side.append(swapRow, shearCard, readCard, matCard);
    body.append(stage, side);
    const result = el("div", "ch7l-result");
    lab.append(toolbar, gateHost, body, result);
    const plane = K.plane2d(stage, { extent: 3.6, hint: symCopy("拖动 x、y（每次四分之一格）", "Drag x or y in quarter-unit steps."), label: symCopy("有向面积与线性变换", "Signed area under linear transformations"), spreadLabels: true });
    let flow = null;
    gateHost.addEventListener("click", () => redraw());
    let raf = 0;

    const omega = (u, v) => det2(u, v);
    const len = (v) => Math.hypot(v[0], v[1]);
    const angle = (u, v) => {
      const product = len(u) * len(v);
      if (product === 0) return null;
      const c = (u[0] * v[0] + u[1] * v[1]) / product;
      return (Math.acos(Math.max(-1, Math.min(1, c))) * 180) / Math.PI;
    };
    const fmt = (v) => window.LANumber.decimal(v, 2);
    // exact when the value is a simple fraction (a length like 3/2, an angle like 90°), otherwise ≈
    const shown = (v) => {
      const f = M().fromNumber(v, 64);
      return Math.abs(f.n / f.d - v) < 1e-9 ? minus(M().formatF(f)) : `≈${Math.round(v * 10) / 10}`;
    };

    const shownAngle = (u, v) => {
      const a = angle(u, v);
      return a === null ? symCopy("未定义", "Undefined") : `${shown(a)}°`;
    };

    const shearOn = () => state.key === "shear";
    const shearK = () => [[1, fq(state.s)], [0, 1]].map((r) => r.map((v) => (typeof v === "number" ? F(v) : v)));

    function redraw() {
      shearCard.hidden = !shearOn();
      const Kf = shearOn() ? shearK() : K.mat(SYMPLECTIC_MAPS[state.key].K);
      const Kn = Kf.map((r) => r.map(num));
      const t = state.t;
      const Kt = Kn.map((r, i) => r.map((v, j) => (1 - t) * (i === j ? 1 : 0) + t * v));
      const app = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
      const x = fv(state.x);
      const y = fv(state.y);
      const Kx = K.matVec(Kf, x);
      const Ky = K.matVec(Kf, y);
      const w0 = omega(x, y);
      const w1 = omega(Kx, Ky);
      const detK = K.det(Kf);
      const keeps = M().eq(detK, F(1));
      const kx = app(Kt, state.x);
      const ky = app(Kt, state.y);
      // answer lines and readouts wait until the student has predicted and acted
      const open = Boolean(flow?.revealed);
      plane.setDraw((d) => {
        d.grid(undefined, { alpha: 0.35 });
        d.axes();
        const sum = (u, v) => [u[0] + v[0], u[1] + v[1]];
        // the parallelogram of x, y: the ghost of the image (same colour, dashed, light fill)
        d.polygon([[0, 0], state.x, sum(state.x, state.y), state.y], "image", { dash: [5, 5], width: 1.4, alpha: 0.6, fillAlpha: 0.07 });
        if (open && shearOn()) shearGuides(d, kx, ky);
        // Kx, Ky and their parallelogram are images; whether ω is kept shows in the readout, not in a hue.
        const tone = "image";
        d.polygon([[0, 0], kx, sum(kx, ky), ky], tone, { width: 1.8, fillAlpha: 0.16 });
        d.arrow([0, 0], kx, tone, { width: 2.6, label: "Kx", ldy: 14 });
        d.arrow([0, 0], ky, tone, { width: 2.6, label: "Ky" });
        d.arrow([0, 0], state.x, "v1", { width: 1.8, alpha: 0.75, label: "x" });
        d.arrow([0, 0], state.y, "v2", { width: 1.8, alpha: 0.75, label: "y" });
      });
      const Kxn = Kx.map(num);
      const Kyn = Ky.map(num);
      readCard.innerHTML = `<h4>${symCopy("比较", "Comparison")}</h4>
        <table class="ch7l-table"><thead><tr><th></th><th>${tex("x,y")}</th><th>${tex("Kx,Ky")}</th></tr></thead><tbody>
        <tr><td>${symCopy("长度", "Lengths")}</td><td>${shown(len(state.x))}, ${shown(len(state.y))}</td><td>${shown(len(Kxn))}, ${shown(len(Kyn))}</td></tr>
        <tr><td>${symCopy("夹角", "Angle")}</td><td>${shownAngle(state.x, state.y)}</td><td>${shownAngle(Kxn, Kyn)}</td></tr>
        <tr><td>${tex("\\omega")}</td><td>${open ? minus(M().formatF(w0)) : "?"}</td><td>${open ? minus(M().formatF(w1)) : "?"}</td></tr></tbody></table>
        ${isZero(w0) ? `<p class="ch7l-muted">${symCopy(`${tex("x")}、${tex("y")} 共线，平行四边形压扁，${tex(String.raw`\omega(x,y)=0`)}。`, `The vectors ${tex("x")} and ${tex("y")} are linearly dependent. The parallelogram collapses and ${tex(String.raw`\omega(x,y)=0`)}.`)}</p>` : ""}`;
      if (!open) {
        matCard.innerHTML = `<h4>${symCopy("变换矩阵", "Transformation matrix")}</h4><div>${texD(`K=${K.latexMatrix(Kf)}`)}</div><p class="ch7l-muted">${symCopy(`先在上方猜一猜，再动手操作一次，${tex("\\omega")} 的读数随后出现。`, `Make a prediction and then interact to reveal the values of ${tex("\\omega")}.`)}</p>`;
        return;
      }
      const base = shearOn()
        ? state.x[0] !== 0 && state.x[1] === 0 && state.y[1] !== 0
          ? `<p class="ch7l-muted" data-sym-base>${symCopy(`底边 ${tex("x")} 不动，上边沿水平虚线滑动，高 ${tex("h")} 不变：同底同高，面积相等。`, `The base ${tex("x")} stays fixed and the top edge slides along the dashed line. The height ${tex("h")} and the base are unchanged, so the area is unchanged.`)}</p>`
          : `<p class="ch7l-muted" data-sym-base>${symCopy(`每个点沿水平虚线滑动。把 ${tex("x")} 拖回 ${tex("x_1")} 轴，可以看到同底同高。`, `Each point slides along a horizontal line. Move ${tex("x")} onto the ${tex("x_1")}-axis to compare the same base and height.`)}</p>`
        : "";
      matCard.innerHTML = `<h4>${symCopy("变换矩阵", "Transformation matrix")}</h4><div>${texD(`K=${K.latexMatrix(Kf)},\\quad |K|=${lf(detK)}`)}</div>
        <div>${texD(`\\omega(Kx,Ky)=|K|\\,\\omega(x,y)`)}</div>
        <p><span class="ch10l-badge${keeps ? "" : " is-off"}">${keeps ? symCopy(`${tex("K")} 保持 ${tex("\\omega")}`, `${tex("K")} preserves ${tex("\\omega")}`) : symCopy(`${tex("K")} 不保持 ${tex("\\omega")}`, `${tex("K")} does not preserve ${tex("\\omega")}`)}</span></p>${base}
        <p data-sym-swap>${tex(`\\omega(y,x)=${lf(M().neg(w0))}=-\\omega(x,y)`)}</p>
        <p class="ch7l-muted">${symCopy(`交换 ${tex("x")}、${tex("y")}，平行四边形的定向反过来，${tex("\\omega")} 变号；所以 ${tex("\\omega(x,x)=0")}。`, `Swapping ${tex("x")} and ${tex("y")} reverses orientation and changes the sign of ${tex("\\omega")}. In particular, ${tex("\\omega(x,x)=0")}.`)}</p>`;
    }

    /*
     * A shear moves every point along its horizontal line. With x on the x₁ axis
     * the base Ox stays put and the top edge slides along the line x₂ = y₂: same
     * base, same height, same area.
     */
    function shearGuides(d, kx, ky) {
      const [x, y] = [state.x, state.y];
      const tops = [y, [x[0] + y[0], x[1] + y[1]]];
      tops.forEach((q) => d.line([0, q[1]], [1, 0], "axis", { width: 1, dash: [2, 3] }));
      if (x[1] !== 0) d.line([0, x[1]], [1, 0], "axis", { width: 1, dash: [2, 3] });
      if (x[0] !== 0 && x[1] === 0 && y[1] !== 0) {
        d.segment([0, 0], x, "v1", { width: 8, alpha: 0.18 });
        [y, ky].forEach((q, i) => d.segment([q[0], 0], q, "axis", { width: 1.3, dash: [4, 3] }));
        const h = M().formatF(fq(Math.abs(y[1])));
        d.text([ky[0], ky[1] / 2], `h=${h}`, "axis", { dx: 8, align: "left", font: "600 12px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" });
      }
    }

    function animate() {
      cancelAnimationFrame(raf);
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        state.t = 1;
        redraw();
        return;
      }
      const start = performance.now();
      const step = (now) => {
        state.t = Math.min(1, (now - start) / 600);
        redraw();
        if (state.t < 1) raf = requestAnimationFrame(step);
      };
      state.t = 0;
      raf = requestAnimationFrame(step);
    }

    const handle = (key, color) => ({
      name: key,
      color,
      snap: 0.25,
      limit: 2.5,
      get: () => state[key],
      set: (p) => {
        state[key] = p;
        redraw();
      },
      end: () => flow?.acted(),
    });
    plane.setHandles([handle("x", "drag"), handle("y", "drag")]);

    swapRow.querySelector("[data-swapxy]").addEventListener("click", () => {
      [state.x, state.y] = [state.y, state.x];
      redraw();
      flow?.acted();
    });

    const shearIn = shearCard.querySelector("[data-shear]");
    shearIn.addEventListener("input", () => {
      cancelAnimationFrame(raf);
      state.s = Number(shearIn.value);
      state.t = 1;
      shearCard.querySelector("[data-shear-v]").textContent = M().formatF(fq(state.s)).replace("-", "−");
      redraw();
      flow?.acted();
    });

    K.chips(
      toolbar,
      Object.entries(SYMPLECTIC_MAPS).map(([k, v]) => [k, v.label]),
      (k) => {
        state.key = k;
        animate();
        flow?.acted();
      },
      state.key,
    );
    flow = K.predictFlow(gateHost, result, {
      question: symCopy(`剪切 ${tex("K=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}")} 可能改变 ${tex("x")}、${tex("y")} 的长度和夹角。${tex("\\omega(Kx,Ky)")} 与 ${tex("\\omega(x,y)")} 相比怎样？`, `A shear ${tex("K=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}")} can change the lengths of ${tex("x")} and ${tex("y")} and the angle between them. How does ${tex("\\omega(Kx,Ky)")} compare with ${tex("\\omega(x,y)")}?`),
      options: [
        { text: symCopy("相等", "It is unchanged"), correct: true },
        { text: symCopy("变大", "It increases"), why: symCopy("拖动 x、y 看表格：ω 一栏的两个数始终相同。", "Drag x or y and compare the two entries in the ω row for the shear. They always agree.") },
        { text: symCopy("变号", "It changes sign"), why: symCopy("变号需要 |K|<0，剪切的 |K|=1。", "The shear has |K| = 1. For nonzero signed area, a negative determinant would reverse its sign.") },
        { text: symCopy(`取决于 ${tex("x")}、${tex("y")}`, `It depends on ${tex("x")} and ${tex("y")}.`), why: symCopy("ω(Kx,Ky)=|K|ω(x,y) 对一切 x、y 成立。", "The factor is |K| for every x and y, since ω(Kx,Ky) = |K|ω(x,y).") },
      ],
      actHint: symCopy("记下了你的猜测。拖动 x、y 或换一个变换，结论随后出现。", "Prediction recorded. Drag either vector or choose a transformation to reveal the conclusion."),
      onReveal: () => redraw(),
      conclusion: symCopy(`${tex(String.raw`\omega(Kx,Ky)=|K|\,\omega(x,y)`)}。剪切、挤压与旋转的 ${tex("|K|=1")}，有向面积不变，尽管长度与夹角都可能改变；横向拉伸 ${tex("|K|=2")}，面积加倍；交换坐标 ${tex("|K|=-1")}，有向面积变号。平面上保持 ${tex(String.raw`\omega`)} 的线性变换恰好是 ${tex("|K|=1")} 的变换。`, `We have ${tex(String.raw`\omega(Kx,Ky)=|K|\,\omega(x,y)`)}. The shear, squeeze, and rotation all have ${tex("|K|=1")}, so signed area is unchanged even if lengths or angles change. The horizontal stretch has ${tex("|K|=2")} and doubles the area. Swapping coordinates has ${tex("|K|=-1")} and reverses the sign. In the plane, preserving ${tex(String.raw`\omega`)} is equivalent to ${tex("|K|=1")}.`),
    });
    redraw();
    return () => {
      cancelAnimationFrame(raf);
      plane.destroy();
    };
  }

  /* ---------- theorem blocks ---------- */

  function renderFormal(root, section) {
    const f = section.theory;
    const copy = ["linear-functional", "dual-space", "bilinear-form", "symplectic-space"].includes(section.id) ? lfCopy : (zh) => zh;
    if (!root || !f) return;
    const ponder = (p) =>
      p ? `<details class="ch3l-ponder"><summary><span>${copy("停一下", "Pause and think")}</span>${p.q}</summary><p>${p.a}</p></details>` : "";
    root.innerHTML = `<h2>${copy("定理与方法", "Theorems and methods")}</h2><div class="ch7l-formal">${f.blocks
      .map(
        (b) =>
          `<article class="ch7l-theorem"><h3>${b.title}</h3>${b.tex ? `<div class="ch7l-theorem-math">${texD(b.tex)}</div>` : ""}${b.text ? `<p>${b.text}</p>` : ""}${ponder(b.ponder)}</article>`,
      )
      .join("")}${f.pitfalls?.length ? `<div class="ch7l-pitfalls"><h3>${copy("容易错在哪里", "Common pitfalls")}</h3><ul>${f.pitfalls.map((p) => `<li>${p}</li>`).join("")}</ul></div>` : ""}</div>`;
  }

  /* Theorem blocks always; a lab when given, moved above the theorem blocks. */
  function register(id, lab) {
    defineLessonRenderer("ch10", id, {
      formal: (root, section) => renderFormal(root, section),
      interactive: lab
        ? (root, section, page) => {
            if (!root) return undefined;
            const formal = page?.querySelector(`#${CSS.escape(section.id)}-formal`);
            if (formal && formal.compareDocumentPosition(root) & Node.DOCUMENT_POSITION_FOLLOWING) formal.before(root);
            return lab(root, section);
          }
        : undefined,
    });
  }

  register("linear-functional", functionalLab);
  register("dual-space", dualLab);
  register("bilinear-form", bilinearLab);
  register("symplectic-space", symplecticLab);
})();
