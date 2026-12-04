/*
 * Chapter 7 labs in the plane (plus the 3D eigen-plane view of §4):
 *   §3 matrix-of-linear-map   — the same σ recorded in two bases, B = X⁻¹AX
 *   §4 eigenvalues-eigenvectors — direction sweep in ℝ², eigen-plane in ℝ³
 *   §5 diagonal-matrices      — iterating x_{k+1} = A x_k, split into eigen-components
 * Every decision (diagonal or not, collinear or not, on an eigen-line or not)
 * is made with exact rationals; floats are only used for drawing.
 */
(() => {
  const K = window.Ch7Kit;
  if (!K) return;
  const { tex, texD, F, num, lf, el } = K;
  const M = () => window.Ch3Math;

  const fmt = (x, d = 2) => window.LANumber.decimal(x, d);
  /*
   * An exact fraction while it stays readable (denominator at most 999), otherwise
   * ≈ with three digits: powers like (4/5)⁴ = 256/625 are exact, (4/5)¹⁰ is not shown so.
   */
  const nice = (x) => {
    const f = M().fromNumber(x, 999);
    if (Math.abs(f.n / f.d - x) < 1e-9 && Math.abs(f.n) < 1e5) return tex(lf(f));
    return `≈${fmt(x, 3)}`;
  };
  const vecNice = (v) => `(${v.map(nice).join(", ")})`;
  const matNum = (A) => A.map((r) => r.map(num));
  /* Matrices with fractions: full-size \dfrac and a little more row space, so rows do not touch. */
  const roomy = (t) => (t.includes("\\frac") ? t.replace(/\\frac/g, "\\dfrac").replace(/\\\\(?!\[)/g, "\\\\[10pt]") : t);
  const apply2 = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];

  /* ================= §3 线性变换的矩阵 ================= */

  const basisEnglish = Boolean(window.LAI18n?.english);
  const basisText = (zh, en) => basisEnglish ? en : zh;

  const BASIS_PRESETS = {
    stretch: {
      label: basisText("两个伸缩方向", "Two scaling directions"),
      A: [[2, 1], [0, 3]],
      eigen: [[1, 0], [1, 1]],
      note: (basisEnglish ? `On the line ${tex("L((1,0))")}, ${tex("\\sigma")} multiplies vectors by 2. On ${tex("L((1,1))")}, it multiplies vectors by 3.` : `${tex("\\sigma")} 把直线 ${tex("L((1,0))")} 上的向量乘 2，把直线 ${tex("L((1,1))")} 上的向量乘 3。`),
    },
    project: {
      label: (basisEnglish ? `Project onto ${tex("x_1+x_2=0")}` : `投影到直线 ${tex("x_1+x_2=0")}`),
      A: [["1/2", "-1/2"], ["-1/2", "1/2"]],
      eigen: [[1, -1], [1, 1]],
      note: (basisEnglish ? `The projection leaves every vector on ${tex("L((1,-1))")} fixed and sends every vector on ${tex("L((1,1))")} to ${tex("0")}.` : `${tex("\\sigma")} 保持直线 ${tex("L((1,-1))")} 上的向量，把直线 ${tex("L((1,1))")} 压成 ${tex("0")}。`),
    },
    shear: {
      label: basisText("剪切", "Shear"),
      A: [[1, 1], [0, 1]],
      eigen: [[1, 0]],
      note: (basisEnglish ? `Only the ${tex("x_1")} axis maps into itself under this shear.` : `${tex("\\sigma")} 只保持 ${tex("x_1")} 轴这一条直线。`),
    },
  };

  function basisLab(root) {
    const lab = K.labShell(root, {
      title: (basisEnglish ? `One transformation ${tex("\\sigma")}, two bases` : `同一个 ${tex("\\sigma")}，换一组基记录`),
      task: (basisEnglish ? `Both plots show the same transformation ${tex("\\sigma")}. The standard-basis view uses ${tex("\\varepsilon_1,\\varepsilon_2")}. The new-basis view uses the vectors ${tex("\\eta_1,\\eta_2")} you drag. Each purple arrow is the image of a basis vector; its coordinates in the corresponding grid give one matrix column.` : `下面两张图记录同一个 ${tex("\\sigma")}：“标准基”一张用 ${tex("\\varepsilon_1,\\varepsilon_2")}，“新基”一张用你拖动的 ${tex("\\eta_1,\\eta_2")}。紫色箭头是基向量的像，它在网格里的坐标就是矩阵的一列。`),
    });
    const state = { key: "stretch", eta: [[1, 0.5], [-0.5, 1]] };
    const toolbar = el("div", "ch7l-toolbar");
    const gateHost = el("div");
    const pair = el("div", "ch7l-pair");
    const left = el("div", "ch7l-view", `<div class="ch7l-view-title">${basisText("标准基 ", "Standard basis ")}${tex("\\varepsilon_1,\\varepsilon_2")}${basisText("：矩阵 ", ": matrix ")}${tex("A")}</div>`);
    const right = el("div", "ch7l-view", `<div class="ch7l-view-title">${basisText("新基 ", "New basis ")}${tex("\\eta_1,\\eta_2")}${basisText("：矩阵 ", ": matrix ")}${tex("B")}</div>`);
    pair.append(left, right);
    const strip = el("div", "ch7l-strip");
    const result = el("div", "ch7l-result");
    lab.append(toolbar, gateHost, pair, strip, result);
    const L = K.plane2d(left, { extent: 3.2, hint: "", label: basisText("标准网格中的 σ", "Transformation σ in the standard grid"), spreadLabels: true });
    const R = K.plane2d(right, { extent: 3.2, hint: basisText("拖动 η₁、η₂（每次半格）", "Drag η₁ or η₂ in half-grid steps."), label: basisText("新基网格中的 σ", "Transformation σ in the new basis grid"), spreadLabels: true });
    let flow = null;

    /* Both views share one scale, wide enough for every image arrow; refit when a drag ends. */
    function fitExtent() {
      const An = matNum(K.mat(preset().A));
      const pts = [...state.eta, ...state.eta.map((e) => apply2(An, e)), [An[0][0], An[1][0]], [An[0][1], An[1][1]]];
      const need = Math.max(...pts.flat().map(Math.abs));
      const ext = Math.min(6, Math.max(3.2, need * 1.12 + 0.3));
      L.setExtent(ext);
      R.setExtent(ext);
    }

    const preset = () => BASIS_PRESETS[state.key];

    function compute() {
      const A = K.mat(preset().A);
      const X = [[F(state.eta[0][0]), F(state.eta[1][0])], [F(state.eta[0][1]), F(state.eta[1][1])]];
      const Xi = K.inv(X);
      const B = Xi ? K.mul(Xi, K.mul(A, X)) : null;
      return { A, X, B };
    }

    /* ηⱼ is an eigenvector exactly when ση_j ∥ ηⱼ, i.e. det(ηⱼ, Aηⱼ) = 0 (exact). */
    function onFixedLine(A, j) {
      const v = [F(state.eta[j][0]), F(state.eta[j][1])];
      const w = K.matVec(A, v);
      return M().isZero(M().sub(M().mul(v[0], w[1]), M().mul(v[1], w[0])));
    }

    function drawEigen(d) {
      if (!flow?.revealed) return;
      const A = K.mat(preset().A);
      const hit = [0, 1].filter((j) => onFixedLine(A, j)).map((j) => state.eta[j]);
      preset().eigen.forEach((v) => {
        const lit = hit.some((e) => Math.abs(e[0] * v[1] - e[1] * v[0]) < 1e-9);
        if (lit) d.line([0, 0], v, "subspace", { width: 8, alpha: d.pal.dark ? 0.2 : 0.16 });
        d.line([0, 0], v, "subspace", { width: lit ? 1.8 : 1.4, dash: [5, 5], alpha: 0.9 });
      });
    }

    /* After the reveal, η is pulled onto a fixed line when dragged close to it. */
    function magnet(p) {
      const grid = p.map((x) => Math.round(x * 2) / 2);
      if (!flow?.revealed) return grid;
      let best = null;
      preset().eigen.forEach((v) => {
        const vv = v[0] * v[0] + v[1] * v[1];
        const t = Math.round(((p[0] * v[0] + p[1] * v[1]) / vv) * 2) / 2;
        const q = [t * v[0], t * v[1]];
        const dist = Math.hypot(p[0] - q[0], p[1] - q[1]);
        if (t !== 0 && dist < 0.32 && (!best || dist < best.dist)) best = { q, dist };
      });
      return best ? best.q : grid;
    }

    function redraw() {
      const { A, X, B } = compute();
      const An = matNum(A);
      const [e1, e2] = state.eta;
      L.setDraw((d) => {
        d.grid(undefined, { alpha: 0.7 });
        d.axes();
        drawEigen(d);
        d.arrow([0, 0], e1, "v1", { width: 1.4, alpha: 0.35, dash: [4, 4] });
        d.arrow([0, 0], e2, "v2", { width: 1.4, alpha: 0.35, dash: [4, 4] });
        d.arrow([0, 0], [1, 0], "v1", { width: 2.4, label: "ε₁" });
        d.arrow([0, 0], [0, 1], "v2", { width: 2.4, label: "ε₂" });
        d.arrow([0, 0], [An[0][0], An[1][0]], "image", { width: 2.6, label: "σε₁" });
        d.arrow([0, 0], [An[0][1], An[1][1]], "image", { width: 2.6, label: "σε₂", ldy: 4 });
      });
      R.setDraw((d) => {
        if (B) d.grid(state.eta, { color: "subspace", alpha: 0.28 });
        d.axes(null);
        drawEigen(d);
        if (B) {
          const Bn = matNum(B);
          [0, 1].forEach((j) => {
            const img = apply2(An, state.eta[j]);
            const c1 = Bn[0][j];
            const corner = [c1 * e1[0], c1 * e1[1]];
            d.segment([0, 0], corner, "image", { width: 1.2, dash: [3, 4], alpha: 0.7 });
            d.segment(corner, img, "image", { width: 1.2, dash: [3, 4], alpha: 0.7 });
          });
        }
        if (flow?.revealed)
          [0, 1].forEach((j) => {
            if (onFixedLine(A, j)) d.segment([0, 0], state.eta[j], j ? "v2" : "v1", { width: 9, alpha: d.pal.dark ? 0.2 : 0.16 });
          });
        d.arrow([0, 0], e1, "v1", { width: 2.8, label: "η₁" });
        d.arrow([0, 0], e2, "v2", { width: 2.8, label: "η₂" });
        d.arrow([0, 0], apply2(An, e1), "image", { width: 2.6, label: "ση₁" });
        d.arrow([0, 0], apply2(An, e2), "image", { width: 2.6, label: "ση₂", ldy: 4 });
      });
      const tr = M().add(A[0][0], A[1][1]);
      // after the reveal, an off-diagonal 0 caused by ηⱼ lying on a fixed line is highlighted
      const lit = flow?.revealed ? [0, 1].map((j) => onFixedLine(A, j)) : [false, false];
      const bTex = B
        ? `\\begin{bmatrix}${lf(B[0][0])}&${lit[1] ? K.hlTex(lf(B[0][1])) : lf(B[0][1])}\\\\${lit[0] ? K.hlTex(lf(B[1][0])) : lf(B[1][0])}&${lf(B[1][1])}\\end{bmatrix}`
        : "";
      const coord = (j) => {
        const a = B[0][j];
        const b = B[1][j];
        const term = (c, name) => (M().isZero(c) ? "" : `${M().eq(c, F(1)) ? "" : M().eq(c, F(-1)) ? "-" : lf(c)}${name}`);
        const parts = [term(a, "\\eta_1"), term(b, "\\eta_2")].filter(Boolean);
        return `\\sigma\\eta_${j + 1}=${parts.join("+").replace(/\+-/g, "-") || "0"}`;
      };
      let html = `<div class="ch7l-matrix-row">
        <div>${texD(`A=${roomy(K.latexMatrix(A))}`)}</div>
        <div>${texD(`X=(\\eta_1,\\eta_2)=${roomy(K.latexMatrix(X))}`)}</div>
        <div>${B ? K.hlHtml(texD(`B=X^{-1}AX=${roomy(bTex)}`)) : texD("B=\\ ?")}</div></div>`;
      if (B) html += `<p>${tex(coord(0))}${basisText("，", ", ")}${tex(coord(1))}</p>`;
      if (!B) {
        html += `<p class="ch7l-bad">${tex("\\eta_1,\\eta_2")}${basisText(" 共线，不构成基，", " are collinear. They do not form a basis, so ")}${tex("B")}${basisText(" 无从谈起。", " is undefined.")}</p>`;
      } else {
        const trB = M().add(B[0][0], B[1][1]);
        html += `<p>${tex(`\\operatorname{tr}A=${lf(tr)}`)}${basisText("，", ", ")}${tex(`\\operatorname{tr}B=${lf(trB)}`)}${basisText("；", "; ")}${tex(`|A|=${lf(K.det(A))}`)}${basisText("，", ", ")}<span class="la-keep">${tex(`|B|=${lf(K.det(B))}`)}${basisText("。", ".")}</span></p>`;
        const named = [tex("\\eta_1"), tex("\\eta_2")].filter((_, j) => lit[j]);
        html += flow?.revealed && K.isDiagonal(B)
          ? `<p class="ch7l-ok">${tex("B")}${basisText(" 是对角矩阵：每个 ", " is diagonal: each ")}${tex("\\sigma\\eta_j")}${basisText(" 都是 ", " is a scalar multiple of ")}${tex("\\eta_j")}${basisText(" 的倍数。", ".")}</p>`
          : flow?.revealed && named.length
            ? (basisEnglish ? `<p class="ch7l-muted">${named.join(" and ")} ${named.length === 1 ? "lies on an eigenline" : "lie on eigenlines"}. The corresponding off-diagonal entries in ${tex("B")} are ${tex("0")}.</p>` : `<p class="ch7l-muted">${named.join("、")} 在 ${tex("\\sigma")} 的不动直线上，${tex("B")} 中对应的非对角元为 ${tex("0")}。</p>`)
            : (basisEnglish ? `<p class="ch7l-muted">Column ${tex("j")} of ${tex("B")} gives the coordinates of ${tex("\\sigma\\eta_j")} in the basis ${tex("\\eta_1,\\eta_2")}. The dashed steps in the new basis grid show these coordinates.</p>` : `<p class="ch7l-muted">${tex("B")} 的第 ${tex("j")} 列 ${tex("=\\sigma\\eta_j")} 在 ${tex("\\eta_1,\\eta_2")} 下的坐标（新基图中的虚线）。</p>`);
      }
      strip.innerHTML = html;
    }

    const handle = (i, color) => ({
      name: `η${"₁₂"[i]}`,
      color,
      limit: 2.5,
      get: () => state.eta[i],
      set: (raw) => {
        const p = magnet(raw);
        if (Math.abs(p[0]) + Math.abs(p[1]) < 1e-9) return;
        state.eta[i] = p;
        redraw();
      },
      end: () => {
        fitExtent();
        flow?.acted();
      },
    });
    R.setHandles([handle(0, "drag"), handle(1, "drag")]);

    function newFlow() {
      flow = K.predictFlow(gateHost, result, {
        question: (basisEnglish ? `Drag ${tex("\\eta_1,\\eta_2")}. When is ${tex("B=X^{-1}AX")} diagonal?` : `拖动 ${tex("\\eta_1,\\eta_2")}。什么时候 ${tex("B=X^{-1}AX")} 会成为对角矩阵？`),
        options: [
          { text: (basisEnglish ? `${tex("\\eta_1")} and ${tex("\\eta_2")} lie on distinct lines that ${tex("\\sigma")} maps into themselves` : `${tex("\\eta_1")}、${tex("\\eta_2")} 分别落在 ${tex("\\sigma")} 保持的两条直线上`), correct: true },
          { text: (basisEnglish ? `${tex("\\eta_1")} and ${tex("\\eta_2")} are perpendicular and have equal length` : `${tex("\\eta_1")}、${tex("\\eta_2")} 互相垂直且等长`), why: basisText("试试“两个伸缩方向”：垂直的 η 一般得不到对角的 B。", "Try “Two scaling directions”. Perpendicular basis vectors need not give a diagonal B.") },
          { text: (basisEnglish ? `Only when ${tex("\\eta")} equals ${tex("\\varepsilon")}` : `只有 ${tex("\\eta")} 等于 ${tex("\\varepsilon")} 时`), why: basisText("η=ε 时 B=A，A 本身不一定是对角的。", "If η = ε, then B = A. The matrix A itself need not be diagonal.") },
          { text: basisText("永远不会，换基不改变矩阵", "Never; changing the basis leaves the matrix unchanged"), why: basisText("换基不改变 σ，矩阵却会变。", "A change of basis keeps σ the same but changes its matrix.") },
        ],
        conclusion: (basisEnglish ? `Column ${tex("j")} of ${tex("B")} records ${tex("\\sigma\\eta_j")} in the new basis. The matrix is diagonal exactly when ${tex("\\sigma\\eta_j=\\lambda_j\\eta_j")} for each ${tex("j")}. In other words, each basis vector maps into its own line. Drag close to a green dashed line to snap onto it. Since ${tex("B")} and ${tex("A")} are similar, trace and determinant are unchanged. ${preset().note}${state.key === "shear" ? " The shear has only one eigenline, so its matrix can be triangular in a suitable basis but cannot be diagonal." : ""}` : `${tex("B")} 的第 ${tex("j")} 列是 ${tex("\\sigma\\eta_j")} 在新基下的坐标。${tex("B")} 是对角矩阵，当且仅当 ${tex("\\sigma\\eta_j=\\lambda_j\\eta_j")}，即每个 ${tex("\\eta_j")} 都在 ${tex("\\sigma")} 保持的直线上（图中绿色虚线，把 ${tex("\\eta")} 拖近它会吸附上去）。无论怎样换基，迹与行列式都不变，因为 ${tex("B")} 与 ${tex("A")} 相似。${preset().note}${state.key === "shear" ? `剪切只有一条这样的直线，${tex("B")} 最多化成三角形。` : ""}`),
        onReveal: redraw,
      });
    }

    K.chips(toolbar, Object.entries(BASIS_PRESETS).map(([k, v]) => [k, v.label]), (k) => {
      state.key = k;
      newFlow();
      redraw();
      fitExtent();
    }, state.key);
    newFlow();
    redraw();
    fitExtent();
    return () => {
      L.destroy();
      R.destroy();
    };
  }

  /* ================= §4 特征值与特征向量 ================= */

  /* Exact eigen-directions at integer angles, verified at load with rationals. */
  const eigenEnglish = Boolean(window.LAI18n?.english);
  const eigenText = (zh, en) => eigenEnglish ? en : zh;

  const SWEEP_PRESETS = {
    sym: {
      label: eigenText("对称拉伸", "Symmetric stretch"),
      A: [[2, 1], [1, 2]],
      eigen: [{ angle: 45, v: [1, 1] }, { angle: 135, v: [-1, 1] }],
      predict: {
        question: (eigenEnglish ? `Rotate ${tex("v")} from 0° to 180°. How many distinct lines do you find on which ${tex("v")} and ${tex("Av")} are collinear?` : `把 ${tex("v")} 从 0° 转到 180°，${tex("v")} 与 ${tex("Av")} 共线会出现几次？`),
        options: [
          { text: eigenText("2 次", "Two"), correct: true },
          { text: eigenText("1 次", "One"), why: eigenText("转到 135° 附近再看一看。", "Check the direction at 135°.") },
          { text: eigenText("4 次", "Four"), why: eigenText("θ 与 θ+180° 是同一条直线，0°–180° 已经走遍所有直线。", "Angles θ and θ + 180° give the same line. A half-turn covers all lines.") },
          { text: eigenText("0 次", "None"), why: eigenText("转到 45° 看 v 和 Av。", "Compare v and Av at 45°.") },
        ],
        conclusion: (eigenEnglish ? `The lines at 45° and 135° map into themselves, with eigenvalues ${tex("3")} and ${tex("1")}, respectively. The two eigenlines of this symmetric matrix are perpendicular.` : `45° 与 135° 两条直线被保持，${tex("\\lambda")} 分别是 ${tex("3")} 和 ${tex("1")}。对称矩阵的两条特征直线互相垂直。`),
      },
    },
    upper: {
      label: eigenText("非对称", "Nonsymmetric"),
      A: [[1, 1], [0, 2]],
      eigen: [{ angle: 0, v: [1, 0] }, { angle: 45, v: [1, 1] }],
      predict: {
        question: (eigenEnglish ? `Are the two eigenlines of ${tex("A=\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}")} perpendicular?` : `${tex("A=\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}")} 的两条特征直线互相垂直吗？`),
        options: [
          { text: eigenText("不垂直，夹角 45°", "No; they meet at 45°"), correct: true },
          { text: eigenText("垂直", "Yes; they are perpendicular"), why: eigenText("转到 0° 和 45° 各看一次。", "Compare the directions at 0° and 45°.") },
          { text: eigenText("只有一条特征直线", "There is only one eigenline"), why: eigenText("这里有两个不同的特征值 1 和 2。", "The two distinct eigenvalues are 1 and 2.") },
          { text: eigenText("没有特征直线", "There are no eigenlines"), why: eigenText("转到 0°：Av=v。", "At 0°, Av = v.") },
        ],
        conclusion: (eigenEnglish ? `The line at 0° has ${tex("\\lambda=1")}; the line at 45° has ${tex("\\lambda=2")}. Eigenvectors for distinct eigenvalues are linearly independent, but they need not be perpendicular.` : `0° 方向 ${tex("\\lambda=1")}，45° 方向 ${tex("\\lambda=2")}。特征直线只需线性无关，不必垂直。`),
      },
    },
    shear: {
      label: eigenText("剪切", "Shear"),
      A: [[1, 1], [0, 1]],
      eigen: [{ angle: 0, v: [1, 0] }],
      predict: {
        question: (eigenEnglish ? `How many eigenlines does the shear ${tex("\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}")} have?` : `剪切 ${tex("\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}")} 有几条特征直线？`),
        options: [
          { text: eigenText("1 条", "One"), correct: true },
          { text: eigenText("2 条", "Two"), why: eigenText("特征值 1 是二重根，但 (E−A)x=0 的解只有一维。", "The eigenvalue 1 is a double root, but the solution space of (E − A)x = 0 is one-dimensional.") },
          { text: eigenText("0 条", "None"), why: eigenText("转到 0° 看看。", "Check the direction at 0°.") },
          { text: eigenText("无穷多条", "Infinitely many"), why: eigenText("除了 0°，其余方向都被推歪了。", "Only the line at 0° maps into itself.") },
        ],
        conclusion: (eigenEnglish ? `Only the ${tex("x_1")} axis maps into itself (${tex("\\lambda=1")}). The double eigenvalue has a one-dimensional eigenspace, so there are no two linearly independent eigenvectors.` : `只有 ${tex("x_1")} 轴被保持（${tex("\\lambda=1")}）。二重特征值只给出一条特征直线，所以凑不出两个线性无关的特征向量。`),
      },
    },
    project: {
      label: eigenText("投影", "Projection"),
      A: [[1, 0], [0, 0]],
      eigen: [{ angle: 0, v: [1, 0] }, { angle: 90, v: [0, 1] }],
      predict: {
        question: (eigenEnglish ? `Projection onto the ${tex("x_1")} axis sends every ${tex("v")} on the ${tex("x_2")} axis to zero. Is the ${tex("x_2")} axis an eigenline?` : `投影到 ${tex("x_1")} 轴时，${tex("x_2")} 轴上的 ${tex("v")} 满足 ${tex("Av=0")}。${tex("x_2")} 轴算特征直线吗？`),
        options: [
          { text: (eigenEnglish ? `Yes, with ${tex("\\lambda=0")}` : `算，对应 ${tex("\\lambda=0")}`), correct: true },
          { text: (eigenEnglish ? `No, because ${tex("Av=0")} is not a stretch` : `不算，${tex("Av=0")} 不能叫伸缩`), why: eigenText("Av=0·v 正是 λ=0 的情形，v 本身非零即可。", "Av = 0·v is exactly the case λ = 0. The input v must be nonzero.") },
          { text: eigenText("不算，零向量不是特征向量", "No; the zero vector is not an eigenvector"), why: eigenText("v 不是零向量；被送到零的是 Av。", "The vector v is nonzero; only its image Av is zero.") },
          { text: (eigenEnglish ? `Only the ${tex("x_1")} axis is an eigenline` : `只有 ${tex("x_1")} 轴才算`), why: eigenText("转到 90° 看 Av。", "Check Av when θ = 90°.") },
        ],
        conclusion: (eigenEnglish ? `The ${tex("x_1")} axis has ${tex("\\lambda=1")} and the ${tex("x_2")} axis has ${tex("\\lambda=0")}. The eigenspace for the eigenvalue ${tex("0")} is the kernel.` : `${tex("x_1")} 轴上 ${tex("\\lambda=1")}，${tex("x_2")} 轴上 ${tex("\\lambda=0")}。特征值可以是 ${tex("0")}，此时特征子空间就是核。`),
      },
    },
    rotate: {
      label: eigenText("旋转 90°", "90° rotation"),
      A: [[0, -1], [1, 0]],
      eigen: [],
      predict: {
        question: eigenText("旋转 90° 有没有实的特征直线？", "Does a 90° rotation have an eigenline in the real plane?"),
        options: [
          { text: eigenText("没有", "No"), correct: true },
          { text: eigenText("有一条", "Exactly one"), why: eigenText("转一整圈，Av 始终与 v 垂直。", "Through a full turn, Av is always perpendicular to v.") },
          { text: eigenText("每条直线都是", "Every line is an eigenline"), why: eigenText("旋转把每条直线都转走了。", "The rotation sends each line to a different line.") },
          { text: (eigenEnglish ? `It depends on the length of ${tex("v")}` : `取决于 ${tex("v")} 的长度`), why: eigenText("是否共线与长度无关。", "Collinearity depends on direction, not length.") },
        ],
        conclusion: (eigenEnglish ? `The polynomial ${tex("|\\lambda E-A|=\\lambda^2+1")} has no real roots. Its complex eigenvalues are ${tex("\\pm i")}, and their eigenvectors lie in the complex vector space rather than the real plane.` : `${tex("|\\lambda E-A|=\\lambda^2+1")} 在实数域上没有根。复数域上特征值是 ${tex("\\pm i")}，但复特征向量不能画在实平面上。`),
      },
    },
  };

  Object.values(SWEEP_PRESETS).forEach((p) => {
    const A = K.mat(p.A);
    p.eigen.forEach((e) => {
      const v = K.vec(e.v);
      const Av = K.matVec(A, v);
      const k = v.findIndex((x) => !M().isZero(x));
      e.lambda = M().div(Av[k], v[k]);
      const ok = Av.every((x, i) => M().eq(x, M().mul(e.lambda, v[i])));
      if (!ok) console.warn("Chapter 7 sweep preset has a wrong eigen-direction", p.label);
    });
  });

  const SPACE_A = [[1, 2, 2], [2, 1, 2], [2, 2, 1]];

  function eigenLab(root) {
    const lab = K.labShell(root, {
      title: eigenText("哪些方向只被伸缩", "Find the eigenlines"),
      task: (eigenEnglish ? `The purple curve traces the image of the dashed circle under ${tex("A")}. Rotate the gold vector ${tex("v")}. When does ${tex("Av")} lie on the same line as ${tex("v")}?` : `紫色曲线是单位圆上所有方向经过 ${tex("A")} 以后的终点。转动金色的 ${tex("v")}，看 ${tex("Av")} 何时与 ${tex("v")} 落在同一条直线上。`),
    });
    const modeBar = el("div", "ch7l-toolbar ch7l-modes");
    lab.append(modeBar);
    const host = el("div", "ch7l-modehost");
    lab.append(host);
    let cleanup = null;

    function mount(mode) {
      cleanup?.();
      host.innerHTML = "";
      cleanup = mode === "space" ? spaceMode(host, lab) : planeMode(host, lab);
    }
    K.chips(modeBar, [["plane", eigenText("平面：转动方向", "2D: Sweep directions")], ["space", eigenText("空间：二维特征子空间", "3D: Explore an eigenspace")]], mount, "plane");
    mount("plane");
    return () => cleanup?.();
  }

  function planeMode(host, lab) {
    lab.querySelector(".ch7l-head p").innerHTML = (eigenEnglish ? `The purple curve traces the image of the dashed circle under ${tex("A")}. Rotate the gold vector ${tex("v")}. When does ${tex("Av")} lie on the same line as ${tex("v")}?` : `紫色曲线是单位圆上所有方向经过 ${tex("A")} 以后的终点。转动金色的 ${tex("v")}，看 ${tex("Av")} 何时与 ${tex("v")} 落在同一条直线上。`);
    const state = { key: "sym", theta: 20 };
    const toolbar = el("div", "ch7l-toolbar");
    const body = el("div", "ch7l-body");
    const stage = el("div", "ch7l-stage");
    const side = el("aside", "ch7l-side");
    body.append(stage, side);
    host.append(toolbar, body);
    const plane = K.plane2d(stage, { extent: 3, hint: eigenText("拖动 v 的端点，或用下方滑杆", "Drag the tip of v or use the angle slider."), label: eigenText("方向 v 与它的像 Av", "Vector v and its image Av") });
    const control = el("div", "ch7l-card");
    control.innerHTML = `<div class="ch7l-actions"><button type="button" class="ch7l-btn is-primary" data-sweep>${eigenText("从 0° 转到 180°", "Sweep 0° to 180°")}</button></div><label class="ch7l-range"><span>${tex("\\theta")}</span><input type="range" min="0" max="359" step="1" value="${state.theta}" data-theta aria-label="${eigenText("方向角", "Direction angle")}" /><b data-theta-v>${state.theta}°</b></label>`;
    const info = el("div", "ch7l-card");
    const gateHost = el("div");
    const result = el("div", "ch7l-result");
    side.append(gateHost, control, info, result);
    let flow = null;
    const preset = () => SWEEP_PRESETS[state.key];

    /*
     * Angle strip: the signed angle ψ(θ) from the line of v to Av, folded into
     * (−90°, 90°]. The trace records the directions the student has swept
     * (only after predicting); ψ = 0 marks an eigen-line, shown after reveal.
     */
    const strip = el("figure", "ch7l-anglestrip");
    stage.append(strip);
    const visited = new Map();
    let lastSwept = null;
    let sweepRaf = 0;
    // the strip is drawn at its on-screen width so tick labels keep their size on phones
    let SW = 520;
    const SH = 112;
    const pad = { l: 40, r: 12, t: 12, b: 22 };
    const sx = (t) => pad.l + (t / 180) * (SW - pad.l - pad.r);
    const sy = (p) => pad.t + ((90 - p) / 180) * (SH - pad.t - pad.b);

    function psiAt(A, deg) {
      const t = (deg * Math.PI) / 180;
      const v = [Math.cos(t), Math.sin(t)];
      const Av = apply2(A, v);
      if (Math.hypot(Av[0], Av[1]) < 1e-12) return null;
      let p = (Math.atan2(v[0] * Av[1] - v[1] * Av[0], v[0] * Av[0] + v[1] * Av[1]) * 180) / Math.PI;
      if (p > 90) p -= 180;
      if (p <= -90) p += 180;
      return p;
    }

    function drawStrip(A) {
      const P = preset();
      SW = Math.max(280, Math.min(640, (strip.clientWidth || 536) - 16));
      const parts = [];
      [-90, 0, 90].forEach((p) => {
        parts.push(`<line x1="${pad.l}" y1="${sy(p)}" x2="${SW - pad.r}" y2="${sy(p)}" class="${p === 0 ? "ch7s-zero" : "ch7s-grid"}"/>`);
        parts.push(`<text x="${pad.l - 6}" y="${sy(p) + 4}" class="ch7s-tick" text-anchor="end">${p === -90 ? "−90°" : `${p}°`}</text>`);
      });
      [0, 45, 90, 135, 180].forEach((t) => {
        parts.push(`<line x1="${sx(t)}" y1="${pad.t}" x2="${sx(t)}" y2="${SH - pad.b}" class="ch7s-grid"/>`);
        parts.push(`<text x="${sx(t)}" y="${SH - 6}" class="ch7s-tick" text-anchor="middle">${t}°</text>`);
      });
      if (flow?.revealed) {
        P.eigen.forEach((e) => {
          (e.angle === 0 ? [0, 180] : [e.angle]).forEach((t) => {
            parts.push(`<line x1="${sx(t)}" y1="${pad.t}" x2="${sx(t)}" y2="${SH - pad.b}" class="ch7s-eigen"/>`);
            parts.push(`<circle cx="${sx(t)}" cy="${sy(0)}" r="4" class="ch7s-eigen-dot"/>`);
            parts.push(`<text x="${sx(t) + (t === 180 ? -5 : 5)}" y="${pad.t + 10}" class="ch7s-eigen-label" text-anchor="${t === 180 ? "end" : "start"}">λ=${String(e.lambda.n).replace("-", "−")}${e.lambda.d === 1 ? "" : `/${e.lambda.d}`}</text>`);
          });
        });
      }
      // trace of swept directions, broken at gaps and at the ±90° fold
      const degs = [...visited.keys()].sort((a, b) => a - b);
      let d = "";
      let prev = null;
      degs.forEach((t) => {
        const p = visited.get(t);
        if (p == null) {
          prev = null;
          return;
        }
        const jump = !prev || t - prev.t > 1 || Math.abs(p - prev.p) > 90;
        d += `${jump ? "M" : "L"}${sx(t).toFixed(1)} ${sy(p).toFixed(1)}`;
        prev = { t, p };
      });
      if (d) parts.push(`<path d="${d}" class="ch7s-trace"/>`);
      const now = state.theta % 180;
      const pNow = psiAt(A, now);
      if (pNow != null) parts.push(`<circle cx="${sx(now)}" cy="${sy(pNow)}" r="4.5" class="ch7s-now"/>`);
      strip.innerHTML = `<svg viewBox="0 0 ${SW} ${SH}" role="img" aria-label="${eigenText("v 与 Av 的有向夹角随 θ 的变化", "Signed angle from the line of v to Av as θ changes")}">${parts.join("")}</svg><figcaption>${eigenEnglish ? `Signed angle from the line of ${tex("v")} to ${tex("Av")} (${tex("\\theta")} from 0° to 180°)${flow?.predicted ? "" : " · Make a prediction to start the trace"}` : `${tex("v")} 到 ${tex("Av")} 的有向夹角（${tex("\\theta")} 从 0° 到 180°）${flow?.predicted ? "" : " · 猜过之后记录轨迹"}`}</figcaption>`;
    }

    function hit() {
      return preset().eigen.find((e) => e.angle === state.theta % 180) || null;
    }

    function redraw() {
      const P = preset();
      const A = P.A.map((r) => r.map((x) => num(F(x))));
      let smax = 0;
      const ring = [];
      for (let i = 0; i <= 120; i += 1) {
        const t = (i / 120) * Math.PI * 2;
        const img = apply2(A, [Math.cos(t), Math.sin(t)]);
        smax = Math.max(smax, Math.hypot(img[0], img[1]));
        ring.push(img);
      }
      const r = Math.min(1.5, 2.55 / Math.max(smax, 1e-9));
      const th = (state.theta * Math.PI) / 180;
      const v = [r * Math.cos(th), r * Math.sin(th)];
      const Av = apply2(A, v);
      const h = hit();
      if (flow?.predicted) {
        const now = state.theta % 180;
        const last = lastSwept;
        // fill the degrees passed over since the last frame (shortest way round mod 180)
        let delta = last == null ? 0 : ((now - last + 270) % 180) - 90;
        if (Math.abs(delta) > 45) delta = 0;
        for (let k = 0; k <= Math.abs(delta); k += 1) {
          const t = (((now - Math.sign(delta) * k) % 180) + 180) % 180;
          visited.set(t, psiAt(A, t));
        }
        if (now === 0) visited.set(180, psiAt(A, 180));
        lastSwept = now;
      }
      drawStrip(A);
      plane.setDraw((d) => {
        d.grid(undefined, { alpha: 0.55 });
        d.axes();
        const circle = [];
        for (let i = 0; i <= 96; i += 1) {
          const t = (i / 96) * Math.PI * 2;
          circle.push([r * Math.cos(t), r * Math.sin(t)]);
        }
        d.polyline(circle, "axis", { dash: [4, 5], width: 1.2, alpha: 0.7 });
        d.polyline(ring.map(([x, y]) => [x * r, y * r]), "image", { close: true, fill: "image", fillAlpha: 0.06, width: 1.6, alpha: 0.75 });
        if (flow?.revealed) P.eigen.forEach((e) => d.line([0, 0], e.v, "subspace", { width: 1.4, dash: [6, 5] }));
        d.line([0, 0], v, h ? "subspace" : "drag", { width: h ? 2.2 : 1.2, alpha: h ? 0.8 : 0.55, dash: h ? undefined : [3, 5] });
        const avLen = Math.hypot(Av[0], Av[1]);
        if (!h && avLen > 1e-9) {
          const a0 = th;
          let a1 = Math.atan2(Av[1], Av[0]);
          while (a1 - a0 > Math.PI) a1 -= 2 * Math.PI;
          while (a1 - a0 < -Math.PI) a1 += 2 * Math.PI;
          d.arc(36, a0, a1, "image", { width: 2 });
        }
        // Highlight on a hit: the same colours with a glow underneath.
        if (h && avLen > 1e-9) d.segment([0, 0], Av, "image", { width: 7, alpha: 0.16 });
        d.arrow([0, 0], v, "drag", { label: "v" });
        if (avLen > 1e-9) d.arrow([0, 0], Av, "image", { label: "Av", width: 2.6, ldy: 4 });
        else d.point([0, 0], "image", { r: 5, label: "Av=0" });
      });
      control.querySelector("[data-theta-v]").textContent = `${state.theta}°`;
      control.querySelector("[data-theta]").value = String(state.theta);
      if (h) {
        info.innerHTML = `<h4>${eigenText("共线", "Collinear")}</h4><p>${tex(`Av=${lf(h.lambda)}\\,v`)}${eigenText("，", ", ")}${tex(`\\lambda=${lf(h.lambda)}`)}</p><p class="ch7l-muted">${eigenText("方向 ", "Every nonzero vector along ")}${tex(K.latexRow(K.vec(h.v)))}${eigenText(" 上的每个非零向量都是特征向量。", " is an eigenvector.")}</p>`;
      } else {
        const avLen = Math.hypot(Av[0], Av[1]);
        const ang = avLen < 1e-9 ? 0 : (Math.acos(Math.max(-1, Math.min(1, (v[0] * Av[0] + v[1] * Av[1]) / (r * avLen)))) * 180) / Math.PI;
        const line = Math.min(ang, 180 - ang);
        info.innerHTML = `<h4>${tex("v")}${eigenText(" 与 ", " and ")}${tex("Av")}</h4><p>${eigenEnglish ? `${tex("Av")} is ${fmt(line, 1) === "0" ? "0" : `≈${fmt(line, 1)}`}° from the line spanned by ${tex("v")}.` : `${tex("Av")} 偏离 ${tex("v")} 所在直线 ${fmt(line, 1) === "0" ? "0" : `≈${fmt(line, 1)}`}°`}</p><p class="ch7l-muted">${eigenText("偏离为 0 时，", "At zero angle, ")}${tex("Av=\\lambda v")}${eigenText("。", ".")}</p>`;
      }
    }

    plane.setHandles([
      {
        color: "drag",
        get: () => {
          const P = preset();
          const A = P.A.map((rr) => rr.map((x) => num(F(x))));
          let smax = 0;
          for (let i = 0; i < 120; i += 1) {
            const t = (i / 120) * Math.PI * 2;
            const img = apply2(A, [Math.cos(t), Math.sin(t)]);
            smax = Math.max(smax, Math.hypot(img[0], img[1]));
          }
          const r = Math.min(1.5, 2.55 / Math.max(smax, 1e-9));
          const th = (state.theta * Math.PI) / 180;
          return [r * Math.cos(th), r * Math.sin(th)];
        },
        set: (p) => {
          if (Math.hypot(p[0], p[1]) < 0.15) return;
          state.theta = (Math.round((Math.atan2(p[1], p[0]) * 180) / Math.PI) + 360) % 360;
          redraw();
        },
        end: () => flow?.acted(),
      },
    ]);
    control.querySelector("[data-theta]").addEventListener("input", (e) => {
      state.theta = Number(e.target.value);
      redraw();
    });
    control.querySelector("[data-theta]").addEventListener("change", () => flow?.acted());
    control.querySelector("[data-sweep]").addEventListener("click", () => {
      cancelAnimationFrame(sweepRaf);
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      state.theta = 0;
      lastSwept = null;
      if (reduce) {
        for (let t = 0; t <= 180; t += 1) {
          state.theta = t;
          redraw();
        }
        flow?.acted();
        return;
      }
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(180, Math.round(((now - start) / 2400) * 180));
        state.theta = t;
        redraw();
        if (t < 180) sweepRaf = requestAnimationFrame(step);
        else flow?.acted();
      };
      sweepRaf = requestAnimationFrame(step);
    });

    function load(key) {
      cancelAnimationFrame(sweepRaf);
      state.key = key;
      state.theta = 20;
      visited.clear();
      lastSwept = null;
      flow = K.predictFlow(gateHost, result, {
        ...preset().predict,
        onReveal: redraw,
      });
      // picking a prediction starts the trace at the current direction
      flow.element.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", redraw));
      redraw();
    }
    K.chips(toolbar, Object.entries(SWEEP_PRESETS).map(([k, v]) => [k, v.label]), load, state.key);
    load("sym");
    return () => {
      cancelAnimationFrame(sweepRaf);
      plane.destroy();
    };
  }

  function spaceMode(host, lab) {
    lab.querySelector(".ch7l-head p").innerHTML = (eigenEnglish ? `${tex("A=\\begin{pmatrix}1&2&2\\\\2&1&2\\\\2&2&1\\end{pmatrix}")}. Drag ${tex("v")} to change its direction (its drawn length stays fixed). When are ${tex("Av")} and ${tex("v")} collinear?` : `${tex("A=\\begin{pmatrix}1&2&2\\\\2&1&2\\\\2&2&1\\end{pmatrix}")}。拖动 ${tex("v")} 改变方向（图中 ${tex("v")} 画成固定长度），看 ${tex("Av")} 何时与 ${tex("v")} 共线。`);
    const A = K.mat(SPACE_A);
    const An = matNum(A);
    const state = { u: [1, 0, 0.5] };
    const body = el("div", "ch7l-body");
    const stage = el("div", "ch7l-stage");
    const side = el("aside", "ch7l-side");
    body.append(stage, side);
    host.append(body);
    const scene = window.LAScene3D.create(stage, { range: 2.6, label: eigenText("三维中的 v 与 Av", "Vectors v and Av in three dimensions"), hint: eigenText("拖动空白处旋转 · 拖动圆点改变 v", "Drag the background to rotate; drag the handle to move v."), yaw: -0.75, pitch: 0.38 });
    const tools = el("div", "ch7l-actions");
    tools.innerHTML = `<button type="button" class="ch7l-btn" data-plane>${eigenText("放进平面 ", "Move into plane ")}${tex("x_1+x_2+x_3=0")}</button><button type="button" class="ch7l-btn" data-line>${eigenText("放到 ", "Align with ")}${tex("(1,1,1)")}${eigenText(" 方向", "")}</button><button type="button" class="ch7l-btn" data-look>${eigenText("沿 ", "Look along ")}${tex("(1,1,1)")}${eigenText(" 看", "")}</button><button type="button" class="ch7l-btn" data-edge>${eigenText("侧看平面", "View plane edge-on")}</button>`;
    const info = el("div", "ch7l-card");
    const gateHost = el("div");
    const result = el("div", "ch7l-result");
    side.append(gateHost, tools, info, result);
    let flow = null;
    const LEN = 0.85;

    const dir = () => {
      const l = Math.hypot(...state.u);
      return state.u.map((x) => (x / l) * LEN);
    };

    function status() {
      const u = K.vec(state.u);
      const Au = K.matVec(A, u);
      const parallel = K.isZeroVec(K.cross3(u, Au));
      let lambda = null;
      if (parallel) {
        const k = u.findIndex((x) => !M().isZero(x));
        lambda = M().div(Au[k], u[k]);
      }
      return { u, Au, parallel, lambda };
    }

    function redraw() {
      const s = status();
      const v = dir();
      const Av = [0, 1, 2].map((i) => An[i].reduce((acc, a, j) => acc + a * v[j], 0));
      scene.setObjects(() => {
        const objs = [];
        if (flow?.revealed) {
          objs.push({ type: "plane", n: [1, 1, 1], d: 0, color: "subspace", alpha: 0.12, label: "V₋₁" });
          objs.push({ type: "line", dir: [1, 1, 1], color: "subspace", width: 2.2, label: "V₅" });
        }
        objs.push({ type: "line", dir: v, color: "drag", width: 1.2, dash: [4, 5], alpha: s.parallel ? 0.9 : 0.5 });
        objs.push({ type: "arrow", to: v, color: "drag", label: "v" });
        // Highlight when collinear: the same colour with a glow underneath.
        if (s.parallel) objs.push({ type: "segment", a: [0, 0, 0], b: Av, color: "image", width: 7, alpha: 0.16 });
        objs.push({ type: "arrow", to: Av, color: "image", width: 2.6, label: "Av" });
        return objs;
      });
      info.innerHTML = `<h4>${eigenText("读数", "Readout")}</h4><p>${eigenEnglish ? `Direction of ${tex("v")}: ${tex(K.latexRow(s.u))}. Direction of ${tex("Av")}: ${tex(K.latexRow(s.Au))}.` : `${tex("v")} 的方向 ${tex(K.latexRow(s.u))}，${tex(`Av\\ \\text{的方向}\\ ${K.latexRow(s.Au)}`)}`}</p>${
        s.parallel
          ? `<p class="ch7l-ok">${eigenText("共线：", "Collinear: ")}${tex(`Av=${lf(s.lambda)}\\,v`)}</p>`
          : `<p class="ch7l-muted">${eigenText("不共线：", "Not collinear: ")}${tex("Av")}${eigenText(" 离开了 ", " leaves the line spanned by ")}${tex("v")}${eigenText(" 所在的直线。", ".")}</p>`
      }`;
    }

    scene.setHandles([
      {
        color: "drag",
        get: dir,
        set: (p) => {
          const q = p.map((x) => Math.round(x * 2) / 2);
          if (q.every((x) => x === 0)) return;
          state.u = q;
          redraw();
        },
        end: () => flow?.acted(),
      },
    ]);
    tools.querySelector("[data-plane]").addEventListener("click", () => {
      // subtract the mean: exact, stays on the half grid after doubling if needed
      const u = K.vec(state.u);
      const mean = M().div(u.reduce((a, b) => M().add(a, b), F(0)), F(3));
      let w = u.map((x) => M().sub(x, mean));
      if (K.isZeroVec(w)) w = K.vec([1, -1, 0]);
      state.u = w.map(num);
      redraw();
      flow?.acted();
    });
    tools.querySelector("[data-line]").addEventListener("click", () => {
      state.u = [1, 1, 1];
      redraw();
      flow?.acted();
    });
    tools.querySelector("[data-look]").addEventListener("click", () => scene.lookAlong([1, 1, 1]));
    tools.querySelector("[data-edge]").addEventListener("click", () => scene.lookAlong([1, -1, 0]));

    flow = K.predictFlow(gateHost, result, {
      question: (eigenEnglish ? `How many lines through the origin does ${tex("A")} map into themselves? On each such line, ${tex("Av")} and ${tex("v")} are collinear.` : `${tex("A")} 保持多少条过原点的直线（直线上的 ${tex("v")} 满足 ${tex("Av")} 与 ${tex("v")} 共线）？`),
      options: [
        { text: eigenText("无穷多条", "Infinitely many"), correct: true },
        { text: eigenText("恰好 3 条", "Exactly three"), why: eigenText("三阶矩阵最多三个特征值，可一个特征值可以对应一整个平面。", "A 3 × 3 matrix has at most three distinct eigenvalues. An eigenspace can still be an entire plane.") },
        { text: eigenText("1 条", "One"), why: eigenText("先点“放进平面”，看 Av 与 v 的关系。", "Select “Move into plane” and compare Av with v.") },
        { text: eigenText("没有", "None"), why: eigenText("点“放到 (1,1,1) 方向”。", "Select “Align with (1,1,1)”.") },
      ],
      conclusion: (eigenEnglish ? `The eigenspace for ${tex("\\lambda=5")} is the line ${tex("V_5=L((1,1,1)^T)")}. The eigenvalue ${tex("\\lambda=-1")} is a double root, and ${tex("(-E-A)x=0")} reduces to one independent equation, ${tex("x_1+x_2+x_3=0")}. The eigenspace ${tex("V_{-1}")} is the whole plane: every vector in it reverses direction, leaving each line in the plane unchanged as a set. Select “Look along” to view the plane head-on; ${tex("V_5")} appears as a point.` : `${tex("\\lambda=5")} 只给出直线 ${tex("V_5=L((1,1,1)^T)")}；${tex("\\lambda=-1")} 是二重根，${tex("(-E-A)x=0")} 只有一个独立方程 ${tex("x_1+x_2+x_3=0")}，${tex("V_{-1}")} 是一整个平面，平面里每条直线都被保持（${tex("v")} 被反向）。点“沿 ${tex("(1,1,1)")} 看”：平面正对着你，${tex("V_5")} 缩成一点。`),
      onReveal: redraw,
    });
    redraw();
    return () => scene.destroy();
  }

  /* ================= §5 对角矩阵：迭代 ================= */
  const iterEnglish = Boolean(window.LAI18n?.english);
  const iterText = (zh, en) => iterEnglish ? en : zh;


  const ITER_PRESETS = {
    attract: {
      label: iterText("吸引", "Attraction"),
      A: [["1/2", "3/10"], [0, "4/5"]],
      vecs: [[1, 0], [1, 1]],
      lambdas: ["1/2", "4/5"],
      // x₀ = 2η₁ + η₂ starts away from the η₂ line, so the path visibly bends onto it
      x0: [3, 1],
      extent: 3.2,
      predict: {
        question: iterText("点会趋向原点。最后几步，它贴着哪条特征直线进来？", "The point tends to the origin. Along which eigenline does it approach for the displayed starting point?"),
        options: [
          { text: (iterEnglish ? `The ${tex("\\eta_2")} line (${tex("\\lambda=4/5")})` : `${tex("\\eta_2")} 方向（${tex("\\lambda=4/5")}）`), correct: true },
          { text: (iterEnglish ? `The ${tex("\\eta_1")} line (${tex("\\lambda=1/2")})` : `${tex("\\eta_1")} 方向（${tex("\\lambda=1/2")}）`), why: iterText("1/2ᵏ 衰减得更快，这一份先消失。", "The factor (1/2)ᵏ decays faster.") },
          { text: (iterEnglish ? `The line through ${tex("x_0")} and the origin` : `沿 ${tex("x_0")} 与原点的连线`), why: iterText("两个分量缩小的速度不同，方向会改变。", "The two components shrink at different rates, so the direction changes.") },
          { text: iterText("绕原点转圈", "It circles the origin"), why: iterText("两个特征值都是正实数，没有转动。", "Both eigenvalues are positive, so each eigencomponent keeps its direction.") },
        ],
        conclusion: (iterEnglish ? `${tex("x_k=c_1(1/2)^k\\eta_1+c_2(4/5)^k\\eta_2")}. Both components shrink, but ${tex("(1/2)^k")} decays faster. If the ${tex("\\eta_2")} component starts nonzero, it dominates, and the trajectory approaches the origin along that direction.` : `${tex("x_k=c_1(1/2)^k\\eta_1+c_2(4/5)^k\\eta_2")}。两份都在缩小，${tex("(1/2)^k")} 缩得快，剩下的主要是 ${tex("\\eta_2")} 分量，所以点贴着 ${tex("\\eta_2")} 所在的直线进入原点。`),
      },
    },
    saddle: {
      label: iterText("鞍点", "Saddle"),
      A: [["1/2", "7/10"], [0, "6/5"]],
      vecs: [[1, 0], [1, 1]],
      lambdas: ["1/2", "6/5"],
      x0: [1.5, 0.5],
      extent: 4.2,
      predict: {
        question: (iterEnglish ? `${tex("\\lambda_1=1/2")} and ${tex("\\lambda_2=6/5")}. For most starting points, which line does the trajectory eventually follow as it moves away?` : `${tex("\\lambda_1=1/2")}，${tex("\\lambda_2=6/5")}。多数初始点最后沿哪条直线跑远？`),
        options: [
          { text: (iterEnglish ? `The line spanned by ${tex("\\eta_2")}` : `${tex("\\eta_2")} 所在直线`), correct: true },
          { text: (iterEnglish ? `The line spanned by ${tex("\\eta_1")}` : `${tex("\\eta_1")} 所在直线`), why: iterText("η₁ 分量每步乘 1/2，越来越小。", "Each step halves the η₁ component.") },
          { text: iterText("所有点都跑向原点", "Every point tends to the origin"), why: iterText("6/5>1，η₂ 分量在增长。", "Since 6/5 > 1, the η₂ component grows if it is nonzero.") },
          { text: iterText("点停在原地不动", "The point stays where it starts"), why: iterText("按一次“作用一次”看看。", "Select “Apply A once” and watch the point.") },
        ],
        conclusion: (iterEnglish ? `The ${tex("\\eta_2")} component grows by a factor of ${tex("6/5")} each step, while the ${tex("\\eta_1")} component tends to ${tex("0")}. If ${tex("c_2\\ne0")}, the point escapes along the ${tex("\\eta_2")} direction. The points on the ${tex("\\eta_1")} line (${tex("c_2=0")}) tend to the origin instead. Drag ${tex("x_0")} onto the ${tex("x_1")} axis to try it.` : `${tex("\\eta_2")} 分量每步乘 ${tex("6/5")}，越来越大，${tex("\\eta_1")} 分量趋于 ${tex("0")}，点沿 ${tex("\\eta_2")} 的方向跑远。只有恰好落在 ${tex("\\eta_1")} 直线上（${tex("c_2=0")}）的点会跑向原点：把 ${tex("x_0")} 拖到 ${tex("x_1")} 轴上试试。`),
      },
    },
    markov: {
      label: iterText("马尔可夫", "Markov"),
      A: [["4/5", "3/10"], ["1/5", "7/10"]],
      vecs: [[3, 2], [1, -1]],
      lambdas: [1, "1/2"],
      x0: [2, 0],
      extent: 2.6,
      predict: {
        question: (iterEnglish ? `The entries in each column sum to 1. Starting at ${tex("x_0=(2,0)")}, what point does the trajectory approach?` : `每列元素之和为 1。从 ${tex("x_0=(2,0)")} 出发，最后停在哪里？`),
        options: [
          { text: `${tex("(6/5,4/5)")}`, correct: true },
          { text: `${tex("(1,1)")}`, why: iterText("极限在 λ=1 的特征直线 L((3,2)) 上。", "The limit lies on the eigenline L((3,2)) for λ = 1.") },
          { text: iterText("原点", "The origin"), why: iterText("λ=1 的分量不衰减。", "The component for λ = 1 does not decay.") },
          { text: iterText("不会停下", "The trajectory does not converge"), why: iterText("λ=1/2 的分量越来越小，点会停下。", "The component for λ = 1/2 tends to zero, so the trajectory converges.") },
        ],
        conclusion: (iterEnglish ? `The component for ${tex("\\lambda=1")} stays fixed, and the component for ${tex("\\lambda=1/2")} decays to ${tex("0")}. Thus ${tex("x_k")} tends to ${tex("c_1\\eta_1")}. The coordinates sum to ${tex("2")} at every step, so for this starting point the limit is ${tex("2\\cdot(3/5,2/5)=(6/5,4/5)")}.` : `${tex("\\lambda=1")} 的分量保持不变，${tex("\\lambda=1/2")} 的分量衰减为 ${tex("0")}，${tex("x_k")} 趋于 ${tex("c_1\\eta_1")}。分量之和保持为 ${tex("2")}，所以极限是 ${tex("2\\cdot(3/5,2/5)=(6/5,4/5)")}。`),
      },
    },
    jordan: {
      label: iterText("特征向量不够", "One eigenline"),
      A: [[1, 1], [0, 1]],
      vecs: [[1, 0]],
      lambdas: [1],
      x0: [-2.5, 0.5],
      extent: 3.2,
      predict: {
        question: (iterEnglish ? `The matrix ${tex("A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}")} has only one eigenline. How does the displayed point move as you apply ${tex("A")} repeatedly?` : `${tex("A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}")} 只有一条特征直线。反复作用，点怎样运动？`),
        options: [
          { text: iterText("沿水平方向等距前进", "Equal steps horizontally"), correct: true },
          { text: iterText("越走越快（指数增长）", "It speeds up exponentially"), why: iterText("每一步 x₁ 加上的都是同一个 x₂。", "Every step adds the same x₂ to x₁.") },
          { text: iterText("趋向原点", "It approaches the origin"), why: iterText("特征值是 1，没有衰减。", "The eigenvalue is 1, so there is no decay.") },
          { text: iterText("绕原点转动", "It turns around the origin"), why: iterText("x₂ 坐标始终不变。", "The vertical coordinate x₂ stays fixed.") },
        ],
        conclusion: (iterEnglish ? `${tex("A^k=\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix}")}, so ${tex("x_k=(x_1+kx_2,x_2)")} when ${tex("x_0=(x_1,x_2)")}. Each step adds ${tex("x_2")} to the horizontal coordinate. The eigenspace is one-dimensional, so an eigenbasis does not exist and ${tex("A")} cannot be diagonalized.` : `${tex("A^k=\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix}")}，${tex("x_k=(x_1+k\\cdot x_2,x_2)")}：每步平移 ${tex("x_2")}，是等差的漂移。只存在一条特征直线，${tex("x_0")} 拆不成两个按几何级数伸缩的分量，${tex("A")} 不能对角化。`),
      },
    },
  };

  function iterationLab(root) {
    const lab = K.labShell(root, {
      title: (iterEnglish ? `What happens when you apply ${tex("A")} repeatedly?` : `反复作用 ${tex("A")}，点跑向哪里`),
      task: (iterEnglish ? `Drag the gold point ${tex("x_0")}, then select “Apply A once”. When there are two eigenlines, the blue and red arrows show the eigenvector components of ${tex("x_k")}. Each scales by its own ${tex("\\lambda")}. The purple path records the iterates.` : `拖动金色的 ${tex("x_0")}，然后按“作用一次”。蓝、朱两支箭头是 ${tex("x_k")} 的两个特征分量，每按一次各乘自己的 ${tex("\\lambda")}；紫色折线是轨迹。`),
    });
    const state = { key: "attract", x0: [3, 1], k: 0 };
    const toolbar = el("div", "ch7l-toolbar");
    const body = el("div", "ch7l-body");
    const stage = el("div", "ch7l-stage");
    const side = el("aside", "ch7l-side");
    body.append(stage, side);
    lab.append(toolbar, body);
    const plane = K.plane2d(stage, { extent: 3.2, hint: iterText("拖动 x₀（每次半格）", "Drag x₀ in half-grid steps."), label: iterText("迭代轨迹", "Iteration trajectory") });
    const tools = el("div", "ch7l-actions");
    tools.innerHTML = `<button type="button" class="ch7l-btn is-primary" data-step>${iterText("作用一次 ", "Apply ")}${tex("A")}${iterEnglish ? " once" : ""}</button><button type="button" class="ch7l-btn" data-ten>${iterText("连续 10 次", "Apply 10 times")}</button><button type="button" class="ch7l-btn" data-reset>${iterText("回到 ", "Reset to ")}${tex("x_0")}</button>`;
    const info = el("div", "ch7l-card");
    const gateHost = el("div");
    const result = el("div", "ch7l-result");
    side.append(gateHost, tools, info, result);
    let flow = null;
    let timer = 0;
    const preset = () => ITER_PRESETS[state.key];

    function exactCoeffs() {
      const P = preset();
      if (P.vecs.length < 2) return null;
      const vs = P.vecs.map(K.vec);
      return K.coordinatesIn(vs, K.vec(state.x0));
    }

    function trajectory() {
      const A = matNum(K.mat(preset().A));
      const pts = [state.x0.slice()];
      for (let i = 0; i < state.k; i += 1) pts.push(apply2(A, pts[i]));
      return pts;
    }

    function redraw() {
      const P = preset();
      const pts = trajectory();
      const xk = pts[pts.length - 1];
      const c = exactCoeffs();
      const lam = P.lambdas.map((x) => num(F(x)));
      const colors = ["v1", "v2"];
      plane.setDraw((d) => {
        d.grid(undefined, { alpha: 0.5 });
        d.axes();
        P.vecs.forEach((v, i) => {
          d.line([0, 0], v, colors[i], { width: 1.3, dash: [6, 5], alpha: 0.75 });
          // named at the far (negative) end: the positive ends meet the axis names and the trajectory
          const l = Math.hypot(...v);
          const r = Math.min(d.halfW, d.halfH) * 0.82;
          d.text([(-v[0] / l) * r, (-v[1] / l) * r], `η${"₁₂"[i]}`, colors[i], { dx: 6, dy: -10 });
        });
        if (c) {
          const parts = [0, 1].map((i) => {
            const s = num(c[i]) * lam[i] ** state.k;
            return [P.vecs[i][0] * s, P.vecs[i][1] * s];
          });
          d.segment(parts[0], xk, "v2", { width: 1, dash: [3, 4], alpha: 0.7 });
          d.segment(parts[1], xk, "v1", { width: 1, dash: [3, 4], alpha: 0.7 });
          d.arrow([0, 0], parts[0], "v1", { width: 2.6 });
          d.arrow([0, 0], parts[1], "v2", { width: 2.6 });
        }
        // x₀ is the dragged point; x₁, x₂, … are images under A.
        d.polyline(pts, "image", { width: 1.6, alpha: 0.85 });
        pts.forEach((p, i) => d.point(p, i ? "image" : "drag", { r: i === pts.length - 1 ? 5.5 : 3, alpha: i === pts.length - 1 ? 1 : 0.7 }));
        d.text(xk, state.k ? `x${toSub(state.k)}` : "x₀", state.k ? "image" : "drag", { dx: 10, dy: 12 });
      });
      let html = `<h4>${tex(`k=${state.k}`)}</h4><p>${tex(`x_{${state.k}}=`)} ${vecNice(xk)}</p>`;
      if (c) {
        const co = (x) => { const t = lf(x); return t === "1" ? "" : t === "-1" ? "-" : t; };
        html += `<p>${tex(`x_0=${co(c[0])}\\eta_1${c[1].n < 0 ? "" : "+"}${co(c[1])}\\eta_2`)}</p>`;
        // the k-th power through the eigenbasis: only the diagonal factor depends on k
        const X = [[F(P.vecs[0][0]), F(P.vecs[1][0])], [F(P.vecs[0][1]), F(P.vecs[1][1])]];
        const pow = (l) => {
          const t = lf(F(l));
          return /frac|-/.test(t) ? `\\left(${t}\\right)^{${state.k}}` : `${t}^{${state.k}}`;
        };
        html += `<div class="ch7l-power">${texD(`A^{${state.k}}=X\\begin{pmatrix}${pow(P.lambdas[0])}&0\\\\[4pt]0&${pow(P.lambdas[1])}\\end{pmatrix}X^{-1}`)}${texD(`X=(\\eta_1,\\eta_2)=${roomy(K.latexMatrix(X))},\\ X^{-1}=${roomy(K.latexMatrix(K.inv(X)))}`)}</div>`;
        // last five steps: each component is multiplied by its own λ; the ratio column
        // (weaker over stronger component) shows which one dies out
        const strong = Math.abs(lam[1]) >= Math.abs(lam[0]) ? 1 : 0;
        const weak = 1 - strong;
        const comp = (i, k) => num(c[i]) * lam[i] ** k;
        const rows = [];
        for (let k = Math.max(0, state.k - 4); k <= state.k; k += 1) rows.push(k);
        const ratioHead = tex(`\\eta_${weak + 1}/\\eta_${strong + 1}`);
        html += `<table class="ch7l-table ch7l-iter"><thead><tr><th>${tex("k")}</th>
          <th style="color:var(--cv-v1)">${tex("\\eta_1")}${iterText(" 分量 ", " component ")}${tex(`\\times${P.lambdas[0]}`)}</th>
          <th style="color:var(--cv-v2)">${tex("\\eta_2")}${iterText(" 分量 ", " component ")}${tex(`\\times${P.lambdas[1]}`)}</th>
          <th aria-label="${iterText("两分量的系数之比", "Ratio of the two component coefficients")}">${ratioHead}</th></tr></thead><tbody>
          ${rows.map((k) => {
            const a = comp(0, k), b = comp(1, k);
            const st = comp(strong, k), wk = comp(weak, k);
            const ratio = Math.abs(st) < 1e-12 ? "—" : nice(wk / st);
            return `<tr${k === state.k ? ' class="is-now"' : ""}><td>${k}</td><td>${nice(a)}</td><td>${nice(b)}</td><td>${ratio}</td></tr>`;
          }).join("")}
          </tbody></table>`;
        const onLine = c.findIndex((x) => M().isZero(x));
        if (onLine >= 0) html += `<p class="ch7l-ok">${tex("x_0")}${iterText(" 在 ", " lies on the ")}${tex(`\\eta_${2 - onLine}`)}${iterText(" 所在直线上：", " line: ")}${tex(`c_${onLine + 1}=0`)}${iterText("，点永远不离开这条直线。", ", so every iterate stays on that line.")}</p>`;
      } else {
        html += `<p class="ch7l-muted">${iterText("只有一条特征直线，", "There is only one eigenline, so ")}${tex("x_k")}${iterText(" 拆不成两个特征分量。", " cannot be represented in a basis of two eigenvectors. ")}${tex(`A^{k}=\\begin{pmatrix}1&${state.k}\\\\0&1\\end{pmatrix}`)}</p>`;
      }
      info.innerHTML = html;
    }

    function toSub(n) {
      return String(n).split("").map((ch) => "₀₁₂₃₄₅₆₇₈₉"[Number(ch)]).join("");
    }

    // the conclusion waits for a few steps: one step barely shows which component wins
    function step() {
      if (state.k >= 40) return;
      state.k += 1;
      redraw();
      if (state.k >= 3) flow?.acted();
    }

    plane.setHandles([
      {
        name: "x₀",
        color: "drag",
        snap: 0.5,
        limit: 3,
        get: () => state.x0,
        set: (p) => {
          clearInterval(timer);
          state.x0 = p;
          state.k = 0;
          redraw();
        },
      },
    ]);
    tools.querySelector("[data-step]").addEventListener("click", step);
    tools.querySelector("[data-ten]").addEventListener("click", () => {
      clearInterval(timer);
      let n = 0;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        for (let i = 0; i < 10; i += 1) step();
        return;
      }
      timer = setInterval(() => {
        step();
        n += 1;
        if (n >= 10) clearInterval(timer);
      }, 160);
    });
    tools.querySelector("[data-reset]").addEventListener("click", () => {
      clearInterval(timer);
      state.k = 0;
      redraw();
    });

    function load(key) {
      clearInterval(timer);
      state.key = key;
      state.x0 = preset().x0.slice();
      state.k = 0;
      plane.setExtent(preset().extent);
      flow = K.predictFlow(gateHost, result, { ...preset().predict, actHint: iterText("记下了你的猜测。按“作用一次 A”至少三次，结论随后出现。", "Prediction recorded. Apply A at least three times to see the conclusion.") });
      redraw();
    }
    K.chips(toolbar, Object.entries(ITER_PRESETS).map(([k, v]) => [k, v.label]), load, state.key);
    load("attract");
    return () => {
      clearInterval(timer);
      plane.destroy();
    };
  }

  K.register("matrix-of-linear-map", basisLab);
  K.register("eigenvalues-eigenvectors", eigenLab);
  K.register("diagonal-matrices", iterationLab);
})();
