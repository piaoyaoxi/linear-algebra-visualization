/* Chapter 5 geometry-first interactive layer. */
(() => {
  const s4Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const s3Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const s2Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const s1Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const M = () => window.Ch5Math;
  const inline = (s) => (window.texInline ? window.texInline(s) : s);
  const $ = (r, s) => r.querySelector(s);
  const $$ = (r, s) => [...r.querySelectorAll(s)];
  const fmt = (v, d = 3) => M().formatNum(v, d);
  // readings shown to students use a true minus sign
  const num = (v, d = 3) => fmt(v, d).replace(/^-/, "−");
  const TAU = Math.PI * 2;

  function eigen(A) {
    const a = A[0][0],
      b = A[0][1],
      c = A[1][1];
    const angle = 0.5 * Math.atan2(2 * b, a - c);
    return {
      values: M().eigenvalues2(A),
      vectors: [
        [Math.cos(angle), Math.sin(angle)],
        [-Math.sin(angle), Math.cos(angle)],
      ],
    };
  }

  function arrow(ctx, a, b, color, width = 2) {
    const dx = b.x - a.x,
      dy = b.y - a.y,
      len = Math.hypot(dx, dy) || 1;
    const ux = dx / len,
      uy = dy / len,
      s = 8;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - ux * s - uy * s * 0.55, b.y - uy * s + ux * s * 0.55);
    ctx.lineTo(b.x - ux * s + uy * s * 0.55, b.y - uy * s - ux * s * 0.55);
    ctx.closePath();
    ctx.fill();
  }

  function counts(inn) {
    return `<div class="qv-counts"><span>${s3Text("正", "+")}<strong>${inn.p}</strong></span><span>${s3Text("负", "−")}<strong>${inn.q}</strong></span><span>${s3Text("零", "0")}<strong>${inn.zero}</strong></span></div>`;
  }

  function mountS1(root) {
    root.innerHTML = `<h2>${s1Text("交互实验", "Interactive experiment")}</h2><div class="qv-lab"><header class="qv-head"><h3>${s1Text("矩阵变了，曲面上的同一个高度没有变", "Different matrices, same height")}</h3><p>${window.LAI18n?.english ? `Choose a substitution and a test vector. Compare the height of the original surface ${inline("A")} at ${inline("x=Cy")} with that of the transformed surface ${inline("B=C^TAC")} at ${inline("y")}.` : `选择变量替换，再选择测试向量。左边在 ${inline("x=Cy")} 处读 ${inline("A")} 的曲面高度，右边在 ${inline("y")} 处读 ${inline("B=C^TAC")} 的曲面高度。`}</p></header><div data-s1-gate></div><div class="ch5-toolbar" role="group" aria-label="${s1Text("变量替换预设", "Substitution presets")}">${[
      ["identity", s1Text("不变", "Identity")],
      ["swap", s1Text("交换变量", "Swap variables")],
      ["shear", s1Text("剪切", "Shear")],
      ["scale", s1Text("缩放", "Scale")],
      ["singular", s1Text("奇异压缩", "Singular collapse")],
    ]
      .map(([k, l], i) => `<button type="button" ${i ? "" : 'class="is-active"'} data-s1-preset="${k}">${l}</button>`)
      .join(
        "",
      )}</div><div class="qv-same"><figure><canvas data-s1-a-canvas></canvas><figcaption>${window.LAI18n?.english ? `Compute ${inline("x=Cy")}, then read ${inline("x^TAx")}.` : `先算 ${inline("x=Cy")}，再看 ${inline("x^TAx")}`}</figcaption></figure><div class="qv-equals"><strong data-s1-eq>?</strong><span data-s1-eq-copy>${s1Text(s1Text("两根高度杆", "Height markers"), "Height markers")}</span></div><figure><canvas data-s1-b-canvas></canvas><figcaption>${window.LAI18n?.english ? `Read ${inline("y^TBy")} directly in the ${inline("y")} coordinates.` : `在 ${inline("y")} 坐标中直接看 ${inline("y^TBy")}`}</figcaption></figure></div><div class="ch5-toolbar" role="group" aria-label="${s1Text("测试向量", "Test vectors")}">${[
      ["e1", "y=(1,0)"],
      ["e2", "y=(0,1)"],
      ["sum", "y=(1,1)"],
    ]
      .map(([k, l], i) => `<button type="button" ${i ? "" : 'class="is-active"'} data-s1-y="${k}">${inline(l)}</button>`)
      .join(
        "",
      )}</div><div class="qv-data"><div><span>${inline("C")}</span><div class="ch5-matrix-wrap" data-s1-c></div></div><div><span>${inline("B=C^TAC")}</span><div class="ch5-matrix-wrap" data-s1-b></div></div><div class="qv-values"><span>${inline("\\det C")}<strong data-s1-det></strong></span><span>${inline("x=Cy")}<strong data-s1-x></strong></span><span>${inline("x^TAx")}<strong data-s1-left></strong></span><span>${inline("y^TBy")}<strong data-s1-right></strong></span></div></div><div class="qv-result" data-s1-result><span class="ch5-status" data-s1-status></span><div><h4 data-s1-title></h4><p data-s1-copy></p></div></div></div>`;
    const A = [
        [2, 1],
        [1, 1],
      ],
      presets = {
        identity: [
          [1, 0],
          [0, 1],
        ],
        swap: [
          [0, 1],
          [1, 0],
        ],
        shear: [
          [1, 1],
          [0, 1],
        ],
        scale: [
          [2, 0],
          [0, 1],
        ],
        singular: [
          [1, 1],
          [1, 1],
        ],
      },
      vectors = { e1: [1, 0], e2: [0, 1], sum: [1, 1] };
    const state = { p: "identity", v: "e1" };
    const ctl = new AbortController();
    const lab = $(root, ".qv-lab");
    const gate = window.LAPredictGate?.mount($(root, "[data-s1-gate]"), {
      root: lab,
      manual: true,
      key: "visuals/ch5/geometry-upgrade.js#s1",
      question: (window.LAI18n?.english ? `Choose another substitution ${inline("x=Cy")}. Compare the original height ${inline("x^TAx")} for ${inline("A")} at ${inline("x")} with the transformed height ${inline("y^TBy")} for ${inline("B=C^TAC")} at ${inline("y")}. How do the height markers compare?` : `换一种变量替换 ${inline("x=Cy")}。左图在 ${inline("x")} 处读 ${inline("A")} 的曲面高度 ${inline("x^TAx")}，右图在 ${inline("y")} 处读 ${inline("B=C^TAC")} 的曲面高度 ${inline("y^TBy")}。两根高度杆会怎样？`),
      options: [
        [s1Text("一样高：同一个函数值，只是换了变量写法", "Equal: both mark the same function value"), true, ""],
        [(window.LAI18n?.english ? `The transformed height is greater: the entries of ${inline("B")} get larger` : `右边更高：${inline("B")} 的元素变大了`), false, s1Text("B 的元素变大，但它在 y 处读数，而 x=Cy 往往更长；两根杆顶在同一水平面上。", "Compare the value of B at y with the value of A at x = Cy. The two markers reach the same height.")],
        [(window.LAI18n?.english ? `It depends on the choice of ${inline("y")}` : `要看测试向量 ${inline("y")} 取哪一个`), false, s1Text("三个 y 下两根杆都一样高。", "The heights agree for every test vector y.")],
        [(window.LAI18n?.english ? `They agree only when ${inline("\\det C\\ne0")}` : `只有 ${inline("\\det C\\ne0")} 时才一样高`), false, s1Text("奇异压缩下两根杆也一样高；det C=0 影响的是能不能称为合同。", "The heights also agree for a singular substitution. Singularity means the substitution cannot establish congruence.")],
      ],
      right: (window.LAI18n?.english ? `✓ The markers reach the same height: ${inline("y^TBy=y^T(C^TAC)y=(Cy)^TA(Cy)=x^TAx")}. The substitution gives the matrix ${inline("C^TAC")}.` : `✓ 两根杆顶在同一个水平面上：${inline("y^TBy=y^T(C^TAC)y=(Cy)^TA(Cy)=x^TAx")}。所以换变量后，新矩阵就是 ${inline("C^TAC")}。`),
      onReveal: () => paint(),
    });
    function paint() {
      const C = presets[state.p],
        B = M().symmetrize(M().congruence(A, C)),
        y = vectors[state.v],
        x = M().matVec(C, y),
        l = M().qForm(A, x),
        r = M().qForm(B, y),
        det = M().det2(C),
        ok = !window.LAExact.isZero(window.LAExact.determinant(window.LAExact.matFromNumbers(C)));
      $(root, "[data-s1-c]").innerHTML = M().matrixHtml(C);
      $(root, "[data-s1-b]").innerHTML = M().matrixHtml(B);
      $(root, "[data-s1-det]").textContent = num(det, 4);
      const xEl = $(root, "[data-s1-x]");
      xEl.textContent = `(${x.map((v) => num(v)).join(", ")})`;
      xEl.dataset.v = JSON.stringify(x);
      const open = !gate || gate.revealed;
      lab.toggleAttribute("data-s1-open", open);
      $(root, "[data-s1-left]").textContent = open ? num(l, 4) : "?";
      $(root, "[data-s1-right]").textContent = open ? num(r, 4) : "?";
      $(root, "[data-s1-eq]").textContent = open ? "=" : "?";
      $(root, "[data-s1-eq-copy]").textContent = open ? `${s1Text("同一高度", "Same height:")} ${num(l, 4)}` : s1Text("两根高度杆", "Height markers");
      const s = $(root, "[data-s1-status]");
      if (!open) {
        s.className = "ch5-status";
        s.textContent = s1Text("先猜一猜", "Make a prediction");
        $(root, "[data-s1-title]").textContent = s1Text("猜好之后换一种替换", "Make a prediction, then change the substitution");
        $(root, "[data-s1-copy]").textContent = s1Text("看两根高度杆的顶端：它们是否落在同一个水平面上。", "Compare the tops of the height markers. Do they lie in the same horizontal plane?");
        return;
      }
      s.className = `ch5-status ${ok ? "is-ok" : "is-warn"}`;
      s.textContent = ok ? s1Text("合同成立", "Congruent") : s1Text("不是合同", "Singular substitution");
      $(root, "[data-s1-title]").textContent = ok ? s1Text("坐标换了，二次型没有换", "The coordinates change; the quadratic form stays the same") : s1Text("一个方向被压掉，无法反解", "One direction collapses, so the substitution cannot be reversed");
      $(root, "[data-s1-copy]").innerHTML = ok
        ? (window.LAI18n?.english ? `Since ${inline("\\det C\\ne0")}, you can recover either coordinate description from the other. The height markers agree.` : `${inline("\\det C\\ne0")}，新旧变量可互相恢复；两根高度杆顶在同一个水平面上。`)
        : (window.LAI18n?.english ? `The heights still agree, but ${inline("\\det C=0")}. For this preset, the matrix rank drops from 2 to 1, so the matrices are not congruent.` : `代数恒等式仍成立，但 ${inline("\\det C=0")}，这个替换不可逆；在这个例子中，矩阵的秩由 2 降为 1，所以它们不合同。`);
    }
    $$(root, "[data-s1-preset]").forEach((b) =>
      b.addEventListener(
        "click",
        () => {
          state.p = b.dataset.s1Preset;
          $$(root, "[data-s1-preset]").forEach((x) => x.classList.toggle("is-active", x === b));
          if (gate?.picked && state.p !== "identity") gate.acted();
          paint();
        },
        { signal: ctl.signal },
      ),
    );
    $$(root, "[data-s1-y]").forEach((b) =>
      b.addEventListener(
        "click",
        () => {
          state.v = b.dataset.s1Y;
          $$(root, "[data-s1-y]").forEach((x) => x.classList.toggle("is-active", x === b));
          if (gate?.picked && state.p !== "identity") gate.acted();
          paint();
        },
        { signal: ctl.signal },
      ),
    );
    window.addEventListener("resize", paint, { signal: ctl.signal, passive: true });
    paint();
    return () => ctl.abort();
  }

  function mountS2(root) {
    root.innerHTML = `<h2>${s2Text("交互实验", "Interactive experiment")}</h2><div class="qv-lab"><header class="qv-head"><h3>${s2Text("配方：换一组变量，让交叉项消失", "Complete the square to remove the cross term")}</h3><p>${window.LAI18n?.english ? `Each step updates the expression, matrix ${inline("C")}, and surface. The surface uses the current variables. The inset shows its level curves from above.` : `每前进一步，公式、替换矩阵 ${inline("C")} 和曲面同步更新。曲面始终画在当前变量的坐标里；曲面下方的小图是从正上方看到的等高线。`}</p></header><div data-s2-gate></div><div class="ch5-toolbar">${[
      ["regular", s2Text("含交叉项", "With a cross term")],
      ["cross", s2Text("只有交叉项", "Cross term only")],
      ["rank1", s2Text("退化为一个平方", "One square")],
      ["indef", s2Text("一正一负", "Opposite signs")],
    ]
      .map(([k, l], i) => `<button type="button" ${i ? "" : 'class="is-active"'} data-s2-preset="${k}">${l}</button>`)
      .join(
        "",
      )}</div><div class="qv-stepbar"><span data-s2-step-count></span><button data-s2-nav="prev">${s2Text("上一步", "Back")}</button><button class="is-primary" data-s2-nav="next">${s2Text("下一步", "Next")}</button><button data-s2-nav="reset">${s2Text("重置", "Reset")}</button></div><div class="qv-progress" data-s2-progress></div><div class="qv-two"><section><div class="qv-s2-stage"><canvas class="qv-main-canvas" data-s2-canvas></canvas><figure class="qv-s2-inset"><canvas data-s2-top aria-label="${s2Text("俯视等高线", "Level curves viewed from above")}"></canvas><figcaption data-s2-top-caption>${s2Text("俯视 · 等高线", "Top view · level curves")}</figcaption></figure></div><p data-s2-look></p></section><aside><div class="qv-step"><span data-s2-kicker></span><h4 data-s2-title></h4><div data-s2-poly></div><p data-s2-note></p></div><div class="qv-s2-mats"><div><h4>${window.LAI18n?.english ? `Substitution ${inline("C")}` : `当前替换 ${inline("C")}`}</h4><div class="ch5-matrix-wrap" data-s2-c></div></div><div><h4>${s2Text("当前矩阵", "Current matrix")}</h4><div class="ch5-matrix-wrap" data-s2-d></div></div><p data-s2-substitution></p></div><div class="qv-values"><span>${inline("\\det C")}<strong data-s2-det></strong></span><span>${s2Text("交叉项系数", "Cross-term coefficient")}<strong data-s2-cross></strong></span><span>${s2Text("原秩", "Original rank")}<strong data-s2-rank-a></strong></span><span>${s2Text("当前秩", "Current rank")}<strong data-s2-rank-d></strong></span></div><div class="qv-result" data-s2-result><span class="ch5-status" data-s2-status></span><div><h4 data-s2-result-title></h4><p data-s2-result-copy></p></div></div></aside></div></div>`;
    const presets = {
        regular: M().mat2FromAbc(1, 2, 6),
        cross: M().mat2FromAbc(0, 1, 0),
        rank1: M().mat2FromAbc(1, 1, 1),
        indef: M().mat2FromAbc(1, 1, -2),
      },
      state = { p: "regular", step: 0, t: 1 },
      ctl = new AbortController();
    const lab = $(root, ".qv-lab");
    let raf = 0;
    const gate = window.LAPredictGate?.mount($(root, "[data-s2-gate]"), {
      root: lab,
      manual: true,
      key: "visuals/ch5/geometry-upgrade.js#s2",
      question: (window.LAI18n?.english ? `In “With a cross term,” ${inline("q=x_1^2+4x_1x_2+6x_2^2")} has tilted elliptical level curves. After completing the square and changing variables to ${inline("y")}, what happens to the ellipses in the ${inline("y")} coordinates?` : `例子“含交叉项”：${inline("q=x_1^2+4x_1x_2+6x_2^2")} 的等高线是斜着的椭圆。配方换成新变量 ${inline("y")} 以后，在 ${inline("y")} 的坐标里这些椭圆会怎样？`),
      options: [
        [(window.LAI18n?.english ? `Their axes line up with the ${inline("y_1")} and ${inline("y_2")} coordinate axes` : `椭圆的两条轴摆正，落在 ${inline("y_1")}、${inline("y_2")} 坐标轴上`), true, ""],
        [s2Text("椭圆仍然斜着，只是大小变了", "The ellipses stay tilted and only change size"), false, s2Text("终点没有 y₁y₂ 项，等高线 y₁²+2y₂²=常数 的轴就在坐标轴上。", "The final form has no y₁y₂ term. The axes of y₁² + 2y₂² = constant coincide with the coordinate axes.")],
        [s2Text("椭圆变成圆", "They become circles"), false, s2Text("两个平方项的系数是 1 和 2，不相等，仍是椭圆。", "The square coefficients are unequal, 1 and 2, so the curves are still ellipses.")],
        [s2Text("椭圆变成双曲线", "They become hyperbolas"), false, s2Text("可逆替换不改变曲面向上的方向个数，碗仍是碗，等高线仍是椭圆。", "The form remains positive definite under an invertible substitution, so its positive level curves remain ellipses.")],
      ],
      right: (window.LAI18n?.english ? `✓ After the cross term vanishes, the axes of ${inline("y_1^2+2y_2^2=c")} align with the ${inline("y_1")} and ${inline("y_2")} coordinate axes. Completing the square finds coordinates in which the ellipses are no longer tilted.` : `✓ 交叉项消失以后，等高线 ${inline("y_1^2+2y_2^2=c")} 的两条轴就是 ${inline("y_1")}、${inline("y_2")} 轴。配方就是在找一组让等高线摆正的新坐标。`),
      onPick: () => {
        if (state.p !== "regular") $(root, '[data-s2-preset="regular"]')?.click();
      },
    });
    function pack() {
      return M().completeSquareSteps2(presets[state.p]);
    }
    // top view: level curves q = c of the current matrix, its principal axes (dashed),
    // a ghost of the starting curves; the axes are named after the current variables
    function topView(canvas, D, A0, vars, shear) {
      const { ctx, width, height } = M().setupCanvas(canvas);
      if (!ctx) return;
      const p = M().getPalette(),
        cs = getComputedStyle(document.body),
        image = cs.getPropertyValue("--cv-image").trim() || "#8c4f86";
      const o = { x: width / 2, y: height / 2 },
        half = 2.4,
        sc = Math.min(width, height) / (2 * half);
      ctx.fillStyle = p.soft;
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = p.line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(6, o.y);
      ctx.lineTo(width - 6, o.y);
      ctx.moveTo(o.x, 6);
      ctx.lineTo(o.x, height - 6);
      ctx.stroke();
      const curve = (A, level, color, alpha, dash) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1.6;
        ctx.setLineDash(dash || []);
        ctx.beginPath();
        let down = false;
        for (let i = 0; i <= 240; i += 1) {
          const th = (TAU * i) / 240,
            u = [Math.cos(th), Math.sin(th)],
            q = M().qForm(A, u);
          if (q * level <= 1e-12) {
            down = false;
            continue;
          }
          const r = Math.sqrt(level / q);
          if (r > half * 1.6) {
            down = false;
            continue;
          }
          const X = o.x + r * u[0] * sc,
            Y = o.y - r * u[1] * sc;
          if (down) ctx.lineTo(X, Y);
          else {
            ctx.moveTo(X, Y);
            down = true;
          }
        }
        ctx.stroke();
        ctx.restore();
      };
      const levels = [-1, 1, 3].filter((c) => c > 0 || M().inertiaSymmetric(D).q > 0);
      if (A0) levels.forEach((c) => curve(A0, c, p.pos, 0.35, [4, 4]));
      levels.forEach((c) => curve(D, c, c > 0 ? p.pos : p.neg, 0.95));
      // principal axes of the current curves
      if (M().matrixRank(D) > 0) {
        eigen(D).vectors.forEach((v) => {
          ctx.save();
          ctx.strokeStyle = image;
          ctx.globalAlpha = 0.75;
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(o.x - v[0] * half * sc, o.y + v[1] * half * sc);
          ctx.lineTo(o.x + v[0] * half * sc, o.y - v[1] * half * sc);
          ctx.stroke();
          ctx.restore();
        });
      }
      ctx.fillStyle = vars === "y" ? image : p.muted;
      ctx.font = "italic 600 13px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
      ctx.fillText(`${vars}₁`, width - 22, o.y - 6);
      ctx.fillText(`${vars}₂`, o.x + 6, 16);
    }
    function animateTop(A, D) {
      cancelAnimationFrame(raf);
      const c = $(root, "[data-s2-top]"),
        r = -A[0][1] / A[0][0],
        t0 = performance.now(),
        dur = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : 900;
      const tick = (now) => {
        const t = dur ? Math.min(1, (now - t0) / dur) : 1,
          e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2,
          C = [
            [1, r * e],
            [0, 1],
          ];
        topView(c, t < 1 ? M().symmetrize(M().congruence(A, C)) : D, A, t < 1 ? "x" : "y");
        if (t < 1) raf = requestAnimationFrame(tick);
        else raf = 0;
      };
      raf = requestAnimationFrame(tick);
    }
    function paint() {
      const A = presets[state.p],
        pk = pack(),
        steps = pk.steps || [];
      state.step = M().clamp(state.step, 0, Math.max(0, steps.length - 1));
      const st = steps[state.step] || { title: s2Text("起点", "Start"), poly: M().polyPlain2(A), note: "", kind: "start", matrix: A },
        C = st.C || M().identity(2),
        D = st.matrix || A,
        final = state.step === steps.length - 1,
        det = M().det2(C),
        cross = 2 * D[0][1],
        ra = M().matrixRank(A),
        rd = M().matrixRank(D);
      $(root, "[data-s2-step-count]").textContent = window.LAI18n?.english ? `Step ${state.step + 1} of ${steps.length}` : `第 ${state.step + 1} 步 / ${steps.length}`;
      $(root, "[data-s2-progress]").style.setProperty("--p", `${(100 * (state.step + 1)) / steps.length}%`);
      $(root, "[data-s2-kicker]").textContent = st.kind === "done" ? s2Text("标准形", "Standard form") : s2Text("当前步骤", "Current step");
      $(root, "[data-s2-title]").textContent = st.title;
      $(root, "[data-s2-poly]").innerHTML = inline(
        st.poly
          .replace(/(^|[+−=(-]\s*)1\s+(?=[xy(])/g, "$1")
          .replace(/²/g, "^2")
          .replace(/x₁/g, "x_1")
          .replace(/x₂/g, "x_2")
          .replace(/y₁/g, "y_1")
          .replace(/y₂/g, "y_2"),
      );
      $(root, "[data-s2-note]").innerHTML = st.note;
      $(root, "[data-s2-look]").innerHTML = final
        ? (window.LAI18n?.english ? `In the new ${inline("y")} coordinates the level curves align with the axes and the cross term vanishes. In the original ${inline("x")} plane, the ${inline("y")} axes are generally oblique and need not be principal axes.` : `在新变量 ${inline("y")} 的坐标里，等高线不再倾斜，交叉项为 0。把 ${inline("y")} 轴画回原来的 ${inline("x")} 平面，它们一般是斜的，并不是曲面的主轴。`)
        : s2Text("继续配方，观察当前坐标里的倾斜怎样消失。", "Keep stepping to see the tilt disappear in the new coordinates.");
      $(root, "[data-s2-c]").innerHTML = fracMatrix(C, s2Text("矩阵", "Substitution matrix"));
      $(root, "[data-s2-d]").innerHTML = fracMatrix(D, s2Text("矩阵", "Current matrix"));
      $(root, "[data-s2-substitution]").innerHTML = st.C
        ? pk.method === "sumdiff"
          ? (window.LAI18n?.english ? `Sum and difference: ${inline("x_1=\\tfrac{y_1+y_2}{2}")} and ${inline("x_2=\\tfrac{y_1-y_2}{2}")}.` : `和差替换：${inline("x_1=\\tfrac{y_1+y_2}{2}")}，${inline("x_2=\\tfrac{y_1-y_2}{2}")}。`)
          : (window.LAI18n?.english ? `The relation ${inline("x=Cy")} can be inverted to recover the new coordinates.` : `已经写出 ${inline("x=Cy")}，新旧变量可互相恢复。`)
        : (window.LAI18n?.english ? `The new variables have yet to be introduced; ${inline("C")} is the identity matrix.` : `尚未定义新变量，${inline("C")} 为单位矩阵。`);
      // The sum-and-difference step first displays C while the plots still show A.
      // Label the new coordinates only once the transformed matrix is on screen.
      const hasTransformedMatrix = Boolean(st.C && (pk.method !== "sumdiff" || final));
      const vars = hasTransformedMatrix ? "y" : "x";
      lab.dataset.s2Vars = vars;
      if (!raf) topView($(root, "[data-s2-top]"), D, hasTransformedMatrix ? A : null, vars);
      $(root, "[data-s2-top-caption]").innerHTML = hasTransformedMatrix
        ? (window.LAI18n?.english ? `Top view · level curves in ${inline("y")} (dashed: initial curves)` : `俯视 · 新坐标 ${inline("y")} 中的等高线（虚线是起点）`)
        : (window.LAI18n?.english ? `Top view · level curves in ${inline("x")}` : `俯视 · 原坐标 ${inline("x")} 中的等高线`);
      if (final && gate?.picked && state.p === "regular") gate.acted();
      $(root, "[data-s2-det]").textContent = fracStr(det);
      $(root, "[data-s2-cross]").textContent = fracStr(cross);
      $(root, "[data-s2-rank-a]").textContent = ra;
      $(root, "[data-s2-rank-d]").textContent = rd;
      const s = $(root, "[data-s2-status]");
      if (final) {
        const ok = Math.abs(det) > 1e-8 && Math.abs(cross) < 1e-7 && ra === rd;
        s.className = `ch5-status ${ok ? "is-ok" : "is-warn"}`;
        s.textContent = ok ? s2Text("标准形完成", "Standard form reached") : s2Text("还需检查", "Check again");
        $(root, "[data-s2-result-title]").textContent = ok ? s2Text("可逆、无交叉项、秩保持", "Invertible, diagonal, and rank preserved") : s2Text("尚未闭环", "Checks incomplete");
        $(root, "[data-s2-result-copy]").textContent = ok ? s2Text("三项同时成立，说明这一步确实是合同化标准形。", "The invertible substitution gives a congruent diagonal matrix and preserves rank.") : s2Text("检查变量替换和最终矩阵。", "Check the substitution and the final matrix.");
      } else {
        s.className = "ch5-status";
        s.textContent = s2Text("处理中", "In progress");
        $(root, "[data-s2-result-title]").textContent = s2Text("还没有到终点", "Keep going");
        $(root, "[data-s2-result-copy]").textContent = s2Text("不要只看公式；同时看当前坐标里的等高线是否仍然倾斜。", "Compare the current formula with the level curves. Are they still tilted?");
      }
      if (gate?.picked && !gate.revealed && state.p !== "regular") {
        $(root, "[data-s2-result-copy]").textContent += s2Text("你的猜测针对“含交叉项”：回到这个例子走到最后一步，再核对猜测。", " Your prediction applies to the “With a cross term” example. Return to it and advance to the last step to check your answer.");
      }
    }
    $$(root, "[data-s2-preset]").forEach((b) =>
      b.addEventListener(
        "click",
        () => {
          state.p = b.dataset.s2Preset;
          state.step = 0;
          $$(root, "[data-s2-preset]").forEach((x) => x.classList.toggle("is-active", x === b));
          paint();
        },
        { signal: ctl.signal },
      ),
    );
    $$(root, "[data-s2-nav]").forEach((b) =>
      b.addEventListener(
        "click",
        () => {
          const before = (pack().steps || [])[state.step];
          if (b.dataset.s2Nav === "next") state.step += 1;
          if (b.dataset.s2Nav === "prev") state.step -= 1;
          if (b.dataset.s2Nav === "reset") state.step = 0;
          cancelAnimationFrame(raf);
          raf = 0;
          paint();
          const steps = pack().steps || [],
            now = steps[Math.min(state.step, steps.length - 1)],
            A = presets[state.p];
          if (before && !before.C && now?.C && now.C[1][0] === 0 && Math.abs(A[0][0]) > 1e-9) {
            animateTop(A, now.matrix);
          }
        },
        { signal: ctl.signal },
      ),
    );
    ctl.signal.addEventListener("abort", () => cancelAnimationFrame(raf));
    window.addEventListener("resize", paint, { signal: ctl.signal, passive: true });
    paint();
    return () => ctl.abort();
  }

  /*
   * A slider that follows the pointer continuously (the lab redraws on every input), and on
   * release eases to the nearest stop, where every readout is an exact fraction again. Arrow keys
   * and glide(v) (presets) move from stop to stop with the same easing. get/set read and write
   * the lab's value; settle() runs once a stop is reached.
   */
  function smoothRange(input, { step, get, set, settle, signal }) {
    const min = Number(input.min),
      max = Number(input.max);
    let frame = 0,
      target = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const nearest = (v) => M().clamp(Math.round(v / step) * step, min, max);
    function glide(to) {
      stop();
      target = to;
      const from = get(),
        dist = to - from;
      if (Math.abs(dist) < 1e-9 || M().reducedMotion()) {
        set(to);
        settle();
        return;
      }
      const start = performance.now(),
        dur = Math.min(340, 150 + (Math.abs(dist) / step) * 50);
      const tick = (now) => {
        const u = Math.min(1, (now - start) / dur);
        if (u < 1) {
          set(from + dist * (1 - (1 - u) ** 3));
          frame = requestAnimationFrame(tick);
        } else {
          frame = 0;
          set(to);
          settle();
        }
      };
      frame = requestAnimationFrame(tick);
    }
    input.addEventListener(
      "input",
      () => {
        stop();
        set(Number(input.value));
      },
      { signal },
    );
    input.addEventListener("change", () => glide(nearest(get())), { signal });
    input.addEventListener(
      "keydown",
      (e) => {
        const dir = { ArrowRight: 1, ArrowUp: 1, PageUp: 1, ArrowLeft: -1, ArrowDown: -1, PageDown: -1 }[e.key];
        if (!dir && e.key !== "Home" && e.key !== "End") return;
        e.preventDefault();
        // the next stop in the arrow's direction, counted from where a running glide is heading
        const v = (frame ? target : get()) / step;
        const next = (dir > 0 ? Math.floor(v + 1e-9) + 1 : Math.ceil(v - 1e-9) - 1) * step;
        glide(e.key === "Home" ? min : e.key === "End" ? max : M().clamp(next, min, max));
      },
      { signal },
    );
    signal.addEventListener("abort", stop);
    return { glide, stop };
  }

  /*
   * §3 inertia lab. A is fixed; C = (1 h; 0 1), h in steps of 1/2, det C = 1.
   * Entries are multiples of 1/4, shown as exact fractions (cells carry data-v for the surfaces).
   * Each surface gets its up / down principal directions; a sign wheel under it colours
   * every unit direction by the sign of q. Under an invertible C the arcs move, but the
   * number of up and down directions does not change.
   */
  function fracStr(v, tex = false) {
    if (Math.abs(v) < 1e-12) return "0";
    const sign = v < 0 ? (tex ? "-" : "−") : "";
    const x = Math.abs(v);
    for (const d of [1, 2, 4, 8, 16]) {
      const n = Math.round(x * d);
      if (Math.abs(n / d - x) < 1e-9) {
        if (d === 1) return `${sign}${n}`;
        return tex ? `${sign}\\tfrac{${n}}{${d}}` : `${sign}${n}/${d}`;
      }
    }
    // between the half steps while the slider is dragged: a rounded value, marked as such in text
    return tex ? `${sign}${fmt(x, 2)}` : `≈${sign}${fmt(x, 2)}`;
  }
  const fracMatrix = (A, label = "矩阵") =>
    `<div class="ch5-matrix" role="table" aria-label="${label}">${A.map((row, i) => `<div class="ch5-matrix-row">${row.map((v, j) => `<span class="ch5-cell" data-i="${i}" data-j="${j}" data-v="${v}">${fracStr(v)}</span>`).join("")}</div>`).join("")}</div>`;
  // the form of A in the variables v₁, v₂ (B = CᵀAC is read in y)
  function polyFracTex(A, v = "x") {
    const terms = [
      [A[0][0], `${v}_1^2`],
      [2 * A[0][1], `${v}_1${v}_2`],
      [A[1][1], `${v}_2^2`],
    ].filter(([c]) => Math.abs(c) > 1e-12);
    if (!terms.length) return "0";
    return terms
      .map(([c, m], i) => {
        const mag = Math.abs(c);
        const coef = Math.abs(mag - 1) < 1e-12 ? "" : fracStr(mag, true);
        return `${c < 0 ? "-" : i ? "+" : ""}${coef}${m}`;
      })
      .join("");
  }

  function signWheel(canvas, A, label) {
    const { ctx, width, height } = M().setupCanvas(canvas);
    if (!ctx) return;
    const p = M().getPalette();
    // small = the phone version (an inset on a surface's corner, or a short strip under a surface
    // in the side-by-side layout): no title, tighter ring
    const small = width < 130 || height < 100;
    const cx = width / 2,
      cy = height / 2 + (small ? 0 : 4),
      r = Math.min(width, height) * (small ? 0.3 : 0.32);
    ctx.fillStyle = p.soft;
    ctx.fillRect(0, 0, width, height);
    const N = 360;
    for (let k = 0; k < N; k += 1) {
      const t = (TAU * k) / N;
      const v = M().qForm(A, [Math.cos(t), Math.sin(t)]);
      ctx.strokeStyle = v > 1e-9 ? p.pos : v < -1e-9 ? p.neg : p.zero;
      ctx.lineWidth = small ? 6 : 9;
      ctx.beginPath();
      ctx.arc(cx, cy, r, -t, -t - TAU / N - 0.01, true);
      ctx.stroke();
    }
    // principal directions as diameters, labelled by sign
    // q on a unit principal direction is its eigenvalue
    eigen(A).vectors.forEach((vec) => {
      const lam = M().qForm(A, vec);
      const col = lam > 1e-9 ? p.pos : lam < -1e-9 ? p.neg : p.zero;
      const a = { x: cx - vec[0] * r, y: cy + vec[1] * r },
        b = { x: cx + vec[0] * r, y: cy - vec[1] * r };
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.4;
      ctx.setLineDash(lam > 1e-9 || lam < -1e-9 ? [] : [3, 3]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.restore();
      // the phone inset has no room beside its ring: the surface it sits on names the same directions
      if (small) return;
      ctx.fillStyle = col;
      ctx.font = `600 ${small ? 11 : 12}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`;
      ctx.textAlign = "center";
      const out = small ? 14 : 18;
      const tx = Math.max(14, Math.min(width - 14, cx + vec[0] * (r + out))),
        ty = Math.max(10, Math.min(height - 4, cy - vec[1] * (r + out) + 4));
      ctx.fillText(lam > 1e-9 ? s3Text("向上", "Up") : lam < -1e-9 ? s3Text("向下", "Down") : s3Text("平坦", "Flat"), tx, ty);
    });
    ctx.textAlign = "left";
    ctx.fillStyle = p.muted;
    ctx.font = "12px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
    if (!small) ctx.fillText(label, 10, 16);
  }

  function mountS3(root) {
    root.innerHTML = `<h2>${s3Text("交互实验", "Interactive experiment")}</h2><div class="qv-lab qv-s3"><header class="qv-head"><h3>${s3Text("可逆变换可以扭曲曲面，却改不了向上、向下和平坦方向的数量", "Shear the surface without changing its inertia")}</h3><p>${window.LAI18n?.english ? `Use the shear ${inline("C=\\begin{bmatrix}1&h\\\\0&1\\end{bmatrix}")} to form ${inline("B=C^TAC")}. Since ${inline("\\det C=1")}, the substitution is invertible. The surfaces show the principal axes, and the wheels color each direction by the sign of ${inline("q")}.` : `${inline("B=C^TAC")}，${inline("C=\\begin{bmatrix}1&h\\\\0&1\\end{bmatrix}")}，${inline("\\det C=1")}。曲面上画出向上、向下的主方向；下方的符号轮把每个方向按 ${inline("q")} 的正负着色。`}</p></header>
      <div data-s3-gate></div>
      <div class="ch5-toolbar">${[
        ["positive", s3Text("两个正方向", "Two positive eigenvalues")],
        ["indefinite", s3Text("一正一负", "One positive, one negative")],
        ["rank1", s3Text("一正一零", "One positive, one zero")],
      ]
        .map(([k, l], i) => `<button type="button" ${i === 1 ? 'class="is-active"' : ""} data-s3-preset="${k}">${l}</button>`)
        .join("")}</div>
      <label class="ch5-range"><span>${window.LAI18n?.english ? `Shear ${inline("h")}` : `剪切参数 ${inline("h")}`}</span><input type="range" min="-1.5" max="1.5" step="0.01" value="0" data-s3-h><output data-s3-h-value>0</output></label>
      <div class="qv-same"><figure><canvas data-s3-a-canvas></canvas><figcaption>${s3Text("原曲面", "Original surface")} ${inline("A")}<div data-s3-a-counts></div></figcaption></figure><div class="qv-equals"><strong>${inline("C^TAC")}</strong><span>${s3Text("可逆时只换坐标", "Invertible change of coordinates")}</span></div><figure><canvas data-s3-b-canvas></canvas><figcaption>${s3Text("变换后", "Transformed surface")} ${inline("B")}<div data-s3-b-counts></div></figcaption></figure></div>
      <div class="qv-s3-wheels"><figure><canvas data-s3-a-wheel aria-label="${s3Text("A 的符号轮", "Sign wheel for A")}"></canvas></figure><figure><canvas data-s3-b-wheel aria-label="${s3Text("B 的符号轮", "Sign wheel for B")}"></canvas></figure></div>
      <div class="qv-data"><div><span>${inline("C")}</span><div class="ch5-matrix-wrap" data-s3-c></div></div><div><span>${inline("A")}</span><div class="ch5-matrix-wrap" data-s3-a></div></div><div><span>${inline("B")}</span><div class="ch5-matrix-wrap" data-s3-b></div></div><div class="qv-values"><span>${inline("\\det C")}<strong data-s3-det></strong></span><span>${window.LAI18n?.english ? `Form for ${inline("A")}` : `${inline("A")} 的多项式`}<strong data-s3-poly-a></strong></span><span>${window.LAI18n?.english ? `Form for ${inline("B")}` : `${inline("B")} 的多项式`}<strong data-s3-poly-b></strong></span></div></div>
      <div class="qv-actions"><button data-s3-singular>${s3Text("让替换奇异", "Make the substitution singular")}</button><button data-s3-reset>${s3Text("恢复可逆", "Restore invertible substitution")}</button></div>
      <div class="qv-result" data-s3-result><span class="ch5-status" data-s3-status></span><div><h4 data-s3-title></h4><p data-s3-copy></p></div></div></div>`;
    const presets = {
        positive: [
          [2, 0.5],
          [0.5, 1],
        ],
        indefinite: [
          [1, 0.5],
          [0.5, -1],
        ],
        rank1: [
          [1, 1],
          [1, 1],
        ],
      },
      state = { p: "indefinite", h: 0, singular: false },
      ctl = new AbortController();
    const gate = window.LAPredictGate?.mount($(root, "[data-s3-gate]"), {
      root: $(root, ".qv-lab"),
      manual: true,
      key: "visuals/ch5/geometry-upgrade.js#s3",
      question: (window.LAI18n?.english ? `${inline("A")} is an indefinite saddle. Vary ${inline("h")}; the substitution is always invertible because ${inline("\\det C=1")}. Can the surface for ${inline("B")} become a positive definite bowl?` : `${inline("A")} 是一正一负的马鞍面。拖动 ${inline("h")}（${inline("\\det C=1")} 始终可逆），${inline("B")} 的曲面能不能变成两个方向都向上的碗？`),
      options: [
        [s3Text("不能：始终恰好一个方向向上、一个方向向下", "No: one positive and one negative eigenvalue remain"), true, ""],
        [(window.LAI18n?.english ? `Yes, if ${inline("h")} is large enough` : `能：${inline("h")} 足够大时`), false, s3Text("h 越大曲面越斜，但符号轮上蓝色的“向下”弧一直在。", "Larger values of h tilt the surface more, but the blue arcs of negative values never disappear.")],
        [s3Text("能：交叉项消失的那一刻", "Yes, as soon as the cross term disappears"), false, s3Text("交叉项消失时 B 是对角的，对角元仍是一正一负。", "When the cross term vanishes, B is diagonal and its diagonal entries still have opposite signs.")],
        [s3Text("会变成一个向上、一个平坦", "It will have one positive and one zero eigenvalue"), false, s3Text("平坦的主方向对应零特征值，也就是非零核向量。马鞍面已有 q(v)=0 的方向，但这些方向不在核中；可逆替换保持核的维数。", "A zero eigenvalue would require a nonzero kernel vector. A saddle already has directions with q(v) = 0 outside the kernel. An invertible substitution preserves the nullity.")],
      ],
      right: (window.LAI18n?.english ? `✓ If the quadratic form for ${inline("A")} is negative at ${inline("v")}, the form for ${inline("B")} takes the same value at ${inline("C^{-1}v")}: ${inline("(C^{-1}v)^TB(C^{-1}v)=v^TAv<0")}. Invertible substitutions preserve the dimensions of positive and negative subspaces, so the indices ${inline("p")} and ${inline("q")} stay fixed.` : `✓ 可逆的 ${inline("C")} 把 ${inline("A")} 的“向下”方向 ${inline("v")} 换成 ${inline("B")} 的方向 ${inline("C^{-1}v")}：${inline("(C^{-1}v)^TB(C^{-1}v)=v^TAv<0")}。向下的方向只是换了位置，不会消失；向上的方向也一样。这就是惯性定理：${inline("p")}、${inline("q")} 由二次型本身决定。`),
      onPick: () => {
        if (state.p !== "indefinite") $(root, '[data-s3-preset="indefinite"]')?.click();
      },
      onReveal: () => paint(),
    });
    function C() {
      return state.singular
        ? [
            [1, 1],
            [1, 1],
          ]
        : [
            [1, state.h],
            [0, 1],
          ];
    }
    function paint() {
      const A = presets[state.p],
        c = C(),
        B = M().symmetrize(M().congruence(A, c)),
        det = M().det2(c),
        ok = Math.abs(det) > 1e-8,
        ia = M().inertiaSymmetric(A),
        ib = M().inertiaSymmetric(B),
        same = ia.p === ib.p && ia.q === ib.q && ia.zero === ib.zero;
      const open = !gate || gate.revealed;
      $(root, "[data-s3-h]").value = state.h;
      $(root, "[data-s3-h]").disabled = state.singular;
      $(root, "[data-s3-h-value]").textContent = state.singular ? "—" : fracStr(state.h);
      $(root, "[data-s3-a]").innerHTML = fracMatrix(A, s3Text("矩阵", "Original matrix"));
      $(root, "[data-s3-b]").innerHTML = fracMatrix(B, s3Text("矩阵", "Transformed matrix"));
      $(root, "[data-s3-c]").innerHTML = fracMatrix(c, s3Text("矩阵", "Substitution matrix"));
      $(root, "[data-s3-det]").textContent = fracStr(det);
      $(root, "[data-s3-a-counts]").innerHTML = counts(ia);
      // B's counts are the answer: they appear once the prediction is checked
      $(root, "[data-s3-b-counts]").innerHTML = open
        ? counts(ib)
        : counts({ p: "?", q: "?", zero: "?" });
      $(root, "[data-s3-poly-a]").innerHTML = inline(polyFracTex(A));
      $(root, "[data-s3-poly-b]").innerHTML = inline(polyFracTex(B, "y"));

      signWheel($(root, "[data-s3-a-wheel]"), A, s3Text("A 的符号轮", "Sign wheel for A"));
      signWheel($(root, "[data-s3-b-wheel]"), B, s3Text("B 的符号轮", "Sign wheel for B"));
      $(root, "[data-s3-singular]").disabled = !open;
      const s = $(root, "[data-s3-status]");
      $(root, ".qv-lab").dispatchEvent(new Event("la-redraw", { bubbles: true }));
      if (!open) {
        s.className = "ch5-status";
        s.textContent = s3Text("先猜一猜", "Make a prediction");
        $(root, "[data-s3-title]").innerHTML = (window.LAI18n?.english ? `Make a prediction, then vary ${inline("h")}` : `猜好之后拖动 ${inline("h")}`);
        $(root, "[data-s3-copy]").innerHTML =
          gate?.picked && state.p !== "indefinite"
            ? (window.LAI18n?.english ? `Your prediction applies to the “One positive, one negative” preset. Return to it and vary ${inline("h")} to check your answer.` : `你的猜测针对“一正一负”：回到这个例子拖动 ${inline("h")}，再核对猜测。`)
            : (window.LAI18n?.english ? `On the transformed surface’s wheel, the blue arcs show where ${inline("q<0")}.` : `盯住右边的曲面和符号轮：蓝色弧是 ${inline("q<0")} 的方向。`);
        return;
      }
      s.className = `ch5-status ${ok && same ? "is-ok" : "is-warn"}`;
      s.textContent = ok ? (same ? s3Text("惯性锁定", "Same inertia") : s3Text("数值异常", "Numerical mismatch")) : s3Text("合同停止", "Singular substitution");
      $(root, "[data-s3-title]").textContent = ok ? s3Text("形状被拉斜，符号骨架没有变", "The shape changes; the inertia stays the same") : s3Text("一个方向被真正丢失", "One dimension collapses");
      $(root, "[data-s3-copy]").innerHTML = ok
        ? (window.LAI18n?.english ? `Since ${inline("\\det C\\ne0")}, the numbers of positive, negative, and zero eigenvalues agree with those of ${inline("A")}.` : `${inline("\\det C\\ne0")}，正、负、零方向数量与 ${inline("A")} 完全一致。`)
        : (window.LAI18n?.english ? `Since ${inline("\\det C=0")}, the substitution maps the plane onto a line. It is no longer invertible, so the law of inertia does not apply to this substitution.` : `${inline("\\det C=0")}，平面被压到一条线；此时替换不可逆，已经离开合同的前提。`);
    }
    const hRange = smoothRange($(root, "[data-s3-h]"), {
      step: 0.5,
      signal: ctl.signal,
      get: () => state.h,
      set: (v) => {
        state.h = v;
        state.singular = false;
        paint();
      },
      settle: () => {
        if (gate?.picked && state.h !== 0 && state.p === "indefinite") gate.acted();
        paint();
      },
    });
    $$(root, "[data-s3-preset]").forEach((b) =>
      b.addEventListener(
        "click",
        () => {
          hRange.stop();
          state.p = b.dataset.s3Preset;
          state.h = 0;
          state.singular = false;
          $$(root, "[data-s3-preset]").forEach((x) => x.classList.toggle("is-active", x === b));
          paint();
        },
        { signal: ctl.signal },
      ),
    );
    $(root, "[data-s3-singular]").addEventListener(
      "click",
      () => {
        hRange.stop();
        state.singular = true;
        paint();
      },
      { signal: ctl.signal },
    );
    $(root, "[data-s3-reset]").addEventListener(
      "click",
      () => {
        state.singular = false;
        hRange.glide(0);
      },
      { signal: ctl.signal },
    );
    // phones: each sign wheel becomes a small inset on the corner of its own surface
    const wheelHome = $(root, ".qv-s3-wheels"),
      wheelFigs = [$(root, "[data-s3-a-wheel]").closest("figure"), $(root, "[data-s3-b-wheel]").closest("figure")];
    const surfaceFigs = [$(root, "[data-s3-a-canvas]").closest("figure"), $(root, "[data-s3-b-canvas]").closest("figure")];
    const phone = window.matchMedia("(max-width: 720px)");
    const placeWheels = () => {
      wheelFigs.forEach((f, i) => {
        const host = phone.matches ? surfaceFigs[i] : wheelHome;
        if (f.parentElement !== host) host.append(f);
        f.classList.toggle("qv-s3-inset", phone.matches);
      });
      wheelHome.hidden = phone.matches;
      paint();
    };
    phone.addEventListener("change", placeWheels, { signal: ctl.signal });
    window.addEventListener("resize", paint, { signal: ctl.signal, passive: true });
    placeWheels();
    return () => ctl.abort();
  }

  /*
   * §4 positive-definite boundary. A(t) = (1 t; t 1) with t = k/4, so every readout is an exact
   * fraction and the type is decided on the integer k (|k| < 4, = 4, > 4). The level curves sit on
   * the floor of the surface (geometry-orbit-fit.js); the direction wheel beside it colours every
   * unit direction by the sign of q. Until a prediction is picked the floor curves, the wheel's
   * colours and the sign readouts stay hidden; crossing |t| = 1 afterwards checks the prediction.
   */
  const S4_PRESETS = [
    [0, s4Text("圆碗", "Circular bowl")],
    [0.75, s4Text("狭长碗", "Elongated bowl")],
    [1, s4Text("平底山谷", "Flat-bottomed valley")],
    [1.25, s4Text("马鞍", "Saddle")],
  ];

  // q(cos θ, sin θ) = 1 + t·sin 2θ. Directions run counter-clockwise from x₁, as on the floor.
  function s4Wheel(canvas, k, open) {
    const { ctx, width, height } = M().setupCanvas(canvas);
    if (!ctx) return;
    const p = M().getPalette(),
      t = k / 4,
      font = "'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
    const textBand = 46,
      cx = width / 2,
      cy = (height - textBand) / 2 + 6;
    const r = Math.max(30, Math.min(width * 0.3, (height - textBand) / 2 - 24));
    const at = (u, s) => ({ x: cx + u[0] * s, y: cy - u[1] * s });
    ctx.fillStyle = p.soft;
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.strokeStyle = p.line;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - r - 16, cy);
    ctx.lineTo(cx + r + 16, cy);
    ctx.moveTo(cx, cy + r + 16);
    ctx.lineTo(cx, cy - r - 16);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = p.muted;
    ctx.font = `italic 13px ${font}`;
    ctx.fillText("x₁", cx + r + 19, cy + 4);
    ctx.fillText("x₂", cx + 6, cy - r - 9);
    const N = 360;
    for (let i = 0; i < N; i += 1) {
      const a = (TAU * i) / N,
        b = (TAU * (i + 1)) / N,
        q = 1 + t * Math.sin(a + b);
      ctx.strokeStyle = !open ? p.line : q > 0 ? p.pos : p.neg;
      ctx.globalAlpha = open ? 1 : 0.32;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(cx, cy, r, -a, -b - 0.01, true);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = "center";
    if (!open) {
      ctx.fillStyle = p.muted;
      ctx.font = `600 22px ${font}`;
      ctx.fillText("?", cx, cy + 8);
      ctx.font = `13px ${font}`;
      ctx.fillText(s4Text("先猜一猜，再看每个方向的正负", "Predict the signs first"), cx, height - 18);
      ctx.textAlign = "left";
      return;
    }
    // q = 0 directions (1, m), 1 + 2tm + m² = 0: dashed, as on the floor
    const ak = Math.abs(k),
      root2 = ak > 4 ? Math.sqrt(t * t - 1) : 0;
    const zeros = ak < 4 ? [] : ak === 4 ? [-t] : [-t + root2, -t - root2];
    zeros.forEach((m) => {
      const n = Math.hypot(1, m),
        u = [1 / n, m / n],
        a = at(u, -r * 1.16),
        b = at(u, r * 1.16);
      ctx.save();
      ctx.strokeStyle = p.zero;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.restore();
    });
    // the lowest direction, q = 1 − |t|: the same direction as the second principal curve on the surface
    if (k !== 0) {
      const low = k > 0 ? [-Math.SQRT1_2, Math.SQRT1_2] : [Math.SQRT1_2, Math.SQRT1_2];
      const a = at(low, -r),
        b = at(low, r);
      ctx.save();
      ctx.strokeStyle = p.coral;
      ctx.fillStyle = p.coral;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.globalAlpha = 1;
      [a, b].forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4.5, 0, TAU);
        ctx.fill();
      });
      ctx.restore();
    }
    const verdict = ak < 4 ? s4Text("全部 > 0", "All > 0") : ak === 4 ? s4Text("最小 = 0", "Min = 0") : s4Text("出现 < 0", "Some < 0");
    ctx.fillStyle = p.text;
    ctx.font = `600 17px ${font}`;
    ctx.fillText(verdict, cx, height - 26);
    ctx.fillStyle = p.muted;
    ctx.font = `13px ${font}`;
    ctx.fillText((window.LAI18n?.english ? `Min ${fracStr(1 - ak / 4)} · Max ${fracStr(1 + ak / 4)}` : `最小 ${fracStr(1 - ak / 4)} · 最大 ${fracStr(1 + ak / 4)}`), cx, height - 8);
    ctx.textAlign = "left";
  }

  function mountS4(root) {
    root.innerHTML = `<h2>${s4Text("交互实验", "Interactive experiment")}</h2><div class="qv-lab qv-s4"><header class="qv-head"><h3>${s4Text("正定性就是曲面是否在每个方向都向上", "Can the surface dip below zero?")}</h3><p>${window.LAI18n?.english ? `Vary the off-diagonal entry ${inline("t")} in ${inline("A(t)=\\begin{bmatrix}1&t\\\\t&1\\end{bmatrix}")}. The curves on the floor are level curves ${inline("q(x)=c")}: each joins points where the surface has the same height.` : `改变交叉项 ${inline("t")}，让 ${inline("A(t)=\\begin{bmatrix}1&t\\\\t&1\\end{bmatrix}")} 连续变化。曲面底面上的曲线是等高线 ${inline("q(x)=c")}：从正上方看，同一高度的点连成的线。`}</p></header>
      <div data-s4-gate></div>
      <div class="ch5-toolbar" role="group" aria-label="${s4Text("t 的预设", "Presets for t")}">${S4_PRESETS.map(([t], i) => `<button type="button" ${i ? "" : 'class="is-active"'} data-s4-preset="${t}">${inline(`t=${fracStr(t)}`)}</button>`).join("")}</div>
      <label class="ch5-range"><span>${window.LAI18n?.english ? `Vary ${inline("t")}` : `连续调节 ${inline("t")}`}</span><input type="range" min="-1.5" max="1.5" step="0.01" value="0" data-s4-t><output data-s4-t-value>0</output></label>
      <div class="qv-s4-grid">
        <div class="qv-s4-main"><div class="qv-hero"><canvas data-s4-surface></canvas><div><span class="ch5-status" data-s4-status></span><div><h4 data-s4-title></h4><p data-s4-scan-copy></p></div></div></div></div>
        <aside class="qv-s4-side">
          <figure class="qv-s4-wheel"><canvas data-s4-scan aria-label="${s4Text("方向轮：单位圆上每个方向的 q 值", "Direction wheel: values of q around the unit circle")}"></canvas><figcaption>${window.LAI18n?.english ? `The wheel colors each direction on the unit circle by the sign of ${inline("q")}. Dots mark minima of ${inline("q")}; dashed lines mark directions where ${inline("q=0")}.` : `方向轮：单位圆上的每个方向按 ${inline("q")} 的正负着色。圆点是 ${inline("q")} 最小的方向，虚线是 ${inline("q=0")} 的方向。`}</figcaption></figure>
          <div class="qv-s4-read"><div class="ch5-matrix-wrap" data-s4-matrix></div><div class="qv-values">
            <span class="qv-s4-wide"><b class="qv-s4-label" data-s4-label="min"></b><strong data-s4-min></strong></span>
            <span>${inline("\\Delta_1")}<strong data-s4-d1></strong></span>
            <span><b class="qv-s4-label" data-s4-label="d2"></b><strong data-s4-d2></strong></span>
            <span><b class="qv-s4-label" data-s4-label="lp"></b><strong data-s4-lp></strong></span>
            <span><b class="qv-s4-label" data-s4-label="lm"></b><strong data-s4-lm></strong></span>
            <span class="qv-s4-wide">${s4Text("二次型", "Quadratic form")}<strong data-s4-poly></strong></span>
          </div></div>
        </aside>
      </div></div>`;
    // t moves continuously while dragged and settles on quarters (t = k/4), where every readout is exact
    const state = { t: 0 },
      ctl = new AbortController(),
      lab = $(root, ".qv-lab");
    const gate = window.LAPredictGate?.mount($(root, "[data-s4-gate]"), {
      root: lab,
      manual: true,
      key: "visuals/ch5/geometry-upgrade.js#s4",
      question: (window.LAI18n?.english ? `The diagonal entries of ${inline("A(t)")} are both 1. As ${inline("t")} increases from 0, when does the surface first take negative values?` : `${inline("A(t)")} 的对角元始终是 1。把交叉项 ${inline("t")} 从 0 往右拖，曲面从什么时候开始出现向下的方向？`),
      options: [
        [(window.LAI18n?.english ? `When ${inline("t")} exceeds 1` : `${inline("t")} 超过 1 以后`), true, ""],
        [(window.LAI18n?.english ? `As soon as ${inline("t")} leaves 0` : `${inline("t")} 一离开 0 就出现`), false, s4Text("t=3/4 时方向轮仍然全在 0 上方，底面的等高线还是椭圆。", "At t = 3/4, every value on the wheel is still positive, and the level curves are ellipses.")],
        [s4Text("不会出现：对角元都是正的", "Never: the diagonal entries are positive"), false, s4Text("t=5/4 时沿 x=(1,−1) 方向 q=2−2t=−1/2，曲面在这个方向向下。", "At t = 5/4, the vector x = (1, −1) gives q = 2 − 2t = −1/2, so the surface slopes downward from the origin in that direction.")],
        [
          (window.LAI18n?.english ? `When ${inline("t")} exceeds ${inline("1/2")} and the cross-term coefficient ${inline("2t")} exceeds the diagonal entry 1` : `${inline("t")} 超过 ${inline("1/2")} 以后：交叉项系数 ${inline("2t")} 超过对角元 1`),
          false,
          s4Text("t=3/4 时 2t=3/2 已经超过 1，方向轮仍然全在 0 上方。", "At t = 3/4, the coefficient 2t = 3/2 already exceeds 1, but every value on the wheel is still positive."),
        ],
      ],
      right: (window.LAI18n?.english ? `✓ At ${inline("x=(1,-1)")}, the form has value ${inline("q=2-2t")}. At ${inline("t=1")} the value is zero and the surface touches the floor along that line. For ${inline("t>1")} it is negative. Meanwhile ${inline("\\Delta_2=1-t^2")} goes from positive to zero to negative. The matrix ${inline("A(t)")} is positive definite exactly when ${inline("-1<t<1")}.` : `✓ 沿 ${inline("x=(1,-1)")} 方向 ${inline("q=2-2t")}：${inline("t=1")} 时等于 0，曲面沿这条直线贴住底面；${inline("t>1")} 时变成负的，曲面向下。同时 ${inline("\\Delta_2=1-t^2")} 由正变 0 再变负，所以 ${inline("A(t)")} 正定恰好是 ${inline("-1<t<1")}。`),
      onPick: () => {
        tRange.stop();
        state.t = 0;
        paint();
      },
      onReveal: () => paint(),
    });
    // the formulas in t would give the boundary t = ±1 away, so they appear with the verdict
    const S4_LABELS = {
      min: ["\\min_{\\lVert x\\rVert=1}q_t(x)", "\\min_{\\lVert x\\rVert=1}q_t(x)=1-|t|"],
      d2: ["\\Delta_2", "\\Delta_2=1-t^2"],
      lp: ["q_t(1,1)", "q_t(1,1)=2+2t"],
      lm: ["q_t(1,-1)", "q_t(1,-1)=2-2t"],
    };
    let labelsShown = null;
    const nameOf = (k) => (S4_PRESETS.find(([t]) => t * 4 === k) || [])[1];
    function paint() {
      // on a stop k is an integer and every comparison below is exact
      const t = state.t,
        k = Math.abs(t * 4 - Math.round(t * 4)) < 1e-9 ? Math.round(t * 4) : t * 4,
        ak = Math.abs(k),
        A = [
          [1, t],
          [t, 1],
        ],
        open = !gate || gate.picked;
      const type = ak < 4 ? "inside" : ak === 4 ? "edge" : "outside";
      lab.toggleAttribute("data-s4-open", open);
      $(root, "[data-s4-t]").value = String(t);
      $(root, "[data-s4-t-value]").textContent = fracStr(t);
      // shape names would give the boundary away, so they join the presets after the prediction
      // the shape names (碗、山谷、马鞍) answer the prediction: they join the chips once it is revealed
      const named = !gate || Boolean(gate.revealed);
      $$(root, "[data-s4-preset]").forEach((b) => {
        const pk = Math.round(Number(b.dataset.s4Preset) * 4);
        b.classList.toggle("is-active", pk === k);
        b.innerHTML = `${inline(`t=${fracStr(pk / 4)}`)}${named ? ` · ${nameOf(pk)}` : ""}`;
      });
      const full = Boolean(!gate || gate.revealed);
      if (labelsShown !== full) {
        labelsShown = full;
        $$(root, "[data-s4-label]").forEach((b) => {
          b.innerHTML = inline(S4_LABELS[b.dataset.s4Label][full ? 1 : 0]);
        });
      }
      $(root, "[data-s4-matrix]").innerHTML = fracMatrix(A, s4Text("矩阵", "Matrix"));
      $(root, "[data-s4-poly]").innerHTML = inline(polyFracTex(A));
      $(root, "[data-s4-d1]").textContent = "1 > 0";
      $(root, "[data-s4-d2]").textContent = !open ? "?" : ak === 4 ? "= 0" : `${fracStr((16 - k * k) / 16)} ${ak < 4 ? "> 0" : "< 0"}`;
      $(root, "[data-s4-lp]").textContent = open ? fracStr(2 + 2 * t) : "?";
      $(root, "[data-s4-lm]").textContent = open ? fracStr(2 - 2 * t) : "?";
      $(root, "[data-s4-min]").textContent = open ? fracStr(1 - ak / 4) : "?";
      s4Wheel($(root, "[data-s4-scan]"), k, open);
      lab.dispatchEvent(new Event("la-redraw", { bubbles: true }));
      const status = $(root, "[data-s4-status]"),
        title = $(root, "[data-s4-title]"),
        copy = $(root, "[data-s4-scan-copy]");
      if (!open) {
        status.className = "ch5-status";
        status.textContent = s4Text("先猜一猜", "Make a prediction");
        title.textContent = s4Text("先在上方选一个猜测", "Choose a prediction above");
        copy.innerHTML = (window.LAI18n?.english ? `After predicting, drag ${inline("t")} to the right from 0. The floor shows the level curves, and the wheel colors the signs of ${inline("q")}.` : `选好以后把 ${inline("t")} 从 0 往右拖。曲面底面会画出等高线，方向轮会按 ${inline("q")} 的正负着色。`);
        return;
      }
      status.className = `ch5-status ${type === "inside" ? "is-ok" : "is-warn"}`;
      status.textContent = type === "inside" ? s4Text("正定", "Positive definite") : type === "edge" ? s4Text("半正定", "Positive semidefinite") : s4Text("不定", "Indefinite");
      if (type === "inside") {
        title.textContent = s4Text("每个方向都向上：碗面", "A bowl: positive in every direction");
        copy.innerHTML =
          k === 0
            ? (window.LAI18n?.english ? `The level curves are circles, and all values on the wheel are positive. We have ${inline("\\Delta_1>0")} and ${inline("\\Delta_2>0")}.` : `底面的等高线是圆，方向轮全在 0 上方；${inline("\\Delta_1>0")}，${inline("\\Delta_2>0")}。`)
            : (window.LAI18n?.english ? `The level curves are ellipses that elongate as ${inline("t")} moves away from 0. All directions remain positive, with ${inline("\\Delta_1>0")} and ${inline("\\Delta_2>0")}.` : `底面的等高线是椭圆，${inline("t")} 离 0 越远越狭长；方向轮全在 0 上方，${inline("\\Delta_1>0")}，${inline("\\Delta_2>0")}。`);
      } else if (type === "edge") {
        title.textContent = s4Text("一个方向变平：山谷", "A valley: one flat axis");
        copy.innerHTML = (window.LAI18n?.english ? `Along ${inline(k > 0 ? "x_1=-x_2" : "x_1=x_2")}, we have ${inline("q=0")}. The surface touches the floor on this line, nonzero level curves consist of parallel lines, and the wheel reaches zero. Here ${inline("\\Delta_2=0")}.` : `沿 ${inline(k > 0 ? "x_1=-x_2" : "x_1=x_2")} 方向 ${inline("q=0")}：曲面沿这条直线贴住底面，等高线变成平行直线，方向轮在这里碰到 0；${inline("\\Delta_2=0")}。`);
      } else {
        title.textContent = s4Text("一个方向向下：马鞍", "A saddle: positive and negative values");
        copy.innerHTML = (window.LAI18n?.english ? `The wheel now shows arcs with negative values. The surface meets the floor along the two dashed lines; nonzero level curves are hyperbolas. Here ${inline("\\Delta_2<0")}.` : `方向轮出现 0 下方的弧：曲面沿两条虚线穿过底面，等高线变成双曲线；${inline("\\Delta_2<0")}。`);
      }
    }
    // past |t| = 1 the prediction is checked, whether dragged, stepped or reached by a preset
    const tRange = smoothRange($(root, "[data-s4-t]"), {
      step: 0.25,
      signal: ctl.signal,
      get: () => state.t,
      set: (v) => {
        state.t = v;
        if (gate?.picked && Math.abs(v) > 1) gate.acted();
        paint();
      },
      settle: () => paint(),
    });
    $$(root, "[data-s4-preset]").forEach((b) => b.addEventListener("click", () => tRange.glide(Number(b.dataset.s4Preset)), { signal: ctl.signal }));
    window.addEventListener("resize", paint, { signal: ctl.signal, passive: true });
    paint();
    return () => ctl.abort();
  }

  const mounts = { "quadratic-matrix": mountS1, "quadratic-standard-form": mountS2, "quadratic-uniqueness": mountS3, "positive-definite": mountS4 };
  defineChapterEnhancer("ch5", (section, root) => {
    const fn = mounts[section?.id];
    if (!fn) return;
    const target = root.querySelector(`#${CSS.escape(section.id)}-interactive`);
    return fn(target);
  });
})();
