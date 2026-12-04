/*
 * Chapter 8 (λ-矩阵) labs, figures and theorem blocks.
 *   §1 lambda-matrix          — scan λ along the real line: rank of M(λ₀) and |M(λ)|
 *   §2 smith-form             — a Smith workbench: pick the corner, divide, repeat
 *   §3 invariant-factors      — the wall of k-th minors; D_k survives elementary operations
 *   §4 similarity-criterion   — theorem blocks with a figure (no lab)
 *   §5 elementary-divisors    — invariant factors split into prime-power blocks, field by field
 *   §6 jordan-derivation      — kernel layers of N=A−λ₀E and the chain tower
 *   §7 rational-canonical-form — the companion matrix as shift plus feedback
 * Built on the Chapter 7 kit (lab shell, prediction gate, canvas plane) and on
 * Ch8Poly (exact polynomials in λ). Every decision is exact; floats only draw.
 */
(() => {
  const K = window.Ch7Kit;
  const P = window.Ch8Poly;
  if (!K || !P) return;
  const { tex, texD, el, F, lf } = K;
  const M = () => window.Ch3Math;
  const minus = (s) => String(s).replace(/-/g, "−");

  /* ---------- shared pieces ---------- */

  const gate = (gateHost, result, spec) => K.predictFlow(gateHost, result, spec);

  /* Lab skeleton: toolbar, gate, stage + side cards, result. */
  function skeleton(root, { title, task, cards = 2, toolbars = 1 }) {
    const lab = K.labShell(root, { title, task });
    const bars = Array.from({ length: toolbars }, () => el("div", "ch7l-toolbar"));
    const gateHost = el("div");
    const body = el("div", "ch7l-body");
    const stage = el("div", "ch7l-stage");
    const side = el("aside", "ch7l-side");
    const sideCards = Array.from({ length: cards }, () => el("div", "ch7l-card"));
    side.append(...sideCards);
    body.append(stage, side);
    const result = el("div", "ch7l-result");
    lab.append(...bars, gateHost, body, result);
    return { lab, bars, gateHost, stage, cards: sideCards, result };
  }

  /* Pixel-space helpers on top of the kit's plane (d.W maps pixels to world). */
  const size = (d) => [d.halfW * 2 * d.scale, d.halfH * 2 * d.scale];
  const at = (d, x, y) => d.W([x, y]);

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  const ptex = (p) => P.latex(p);
  const numMatrix = (A) => `\\begin{pmatrix}${A.map((row) => row.map(lf).join("&")).join("\\\\")}\\end{pmatrix}`;
  const pfac = (p) => P.factorLatex(p);
  /*
   * A factored polynomial as one unbreakable piece per factor, so a narrow tile wraps
   * between factors and never inside one: −λ(λ+1)(λ²−2) → −λ | (λ+1) | (λ²−2).
   */
  function factorPieces(t) {
    const out = [];
    let cur = "";
    let depth = 0;
    for (const ch of t) {
      // a new top-level bracket starts a new piece, unless only a sign or number came before
      if (ch === "(" && depth === 0 && /[^\s+\-0-9,\\]/.test(cur.replace(/\\,/g, ""))) {
        out.push(cur);
        cur = "";
      }
      if (ch === "(") depth += 1;
      if (ch === ")") depth -= 1;
      cur += ch;
    }
    if (cur) out.push(cur);
    return out;
  }
  const facHtml = (t) => factorPieces(t).map((x) => `<span class="ch8l-fac">${tex(x)}</span>`).join("<wbr>");
  const waitNote = (what) => `<p class="ch7l-muted">先在上方猜一猜，${what}随后出现。</p>`;

  /* ================= §1 λ-矩阵 ================= */

  const scanText = (zh, en) => window.LAI18n?.english ? en : zh;

  const SCAN_PRESETS = {
    jordan: {
      label: scanText(`${tex(String.raw`\lambda E-A`)}，${tex("A")} 有一个 2 阶若尔当块`, `${tex(String.raw`\lambda E-A`)} for ${tex("A")} with one 2 × 2 Jordan block`),
      M: () => P.charMatrix([[2, 0], [1, 2]]),
      predict: {
        question: scanText(`${tex("A=\\begin{pmatrix}2&0\\\\1&2\\end{pmatrix}")}，${tex("|\\lambda E-A|=(\\lambda-2)^2")}。${tex(String.raw`\lambda`)} 扫到 2 时，数字矩阵 ${tex("2E-A")} 的秩是多少？`, `Let ${tex("A=\\begin{pmatrix}2&0\\\\1&2\\end{pmatrix}")} with ${tex("|\\lambda E-A|=(\\lambda-2)^2")}. When ${tex(String.raw`\lambda`)} reaches 2, what is the rank of the numerical matrix ${tex("2E-A")}?`),
        options: [
          { text: "1", correct: true },
          { text: "0", why: scanText("2E−A 的左下角是 −1，不是零矩阵。", "The bottom-left entry of 2E − A is −1, so the matrix is not zero.") },
          { text: "2", why: scanText("|2E−A|=0，秩必须小于 2。", "Since |2E − A| = 0, its rank must be less than 2.") },
          { text: scanText("由二重根决定，必为 0", "0, because the root is double"), why: scanText("二重根只说明行列式在 λ=2 处有二重零点，秩要看 2E−A 本身。", "The double root gives the multiplicity of the zero at λ = 2. To find the rank, inspect 2E − A itself.") },
        ],
        conclusion: scanText(`${tex("2E-A")} 的秩是 1，所以属于 2 的特征向量只有一个方向。换成 ${tex("A=2E")}，特征多项式同样是 ${tex(String.raw`(\lambda-2)^2`)}，${tex(String.raw`\lambda=2`)} 处秩却降到 0。行列式只记录在哪里降秩，${tex(String.raw`\lambda E-A`)} 本身还记录降多少。`, `The rank of ${tex("2E-A")} is 1, so the eigenspace for 2 is a line. For ${tex("A=2E")}, the characteristic polynomial is still ${tex(String.raw`(\lambda-2)^2`)}, but the rank drops to 0 at ${tex(String.raw`\lambda=2`)}. The determinant locates the drop; the matrix ${tex(String.raw`\lambda E-A`)} tells you its size.`),
      },
    },
    scalar: {
      label: `${tex(String.raw`\lambda E-A`)}${scanText("，", ", ")}${tex("A=2E")}`,
      M: () => P.charMatrix([[2, 0], [0, 2]]),
      predict: {
        question: scanText(`${tex("A=2E")}，${tex("|\\lambda E-A|=(\\lambda-2)^2")}。${tex(String.raw`\lambda`)} 扫到 2 时，${tex("2E-A")} 的秩是多少？`, `Let ${tex("A=2E")} with ${tex("|\\lambda E-A|=(\\lambda-2)^2")}. When ${tex(String.raw`\lambda`)} reaches 2, what is the rank of ${tex("2E-A")}?`),
        options: [
          { text: "0", correct: true },
          { text: "1", why: scanText("这是 A 有若尔当块时的情形，这里 2E−A 是零矩阵。", "That is the rank for the nonscalar Jordan block. Here 2E − A is the zero matrix.") },
          { text: "2", why: scanText("|2E−A|=0，秩必须小于 2。", "Since |2E − A| = 0, its rank must be less than 2.") },
          { text: scanText("无法确定", "Cannot be determined"), why: scanText("λ₀=2 代入后是一个具体的数字矩阵，它的秩是确定的。", "Substituting λ₀ = 2 gives a numerical matrix whose rank can be computed.") },
        ],
        conclusion: scanText(`${tex("2E-A")} 是零矩阵，秩为 0，平面上每个非零向量都是特征向量。和上一组比较：两个特征多项式完全相同，${tex(String.raw`\lambda=2`)} 处降秩的幅度不同。`, `Here ${tex("2E-A")} is the zero matrix and has rank 0. Every nonzero vector in the plane is an eigenvector. The two presets have the same characteristic polynomial, but the size of their rank drop differs at ${tex(String.raw`\lambda=2`)}.`),
      },
    },
    unimodular: {
      label: scanText(`${tex(String.raw`U(\lambda)`)}，行列式为 1`, `${tex(String.raw`U(\lambda)`)}, determinant 1`),
      M: () => P.matrix([[1, [0, 1]], [0, 1]]),
      predict: {
        question: scanText(`${tex("U(\\lambda)=\\begin{pmatrix}1&\\lambda\\\\0&1\\end{pmatrix}")} 是可逆的 ${tex(String.raw`\lambda`)}-矩阵吗？即是否有 ${tex(String.raw`\lambda`)}-矩阵 ${tex(String.raw`V(\lambda)`)} 使 ${tex("UV=VU=E")}？`, `Is ${tex("U(\\lambda)=\\begin{pmatrix}1&\\lambda\\\\0&1\\end{pmatrix}")} invertible as a ${tex(String.raw`\lambda`)}-matrix? That is, does a ${tex(String.raw`\lambda`)}-matrix ${tex(String.raw`V(\lambda)`)} satisfy ${tex("UV=VU=E")}?`),
        options: [
          { text: scanText("可逆", "Invertible"), correct: true },
          { text: scanText(`不可逆，因为元素里有 ${tex(String.raw`\lambda`)}`, `Not invertible because an entry contains ${tex(String.raw`\lambda`)}`), why: scanText("V(λ)=(1 −λ; 0 1) 就满足 UV=VU=E。", "The matrix with rows (1, −λ) and (0, 1) satisfies UV = VU = E.") },
          { text: scanText(`只在 ${tex(String.raw`\lambda\ne0`)} 时可逆`, `Invertible only when ${tex(String.raw`\lambda\ne0`)}`), why: scanText("λ-矩阵的可逆是一个整体性质；这里 |U(λ)|=1，对每个 λ 都不降秩。", "Invertibility here is a property of the polynomial matrix. The determinant is the constant 1.") },
          { text: scanText(`需要先代入 ${tex(String.raw`\lambda`)} 的值才能判断`, `We need to substitute a value for ${tex(String.raw`\lambda`)} first`), why: scanText("可逆 λ-矩阵要求逆矩阵的元素也是 λ 的多项式，这可以直接判断。", "Test directly whether an inverse with polynomial entries exists.") },
        ],
        conclusion: scanText(`${tex(String.raw`|U(\lambda)|=1`)} 是非零常数，伴随矩阵除以 1 仍是多项式矩阵，所以 ${tex(String.raw`U(\lambda)^{-1}=\begin{pmatrix}1&-\lambda\\0&1\end{pmatrix}`)}。扫遍整条数轴，${tex(String.raw`U(\lambda_0)`)} 的秩始终是 2，行列式曲线是一条水平线。`, `Since ${tex(String.raw`|U(\lambda)|=1`)} is a nonzero constant, dividing the adjugate by it gives a polynomial matrix: ${tex(String.raw`U(\lambda)^{-1}=\begin{pmatrix}1&-\lambda\\0&1\end{pmatrix}`)}. Across the entire real line, ${tex(String.raw`U(\lambda_0)`)} has rank 2 and the determinant graph is horizontal.`),
      },
    },
    rotation: {
      label: `${tex(String.raw`\lambda E-A`)}${scanText("，", ", ")}${tex(String.raw`|\lambda E-A|=\lambda^2+1`)}`,
      M: () => P.charMatrix([[0, -1], [1, 0]]),
      predict: {
        question: scanText(`${tex("|\\lambda E-A|=\\lambda^2+1")}，对每个实数 ${tex(String.raw`\lambda_0`)}，${tex("\\lambda_0E-A")} 都满秩。${tex("\\lambda E-A")} 是可逆的 ${tex(String.raw`\lambda`)}-矩阵吗？`, `Since ${tex("|\\lambda E-A|=\\lambda^2+1")}, for each real ${tex(String.raw`\lambda_0`)} the matrix ${tex("\\lambda_0E-A")} has full rank. Is ${tex("\\lambda E-A")} invertible as a ${tex(String.raw`\lambda`)}-matrix?`),
        options: [
          { text: scanText("不可逆", "Not invertible"), correct: true },
          { text: scanText(`可逆，因为实数 ${tex(String.raw`\lambda`)} 处都不降秩`, `Invertible because the rank never drops at real ${tex(String.raw`\lambda`)}`), why: scanText("逆矩阵的元素会带分母 λ²+1，不是多项式。", "The inverse has entries with denominator λ² + 1 and is not a polynomial matrix.") },
          { text: scanText("可逆，因为行列式不是零多项式", "Invertible because the determinant is not the zero polynomial"), why: scanText("不是零多项式只说明秩为 2；可逆要求行列式是非零常数。", "A nonzero polynomial determinant gives rank 2, but invertibility requires a nonzero constant determinant.") },
          { text: scanText("取决于数域", "It depends on the field"), why: scanText("无论在哪个数域上，λ²+1 都不是非零常数。", "The polynomial λ² + 1 is nonconstant over every field.") },
        ],
        conclusion: scanText(`${tex(String.raw`(\lambda E-A)^{-1}`)} 的元素是 ${tex(String.raw`\lambda/(\lambda^2+1)`)} 一类分式，不在 ${tex(String.raw`P[\lambda]`)} 中，所以 ${tex(String.raw`\lambda E-A`)} 不可逆。在复数 ${tex(String.raw`\lambda=\pm\mathrm{i}`)} 处它会降秩。一般地，${tex(String.raw`\lambda E-A`)} 的行列式是 ${tex("n")} 次多项式，${tex(String.raw`\lambda E-A`)} 从来不是可逆的 ${tex(String.raw`\lambda`)}-矩阵。`, `The rational inverse ${tex(String.raw`(\lambda E-A)^{-1}`)} has entries such as ${tex(String.raw`\lambda/(\lambda^2+1)`)}, which are not in ${tex(String.raw`P[\lambda]`)}, so ${tex(String.raw`\lambda E-A`)} is not invertible as a polynomial matrix. At the complex values ${tex(String.raw`\lambda=\pm\mathrm{i}`)} its rank drops. More generally, ${tex(String.raw`\lambda E-A`)} has a determinant of degree ${tex("n")} for positive matrix size, so ${tex(String.raw`\lambda E-A`)} is never invertible as a ${tex(String.raw`\lambda`)}-matrix.`),
      },
    },
  };

  // A=J and A=2E: same determinant (λ−2)², compared on one picture
  const PAIRED = ["jordan", "scalar"];
  const PAIR_NAMES = { jordan: "A=J", scalar: "A=2E" };

  function scanLab(root) {
    const ui = skeleton(root, {
      title: scanText(`沿数轴扫描 ${tex(String.raw`\lambda`)}`, `Sweep ${tex(String.raw`\lambda`)} along the number line`),
      task: scanText(`把 ${tex(String.raw`\lambda`)} 换成一个数 ${tex(String.raw`\lambda_0`)}，${tex(String.raw`\lambda`)}-矩阵就变成数字矩阵。拖动数轴上的 ${tex(String.raw`\lambda_0`)}，看行列式曲线与秩怎样随 ${tex(String.raw`\lambda_0`)} 变化；切换上方的矩阵比较。`, `Substitute a scalar for ${tex(String.raw`\lambda`)}, say ${tex(String.raw`\lambda_0`)}, to turn a ${tex(String.raw`\lambda`)}-matrix into a numerical matrix. Drag ${tex(String.raw`\lambda_0`)} along the number line and watch how the determinant and rank depend on ${tex(String.raw`\lambda_0`)}. Switch matrices above to compare.`),
    });
    const [matCard, readCard] = ui.cards;
    // swept: the λ₀ interval already visited; rank strips are drawn only there
    const state = { key: "jordan", x: 0.5, lo: 0.5, hi: 0.5 };
    let flow = null;
    ui.gateHost.addEventListener("click", () => redraw());
    const LO = -1;
    const HI = 5;
    const MID = 2;
    const AXIS = -1.5;
    const plane = K.plane2d(ui.stage, { extent: 3.1, hint: scanText("拖动 λ₀（每次四分之一）", "Drag λ₀ in steps of ¼"), label: scanText("λ₀ 沿数轴移动时的行列式与秩", "Determinant and rank as λ₀ moves on the number line") });

    function data() {
      const Mx = SCAN_PRESETS[state.key].M();
      const det = P.det(Mx);
      const n = Mx.length;
      const roots = [];
      for (let q = LO * 4; q <= HI * 4; q += 1) {
        const r = F(`${q}/4`);
        if (M().isZero(P.evalAt(det, r))) roots.push(r);
      }
      return { Mx, det, n, roots };
    }

    function redraw() {
      const { Mx, det, n, roots } = data();
      const open = Boolean(flow?.predicted);
      const x0 = F(`${Math.round(state.x * 4)}/4`);
      const val = P.evalMatrix(Mx, x0);
      const r = M().rankOf(val);
      const yScale = 0.42;
      plane.setDraw((d) => {
        const X = (lam) => lam - MID;
        d.segment([X(LO) - 0.3, AXIS], [X(HI) + 0.3, AXIS], "axis", { width: 1.3 });
        for (let t = LO; t <= HI; t += 1) {
          d.segment([X(t), AXIS - 0.06], [X(t), AXIS + 0.06], "axis", { width: 1.2 });
          d.text([X(t), AXIS], minus(t), "muted", { dy: 14, align: "center", font: "600 12px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" });
        }
        d.text([X(HI) + 0.3, AXIS], "λ₀", "muted", { dy: -12, align: "right", font: "650 13px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" });
        if (!open) {
          d.text([0, 0.6], scanText("先在上方猜一猜", "Make a prediction first"), "faint", { align: "center", font: "650 14px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" });
          return;
        }
        const pts = [];
        for (let i = 0; i <= 240; i += 1) {
          const lam = LO + ((HI - LO) * i) / 240;
          pts.push([X(lam), AXIS + yScale * M().toNumber(P.evalAt(det, F(`${Math.round(lam * 400)}/400`)))]);
        }
        d.polyline(pts, "v1", { width: 2.4 });
        d.text([X(HI) - 0.2, Math.min(d.halfH - 0.3, pts[pts.length - 1][1])], `|M(λ)|`, "v1", { align: "right", dy: -10, font: "700 13px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" });
        /*
         * Rank track(s) below the axis. A=J and A=2E share the curve (λ−2)², so
         * their two tracks are stacked under it: same zero, different rank drop.
         */
        // the second track keeps 24px for its labels above the canvas bottom
        const gap = Math.max(26 / d.scale, Math.min(0.62, AXIS - 0.5 + d.halfH - 24 / d.scale));
        const tracks = PAIRED.includes(state.key)
          ? PAIRED.map((k, i) => ({ key: k, name: PAIR_NAMES[k], M: SCAN_PRESETS[k].M(), y: AXIS - 0.5 - gap * i }))
          : [{ key: state.key, name: "", M: Mx, y: AXIS - 0.55 }];
        roots.forEach((root) => d.point([X(M().toNumber(root)), AXIS], "v2", { r: 4 }));
        const swept = (x) => x >= state.lo - 1e-9 && x <= state.hi + 1e-9;
        const seen = roots.filter((root) => swept(M().toNumber(root)));
        tracks.forEach((t) => {
          const now = t.key === state.key;
          const font = (w) => `${w} 12px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`;
          // the part not yet swept stays an empty, faint guide
          d.segment([X(LO), t.y], [X(HI), t.y], "axis", { width: 1, alpha: 0.35, dash: [2, 4] });
          d.segment([X(state.lo), t.y], [X(state.hi), t.y], "v1", { width: now ? 3 : 2, alpha: now ? 0.6 : 0.3, dash: now ? undefined : [5, 4] });
          const style = { align: "left", dy: 16, font: font(now ? 700 : 600) };
          const ink = now ? "text" : "muted";
          // name at the left end; the full rank at the left end of the swept part
          if ((state.lo - LO) * d.scale < 64) d.text([X(LO), t.y], `${t.name ? `${t.name} · ` : ""}${scanText("秩", "Rank")} ${n}`, ink, style);
          else {
            if (t.name) d.text([X(LO), t.y], t.name, ink, style);
            d.text([X(state.lo), t.y], `${scanText("秩", "Rank")} ${n}`, ink, style);
          }
          seen.forEach((root) => {
            const rr = M().rankOf(P.evalMatrix(t.M, root));
            const rx = X(M().toNumber(root));
            d.point([rx, t.y], "v2", { r: now ? 5 : 4, alpha: now ? 1 : 0.6 });
            d.text([rx, t.y], `${scanText("秩", "Rank")} ${rr}`, "v2", { dy: 16, align: "center", font: font(now ? 700 : 600) });
          });
        });
        if (tracks.length > 1 && seen.length) d.segment([X(2), AXIS], [X(2), tracks[tracks.length - 1].y], "v2", { width: 1, dash: [2, 3], alpha: 0.6 });
        const xv = X(M().toNumber(x0));
        const yv = AXIS + yScale * M().toNumber(P.evalAt(det, x0));
        d.segment([xv, AXIS], [xv, yv], "drag", { width: 1.4, dash: [5, 4] });
        d.point([xv, yv], "drag", { r: 4.5 });
        const right = xv > d.halfW * 0.3;
        // near the axis the value point sits on the handle: lift the label clear of the ring
        const near = Math.abs(yv - AXIS) * d.scale < 30;
        d.text([xv, yv], `|M(λ₀)|=${minus(M().formatF(P.evalAt(det, x0)))}`, "drag", { dx: (right ? -1 : 1) * (near ? 18 : 12), dy: near ? -28 : -12, align: right ? "right" : "left" });
      });
      matCard.innerHTML = `<h4>${tex(String.raw`\lambda`)}-${scanText("矩阵", "matrix")}</h4><div>${texD(`M(\\lambda)=${P.latexMatrix(Mx)}`)}</div>${
        open ? `<p>${tex(`|M(\\lambda)|=${pfac(det)}`)}</p>` : ""
      }`;
      if (!open) {
        readCard.innerHTML = `<h4>${scanText("代入", "Substitute")} ${tex(String.raw`\lambda_0`)}</h4>${window.LAI18n?.english ? "<p class='ch7l-muted'>Predict first to reveal the determinant curve and rank.</p>" : waitNote("行列式曲线与秩")}`;
        return;
      }
      const drop = r < n;
      let html = `<h4>${scanText("代入", "Substitute")} ${tex(`\\lambda_0=${lf(x0)}`)}</h4><div>${texD(`M(${lf(x0)})=${numMatrix(val)}`)}</div>
        <p>${scanText("秩", "Rank")} ${tex(`${r}`)}${drop ? scanText(`，<span class="ch7l-bad">比 ${n} 少 ${n - r}</span>`, ` · <span class="ch7l-bad">drop of ${n - r}</span>`) : scanText("，满秩", " · full rank")}</p>`;
      if (PAIRED.includes(state.key)) {
        const other = PAIRED.find((k) => k !== state.key);
        const ro = M().rankOf(P.evalMatrix(SCAN_PRESETS[other].M(), x0));
        html += `<p class="ch7l-muted">${scanText(`对照 ${tex(PAIR_NAMES[other])}：行列式同为 ${tex("(\\lambda-2)^2")}，这里秩 ${tex(`${ro}`)}。`, `Compare ${tex(PAIR_NAMES[other])}: same determinant ${tex("(\\lambda-2)^2")}, rank ${tex(`${ro}`)} here.`)}</p>`;
      }
      if (state.key === "unimodular") html += `<p class="ch7l-muted">${tex("U(\\lambda)^{-1}=\\begin{pmatrix}1&-\\lambda\\\\0&1\\end{pmatrix}")}${scanText(` 也是 ${tex(String.raw`\lambda`)}-矩阵。`, ` is again a ${tex(String.raw`\lambda`)}-matrix.`)}</p>`;
      if (state.key === "rotation") html += `<p class="ch7l-muted">${scanText(`实轴上没有降秩点；在复数 ${tex(String.raw`\lambda=\pm\mathrm{i}`)} 处秩降为 1。`, `The rank stays full on the real line. At the complex values ${tex(String.raw`\lambda=\pm\mathrm{i}`)}, it drops to 1.`)}</p>`;
      readCard.innerHTML = html;
    }

    plane.setHandles([
      {
        name: "λ",
        color: "drag",
        snap: 0.25,
        limit: 3,
        hidden: () => !flow?.predicted,
        get: () => [state.x - MID, AXIS],
        set: (p) => {
          state.x = Math.max(LO, Math.min(HI, p[0] + MID));
          const q = Math.round(state.x * 4) / 4;
          state.lo = Math.min(state.lo, q);
          state.hi = Math.max(state.hi, q);
          redraw();
        },
        // the conclusion waits until λ₀ has passed every point where the rank drops
        end: () => {
          if (data().roots.every((r) => M().toNumber(r) >= state.lo - 1e-9 && M().toNumber(r) <= state.hi + 1e-9)) flow?.acted();
        },
      },
    ]);

    function newFlow() {
      state.x = 0.5;
      state.lo = 0.5;
      state.hi = 0.5;
      const hint = data().roots.length ? scanText("记下了你的猜测。拖动 λ₀ 一直扫到行列式的零点，看秩条在那里怎样变化，结论随后出现。", "Prediction recorded. Drag λ₀ to the determinant zero and look for the rank drop to reveal the result.") : scanText("记下了你的猜测。拖动 λ₀ 扫过数轴，结论随后出现。", "Prediction recorded. Drag λ₀ along the number line to reveal the result.");
      flow = gate(ui.gateHost, ui.result, { ...SCAN_PRESETS[state.key].predict, actHint: hint });
    }

    K.chips(
      ui.bars[0],
      Object.entries(SCAN_PRESETS).map(([k, v]) => [k, v.label]),
      (k) => {
        state.key = k;
        newFlow();
        redraw();
      },
      state.key,
    );
    newFlow();
    redraw();
    return () => plane.destroy();
  }

  /* ================= §2 λ-矩阵的标准形 ================= */

  /* Elementary operations in the textbook notation: [i,j], [i(c)], [i+j(φ)] for rows, braces for columns. */
  const opTex = {
    swapR: (i, j) => `[${Math.min(i, j) + 1},${Math.max(i, j) + 1}]`,
    swapC: (i, j) => `\\{${Math.min(i, j) + 1},${Math.max(i, j) + 1}\\}`,
    scaleR: (i, c) => `[${i + 1}(${lf(c)})]`,
    addR: (i, j, q) => `[${i + 1}+${j + 1}(${ptex(q)})]`,
    addC: (i, j, q) => `\\{${i + 1}+${j + 1}(${ptex(q)})\\}`,
  };

  const smithText = (zh, en) => window.LAI18n?.english ? en : zh;

  const SMITH_PRESETS = {
    diag: {
      label: tex(String.raw`\operatorname{diag}(\lambda,\lambda+1)`),
      A: () => P.matrix([[[0, 1], 0], [0, [1, 1]]]),
      predict: {
        question: smithText(`把 ${tex("\\begin{pmatrix}\\lambda&0\\\\0&\\lambda+1\\end{pmatrix}")} 化成标准形，左上角的 ${tex("d_1(\\lambda)")} 是什么？`, `Reduce ${tex("\\begin{pmatrix}\\lambda&0\\\\0&\\lambda+1\\end{pmatrix}")} to Smith normal form. What is the first diagonal entry ${tex("d_1(\\lambda)")}?`),
        options: [
          { text: tex("1"), correct: true },
          { text: tex("\\lambda"), why: smithText("λ 不整除 λ+1，标准形要求 d₁ 整除其余每个元素。", "λ does not divide λ + 1. In Smith normal form, d₁ must divide all the later entries.") },
          { text: tex("\\lambda+1"), why: smithText("λ+1 也不整除 λ。", "λ + 1 does not divide λ either.") },
          { text: tex("\\lambda(\\lambda+1)"), why: smithText("这是 d₂。两个对角元之积要等于行列式 λ(λ+1)。", "This is d₂. After making the entries monic, their product here is the determinant λ(λ + 1).") },
        ],
        conclusion: smithText(`${tex(String.raw`\lambda`)} 与 ${tex(String.raw`\lambda+1`)} 互素，带余除法在角上留下余式 1，标准形是 ${tex(String.raw`\operatorname{diag}(1,\lambda(\lambda+1))`)}。一个对角 ${tex(String.raw`\lambda`)}-矩阵不一定是标准形：标准形还要求对角元首一，并且每一个整除下一个。`, `Since ${tex(String.raw`\lambda`)} and ${tex(String.raw`\lambda+1`)} are coprime, division leaves a remainder 1 as the new pivot. The Smith normal form is ${tex(String.raw`\operatorname{diag}(1,\lambda(\lambda+1))`)}. A diagonal ${tex(String.raw`\lambda`)}-matrix is in Smith normal form only if its nonzero diagonal entries are monic and each divides the next.`),
      },
    },
    jordan: {
      label: `${tex(String.raw`\lambda E-A`)}，${tex(String.raw`A=\left(\begin{smallmatrix}2&0\\1&2\end{smallmatrix}\right)`)}`,
      A: () => P.charMatrix([[2, 0], [1, 2]]),
      predict: {
        question: smithText(`${tex("A=\\begin{pmatrix}2&0\\\\1&2\\end{pmatrix}")}。${tex("\\lambda E-A")} 的标准形是什么？`, `For ${tex("A=\\begin{pmatrix}2&0\\\\1&2\\end{pmatrix}")}, what is the Smith normal form of ${tex("\\lambda E-A")}?`),
        options: [
          { text: tex("\\operatorname{diag}(1,(\\lambda-2)^2)"), correct: true },
          { text: tex("\\operatorname{diag}(\\lambda-2,\\lambda-2)"), why: smithText("这是 A=2E 的情形。这里左下角是非零常数 −1，它能整除一切，d₁=1。", "That is the case A = 2E. Here the bottom-left entry −1 divides every entry, so d₁ = 1.") },
          { text: tex("\\operatorname{diag}(1,\\lambda-2)"), why: smithText("对角元之积要等于行列式 (λ−2)²（相差一个非零常数）。", "The product of the diagonal entries must agree with the determinant (λ − 2)² up to a nonzero constant.") },
          { text: tex("\\operatorname{diag}(-1,(\\lambda-2)^2)"), why: smithText("标准形的对角元取首项系数为 1 的多项式。", "The nonzero entries on the Smith diagonal must be monic.") },
        ],
        conclusion: smithText(`${tex("-1")} 是非零常数，换到角上就能清掉整行整列，标准形是 ${tex(String.raw`\operatorname{diag}(1,(\lambda-2)^2)`)}。${tex("A=2E")} 时 ${tex(String.raw`\lambda E-A`)} 的标准形是 ${tex(String.raw`\operatorname{diag}(\lambda-2,\lambda-2)`)}：两个特征多项式相同的矩阵，标准形不同。`, `The constant ${tex("-1")} is nonzero, so using it as the pivot lets you clear its row and column. The Smith normal form is ${tex(String.raw`\operatorname{diag}(1,(\lambda-2)^2)`)}. For ${tex("A=2E")}, the Smith normal form of ${tex(String.raw`\lambda E-A`)} is ${tex(String.raw`\operatorname{diag}(\lambda-2,\lambda-2)`)}. The characteristic polynomials agree, but the Smith forms differ.`),
      },
    },
    pku: {
      label: smithText(`三阶 ${tex("\\lambda")}-矩阵`, `3 × 3 ${tex("\\lambda")}-matrix`),
      A: () =>
        P.matrix([
          [[1, -1], [-1, 2], [0, 1]],
          [[0, 1], [0, 0, 1], [0, -1]],
          [[1, 0, 1], [-1, 1, 0, 1], [0, 0, -1]],
        ]),
      predict: {
        question: smithText(`这个三阶 ${tex(String.raw`\lambda`)}-矩阵的行列式是 ${tex(String.raw`-\lambda^3-\lambda^2`)}。化成标准形 ${tex(String.raw`\operatorname{diag}(d_1,d_2,d_3)`)} 后，${tex(String.raw`d_3(\lambda)`)} 是什么？`, `This 3 × 3 ${tex(String.raw`\lambda`)}-matrix has determinant ${tex(String.raw`-\lambda^3-\lambda^2`)}. In its Smith normal form ${tex(String.raw`\operatorname{diag}(d_1,d_2,d_3)`)}, what is ${tex(String.raw`d_3(\lambda)`)}?`),
        options: [
          { text: tex("\\lambda(\\lambda+1)"), correct: true },
          { text: tex("\\lambda^2(\\lambda+1)"), why: smithText("这是 d₁d₂d₃。d₂=λ 已经分走了一个因子 λ。", "This is d₁d₂d₃. The factor d₂ = λ already accounts for one λ.") },
          { text: tex("\\lambda+1"), why: smithText("d₂=λ 必须整除 d₃。", "d₂ = λ must divide d₃.") },
          { text: tex("\\lambda^3+\\lambda^2"), why: smithText("这是行列式（乘以 −1），三个对角元之积才等于它。", "This is the determinant up to a sign, so it equals the product of all three entries, not just d₃.") },
        ],
        conclusion: smithText(`标准形是 ${tex(String.raw`\operatorname{diag}(1,\lambda,\lambda(\lambda+1))`)}。三个对角元之积是 ${tex(String.raw`\lambda^2(\lambda+1)`)}，与行列式只差常数 ${tex("-1")}；整除链 ${tex(String.raw`1\mid\lambda\mid\lambda(\lambda+1)`)} 成立。`, `The Smith normal form is ${tex(String.raw`\operatorname{diag}(1,\lambda,\lambda(\lambda+1))`)}. The product of the three diagonal entries is ${tex(String.raw`\lambda^2(\lambda+1)`)}, which differs from the determinant by the constant factor ${tex("-1")}. The divisibility chain ${tex(String.raw`1\mid\lambda\mid\lambda(\lambda+1)`)} holds.`),
      },
    },
  };

  function smithLab(root) {
    const ui = skeleton(root, {
      title: smithText("标准形工作台", "Smith Form Workbench"),
      task: smithText("每一步由你决定：点一个元素把它换到左上角，再用它做带余除法清掉同行同列。角上留下的余式次数会越来越低，直到它整除剩下的每个元素。", "Choose an entry to swap it into the pivot position. Divide the entries in its row and column by it, and use a nonzero remainder as a lower-degree pivot. Continue until the pivot divides every remaining entry."),
    });
    const [stepCard, logCard] = ui.cards;
    const state = { key: "diag", A: null, k: 0, log: [], history: [], changed: new Set(), trail: [] };
    let flow = null;
    ui.gateHost.addEventListener("click", () => redraw());
    const board = el("div", "ch8l-board");
    // the corner's degree after every move: a staircase that drops with each division
    const trail = el("div", "ch8l-trail");
    ui.stage.append(board, trail);

    /* Lowest degree among the other nonzero entries of the active block (null when they are all 0). */
    function restDegree(k) {
      let best = null;
      for (let i = k; i < state.A.length; i += 1)
        for (let j = k; j < state.A.length; j += 1) {
          const p = state.A[i][j];
          if ((i !== k || j !== k) && !P.isZero(p)) best = best == null ? P.deg(p) : Math.min(best, P.deg(p));
        }
      return best;
    }

    /* One bar per step: the corner's degree after it, and the lowest degree of the other entries. */
    function noteCorner() {
      const k = Math.min(state.k, state.A.length - 1);
      const c = state.A[k][k];
      const deg = P.isZero(c) ? null : P.deg(c);
      state.trail.push({ k, deg, rest: restDegree(k) });
    }

    function reset() {
      state.A = SMITH_PRESETS[state.key].A();
      state.k = 0;
      state.log = [];
      state.history = [];
      state.changed = new Set();
      state.trail = [];
      noteCorner();
    }

    const n = () => state.A.length;
    const cell = (i, j) => state.A[i][j];

    function snapshot() {
      state.history.push({ A: state.A.map((r) => r.slice()), k: state.k, log: state.log.slice(), trail: state.trail.slice() });
    }

    function swapRows(i, j) {
      [state.A[i], state.A[j]] = [state.A[j], state.A[i]];
      state.log.push(opTex.swapR(i, j));
    }

    function swapCols(i, j) {
      state.A.forEach((row) => ([row[i], row[j]] = [row[j], row[i]]));
      state.log.push(opTex.swapC(i, j));
    }

    function addRow(i, j, q) {
      state.A[i] = state.A[i].map((x, c) => P.add(x, P.mul(q, state.A[j][c])));
      state.log.push(opTex.addR(i, j, q));
    }

    function addCol(i, j, q) {
      state.A.forEach((row) => (row[i] = P.add(row[i], P.mul(q, row[j]))));
      state.log.push(opTex.addC(i, j, q));
    }

    /* What the board looks like now, and which moves make progress. */
    function analyse() {
      const k = state.k;
      const N = n();
      const active = [];
      for (let i = k; i < N; i += 1) for (let j = k; j < N; j += 1) if (!P.isZero(cell(i, j))) active.push([i, j]);
      if (k >= N || !active.length) return { phase: "done" };
      const corner = cell(k, k);
      if (P.isZero(corner)) return { phase: "pick" };
      const line = [];
      for (let t = k + 1; t < N; t += 1) {
        if (!P.isZero(cell(t, k))) line.push([t, k]);
        if (!P.isZero(cell(k, t))) line.push([k, t]);
      }
      if (line.length) {
        const reducible = line.some(([i, j]) => P.deg(cell(i, j)) >= P.deg(corner));
        return { phase: reducible ? "clear" : "lower", line };
      }
      for (let i = k + 1; i < N; i += 1)
        for (let j = k + 1; j < N; j += 1) if (!P.divides(corner, cell(i, j))) return { phase: "lift", bad: [i, j] };
      return { phase: "next" };
    }

    function act(fn) {
      if (!flow?.predicted) return;
      snapshot();
      const before = state.A.map((r) => r.map((p) => P.latex(p)));
      fn();
      state.changed = new Set();
      state.A.forEach((row, i) => row.forEach((p, j) => P.latex(p) !== before[i][j] && state.changed.add(`${i},${j}`)));
      noteCorner();
      redraw();
      if (analyse().phase === "done") flow.acted();
    }

    function pick(i, j) {
      const k = state.k;
      if (i < k || j < k || P.isZero(cell(i, j)) || (i === k && j === k)) return;
      act(() => {
        if (i !== k) swapRows(i, k);
        if (j !== k) swapCols(j, k);
      });
    }

    function clearLine() {
      act(() => {
        const k = state.k;
        const corner = cell(k, k);
        for (let i = k + 1; i < n(); i += 1) {
          const q = P.divmod(cell(i, k), corner).q;
          if (!P.isZero(q)) addRow(i, k, P.neg(q));
        }
        for (let j = k + 1; j < n(); j += 1) {
          const q = P.divmod(cell(k, j), corner).q;
          if (!P.isZero(q)) addCol(j, k, P.neg(q));
        }
      });
    }

    function lift(i) {
      act(() => addRow(state.k, i, P.one()));
    }

    function next() {
      act(() => {
        const k = state.k;
        const c = P.lc(cell(k, k));
        if (!M().eq(c, F(1))) {
          const inv = M().div(F(1), c);
          state.A[k] = state.A[k].map((x) => P.scale(x, inv));
          state.log.push(opTex.scaleR(k, inv));
        }
        state.k += 1;
      });
    }

    function undo() {
      const last = state.history.pop();
      if (!last) return;
      Object.assign(state, { A: last.A, k: last.k, log: last.log, trail: last.trail, changed: new Set() });
      redraw();
    }

    /*
     * The corner's degree as a staircase: one bar per step, grouped by corner, with
     * a dashed line at the lowest degree among the other entries of the current block.
     * The corner is done once it is not above that line and divides everything.
     */
    function staircase(finished) {
      const t = state.trail;
      const top = Math.max(2, ...t.map((x) => Math.max(x.deg ?? 0, x.rest ?? 0)));
      // sized to be read at a glance: wide bars, tall degree units
      const bw = 34;
      const gap = 10;
      const stageGap = 26;
      const left = 40;
      const unit = Math.min(42, 150 / top);
      const base = 30 + top * unit + 4;
      const xs = [];
      let x = left + 6;
      t.forEach((b, i) => {
        if (i && t[i - 1].k !== b.k) x += stageGap;
        xs.push(x);
        x += bw + gap;
      });
      const width = Math.max(320, x + 150);
      const height = base + 44;
      const y = (deg) => base - deg * unit;
      let svg = "";
      for (let dg = 0; dg <= top; dg += 1) {
        svg += `<line class="ch8l-stair-grid" x1="${left}" x2="${x}" y1="${y(dg)}" y2="${y(dg)}"/><text class="ch8l-stair-tick" x="${left - 6}" y="${y(dg) + 4}" text-anchor="end">${dg}</text>`;
      }
      svg += `<text class="ch8l-stair-tick" x="${left - 6}" y="14" text-anchor="end">${smithText(`次数`, `Deg.`)}</text>`;
      const stages = [...new Set(t.map((b) => b.k))];
      stages.forEach((k) => {
        const idx = t.map((b, i) => (b.k === k ? i : -1)).filter((i) => i >= 0);
        const x0 = xs[idx[0]];
        const x1 = xs[idx[idx.length - 1]] + bw;
        const done = k < state.k || finished;
        svg += `<text class="ch8l-stair-stage" x="${(x0 + x1) / 2}" y="${base + 36}" text-anchor="middle">${smithText(`第 ${k + 1} 个角`, `Pivot ${k + 1}`)}</text>`;
        if (!done) {
          const rest = t[idx[idx.length - 1]].rest;
          if (rest != null) {
            svg += `<line class="ch8l-stair-rest" x1="${x0 - 4}" x2="${x1 + 10}" y1="${y(rest)}" y2="${y(rest)}"/><text class="ch8l-stair-rest-label" x="${x1 + 14}" y="${y(rest) + 4}">${smithText(`其余元素最低 ${rest} 次`, `Other entries: min. ${rest}`)}</text>`;
          }
        }
      });
      t.forEach((b, i) => {
        const done = b.k < state.k || finished;
        const now = i === t.length - 1 && !finished;
        const h = b.deg == null ? 0 : Math.max(3, b.deg * unit);
        const cls = `ch8l-stair-bar${done ? " is-done" : ""}${now ? " is-now" : ""}`;
        svg += b.deg == null
          ? `<line class="ch8l-stair-zero" x1="${xs[i]}" x2="${xs[i] + bw}" y1="${base}" y2="${base}"/>`
          : `<rect class="${cls}" x="${xs[i]}" y="${base - h}" width="${bw}" height="${h}" rx="3"/>`;
        svg += `<text class="ch8l-stair-val" x="${xs[i] + bw / 2}" y="${base - h - 6}" text-anchor="middle">${b.deg == null ? smithText("0 多项式", "zero") : b.deg}</text>`;
        svg += `<text class="ch8l-stair-step" x="${xs[i] + bw / 2}" y="${base + 16}" text-anchor="middle">${i}</text>`;
      });
      svg += `<line class="ch8l-stair-axis" x1="${left}" x2="${x}" y1="${base}" y2="${base}"/>`;
      return `<p class="ch8l-trail-title">${smithText(`角元的次数：每根柱是一步之后的角元（横轴是步数）`, `Pivot degree after each step`)}</p><div class="ch8l-stair-wrap"><svg class="ch8l-stair" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${smithText(`每一步之后角元的次数`, `Pivot degree by step; dashed guide shows the minimum degree of the other nonzero entries`)}">${svg}</svg></div>`;
    }

    function redraw() {
      const open = Boolean(flow?.predicted);
      const info = analyse();
      const N = n();
      const k = state.k;
      const corner = k < N ? cell(k, k) : null;
      const head = `<span class="ch8l-axis"></span>${Array.from({ length: N }, (_, j) => `<span class="ch8l-axis">${smithText(`第 ${j + 1} 列`, `Col. ${j + 1}`)}</span>`).join("")}`;
      const finished = info.phase === "done";
      const rows = state.A.map(
        (row, i) =>
          `<span class="ch8l-axis is-row">${smithText(`第 ${i + 1} 行`, `Row ${i + 1}`)}</span>${row
            .map((p, j) => {
              const done = i < k || j < k || finished;
              const cls = ["ch8l-tile"];
              if (P.isZero(p)) cls.push("is-zero");
              if (finished && i === j && !P.isZero(p)) cls.push("is-final");
              else if (done) cls.push("is-done");
              if (!done && i === k && j === k) cls.push("is-corner");
              if (open && info.phase === "lift" && i === info.bad[0] && j === info.bad[1]) cls.push("is-bad");
              if (state.changed.has(`${i},${j}`)) cls.push("is-changed");
              const clickable = open && !done && !P.isZero(p) && !(i === k && j === k);
              const degree = P.isZero(p) ? "" : P.deg(p) === 0 ? smithText("常数", "Constant") : smithText(`${P.deg(p)} 次`, `Deg. ${P.deg(p)}`);
              // one pip per degree (a hollow pip for a nonzero constant), so degrees compare at a glance
              const pips = P.isZero(p) ? "" : P.deg(p) === 0 ? `<i class="ch8l-pip is-zero-deg"></i>` : `<i class="ch8l-pip"></i>`.repeat(P.deg(p));
              return `<button type="button" class="${cls.join(" ")}" data-cell="${i},${j}"${clickable ? "" : " disabled"}><b>${tex(ptex(p))}</b><i class="ch8l-pips" aria-hidden="true">${pips}</i><small>${degree}</small></button>`;
            })
            .join("")}`,
      );
      board.style.setProperty("--n", N);
      board.innerHTML = head + rows.join("");
      trail.innerHTML = staircase(finished);
      board.querySelectorAll("[data-cell]").forEach((b) =>
        b.addEventListener("click", () => {
          const [i, j] = b.dataset.cell.split(",").map(Number);
          pick(i, j);
        }),
      );

      if (!open) {
        stepCard.innerHTML = `<h4>${smithText(`下一步`, `Next move`)}</h4>${window.LAI18n?.english ? "<p class='ch7l-muted'>Predict first to enable the controls.</p>" : waitNote("操作按钮")}`;
        logCard.innerHTML = `<h4>${smithText(`已做的初等变换`, `Elementary operations applied`)}</h4><p class="ch7l-muted">${smithText(`还没有。`, `None yet.`)}</p>`;
        return;
      }
      let html = `<h4>${smithText(`下一步`, `Next move`)}</h4>`;
      const btn = (key, label, enabled) => `<button type="button" class="ch7l-btn${enabled ? " is-primary" : ""}" data-act="${key}"${enabled ? "" : " disabled"}>${label}</button>`;
      if (info.phase === "done") {
        const diag = state.A.map((row, i) => row[i]).filter((p) => !P.isZero(p));
        const chain = diag.map((p) => pfac(p)).join("\\mid ");
        html += `<p class="ch7l-ok">${smithText(`化成标准形了。`, `Smith normal form reached.`)}</p><div>${texD(`\\operatorname{diag}(${diag.map(pfac).join(",")})`)}</div><p>${smithText(`整除链`, `Divisibility chain:`)} ${tex(chain)}</p>`;
      } else if (info.phase === "pick") {
        html += `<p>${smithText(`左上角是 0。点一个非零元素，把它换到左上角。`, `The pivot is zero. Choose a nonzero entry to swap into its place.`)}</p>`;
      } else if (info.phase === "lower") {
        html += `<p>${smithText(`同行同列里有比角元 ${tex(ptex(corner))} 次数更低的元素，带余除法消不动它。点它，把它换到左上角。`, `A nonzero entry in the pivot row or column has smaller degree than ${tex(ptex(corner))}. Choose it as the new pivot.`)}</p>`;
      } else if (info.phase === "clear") {
        html += `<p>${smithText(`用角元 ${tex(ptex(corner))} 对同行同列的元素做带余除法，减去商的倍数。余式的次数会低于角元。`, `Divide the other entries in the pivot row and column by ${tex(ptex(corner))}. Subtract the quotient multiples to leave remainders of lower degree, or zero.`)}</p>`;
      } else if (info.phase === "lift") {
        const [i, j] = info.bad;
        html += `<p>${smithText(`同行同列已清零，但角元 ${tex(ptex(corner))} 不能整除 ${tex(ptex(cell(i, j)))}。把第 ${i + 1} 行加到第 ${k + 1} 行，再做带余除法。`, `The pivot row and column are clear, but ${tex(ptex(corner))} does not divide ${tex(ptex(cell(i, j)))}. Add row ${i + 1} to row ${k + 1}, then divide again.`)}</p>`;
      } else {
        html += `<p>${smithText(`角元 ${tex(ptex(corner))} 整除剩下的每个元素。把它化成首一多项式，进入右下角的子矩阵。`, `The pivot ${tex(ptex(corner))} divides every remaining entry. Make it monic, then move to the lower-right submatrix.`)}</p>`;
      }
      const moves = info.phase === "done" ? "" : `${btn("clear", smithText("带余除法清同行同列", "Divide in pivot row and column"), info.phase === "clear")}${
        info.phase === "lift" ? btn("lift", smithText(`第 ${info.bad[0] + 1} 行加到第 ${k + 1} 行`, `Add row ${info.bad[0] + 1} to row ${k + 1}`), true) : ""
      }${btn("next", smithText("首一化，进入下一阶", "Make monic and advance"), info.phase === "next")}`;
      html += `<div class="ch7l-actions">${moves}<button type="button" class="ch7l-btn" data-act="undo"${state.history.length ? "" : " disabled"}>${smithText("撤销", "Undo")}</button><button type="button" class="ch7l-btn" data-act="reset">${smithText("重来", "Reset")}</button></div>`;
      stepCard.innerHTML = html;
      stepCard.querySelectorAll("[data-act]").forEach((b) =>
        b.addEventListener("click", () => {
          const a = b.dataset.act;
          if (a === "clear") clearLine();
          if (a === "lift") lift(info.bad[0]);
          if (a === "next") next();
          if (a === "undo") undo();
          if (a === "reset") {
            reset();
            redraw();
          }
        }),
      );
      logCard.innerHTML = `<h4>${smithText(`已做的初等变换（${state.log.length} 步）`, `Elementary operations applied (${state.log.length})`)}</h4>${
        state.log.length ? `<p class="ch8l-log">${state.log.map((s) => tex(s)).join(" ")}</p>` : `<p class="ch7l-muted">${smithText(`还没有。`, `None yet.`)}</p>`
      }`;
    }

    function newFlow() {
      flow = gate(ui.gateHost, ui.result, { ...SMITH_PRESETS[state.key].predict, actHint: smithText("记下了你的猜测。动手把矩阵化成标准形，结论随后出现。", "Prediction recorded. Complete the Smith reduction to reveal the result.") });
    }

    K.chips(
      ui.bars[0],
      Object.entries(SMITH_PRESETS).map(([key, v]) => [key, v.label]),
      (key) => {
        state.key = key;
        reset();
        newFlow();
        redraw();
      },
      state.key,
    );
    reset();
    newFlow();
    redraw();
    return undefined;
  }

  /* ================= §3 不变因子 ================= */

  const minorText = (zh, en) => window.LAI18n?.english ? en : zh;

  const MINOR_PRESETS = {
    pku: {
      label: minorText(`三阶 ${tex("\\lambda")}-矩阵`, `3 × 3 ${tex("\\lambda")}-matrix`),
      k: 2,
      A: SMITH_PRESETS.pku.A,
      predict: {
        question: minorText(`对这个 ${tex(String.raw`\lambda`)}-矩阵做一次初等变换，矩阵的元素和 2 阶子式可能改变。2 阶行列式因子 ${tex("D_2(\\lambda)")} 会怎样？`, `An elementary operation on this ${tex(String.raw`\lambda`)}-matrix may change its entries and its 2 × 2 minors. What happens to the second determinantal divisor ${tex("D_2(\\lambda)")}?`),
        options: [
          { text: minorText("不变", "It stays the same"), correct: true },
          { text: minorText("可能变成它的一个因式", "It may become a proper factor of itself"), why: minorText("变换可以撤回：新子式都是旧子式的组合，旧子式也是新子式的组合，两组子式的公因式互相整除。", "The move is reversible. Each set of minors consists of polynomial linear combinations of the other, so the two monic gcds divide each other.") },
          { text: minorText(`加上 ${tex(String.raw`\varphi(\lambda)`)} 倍时会多出因子 ${tex(String.raw`\varphi(\lambda)`)}`, `Adding ${tex(String.raw`\varphi(\lambda)`)} times another row introduces a factor ${tex(String.raw`\varphi(\lambda)`)}`), why: minorText("新子式等于旧子式加上 φ(λ) 乘另一个旧子式，公因式不会多出 φ(λ)。", "An affected minor is a sum of the old minor and φ(λ) times another, up to sign. Reversing the move shows why the gcd gains no new factor.") },
          { text: minorText("取决于做了哪一种变换", "It depends on the operation"), why: minorText("三种初等变换都不改变 D₂；换行换列会重新排列子式或改变它们的符号。", "All three elementary operations preserve D₂. Row and column swaps reorder minors up to sign.") },
        ],
        conclusion: minorText(`每做一次初等变换，子式的值在变，它们的最大公因式不变，所以 ${tex("D_1")}、${tex("D_2")}、${tex("D_3")} 都不变，${tex("d_k=D_k/D_{k-1}")} 也不变。标准形的对角元就是 ${tex("d_k")}，因此标准形是唯一的。`, `An elementary operation can change individual minors, but not their monic gcd. Thus ${tex("D_1")}, ${tex("D_2")}, and ${tex("D_3")} stay fixed, as does ${tex("d_k=D_k/D_{k-1}")}. The Smith diagonal entries ${tex("d_k")} are fixed, so the Smith form is unique.`),
      },
    },
    diag: {
      label: tex(String.raw`\operatorname{diag}(\lambda,\lambda+1,\lambda(\lambda+1))`),
      k: 2,
      asksValue: true,
      A: () => P.matrix([[[0, 1], 0, 0], [0, [1, 1], 0], [0, 0, [0, 1, 1]]]),
      predict: {
        question: minorText(`${tex("A(\\lambda)=\\operatorname{diag}(\\lambda,\\ \\lambda+1,\\ \\lambda(\\lambda+1))")}。它的 2 阶行列式因子 ${tex("D_2(\\lambda)")} 是什么？`, `What is the second determinantal divisor ${tex("D_2(\\lambda)")} of ${tex("A(\\lambda)=\\operatorname{diag}(\\lambda,\\ \\lambda+1,\\ \\lambda(\\lambda+1))")}?`),
        options: [
          { text: tex("\\lambda(\\lambda+1)"), correct: true },
          { text: tex("\\lambda^2(\\lambda+1)"), why: minorText("这只是其中一个 2 阶子式。D₂ 是全部 2 阶子式的最大公因式。", "This is just one 2 × 2 minor. D₂ is the monic gcd of all such minors.") },
          { text: tex("\\lambda"), why: minorText("λ+1 也整除每一个非零的 2 阶子式。", "λ + 1 also divides each nonzero 2 × 2 minor.") },
          { text: tex("1"), why: minorText("三个非零 2 阶子式都含有因式 λ(λ+1)。", "All three nonzero 2 × 2 minors have λ(λ + 1) as a factor.") },
        ],
        conclusion: minorText(`非零的 2 阶子式是 ${tex(String.raw`\lambda(\lambda+1)`)}、${tex(String.raw`\lambda^2(\lambda+1)`)}、${tex(String.raw`\lambda(\lambda+1)^2`)}，最大公因式 ${tex(String.raw`D_2=\lambda(\lambda+1)`)}。又 ${tex("D_1=1")}，${tex(String.raw`D_3=\lambda^2(\lambda+1)^2`)}，所以不变因子是 ${tex(String.raw`1,\ \lambda(\lambda+1),\ \lambda(\lambda+1)`)}，标准形是 ${tex(String.raw`\operatorname{diag}(1,\lambda(\lambda+1),\lambda(\lambda+1))`)}。原来的对角矩阵不是标准形。`, `The nonzero 2 × 2 minors are ${tex(String.raw`\lambda(\lambda+1)`)}, ${tex(String.raw`\lambda^2(\lambda+1)`)}, and ${tex(String.raw`\lambda(\lambda+1)^2`)}. Their monic gcd is ${tex(String.raw`D_2=\lambda(\lambda+1)`)}. Also, ${tex("D_1=1")} and ${tex(String.raw`D_3=\lambda^2(\lambda+1)^2`)}, so the invariant factors are ${tex(String.raw`1,\ \lambda(\lambda+1),\ \lambda(\lambda+1)`)}. The Smith normal form is ${tex(String.raw`\operatorname{diag}(1,\lambda(\lambda+1),\lambda(\lambda+1))`)}. The original diagonal matrix was not in Smith normal form.`),
      },
    },
    jordan: {
      label: minorText(`${tex(String.raw`\lambda E-A`)}，${tex("A")} 是 3 阶若尔当块`, `${tex(String.raw`\lambda E-A`)} for a 3 × 3 Jordan block ${tex("A")}`),
      k: 2,
      asksValue: true,
      A: () => P.charMatrix([[2, 0, 0], [1, 2, 0], [0, 1, 2]]),
      predict: {
        question: minorText(`${tex("A=\\begin{pmatrix}2&0&0\\\\1&2&0\\\\0&1&2\\end{pmatrix}")}。${tex("\\lambda E-A")} 的 2 阶行列式因子 ${tex("D_2(\\lambda)")} 是什么？`, `For ${tex("A=\\begin{pmatrix}2&0&0\\\\1&2&0\\\\0&1&2\\end{pmatrix}")}, what is the second determinantal divisor of ${tex("\\lambda E-A")}, denoted by ${tex("D_2(\\lambda)")}?`),
        options: [
          { text: tex("1"), correct: true },
          { text: tex("(\\lambda-2)^2"), why: minorText("取第 2、3 行与第 1、2 列，这个 2 阶子式等于 1。", "The minor using rows 2 and 3 and columns 1 and 2 is 1.") },
          { text: tex("\\lambda-2"), why: minorText("有一个 2 阶子式等于 1，λ−2 不能整除它。", "One 2 × 2 minor equals 1, so λ − 2 cannot divide every minor.") },
          { text: tex("(\\lambda-2)^3"), why: minorText("这是 D₃，即 |λE−A|。", "That is D₃, the determinant |λE − A|.") },
        ],
        conclusion: minorText(`第 2、3 行与第 1、2 列的子式是 1，所以 ${tex("D_1=D_2=1")}，${tex(String.raw`D_3=(\lambda-2)^3`)}，不变因子是 ${tex(String.raw`1,\ 1,\ (\lambda-2)^3`)}。若尔当块的特征矩阵只有最后一个不变因子不是 1。`, `The minor using rows 2 and 3 and columns 1 and 2 equals 1. Thus ${tex("D_1=D_2=1")}, and ${tex(String.raw`D_3=(\lambda-2)^3`)}, so the invariant factors are ${tex(String.raw`1,\ 1,\ (\lambda-2)^3`)}. The last invariant factor is the only nonunit one for the characteristic matrix of a Jordan block.`),
      },
    },
  };

  const OP_FACTORS = [[0, 1], [-1], [1, 1], [2], [0, -1], [-2, 1]];

  function minorLab(root) {
    const ui = skeleton(root, {
      title: minorText("子式墙", "Grid of Minors"),
      task: minorText(`墙上是全部 ${tex("k")} 阶子式。点一块，上方矩阵会标出它取的行与列。${tex(String.raw`D_k(\lambda)`)} 是这些子式的最大公因式。做几次初等变换，看哪些在变、哪些不变。`, `This grid lists all minors of order ${tex("k")}. Choose a tile to highlight the rows and columns it uses. Their monic gcd is ${tex(String.raw`D_k(\lambda)`)}. Apply some elementary operations and compare what changes with what stays fixed.`),
      toolbars: 2,
    });
    const [factorCard, opCard] = ui.cards;
    const state = { key: "pku", k: 2, A: null, picked: 0, ops: [], seed: 7 };
    let flow = null;
    ui.gateHost.addEventListener("click", () => redraw());
    // the order switch belongs to the lab: under the prediction, above the wall
    ui.gateHost.after(ui.bars[1]);
    // every question is about the order its preset opens on; other orders are only looked at
    const asked = () => state.k === MINOR_PRESETS[state.key].k;
    const matHost = el("div", "ch8l-mat");
    const wall = el("div", "ch8l-wall");
    const wallHead = el("p", "ch8l-wall-head");
    // Dₖ before the first transformation and now, side by side
    const compare = el("div", "ch8l-compare");
    const stageBox = el("div", "ch8l-stagebox");
    stageBox.append(matHost, compare, wallHead, wall);
    ui.stage.append(stageBox);
    let start = null;

    function reset() {
      state.A = MINOR_PRESETS[state.key].A();
      start = state.A.map((r) => r.slice());
      state.k = MINOR_PRESETS[state.key].k;
      state.picked = 0;
      state.ops = [];
    }

    function rand() {
      state.seed = (Math.imul(state.seed, 1664525) + 1013904223) >>> 0;
      return state.seed / 4294967296;
    }

    function randomOp() {
      const N = state.A.length;
      for (let attempt = 0; attempt < 12; attempt += 1) {
        const i = Math.floor(rand() * N);
        let j = Math.floor(rand() * (N - 1));
        if (j >= i) j += 1;
        const kind = Math.floor(rand() * 5);
        const q = P.make(OP_FACTORS[Math.floor(rand() * OP_FACTORS.length)]);
        let B = state.A.map((r) => r.slice());
        let label;
        if (kind === 0) {
          [B[i], B[j]] = [B[j], B[i]];
          label = opTex.swapR(i, j);
        } else if (kind === 1) {
          B.forEach((row) => ([row[i], row[j]] = [row[j], row[i]]));
          label = opTex.swapC(i, j);
        } else if (kind === 2) {
          B[i] = B[i].map((x, c) => P.add(x, P.mul(q, B[j][c])));
          label = opTex.addR(i, j, q);
        } else if (kind === 3) {
          B.forEach((row) => (row[i] = P.add(row[i], P.mul(q, row[j]))));
          label = opTex.addC(i, j, q);
        } else {
          const c = F(rand() < 0.5 ? -1 : 2);
          B = B.map((row, r) => (r === i ? row.map((x) => P.scale(x, c)) : row));
          label = opTex.scaleR(i, c);
        }
        const maxDeg = Math.max(...B.flat().map(P.deg));
        if (maxDeg <= 4 || attempt === 11) {
          state.A = B;
          state.ops.push(label);
          return;
        }
      }
    }

    function redraw() {
      const open = Boolean(flow?.predicted);
      const N = state.A.length;
      const list = P.minors(state.A, state.k);
      const m = list[Math.min(state.picked, list.length - 1)];
      matHost.style.setProperty("--n", N);
      matHost.innerHTML = state.A.map((row, i) =>
        row
          .map((p, j) => {
            const inRow = m.rows.includes(i);
            const inCol = m.cols.includes(j);
            return `<span class="ch8l-mcell${inRow && inCol ? " is-in" : inRow || inCol ? " is-line" : ""}">${tex(ptex(p))}</span>`;
          })
          .join(""),
      ).join("");
      wallHead.textContent = minorText(`全部 ${list.length} 个 ${state.k} 阶子式（点一块，看它取的行与列）`, `All ${list.length} minors of order ${state.k}. Choose a tile to see its rows and columns.`);
      wall.style.setProperty("--cols", Math.min(list.length, N === 3 && state.k !== 3 ? 3 : list.length));
      /*
       * After a transformation, every nonzero tile is written as (its cofactor)·Dₖ
       * with Dₖ highlighted: the values change, the common factor stays.
       */
      const Dk = open && state.ops.length ? P.determinantFactors(state.A)[state.k - 1] : null;
      const showCommon = Dk && !P.isConstant(Dk);
      const tileTex = (value) => {
        if (!showCommon || P.isZero(value)) return facHtml(pfac(value));
        const q = P.divmod(value, Dk).q;
        const lead = P.lc(q);
        const head = M().eq(lead, F(1)) ? "" : M().eq(lead, F(-1)) ? "-" : lf(lead);
        const q1 = P.monic(q);
        const qt = pfac(q1);
        const rest = P.isConstant(q1) ? "" : /[+-]/.test(qt.slice(1)) && !qt.includes("(") ? `(${qt})` : qt;
        // the highlighted Dₖ (with the sign) is one piece, each remaining factor another
        const lit = K.hlHtml(`<span class="ch8l-fac">${tex(`${head}${K.hlTex(pfac(Dk))}`)}</span>`, "subspace");
        return rest ? `${lit}<wbr>${facHtml(rest)}` : lit;
      };
      wall.innerHTML = list
        .map(
          (x, idx) =>
            `<button type="button" class="ch8l-minor${open && P.isZero(x.value) ? " is-zero" : ""}${idx === state.picked ? " is-picked" : ""}" data-minor="${idx}"><small>${minorText(`行 ${x.rows.map((r) => r + 1).join(",")}　列 ${x.cols.map((c) => c + 1).join(",")}`, `Rows ${x.rows.map((r) => r + 1).join(",")} · Cols ${x.cols.map((c) => c + 1).join(",")}`)}</small><b>${open ? tileTex(x.value) : "?"}</b></button>`,
        )
        .join("");
      // a factor wider than a tile of three columns: two columns instead
      const tooWide = [...wall.querySelectorAll(".ch8l-minor > b")].some((b) => [...b.querySelectorAll(".ch8l-fac")].some((f) => f.getBoundingClientRect().width > b.clientWidth + 0.5));
      if (tooWide) wall.style.setProperty("--cols", 2);
      wall.dataset.common = showCommon ? P.text(Dk) : "";
      if (showCommon) wallHead.innerHTML = minorText(`全部 ${list.length} 个 ${state.k} 阶子式：变换后每个非零子式仍含公因式 ${tex(`D_${state.k}=${pfac(Dk)}`)}（高亮）`, `All ${list.length} minors of order ${state.k}: each nonzero minor still contains the highlighted factor ${tex(`D_${state.k}=${pfac(Dk)}`)}.`);
      wall.querySelectorAll("[data-minor]").forEach((b) =>
        b.addEventListener("click", () => {
          state.picked = Number(b.dataset.minor);
          redraw();
          // reading the 2-minors one by one answers “what is D₂”
          if (MINOR_PRESETS[state.key].asksValue && asked()) flow?.acted();
        }),
      );

      compare.hidden = !(open && state.ops.length);
      if (!compare.hidden) {
        const sub = "₁₂₃"[state.k - 1];
        const before = P.minors(start, state.k);
        const changed = list.filter((x, i) => P.latex(x.value) !== P.latex(before[i].value)).length;
        const Dk0 = P.determinantFactors(start)[state.k - 1] || P.make([0]);
        const Dk1 = P.determinantFactors(state.A)[state.k - 1] || P.make([0]);
        const same = P.eq(Dk0, Dk1);
        const dk = (x) => K.hlHtml(tex(K.hlTex(`D_${state.k}=${pfac(x)}`)), "subspace");
        compare.innerHTML = `<div class="ch8l-compare-cell"><small>${minorText(`变换前`, `Before the operations`)}</small><b>${dk(Dk0)}</b><p>${minorText(`${state.k} 阶子式`, `Minors of order ${state.k}`)}</p><ul class="ch8l-minor-list">${before.map((x) => `<li>${facHtml(pfac(x.value))}</li>`).join("")}</ul></div>
          <div class="ch8l-compare-cell"><small>${minorText(`做了 ${state.ops.length} 次变换后`, `After ${state.ops.length} ${state.ops.length === 1 ? "operation" : "operations"}`)}</small><b>${dk(Dk1)}</b><p>${minorText(`${list.length} 个 ${state.k} 阶子式中 ${changed} 个变了${same ? `，${tex(`D_${state.k}`)} 没有变` : ""}`, `${changed} of ${list.length} minors changed${same ? `; ${tex(`D_${state.k}`)} stayed the same` : ""}.`)}</p></div>`;
      }
      if (!open) {
        factorCard.innerHTML = `<h4>${minorText(`行列式因子`, `Determinantal divisors`)}</h4>${window.LAI18n?.english ? `<p class="ch7l-muted">Predict first to see ${tex("D_k")} and ${tex("d_k")}.</p>` : waitNote(`${tex("D_k")} 与 ${tex("d_k")}`)}`;
        opCard.innerHTML = `<h4>${minorText(`初等变换`, `Elementary operations`)}</h4>${window.LAI18n?.english ? `<p class="ch7l-muted">Predict first to enable the controls.</p>` : waitNote("操作按钮")}`;
        return;
      }
      const D = P.determinantFactors(state.A);
      const d = P.invariantFactors(state.A);
      // when the question asks for the value of D₂, the list waits until the student has acted
      factorCard.innerHTML = MINOR_PRESETS[state.key].asksValue && !flow?.revealed
        ? `<h4>${minorText(`行列式因子与不变因子`, `Determinantal Divisors and Invariant Factors`)}</h4><p class="ch7l-muted">${minorText(`从墙上的子式找出公因式，或做一次初等变换，${tex("D_k")} 与 ${tex("d_k")} 随后出现。`, `Inspect the requested minors or apply an elementary operation to reveal ${tex("D_k")} and ${tex("d_k")}.`)}</p>`
        : `<h4>${minorText(`行列式因子与不变因子`, `Determinantal Divisors and Invariant Factors`)}</h4><ul class="ch8l-list">${D.map(
        (x, i) => `<li class="${i + 1 === state.k ? "is-on" : ""}">${tex(`D_${i + 1}=${pfac(x)}`)}</li>`,
      ).join("")}</ul><ul class="ch8l-list">${d.map((x, i) => `<li>${tex(`d_${i + 1}=${pfac(x)}`)}</li>`).join("")}</ul>`;
      opCard.innerHTML = `<h4>${minorText(`初等变换`, `Elementary operations`)}</h4><div class="ch7l-actions"><button type="button" class="ch7l-btn is-primary" data-op>${minorText("随机做一次初等变换", "Apply random operation")}</button><button type="button" class="ch7l-btn" data-reset${state.ops.length ? "" : " disabled"}>${minorText("还原", "Reset")}</button></div>${
        state.ops.length ? `<p class="ch8l-log">${minorText(`已做：`, `Applied: `)}${state.ops.map((s) => tex(s)).join(" ")}</p>` : `<p class="ch7l-muted">${minorText(`还没有做变换。`, `No operations yet.`)}</p>`
      }${!flow?.revealed && !asked() ? `<p class="ch7l-muted">${minorText(`题目问的是 ${MINOR_PRESETS[state.key].k} 阶子式。`, `The question concerns minors of order ${MINOR_PRESETS[state.key].k}.`)}</p>` : ""}`;
      opCard.querySelector("[data-op]").addEventListener("click", () => {
        randomOp();
        redraw();
        if (asked()) flow?.acted();
      });
      opCard.querySelector("[data-reset]").addEventListener("click", () => {
        const k = state.k;
        reset();
        state.k = k;
        redraw();
      });
    }

    function newFlow() {
      flow = gate(ui.gateHost, ui.result, { ...MINOR_PRESETS[state.key].predict, actHint: minorText("记下了你的猜测。做一次初等变换，结论随后出现。", "Prediction recorded. Apply an elementary operation or inspect the requested minors to reveal the result."), onReveal: () => redraw() });
    }

    function orderChips() {
      const N = MINOR_PRESETS[state.key].A().length;
      K.chips(
        ui.bars[1],
        Array.from({ length: N }, (_, i) => [String(i + 1), minorText(`${i + 1} 阶子式`, `${i + 1} × ${i + 1} minors`)]),
        (k) => {
          state.k = Number(k);
          state.picked = 0;
          redraw();
        },
        String(state.k),
      );
    }

    K.chips(
      ui.bars[0],
      Object.entries(MINOR_PRESETS).map(([key, v]) => [key, v.label]),
      (key) => {
        state.key = key;
        reset();
        orderChips();
        newFlow();
        redraw();
      },
      state.key,
    );
    reset();
    orderChips();
    newFlow();
    redraw();
    return undefined;
  }

  /* ================= §5 初等因子 ================= */

  /* the lab's model (blocks over a field, the two views, the invariant factors): divisor-blocks.js */
  const divisorCopy = (zh, en) => window.LAI18n?.english ? en : zh;
  const { PRIMES, SUPS, ROW_GAP } = window.Ch8Blocks;

  const DIVISOR_PRESETS = {
    split: {
      label: divisorCopy("由不变因子求初等因子", "Find elementary divisors"),
      rows: [{}, {}, { a: 1 }, { a: 2, b: 1 }],
      start: "inv",
      predict: {
        question: divisorCopy(`四阶矩阵 ${tex("A")} 的不变因子是 ${tex("1,\\ 1,\\ \\lambda-1,\\ (\\lambda-1)^2(\\lambda+2)")}。${tex("A")} 的初等因子是哪些？`, `The invariant factors of a 4×4 matrix ${tex("A")} are ${tex("1,\\ 1,\\ \\lambda-1,\\ (\\lambda-1)^2(\\lambda+2)")}. What are its elementary divisors?`),
        options: [
          { text: tex("\\lambda-1,\\ (\\lambda-1)^2,\\ \\lambda+2"), correct: true },
          { text: tex("(\\lambda-1)^3,\\ \\lambda+2"), why: divisorCopy("每个不变因子各自分解，出现在不同不变因子中的同一个素因式方幂分别计数，不相乘合并。", "Factor each invariant factor on its own. Powers of the same irreducible polynomial in different invariant factors count separately.") },
          { text: tex("\\lambda-1,\\ (\\lambda-1)^2(\\lambda+2)"), why: divisorCopy("(λ−1)²(λ+2) 还要拆成 (λ−1)² 与 λ+2 两个方幂。", "Split (λ−1)²(λ+2) into the two powers (λ−1)² and λ+2.") },
          { text: tex("\\lambda-1,\\ \\lambda+2"), why: divisorCopy("初等因子是带重数、带幂次的，(λ−1)² 与 λ−1 都要列出。", "Keep exponents and multiplicities: both (λ−1)² and λ−1 appear.") },
        ],
        conclusion: divisorCopy(`把每个次数大于零的不变因子分解成素因式的方幂：${tex(String.raw`d_3=\lambda-1`)}，${tex(String.raw`d_4=(\lambda-1)^2\cdot(\lambda+2)`)}。全部方幂合在一起就是初等因子 ${tex(String.raw`\lambda-1,\ (\lambda-1)^2,\ \lambda+2`)}，次数之和 ${tex("1+2+1=4")} 等于 ${tex("A")} 的阶数。同一个素因式在不同的 ${tex("d_k")} 里出现，就各算一个初等因子。`, `Factor the nonconstant invariant factors separately: ${tex(String.raw`d_3=\lambda-1`)} and ${tex(String.raw`d_4=(\lambda-1)^2\cdot(\lambda+2)`)}. This gives the elementary divisors ${tex(String.raw`\lambda-1,\ (\lambda-1)^2,\ \lambda+2`)}. Their degrees sum to ${tex("1+2+1=4")}, the order of ${tex("A")}. Keep each occurrence of a power in a different ${tex("d_k")} separate.`),
      },
    },
    field: {
      label: divisorCopy("数域的影响", "Change the field"),
      rows: [{}, {}, {}, { q: 1 }, { a: 1, q: 1 }],
      start: "inv",
      predict: {
        question: divisorCopy(`五阶矩阵的不变因子是 ${tex("1,1,1,\\ \\lambda^2+1,\\ (\\lambda-1)(\\lambda^2+1)")}。在复数域上，它有几个初等因子？`, `A 5×5 matrix has invariant factors ${tex("1,1,1,\\ \\lambda^2+1,\\ (\\lambda-1)(\\lambda^2+1)")}. How many elementary divisors does it have over the complex numbers?`),
        options: [
          { text: divisorCopy("5 个", "5"), correct: true },
          { text: divisorCopy("3 个", "3"), why: divisorCopy("这是实数域上的个数。在复数域上 λ²+1=(λ−i)(λ+i)，一块要拆成两块。", "Three is the count over the reals. Over the complex numbers, λ²+1 = (λ−i)(λ+i), so each quadratic block becomes two linear blocks.") },
          { text: divisorCopy("4 个", "4"), why: divisorCopy("两个 λ²+1 各拆成两个一次因式，共多出 2 个。", "Each of the two quadratic blocks splits into two, raising the count from three to five.") },
          { text: divisorCopy("2 个", "2"), why: divisorCopy("初等因子是逐个方幂计数的，不是逐个不变因子计数。", "Count the individual irreducible powers, not the nonconstant invariant factors.") },
        ],
        conclusion: divisorCopy(`实数域上 ${tex(String.raw`\lambda^2+1`)} 不可约，初等因子是 ${tex(String.raw`\lambda^2+1,\ \lambda-1,\ \lambda^2+1`)}，共 3 个；复数域上 ${tex(String.raw`\lambda^2+1=(\lambda-\mathrm{i})(\lambda+\mathrm{i})`)}，初等因子是 ${tex(String.raw`\lambda-\mathrm{i},\ \lambda+\mathrm{i},\ \lambda-1,\ \lambda-\mathrm{i},\ \lambda+\mathrm{i}`)}，共 5 个。初等因子依赖于所在的数域，讨论若尔当标准形时取复数域。`, `Over the reals, ${tex(String.raw`\lambda^2+1`)} is irreducible and the three divisors are ${tex(String.raw`\lambda^2+1,\ \lambda-1,\ \lambda^2+1`)}. Over the complex numbers, ${tex(String.raw`\lambda^2+1=(\lambda-\mathrm{i})(\lambda+\mathrm{i})`)}, giving five elementary divisors: ${tex(String.raw`\lambda-\mathrm{i},\ \lambda+\mathrm{i},\ \lambda-1,\ \lambda-\mathrm{i},\ \lambda+\mathrm{i}`)}. The field determines the factorization. We work over the complex numbers when we introduce Jordan form.`),
      },
    },
    rebuild: {
      label: divisorCopy("由初等因子还原不变因子", "Rebuild invariant factors"),
      rows: [{}, {}, {}, { a: 1 }, { a: 2, c: 2 }],
      start: "ed",
      predict: {
        question: divisorCopy(`五阶矩阵的初等因子是 ${tex("(\\lambda-1)^2,\\ \\lambda-1,\\ (\\lambda+1)^2")}。最后一个不变因子 ${tex("d_5(\\lambda)")} 是什么？`, `A 5×5 matrix has elementary divisors ${tex("(\\lambda-1)^2,\\ \\lambda-1,\\ (\\lambda+1)^2")}. What is the largest invariant factor ${tex("d_5(\\lambda)")}?`),
        options: [
          { text: tex("(\\lambda-1)^2(\\lambda+1)^2"), correct: true },
          { text: tex("(\\lambda-1)^3(\\lambda+1)^2"), why: divisorCopy("d₅ 取每个素因式的最高次方幂，次高的 λ−1 留给 d₄。", "Use only the largest power of each irreducible in d₅. Save the separate λ−1 for d₄.") },
          { text: tex("(\\lambda-1)^2"), why: divisorCopy("(λ+1)² 也要放进 d₅，否则它无处可放：d₄ 必须整除 d₅。", "Include (λ+1)² in d₅ too: putting it only in d₄ would violate d₄ | d₅.") },
          { text: tex("(\\lambda-1)(\\lambda+1)"), why: divisorCopy("初等因子的方幂要原样放进不变因子，不能拆小。", "Keep the powers intact rather than splitting them into powers of lower degree.") },
        ],
        conclusion: divisorCopy(`把每个素因式的方幂按次数从高到低排：${tex(String.raw`(\lambda-1)^2,\ \lambda-1`)} 与 ${tex(String.raw`(\lambda+1)^2`)}。各取最高次的相乘得 ${tex(String.raw`d_5=(\lambda-1)^2(\lambda+1)^2`)}，各取次高的相乘得 ${tex(String.raw`d_4=\lambda-1`)}，其余补 1：${tex("d_1=d_2=d_3=1")}。这样 ${tex(String.raw`d_4\mid d_5`)} 自动成立。`, `Group the powers by their irreducible polynomial and order each group: ${tex(String.raw`(\lambda-1)^2,\ \lambda-1`)} and ${tex(String.raw`(\lambda+1)^2`)}. Multiply the highest powers to get ${tex(String.raw`d_5=(\lambda-1)^2(\lambda+1)^2`)}. The next layer gives ${tex(String.raw`d_4=\lambda-1`)}. Fill the remaining positions with 1: ${tex("d_1=d_2=d_3=1")}. By construction, ${tex(String.raw`d_4\mid d_5`)}.`),
      },
    },
  };

  /* Seam of a cracking block, as offsets across its middle (top to bottom). */
  const SEAM = [0, 0.9, -0.75, 0.85, -0.9, 0.7, 0];

  /* Closed path through corners [x, y, r]; r is the rounding at that corner. */
  function cornerPath(ctx, pts) {
    const n = pts.length;
    ctx.beginPath();
    ctx.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % n];
      ctx.arcTo(p[0], p[1], q[0], q[1], p[2]);
    });
    ctx.closePath();
  }

  /*
   * One half of a cracked block. The inner edge follows the seam with amplitude
   * `amp`; the inner corners round off (radius `r`) as the halves settle.
   */
  function halfPath(ctx, b, side, amp, r) {
    const seam = SEAM.slice(1, -1).map((z, i) => [z * amp, (b.h * (i + 1)) / (SEAM.length - 1), 0]);
    if (side === "L") {
      const xi = b.x + b.w;
      cornerPath(ctx, [[b.x, b.y, 9], [xi, b.y, r], ...seam.map(([dx, dy]) => [xi + dx, b.y + dy, 0]), [xi, b.y + b.h, r], [b.x, b.y + b.h, 9]]);
    } else {
      const xi = b.x;
      cornerPath(ctx, [[xi, b.y, r], [b.x + b.w, b.y, 9], [b.x + b.w, b.y + b.h, 9], [xi, b.y + b.h, r], ...seam.reverse().map(([dx, dy]) => [xi + dx, b.y + dy, 0])]);
    }
  }

  function divisorLab(root) {
    const ui = skeleton(root, {
      title: divisorCopy("初等因子积木", "Elementary divisor blocks"),
      task: divisorCopy(`每一块积木是一个素因式的方幂，宽度是它的次数。按行排，每一行乘起来是一个不变因子；把行拆开，剩下的积木就是初等因子。切换数域，看 ${tex(String.raw`\lambda^2+1`)} 会不会碎开。`, `Each block represents a power of an irreducible polynomial, with width proportional to its degree. Multiply the blocks in a row to get one invariant factor. Separate the blocks to see the elementary divisors. Change the field to see what happens to ${tex(String.raw`\lambda^2+1`)}.`),
      toolbars: 2,
    });
    const [invCard, edCard] = ui.cards;
    const state = { key: "split", view: "inv", field: "R" };
    let flow = null;
    let anim = { from: new Map(), t: 1, raf: 0 };
    let last = new Map();
    /*
     * ℝ→ℂ runs split.s from 0 to 1: λ²+1 lights up (0–0.2), a seam runs down its
     * middle while the label turns into λ−i | λ+i (0.2–0.5), then the halves part
     * and take their own colours (0.5–1). ℂ→ℝ runs the same path back.
     */
    const SPLIT_MS = 1800;
    const NOTE_HOLD = 1300;
    const NOTE_FADE = 450;
    let split = { s: 0, target: 0, raf: 0, timer: 0, note: null };
    const reduced = () => Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    const clamp01 = (x) => Math.max(0, Math.min(1, x));
    const easeOut = (t) => 1 - (1 - t) ** 3;
    const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
    const lerpBox = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t, h: a.h + (b.h - a.h) * t });
    ui.gateHost.addEventListener("click", () => redraw());
    // the view and field switches belong to the lab: under the prediction, above the blocks
    ui.gateHost.after(ui.bars[1]);
    // a canvas only as tall as the most lines any view needs
    ui.stage.classList.add("ch8l-blocks");
    const plane = K.plane2d(ui.stage, { extent: 3, hint: "", label: divisorCopy("不变因子与初等因子的积木", "Blocks for invariant factors and elementary divisors") });

    /* the current preset's blocks over a field (one per row and prime power), and their places */
    const rows = () => DIVISOR_PRESETS[state.key].rows;
    const blocks = (field = state.field) => window.Ch8Blocks.blocks(rows(), field);
    const hasSplit = () => window.Ch8Blocks.hasSplit(rows());
    const { label, tex: btex } = window.Ch8Blocks;
    const layout = (d, field = state.field) => {
      const [width, height] = size(d);
      return window.Ch8Blocks.layout(rows(), { view: state.view, field, width, height });
    };

    /* Opacity of the factorisation label λ²+1=(λ−i)(λ+i) shown with each field switch. */
    function noteAlpha(now) {
      const n = split.note;
      if (!n) return 0;
      if (n.still) return 1;
      const fadeIn = clamp01((now - n.t0) / 260);
      return n.done == null ? fadeIn : fadeIn * (1 - clamp01((now - n.done - NOTE_HOLD) / NOTE_FADE));
    }

    function playSplit(target) {
      cancelAnimationFrame(split.raf);
      clearTimeout(split.timer);
      split.target = target;
      if (!hasSplit()) {
        split.s = target;
        split.note = null;
        return;
      }
      const t0 = performance.now();
      if (reduced()) {
        /* No motion: jump to the end and keep the label on screen for a moment. */
        split.s = target;
        split.note = { t0, done: t0, still: true };
        split.timer = setTimeout(() => {
          split.note = null;
          plane.render();
        }, 2600);
        return;
      }
      split.note = { t0, done: null, still: false };
      let prev = t0;
      const tick = (now) => {
        const step = Math.max(0, now - prev) / SPLIT_MS;
        prev = now;
        split.s = split.target > split.s ? Math.min(split.target, split.s + step) : Math.max(split.target, split.s - step);
        if (split.s === split.target && split.note.done == null) split.note.done = now;
        plane.render();
        if (split.s !== split.target || noteAlpha(now) > 0) split.raf = requestAnimationFrame(tick);
        else {
          split.note = null;
          plane.render();
        }
      };
      split.raf = requestAnimationFrame(tick);
    }

    function finishSplit() {
      cancelAnimationFrame(split.raf);
      clearTimeout(split.timer);
      split.s = split.target;
      split.note = null;
    }

    function animate() {
      cancelAnimationFrame(anim.raf);
      anim.from = new Map(last);
      anim.t = 0;
      const t0 = performance.now();
      const reduce = reduced();
      const step = (now) => {
        anim.t = reduce ? 1 : Math.min(1, (now - t0) / 650);
        plane.render();
        if (anim.t < 1) anim.raf = requestAnimationFrame(step);
      };
      anim.raf = requestAnimationFrame(step);
    }

    function draw(d, open, preset) {
      const ctx = d.ctx;
      const [w, h] = size(d);
      const now = performance.now();
      const font = (px, wt = 650) => `${wt} ${px}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`;
      const write = (x, y, str, color, opts = {}) => {
        ctx.save();
        ctx.globalAlpha = opts.alpha ?? 1;
        d.text(at(d, x, y), str, color, { font: font(opts.size || 13, opts.weight), align: opts.align || "left" });
        ctx.restore();
      };
      const blockSize = w < 520 ? 13.5 : 16;
      const glowAlpha = d.pal.dark ? 0.2 : 0.16;
      const Lr = layout(d, "R");
      const Lc = layout(d, "C");
      const L = state.field === "C" ? Lc : Lr;
      const s = split.s;
      const p1 = clamp01(s / 0.2);
      const p2 = clamp01((s - 0.2) / 0.3);
      const p3 = clamp01((s - 0.5) / 0.5);
      /* Phase 3: the gap opens in place; in the divisor view the pieces then drop to their lines and slide along them. */
      const eOpen = easeInOut(clamp01(p3 / (state.view === "inv" ? 1 : 0.4)));
      const eDrop = easeInOut(clamp01((p3 - 0.4) / 0.32));
      const eSlide = easeInOut(clamp01((p3 - 0.62) / 0.38));
      const travel = (a, b) => ({ x: a.x + (b.x - a.x) * eSlide, y: a.y + (b.y - a.y) * eDrop, w: a.w + (b.w - a.w) * eSlide, h: a.h + (b.h - a.h) * eDrop });
      const note = noteAlpha(now);
      const glow = split.note?.still ? note : p1 * (1 - p3);
      const viewT = easeOut(anim.t);
      const drawn = new Set();
      /* Follow a view switch: from the box drawn last to the box of this frame. */
      const place = (id, box) => {
        const from = anim.t < 1 && anim.from.get(id);
        const out = from ? lerpBox(from, box, viewT) : box;
        last.set(id, out);
        drawn.add(id);
        return out;
      };
      const paint = (path, color, alpha = 1) => {
        const c = d.color(color);
        ctx.save();
        path();
        ctx.fillStyle = d.alpha(c, 0.2 * alpha);
        ctx.fill();
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = c;
        ctx.stroke();
        ctx.restore();
      };
      const halo = (path, color, k) => {
        if (k <= 0) return;
        ctx.save();
        path();
        ctx.lineWidth = 9;
        ctx.lineJoin = "round";
        ctx.strokeStyle = d.alpha(d.color(color), glowAlpha * k);
        ctx.stroke();
        ctx.restore();
      };
      const rect = (b) => () => roundRect(ctx, b.x, b.y, Math.max(8, b.w), b.h, 9);

      if (state.view === "inv") {
        preset.rows.forEach((row, r) => {
          if (r < Lr.firstRow) return;
          write(Lr.left - 14, Lr.top + (r - Lr.firstRow) * (Lr.bh + ROW_GAP) + Lr.bh / 2, `d${"₁₂₃₄₅"[r]}`, "muted", { align: "right", size: 14, weight: 700 });
        });
        if (Lr.firstRow > 0) write(Lr.left, Lr.top - 24, `d₁${Lr.firstRow > 1 ? `=${Lr.firstRow > 2 ? "…=" : ""}d${"₁₂₃₄₅"[Lr.firstRow - 1]}` : ""}=1`, "faint", { size: 12.5 });
      } else {
        const top = Lr.top + (Lc.top - Lr.top) * eDrop;
        write(Lr.left, top - 24, divisorCopy(`初等因子（${state.field === "C" ? "复数域" : "实数域"}上共 ${blocks().length} 个）`, `${blocks().length} elementary divisors over ${state.field === "C" ? "ℂ" : "ℝ"}`), "muted", { size: 13, weight: 700 });
      }

      if (!open && state.view === "inv") {
        /* Before the prediction each row is one unfactored block. */
        preset.rows.forEach((row, r) => {
          const mine = blocks().filter((b) => b.r === r);
          if (!mine.length) return;
          const boxes = mine.map((b) => L.pos.get(b.id));
          mine.forEach((b, i) => last.set(b.id, boxes[i]));
          const x = Math.min(...boxes.map((q) => q.x));
          const x2 = Math.max(...boxes.map((q) => q.x + q.w));
          const y = boxes[0].y;
          ctx.save();
          roundRect(ctx, x, y, x2 - x, L.bh, 9);
          ctx.fillStyle = d.alpha(d.color("muted"), 0.1);
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = d.color("muted");
          ctx.stroke();
          ctx.restore();
          const text = mine.map((b) => (mine.length > 1 && b.e === 1 ? `(${label(b)})` : label(b))).join("");
          write((x + x2) / 2, y + L.bh / 2, text, "text", { align: "center", size: blockSize, weight: 700 });
        });
        return;
      }

      let noteRuns = null;
      blocks("R").forEach((b) => {
        const prime = PRIMES[b.p];
        const R = Lr.pos.get(b.id);
        if (!prime.split) {
          const box = place(b.id, travel(R, Lc.pos.get(b.id)));
          paint(rect(box), prime.color);
          write(box.x + box.w / 2, box.y + box.h / 2, label(b), "text", { align: "center", size: blockSize, weight: 700 });
          return;
        }
        const kids = prime.split.map((k) => ({ id: `${b.r}-${k}`, r: b.r, p: k, e: b.e }));
        noteRuns = noteRuns || [
          [label(b), prime.color],
          [" = ", "muted"],
          ...kids.map((k) => [`(${PRIMES[k.p].text})${k.e > 1 ? SUPS[k.e] : ""}`, PRIMES[k.p].color]),
        ];
        const amp = Math.min(4.5, R.w * 0.04);
        if (s <= 0.5) {
          /* Still one block: it lights up, then a seam runs down from the top. */
          const box = place(b.id, R);
          halo(rect(box), prime.color, glow);
          paint(rect(box), prime.color);
          /* the old label fades before the seam reaches it; the two new ones follow */
          const fadeOld = 1 - clamp01((s - 0.2) / 0.1);
          const fadeNew = clamp01((s - 0.36) / 0.12);
          if (p2 > 0) {
            const xm = box.x + box.w / 2;
            const yEnd = box.y + box.h * p2;
            const pts = SEAM.map((z, i) => [xm + z * amp, box.y + (box.h * i) / (SEAM.length - 1)]);
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length; i += 1) {
              const [x0, y0] = pts[i - 1];
              const [x1, y1] = pts[i];
              if (y1 <= yEnd) ctx.lineTo(x1, y1);
              else {
                const f = (yEnd - y0) / (y1 - y0);
                ctx.lineTo(x0 + (x1 - x0) * f, yEnd);
                break;
              }
            }
            ctx.lineWidth = 1.8;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.strokeStyle = d.color(prime.color);
            ctx.stroke();
            ctx.restore();
          }
          if (fadeOld > 0) write(box.x + box.w / 2, box.y + box.h / 2, label(b), "text", { align: "center", size: blockSize, weight: 700, alpha: fadeOld });
          if (fadeNew > 0) {
            write(box.x + box.w / 4, box.y + box.h / 2, label(kids[0]), "text", { align: "center", size: blockSize, weight: 700, alpha: fadeNew });
            write(box.x + (3 * box.w) / 4, box.y + box.h / 2, label(kids[1]), "text", { align: "center", size: blockSize, weight: 700, alpha: fadeNew });
          }
          return;
        }
        /* Two halves: the gap opens, the seam straightens, each takes its own colour. */
        const half = R.w / 2;
        const slots = [
          { x: R.x, y: R.y, w: half, h: R.h },
          { x: R.x + half, y: R.y, w: half, h: R.h },
        ];
        /* parted by the ordinary 6px gap between blocks */
        const parted = [
          { x: R.x, y: R.y, w: half - 3, h: R.h },
          { x: R.x + half + 3, y: R.y, w: half - 3, h: R.h },
        ];
        const tint = eOpen;
        kids.forEach((k, i) => {
          const box = place(k.id, travel(lerpBox(slots[i], parted[i], eOpen), Lc.pos.get(k.id)));
          const side = i ? "R" : "L";
          const path = eOpen >= 1 ? rect(box) : () => halfPath(ctx, box, side, amp * (1 - eOpen), 9 * eOpen);
          const own = PRIMES[k.p].color;
          if (own === prime.color) {
            halo(path, own, glow);
            paint(path, own);
          } else {
            halo(path, prime.color, glow * (1 - tint));
            halo(path, own, glow * tint);
            paint(path, prime.color, 1 - tint);
            paint(path, own, tint);
          }
          write(box.x + box.w / 2, box.y + box.h / 2, label(k), "text", { align: "center", size: blockSize, weight: 700 });
        });
      });
      [...last.keys()].forEach((id) => drawn.has(id) || last.delete(id));

      if (noteRuns && note > 0) {
        /* λ²+1 = (λ−i)(λ+i), each factor in the colour of its block, under the stack. */
        const boxes = [...Lr.pos.values(), ...Lc.pos.values()];
        const y = Math.min(h - 14, Math.max(...boxes.map((b) => b.y + b.h)) + 30);
        ctx.save();
        ctx.font = font(w < 520 ? 14 : 15, 700);
        ctx.textBaseline = "middle";
        ctx.textAlign = "left";
        const widths = noteRuns.map(([str]) => ctx.measureText(str).width);
        let x = Math.max(4, Math.min(Lr.left, w - 4 - widths.reduce((a, b) => a + b, 0)));
        ctx.globalAlpha = note;
        ctx.lineWidth = 4;
        ctx.strokeStyle = d.pal.dark ? "rgba(14,18,27,.85)" : "rgba(255,255,255,.9)";
        noteRuns.forEach(([str, color], i) => {
          ctx.strokeText(str, x, y);
          ctx.fillStyle = d.color(color);
          ctx.fillText(str, x, y);
          x += widths[i];
        });
        ctx.restore();
      }
    }

    function redraw() {
      const open = Boolean(flow?.predicted);
      const preset = DIVISOR_PRESETS[state.key];
      const givenInv = preset.start === "inv";
      // the side that answers the question stays closed until the student has acted
      const shown = Boolean(flow?.revealed);
      const later = (what) => `<p class="ch7l-muted">${divisorCopy(`切换排法或数域之后，${what}在这里出现。`, "Change the grouping or field to reveal this list.")}</p>`;
      const before = (what) => window.LAI18n?.english ? '<p class="ch7l-muted">Make a prediction above first.</p>' : waitNote(what);
      plane.setDraw((d) => draw(d, open && (shown || !givenInv), preset));

      const rowsTex = window.Ch8Blocks.invariantTex(preset.rows, state.field);
      const eds = blocks().map(btex);
      invCard.innerHTML = `<h4>${divisorCopy("不变因子", "Invariant factors")}</h4>${
        givenInv || shown ? `<ul class="ch8l-list">${rowsTex.map((x, i) => `<li>${tex(`d_${i + 1}=${x}`)}</li>`).join("")}</ul>` : open ? later("不变因子") : before("不变因子")
      }`;
      edCard.innerHTML = `<h4>${divisorCopy(`初等因子（${state.field === "C" ? "复数域" : "实数域"}）`, `Elementary divisors over ${state.field === "C" ? "ℂ" : "ℝ"}`)}</h4>${
        !givenInv || shown ? `<p>${tex(eds.join(",\\ "))}</p><p class="ch7l-muted">${divisorCopy(`共 ${eds.length} 个。`, `${eds.length} total.`)}</p>` : open ? later("初等因子") : before("初等因子")
      }`;
      ui.bars[1].querySelectorAll("button").forEach((b) => (b.disabled = !open));
    }

    function setView(v) {
      if (v === state.view) return;
      finishSplit();
      state.view = v;
      animate();
      redraw();
    }

    function setField(f) {
      if (f === state.field) return;
      state.field = f;
      playSplit(f === "C" ? 1 : 0);
      redraw();
    }

    function viewChips() {
      const bar = ui.bars[1];
      bar.innerHTML = "";
      const views = el("div", "ch7l-toolbar");
      const fields = el("div", "ch7l-toolbar");
      bar.append(views, fields);
      K.chips(
        views,
        [
          ["inv", divisorCopy("按不变因子排", "Group by invariant factor")],
          ["ed", divisorCopy("拆成初等因子", "Show elementary divisors")],
        ],
        (v) => {
          setView(v);
          flow?.acted();
        },
        state.view,
      );
      K.chips(
        fields,
        [
          ["R", divisorCopy("实数域", "Real numbers")],
          ["C", divisorCopy("复数域", "Complex numbers")],
        ],
        (f) => {
          setField(f);
          flow?.acted();
        },
        state.field,
      );
    }

    function load(key) {
      cancelAnimationFrame(anim.raf);
      cancelAnimationFrame(split.raf);
      clearTimeout(split.timer);
      state.key = key;
      state.view = DIVISOR_PRESETS[key].start;
      state.field = "R";
      last = new Map();
      anim = { from: new Map(), t: 1, raf: 0 };
      split = { s: 0, target: 0, raf: 0, timer: 0, note: null };
      viewChips();
      flow = gate(ui.gateHost, ui.result, { ...DIVISOR_PRESETS[key].predict, actHint: divisorCopy("记下了你的猜测。切换排法或数域，结论随后出现。", "Prediction recorded. Change the grouping or field to reveal the result."), onReveal: () => redraw() });
      redraw();
    }

    K.chips(
      ui.bars[0],
      Object.entries(DIVISOR_PRESETS).map(([key, v]) => [key, v.label]),
      (key) => load(key),
      state.key,
    );
    load("split");
    return () => {
      cancelAnimationFrame(anim.raf);
      cancelAnimationFrame(split.raf);
      clearTimeout(split.timer);
      plane.destroy();
    };
  }

  /* ================= §6 若尔当标准形的理论推导 ================= */

  /* Integer matrices with the single eigenvalue 2 (built as XJX⁻¹ with |X|=1). */
  const towerCopy = (zh, en) => window.LAI18n?.english ? en : zh;
  const TOWER_PRESETS = {
    a: {
      label: tex("A_1"),
      A: [[3, -1, 1, -2], [1, 2, 0, -1], [0, 1, 1, 1], [0, 0, 0, 2]],
      predict: {
        question: towerCopy(`${tex("|\\lambda E-A_1|=(\\lambda-2)^4")}，${tex("N=A_1-2E")} 的秩是 2。${tex("A_1")} 的若尔当形中有几个若尔当块？`, `Suppose ${tex("|\\lambda E-A_1|=(\\lambda-2)^4")} and ${tex("N=A_1-2E")} has rank 2. How many Jordan blocks does ${tex("A_1")} have?`),
        options: [
          { text: towerCopy("2 个", "2"), correct: true },
          { text: towerCopy("1 个", "1"), why: towerCopy("块数等于 dim ker N=4−rank N=2。", "There are dim ker N = 4 − rank N = 2 blocks.") },
          { text: towerCopy("3 个", "3"), why: towerCopy("三个块时 ker N 是 3 维的，rank N=1。", "Three blocks would give a 3-dimensional kernel and rank N = 1.") },
          { text: towerCopy("4 个", "4"), why: towerCopy("四个一阶块意味着 N=0，A₁=2E。", "Four blocks of size 1 would give N = 0 and A₁ = 2E.") },
        ],
        conclusion: towerCopy(`每个若尔当块恰好贡献 ${tex(String.raw`\ker N`)} 的一个方向（链的最后一个向量），所以块数是 ${tex(String.raw`\nu_1=\dim\ker N=2`)}。继续往上：${tex(String.raw`\nu_2=3`)}、${tex(String.raw`\nu_3=4`)}，每层新增 ${tex(String.raw`b_k=\nu_k-\nu_{k-1}`)} 个点：${tex("b_1=2")}，${tex("b_2=1")}，${tex("b_3=1")}。阶数不小于 ${tex("k")} 的块有 ${tex("b_k")} 个，于是块的阶数是 3 和 1，初等因子是 ${tex(String.raw`(\lambda-2)^3,\ \lambda-2`)}。`, `Each Jordan block contributes its final chain vector to a basis of ${tex(String.raw`\ker N`)}. Thus the block count is ${tex(String.raw`\nu_1=\dim\ker N=2`)}. Higher layers give ${tex(String.raw`\nu_2=3`)} and ${tex(String.raw`\nu_3=4`)}. Their increments ${tex(String.raw`b_k=\nu_k-\nu_{k-1}`)} are ${tex("b_1=2")}, ${tex("b_2=1")}, and ${tex("b_3=1")}. Since ${tex("b_k")} counts blocks of size at least ${tex("k")}, the sizes are 3 and 1. The elementary divisors are ${tex(String.raw`(\lambda-2)^3,\ \lambda-2`)}.`),
      },
    },
    b: {
      label: tex("A_2"),
      A: [[4, -3, 4, -6], [2, 0, 2, -4], [2, -3, 6, -6], [1, -2, 3, -2]],
      predict: {
        question: towerCopy(`${tex("|\\lambda E-A_2|=(\\lambda-2)^4")}，${tex("N=A_2-2E")} 的秩是 2，且 ${tex("N^2=0")}：任何向量被 ${tex("N")} 作用两次就变成 0。若尔当块的阶数是多少？`, `Suppose ${tex("|\\lambda E-A_2|=(\\lambda-2)^4")}, ${tex("N=A_2-2E")} has rank 2, and ${tex("N^2=0")}. Applying N twice sends every vector to zero. What are the Jordan block sizes?`),
        options: [
          { text: "2, 2", correct: true },
          { text: "3, 1", why: towerCopy("有 3 阶块时 N²≠0：链 ε₁→ε₂→ε₃ 上 N²ε₁=ε₃。", "A block of size 3 would give N² ≠ 0: in its chain ε₁ → ε₂ → ε₃, we have N²ε₁ = ε₃.") },
          { text: "2, 1, 1", why: towerCopy("三个块意味着 dim ker N=3，即 rank N=1。", "Three blocks would give dim ker N = 3 and hence rank N = 1.") },
          { text: "4", why: towerCopy("一个 4 阶块时 rank N=3。", "A single block of size 4 would give rank N = 3.") },
        ],
        conclusion: towerCopy(`${tex(String.raw`\nu_1=2`)}，${tex(String.raw`\nu_2=4`)}：两条链，到第二层就用完了全部 4 个维度，${tex("b_1=b_2=2")}，没有第三层。两个块都是 2 阶，初等因子是 ${tex(String.raw`(\lambda-2)^2,\ (\lambda-2)^2`)}。与 ${tex("A_1")} 比较：${tex(String.raw`\operatorname{rank}N`)} 都是 2，块数相同，块的大小由更高层的 ${tex(String.raw`\nu_k`)} 决定。`, `Here ${tex(String.raw`\nu_1=2`)} and ${tex(String.raw`\nu_2=4`)}. The two chains fill all four dimensions by the second layer, with ${tex("b_1=b_2=2")}. Both blocks have size 2, giving elementary divisors ${tex(String.raw`(\lambda-2)^2,\ (\lambda-2)^2`)}. Compare ${tex("A_1")}: both shifted matrices have rank 2 and the same block count, but the higher kernel dimensions ${tex(String.raw`\nu_k`)} distinguish the sizes.`),
      },
    },
    c: {
      label: tex("A_3"),
      A: [[3, -1, 1, -2], [2, 0, 2, -4], [1, -1, 3, -2], [0, 0, 0, 2]],
      predict: {
        question: towerCopy(`${tex("|\\lambda E-A_3|=(\\lambda-2)^4")}，${tex("N=A_3-2E")} 的秩是 1。下列哪一个结论一定成立？`, `Suppose ${tex("|\\lambda E-A_3|=(\\lambda-2)^4")} and ${tex("N=A_3-2E")} has rank 1. Which conclusion must hold?`),
        options: [
          { text: towerCopy("有 3 个若尔当块，其中一个是 2 阶", "Three Jordan blocks, including one of size 2"), correct: true },
          { text: towerCopy(`${tex("A_3")} 可以对角化`, `${tex("A_3")} is diagonalizable`), why: towerCopy("可对角化要求 N=0，这里 rank N=1。", "With this single eigenvalue, diagonalizability requires N = 0; here rank N = 1.") },
          { text: towerCopy("有 2 个 2 阶块", "Two blocks of size 2"), why: towerCopy("两个块时 dim ker N=2，rank N 应为 2。", "Two blocks would give dim ker N = 2 and rank N = 2.") },
          { text: towerCopy("有 1 个 4 阶块", "One block of size 4"), why: towerCopy("一个 4 阶块时 rank N=3。", "A single block of size 4 would give rank N = 3.") },
        ],
        conclusion: towerCopy(`${tex(String.raw`\nu_1=3`)}：三条链。四个维度分给三条链，只能是 ${tex("2+1+1")}，${tex(String.raw`\nu_2=4`)}。若尔当形是 ${tex(String.raw`\operatorname{diag}(J(2,2),J(2,1),J(2,1))`)}，初等因子是 ${tex(String.raw`(\lambda-2)^2,\ \lambda-2,\ \lambda-2`)}。`, `${tex(String.raw`\nu_1=3`)} gives three chains. Their positive lengths sum to four, so the sizes are ${tex("2+1+1")} and ${tex(String.raw`\nu_2=4`)}. The form is ${tex(String.raw`\operatorname{diag}(J(2,2),J(2,1),J(2,1))`)}, with elementary divisors ${tex(String.raw`(\lambda-2)^2,\ \lambda-2,\ \lambda-2`)}.`),
      },
    },
  };

  function towerLab(root) {
    const ui = skeleton(root, {
      title: towerCopy("核空间一层一层长高", "Build the kernel one layer at a time"),
      task: towerCopy(`${tex("N=A-2E")}。${tex(String.raw`\ker N\subseteq\ker N^2\subseteq\cdots`)} 一层层长大，第 ${tex("k")} 层新增的维数 ${tex("b_k")} 等于阶数不小于 ${tex("k")} 的若尔当块的个数。逐层往上，看链怎样搭成塔。`, `Let ${tex("N=A-2E")}. In the sequence ${tex(String.raw`\ker N\subseteq\ker N^2\subseteq\cdots`)}, the dimension gained at layer ${tex("k")} is ${tex("b_k")}, the number of Jordan blocks of size at least ${tex("k")}. Step through the layers to build the chain tower.`),
    });
    const [matCard, tableCard] = ui.cards;
    // k = the kernel layer reached so far; 0 = nothing climbed yet (only the zero vector)
    const state = { key: "a", k: 0 };
    let flow = null;
    ui.gateHost.addEventListener("click", () => redraw());
    const plane = K.plane2d(ui.stage, { extent: 3, hint: "", label: towerCopy("若尔当链组成的塔与核空间的维数", "Jordan chain tower and kernel dimensions") });
    const controls = el("div", "ch7l-actions ch8l-under");
    ui.stage.append(controls);

    function analyse() {
      const A = K.mat(TOWER_PRESETS[state.key].A);
      const n = A.length;
      const N = K.sub(A, K.scaleMat(K.identity(n), 2));
      const nu = [0];
      let Nk = K.identity(n);
      while (nu[nu.length - 1] < n && nu.length <= n) {
        Nk = K.mul(Nk, N);
        nu.push(n - K.rank(Nk));
      }
      const top = nu.length - 1;
      const b = nu.map((v, i) => (i ? v - nu[i - 1] : 0));
      /* chain lengths: b_k chains reach level k */
      const chains = Array.from({ length: b[1] }, (_, j) => b.filter((x, i) => i >= 1 && x > j).length);
      return { A, n, nu, b, top, chains };
    }

    const SUB = "₀₁₂₃₄₅";
    // chain vectors get their own letters so they are not read as the standard basis ε
    const NAMES = ["α", "β", "γ", "δ"];

    function redraw() {
      const open = Boolean(flow?.predicted);
      const { A, n, nu, b, top, chains } = analyse();
      const k = Math.min(state.k, top);
      plane.setDraw((d) => {
        const ctx = d.ctx;
        const [w, h] = size(d);
        const write = (x, y, str, color, opts = {}) =>
          d.text(at(d, x, y), str, color, { font: `${opts.weight || 650} ${opts.size || 13}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`, align: opts.align || "left" });
        const narrow = w < 520;
        const towerW = narrow ? w * 0.58 : w * 0.56;
        const gapY = Math.min(96, (h - 110) / Math.max(top, 3));
        const baseY = h - 54;
        if (!open) {
          /* only the empty bottom layer: it says nothing about how many chains there are */
          const yTop = baseY - 0.5 * gapY;
          ctx.save();
          roundRect(ctx, 12, yTop, towerW - 12, gapY - 8, 12);
          ctx.fillStyle = d.alpha(d.color("subspace"), 0.04);
          ctx.fill();
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = d.alpha(d.color("subspace"), 0.45);
          ctx.stroke();
          ctx.restore();
          write(20, yTop + 14, "ker N", "faint", { size: 12, weight: 700 });
          write(towerW / 2 + 6, yTop - 28, towerCopy("先在上方猜一猜，再一层层往上搭", "Predict first, then build the layers"), "faint", { align: "center", size: 13 });
          return;
        }
        const dx = Math.min(86, (towerW - 70) / Math.max(chains.length, 2));
        const x0 = (narrow ? 64 : 92) + dx / 2;
        const R = narrow ? 13 : 16;
        /* ker N^j bands: the layers reached so far, plus the next one as an empty dashed frame */
        for (let j = Math.min(top, k + 1); j >= 1; j -= 1) {
          const yTop = baseY - (j - 0.5) * gapY;
          const on = j <= k;
          ctx.save();
          roundRect(ctx, 12, yTop, towerW - 12, baseY + gapY * 0.5 - yTop - 8, 12);
          ctx.fillStyle = d.alpha(d.color("subspace"), on ? 0.07 : 0.02);
          ctx.fill();
          if (j === k) {
            ctx.lineWidth = 1.6;
            ctx.strokeStyle = d.alpha(d.color("subspace"), 0.7);
            ctx.stroke();
          } else if (!on) {
            ctx.setLineDash([5, 5]);
            ctx.lineWidth = 1.2;
            ctx.strokeStyle = d.alpha(d.color("subspace"), 0.45);
            ctx.stroke();
          }
          ctx.restore();
          write(20, yTop + 14, `ker N${j > 1 ? "²³⁴"[j - 2] : ""}`, on ? "subspace" : "faint", { size: 12, weight: 700 });
        }
        if (k === 0) write(towerW / 2 + 6, baseY - 0.5 * gapY - 28, towerCopy("按“往上一层”，求出 ker N", "Choose Next layer to find ker N"), "faint", { align: "center", size: 13 });
        /* chains: level 1 at the bottom is the eigenvector; the generator sits on top */
        chains.forEach((len, c) => {
          const x = x0 + c * dx;
          // only the levels already reached are drawn: higher links stay unknown
          for (let lv = 1; lv <= Math.min(len, k); lv += 1) {
            const y = baseY - (lv - 1) * gapY;
            const on = lv <= k;
            if (lv > 1) {
              const yb = y + gapY;
              ctx.save();
              ctx.strokeStyle = d.alpha(d.color("text"), on ? 0.7 : 0.25);
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(x, y + R + 2);
              ctx.lineTo(x, yb - R - 6);
              ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(x, yb - R - 2);
              ctx.lineTo(x - 5, yb - R - 10);
              ctx.lineTo(x + 5, yb - R - 10);
              ctx.closePath();
              ctx.fillStyle = ctx.strokeStyle;
              ctx.fill();
              ctx.restore();
            }
            ctx.save();
            ctx.beginPath();
            ctx.arc(x, y, R, 0, Math.PI * 2);
            ctx.fillStyle = on ? d.color("subspace") : d.alpha(d.color("muted"), 0.12);
            ctx.fill();
            ctx.lineWidth = 1.6;
            ctx.strokeStyle = on ? d.color("subspace") : d.alpha(d.color("muted"), 0.5);
            ctx.stroke();
            ctx.restore();
            const idx = len - lv + 1;
            ctx.save();
            ctx.font = `750 ${narrow ? 12 : 14}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = on ? (d.pal.dark ? "#0e121b" : "#ffffff") : d.color("faint");
            // the index counts down from the top of the chain, so it waits until the tower is complete
            ctx.fillText(k >= top ? `${NAMES[c]}${SUB[idx]}` : NAMES[c], x, y + 1);
            ctx.restore();
          }
          if (k >= 1) write(x, baseY + R + 14, "↓0", "faint", { align: "center", size: 11 });
        });
        /* staircase: ν_j bars */
        const bx = towerW + (narrow ? 14 : 30);
        const bw = Math.min(44, (w - bx - 16) / (top + 1) - 8);
        const unitH = (h - 120) / n;
        write(bx, 26, "νⱼ = dim ker Nʲ", "muted", { size: 12.5, weight: 700 });
        for (let j = 1; j <= k; j += 1) {
          const x = bx + (j - 1) * (bw + 8);
          const on = j <= k;
          const hh = nu[j] * unitH;
          ctx.save();
          roundRect(ctx, x, baseY + R - hh, bw, hh, 6);
          ctx.fillStyle = on ? d.alpha(d.color("subspace"), 0.22) : d.alpha(d.color("muted"), 0.06);
          ctx.fill();
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = on ? d.color("subspace") : d.alpha(d.color("muted"), 0.35);
          ctx.stroke();
          if (on && j > 1) {
            const prev = nu[j - 1] * unitH;
            ctx.fillStyle = d.alpha(d.color("subspace"), 0.35);
            roundRect(ctx, x, baseY + R - hh, bw, hh - prev, 6);
            ctx.fill();
          }
          ctx.restore();
          write(x + bw / 2, baseY + R + 14, `ν${SUB[j]}`, on ? "text" : "faint", { align: "center", size: 12, weight: 700 });
          if (on) write(x + bw / 2, baseY + R - hh - 12, `${nu[j]}`, "subspace", { align: "center", size: 13, weight: 750 });
          if (on) write(x + bw / 2, baseY + R - hh - 28, `+${b[j]}`, "subspace", { align: "center", size: 11.5, weight: 750 });
        }
      });

      matCard.innerHTML = `<h4>${towerCopy("矩阵", "Matrix")}</h4><div>${texD(`A=${numMatrix(A)}`)}</div><p>${tex("|\\lambda E-A|=(\\lambda-2)^4")}${towerCopy("，", ", ")}${tex("N=A-2E")}</p>`;
      if (!open) {
        controls.innerHTML = "";
        tableCard.innerHTML = `<h4>${towerCopy("逐层计数", "Layer counts")}</h4>${towerCopy(waitNote("核空间的维数"), `<p class="ch7l-muted">Make a prediction to reveal the kernel dimensions.</p>`)}`;
        return;
      }
      controls.innerHTML = `<button type="button" class="ch7l-btn" data-down${k <= 0 ? " disabled" : ""}>${towerCopy("往下一层", "Previous layer")}</button><button type="button" class="ch7l-btn is-primary" data-up${k >= top ? " disabled" : ""}>${towerCopy("往上一层", "Next layer")}</button><span class="ch7l-muted">${k ? towerCopy(`当前：${tex(`\\ker N${k > 1 ? `^${k}` : ""}`)}，维数 ${nu[k]}`, `Current: ${tex(`\\ker N${k > 1 ? `^${k}` : ""}`)}, dimension ${nu[k]}`) : towerCopy("当前：只有零向量", "Current layer: zero vector only")}</span>`;
      // the conclusion (all block sizes) opens only once the tower reaches the top layer
      controls.querySelector("[data-up]").addEventListener("click", () => {
        state.k = Math.min(top, k + 1);
        if (state.k >= top) flow?.acted();
        redraw();
      });
      controls.querySelector("[data-down]").addEventListener("click", () => {
        state.k = Math.max(0, k - 1);
        redraw();
      });
      const rows = [];
      for (let j = 1; j <= k; j += 1)
        rows.push(`<tr><td>${j}</td><td>${n - nu[j]}</td><td>${nu[j]}</td><td>${b[j]}</td></tr>`);
      let html = `<h4>${towerCopy("逐层计数", "Layer counts")}</h4>${
        k ? `<table class="ch7l-table"><thead><tr><th>${tex("j")}</th><th>${tex(String.raw`\operatorname{rank}N^j`)}</th><th>${tex(String.raw`\nu_j`)}</th><th>${tex(String.raw`b_j=\nu_j-\nu_{j-1}`)}</th></tr></thead><tbody>${rows.join("")}</tbody></table>` : ""
      }`;
      if (k >= top) {
        const sizes = chains.slice();
        const blocks = sizes.map((s) => `J(2,${s})`).join(",\\ ");
        const ed = sizes.map((s) => (s > 1 ? `(\\lambda-2)^{${s}}` : "\\lambda-2")).join(",\\ ");
        html += `<p class="ch7l-ok">${towerCopy(`${tex(String.raw`\nu`)} 已经等于 ${n}，塔搭完了。`, `The kernel dimension has reached ${n}. The tower is complete.`)}</p><p>${tex(`J=\\operatorname{diag}(${blocks})`)}</p><p>${towerCopy("初等因子", "Elementary divisors:")} ${tex(ed)}</p>`;
      } else {
        html += `<p class="ch7l-muted">${k ? towerCopy("继续往上一层。", "Continue to the next layer.") : towerCopy("从零向量出发，按“往上一层”。", "Start with the zero vector and select Next layer.")}</p>`;
      }
      tableCard.innerHTML = html;
    }

    K.chips(
      ui.bars[0],
      Object.entries(TOWER_PRESETS).map(([key, v]) => [key, v.label]),
      (key) => {
        state.key = key;
        state.k = 0;
        flow = gate(ui.gateHost, ui.result, { ...TOWER_PRESETS[key].predict, actHint: towerCopy("记下了你的猜测。逐层往上数一数，结论随后出现。", "Prediction recorded. Climb to the top layer to reveal the result.") });
        redraw();
      },
      state.key,
    );
    flow = gate(ui.gateHost, ui.result, { ...TOWER_PRESETS[state.key].predict, actHint: towerCopy("记下了你的猜测。逐层往上数一数，结论随后出现。", "Prediction recorded. Climb to the top layer to reveal the result.") });
    redraw();
    return () => plane.destroy();
  }

  /* ================= §7 矩阵的有理标准形 ================= */

  const rcCopy = (zh, en) => window.LAI18n?.english ? en : zh;
  const COMPANION_PRESETS = {
    p1: { label: String.raw`\lambda^3-2\lambda+1`, a: [1, -2, 0] },
    p2: { label: String.raw`(\lambda-1)^2(\lambda+1)`, a: [1, -1, -1] },
    p3: { label: String.raw`\lambda^3`, a: [0, 0, 0] },
  };

  /* Invariant factors 1, λ−1, (λ−1)(λ+2) and their companion blocks (assemble mode). */
  const ASSEMBLE = {
    factors: [
      { name: "d₁=1", poly: [1], color: "axis" },
      { name: "d₂=λ−1", poly: [-1, 1], color: "v1" },
      { name: "d₃=(λ−1)(λ+2)", poly: [-2, 1, 1], color: "v2" },
    ],
  };

  /* Companion matrix of a monic polynomial (coefficients low degree first): last column −a₀, …, −aₙ₋₁. */
  function companionOf(coeffs) {
    const n = coeffs.length - 1;
    return Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => (j === n - 1 ? -coeffs[i] : i === j + 1 ? 1 : 0)),
    );
  }

  const COMPANION_PREDICT = {
    question: rcCopy(`${tex("d(\\lambda)=\\lambda^3+a_2\\lambda^2+a_1\\lambda+a_0")}，${tex("C")} 是它的伴随矩阵：${tex("C")} 把 ${tex("e_1")} 送到 ${tex("e_2")}，${tex("e_2")} 送到 ${tex("e_3")}，${tex("e_3")} 送到 ${tex("-a_0e_1-a_1e_2-a_2e_3")}。${tex("C")} 的最小多项式是什么？`, `Let ${tex("C")} be the companion matrix of ${tex("d(\\lambda)=\\lambda^3+a_2\\lambda^2+a_1\\lambda+a_0")}. It sends ${tex("e_1")} to ${tex("e_2")}, ${tex("e_2")} to ${tex("e_3")}, and ${tex("e_3")} to ${tex("-a_0e_1-a_1e_2-a_2e_3")}. What is the minimal polynomial of ${tex("C")}?`),
    options: [
      { text: rcCopy(`就是 ${tex(String.raw`d(\lambda)`)}`, `It is ${tex(String.raw`d(\lambda)`)}.`), correct: true },
      { text: rcCopy(`${tex(String.raw`d(\lambda)`)} 有重根时是它的真因式`, `A proper divisor of ${tex(String.raw`d(\lambda)`)} when it has a repeated root.`), why: rcCopy("e₁, Ce₁, C²e₁ 线性无关，次数小于 3 的非零多项式 g 都使 g(C)e₁≠0。", "The vectors e₁, Ce₁, and C²e₁ are independent, so no nonzero polynomial of degree less than 3 annihilates e₁ under C.") },
      { text: rcCopy(`总是 ${tex(String.raw`\lambda^3`)}`, `Always ${tex(String.raw`\lambda^3`)}.`), why: rcCopy("C³=0 只在 a₀=a₁=a₂=0 时成立。", "C³ = 0 only when a₀ = a₁ = a₂ = 0.") },
      { text: rcCopy(`取决于 ${tex(String.raw`a_0,\ a_1,\ a_2`)} 的取值，没有统一答案`, `It depends on ${tex(String.raw`a_0,\ a_1,\ a_2`)}; there is no single answer.`), why: rcCopy("对任何系数，C 的最小多项式都是 d(λ)。", "For every choice of coefficients, the minimal polynomial is d(λ).") },
    ],
    actHint: rcCopy("记下了你的猜测。让 C 一步步作用在 e₁ 上，或拖动滑块，结论随后出现。", "Prediction recorded. Apply C to e₁ step by step or move a coefficient slider."),
    conclusion: rcCopy(`${tex("C")} 把 ${tex("e_1")} 依次送到 ${tex("e_2")}、${tex("e_3")}，${tex("C^3e_1=Ce_3=-a_0e_1-a_1e_2-a_2e_3")}，所以 ${tex("d(C)e_1=0")}，进而 ${tex("d(C)=0")}。${tex(String.raw`e_1,\ Ce_1,\ C^2e_1`)} 线性无关，次数更低的非零多项式消不掉 ${tex("e_1")}，最小多项式就是 ${tex(String.raw`d(\lambda)`)}，${tex(String.raw`\lambda E-C`)} 的不变因子是 ${tex(String.raw`1,\ 1,\ d(\lambda)`)}。即使 ${tex(String.raw`d(\lambda)=(\lambda-1)^2(\lambda+1)`)} 有重根也是如此。`, `Applying ${tex("C")} repeatedly to ${tex("e_1")} gives ${tex("e_2")}, then ${tex("e_3")}, then ${tex("C^3e_1=Ce_3=-a_0e_1-a_1e_2-a_2e_3")}. Thus ${tex("d(C)e_1=0")}. The polynomial d(C) commutes with C, so it kills the entire basis obtained by applying powers of C to e₁. Hence ${tex("d(C)=0")}. The vectors ${tex(String.raw`e_1,\ Ce_1,\ C^2e_1`)} are independent, so no nonzero polynomial of lower degree annihilates ${tex("e_1")} under C. The minimal polynomial is ${tex(String.raw`d(\lambda)`)}, and the invariant factors of ${tex(String.raw`\lambda E-C`)} are ${tex(String.raw`1,\ 1,\ d(\lambda)`)}. This holds even for a repeated-root polynomial such as ${tex(String.raw`d(\lambda)=(\lambda-1)^2(\lambda+1)`)}.`),
  };

  const ASSEMBLE_PREDICT = {
    question: rcCopy(`三阶矩阵 ${tex("A")} 的不变因子是 ${tex("1,\\ \\lambda-1,\\ (\\lambda-1)(\\lambda+2)")}。它的有理标准形由哪些伴随块组成？`, `A 3 × 3 matrix ${tex("A")} has invariant factors ${tex("1,\\ \\lambda-1,\\ (\\lambda-1)(\\lambda+2)")}. Which companion blocks make up its rational canonical form?`),
    options: [
      { text: rcCopy(`${tex(String.raw`C(\lambda-1)`)} 和 ${tex(String.raw`C((\lambda-1)(\lambda+2))`)}：一个 1 阶块、一个 2 阶块`, `${tex(String.raw`C(\lambda-1)`)} and ${tex(String.raw`C((\lambda-1)(\lambda+2))`)}: one 1 × 1 block and one 2 × 2 block.`), correct: true },
      { text: rcCopy(`${tex("C(1)")}、${tex(String.raw`C(\lambda-1)`)}、${tex(String.raw`C((\lambda-1)(\lambda+2))`)} 三块`, `Three blocks: ${tex("C(1)")}, ${tex(String.raw`C(\lambda-1)`)}, and ${tex(String.raw`C((\lambda-1)(\lambda+2))`)}.`), why: rcCopy("d₁=1 是 0 次多项式，它的伴随块是 0 阶，不占位置。", "The unit invariant factor d₁ = 1 has degree zero, so it contributes no block.") },
      { text: rcCopy(`一个 3 阶块 ${tex(String.raw`C((\lambda-1)^2(\lambda+2))`)}`, `One 3 × 3 block: ${tex(String.raw`C((\lambda-1)^2(\lambda+2))`)}.`), why: rcCopy("那是不变因子为 1, 1, (λ−1)²(λ+2) 的情形；这里 d₂=λ−1 不是 1。", "That would give invariant factors 1, 1, and (λ−1)²(λ+2), but here d₂ = λ−1.") },
      { text: rcCopy(`三个 1 阶块 ${tex(String.raw`C(\lambda-1)`)}、${tex(String.raw`C(\lambda-1)`)}、${tex(String.raw`C(\lambda+2)`)}`, `Three 1 × 1 blocks: ${tex(String.raw`C(\lambda-1)`)}, ${tex(String.raw`C(\lambda-1)`)}, and ${tex(String.raw`C(\lambda+2)`)}.`), why: rcCopy("diag(1,1,−2) 与 A 相似，但它是按初等因子排的若尔当形；有理标准形是每个非常数的不变因子一块。", "The diagonal matrix diag(1,1,−2) is similar to A, but it is a Jordan form. Rational canonical form uses one block per nonconstant invariant factor.") },
    ],
    actHint: rcCopy("记下了你的猜测。按“放入下一块”逐个放入伴随块，结论随后出现。", "Prediction recorded. Select Next factor to assemble the blocks."),
    conclusion: rcCopy(`每个次数至少为 1 的不变因子 ${tex("d_k")} 给出一个伴随块 ${tex("C(d_k)")}，按整除顺序沿对角线排列：${tex(String.raw`\operatorname{diag}(C(\lambda-1),C(\lambda^2+\lambda-2))`)}。${tex("d_1=1")} 不占位置；块的阶数之和 ${tex("1+2=3")} 等于各 ${tex("d_k")} 的次数之和，也等于 ${tex("A")} 的阶数。`, `Each nonconstant invariant factor ${tex("d_k")} gives a companion block ${tex("C(d_k)")}. Put the blocks along the diagonal in divisibility order: ${tex(String.raw`\operatorname{diag}(C(\lambda-1),C(\lambda^2+\lambda-2))`)}. The unit factor ${tex("d_1=1")} gives no block. The block sizes sum to ${tex("1+2=3")}, the sum of the degrees of the ${tex("d_k")} and the size of ${tex("A")}.`),
  };

  function companionLab(root) {
    const ui = skeleton(root, {
      title: rcCopy("伴随矩阵：平移加反馈", "A companion matrix shifts and feeds back"),
      task: rcCopy(`${tex(String.raw`d(\lambda)=\lambda^3+a_2\lambda^2+a_1\lambda+a_0`)} 的伴随矩阵 ${tex("C")} 把 ${tex("e_1")} 送到 ${tex("e_2")}，${tex("e_2")} 送到 ${tex("e_3")}，再把 ${tex("e_3")} 按系数 ${tex(String.raw`-a_0,\ -a_1,\ -a_2`)} 送回来。让 ${tex("C")} 一步步作用在 ${tex("e_1")} 上，或用滑块改变系数；第二个模式把几个伴随块拼成有理标准形。`, `Let ${tex("C")} be the companion matrix of ${tex(String.raw`d(\lambda)=\lambda^3+a_2\lambda^2+a_1\lambda+a_0`)}. It sends ${tex("e_1")} to ${tex("e_2")} and ${tex("e_2")} to ${tex("e_3")}. Its final column contains the negated coefficients ${tex("e_3")}. Apply ${tex(String.raw`-a_0,\ -a_1,\ -a_2`)} to ${tex("C")} step by step or use the sliders to change the coefficients. Switch modes to assemble the rational canonical form.`),
      toolbars: 2,
    });
    const [ctrlCard, readCard] = ui.cards;
    const state = { mode: "companion", a: COMPANION_PRESETS.p1.a.slice(), k: 0, placed: 0, flash: 0 };
    let flow = null;
    ui.gateHost.addEventListener("click", () => redraw());
    const plane = K.plane2d(ui.stage, { extent: 3, hint: "", label: rcCopy("伴随矩阵作用在 e₁, e₂, e₃ 上", "A companion matrix acting on e₁, e₂, and e₃") });

    const companion = () => [
      [0, 0, -state.a[0]],
      [1, 0, -state.a[1]],
      [0, 1, -state.a[2]],
    ];
    const dpoly = () => P.make([state.a[0], state.a[1], state.a[2], 1]);
    const sliders = () => [...ctrlCard.querySelectorAll("[data-a]")];

    /* A short glow pulse on the object that just changed (steady afterwards). */
    let flashAnim = 0;
    function pulse() {
      cancelAnimationFrame(flashAnim);
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        state.flash = 1;
        plane.render();
        return;
      }
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / 900);
        state.flash = 1 + 1.4 * Math.sin(t * Math.PI);
        plane.render();
        if (t < 1) flashAnim = requestAnimationFrame(step);
      };
      flashAnim = requestAnimationFrame(step);
    }

    function buildControls() {
      if (state.mode === "companion") {
        ctrlCard.innerHTML = `<h4>${rcCopy(`${tex(String.raw`d(\lambda)`)} 的系数`, `Coefficients of ${tex(String.raw`d(\lambda)`)}`)}</h4>${["a₀", "a₁", "a₂"]
          .map(
            (name, i) =>
              `<label class="ch8l-range"><span>${tex(`a_${i}`)}</span><input type="range" min="-3" max="3" step="1" value="${state.a[i]}" data-a="${i}" aria-label="${name}" /><b data-av="${i}">${minus(state.a[i])}</b></label>`,
          )
          .join("")}<p data-dpoly></p><div class="ch7l-actions"><button type="button" class="ch7l-btn is-primary" data-step>${rcCopy(`${tex("C")} 作用一次`, `Apply ${tex("C")}`)}</button><button type="button" class="ch7l-btn" data-back>${rcCopy(`回到 ${tex("e_1")}`, `Back to ${tex("e_1")}`)}</button></div>`;
        sliders().forEach((sl) =>
          sl.addEventListener("input", () => {
            state.a[Number(sl.dataset.a)] = Number(sl.value);
            flow?.acted();
            redraw();
          }),
        );
        ctrlCard.querySelector("[data-step]").addEventListener("click", () => {
          if (state.k >= 3) return;
          state.k += 1;
          pulse();
          if (state.k === 3) flow?.acted();
          redraw();
        });
        ctrlCard.querySelector("[data-back]").addEventListener("click", () => {
          state.k = 0;
          redraw();
        });
      } else {
        ctrlCard.innerHTML = `<h4>${rcCopy("不变因子", "Invariant factors")}</h4><p>${tex("1,\\ \\lambda-1,\\ (\\lambda-1)(\\lambda+2)")}</p><div class="ch7l-actions"><button type="button" class="ch7l-btn is-primary" data-place>${rcCopy("放入下一块", "Next factor")}</button><button type="button" class="ch7l-btn" data-clear>${rcCopy("清空", "Clear")}</button></div>`;
        ctrlCard.querySelector("[data-place]").addEventListener("click", () => {
          if (state.placed >= 3) return;
          state.placed += 1;
          pulse();
          if (state.placed === 3) flow?.acted();
          redraw();
        });
        ctrlCard.querySelector("[data-clear]").addEventListener("click", () => {
          state.placed = 0;
          redraw();
        });
      }
    }

    function drawCompanion(d) {
      const ctx = d.ctx;
      const [w, h] = size(d);
      const narrow = w < 520;
      const y = h * 0.4;
      const xs = [w * 0.18, w * 0.5, w * 0.82];
      const R = narrow ? 22 : 28;
      const k = state.k;
      const glowA = (d.pal.dark ? 0.2 : 0.16) * state.flash;
      const write = (x, yy, str, color, opts = {}) =>
        d.text(at(d, x, yy), str, color, { font: `${opts.weight || 700} ${opts.size || 14}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`, align: opts.align || "center" });
      const arrowHead = (x, yy, ang, color) => {
        ctx.beginPath();
        ctx.moveTo(x, yy);
        ctx.lineTo(x - Math.cos(ang - 0.42) * 11, yy - Math.sin(ang - 0.42) * 11);
        ctx.lineTo(x - Math.cos(ang + 0.42) * 11, yy - Math.sin(ang + 0.42) * 11);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      };
      /* shift arrows e1 -> e2 -> e3; the one used by the current step glows */
      [0, 1].forEach((i) => {
        const current = k === i + 1;
        ctx.save();
        if (current) {
          ctx.strokeStyle = d.alpha(d.color("drag"), glowA);
          ctx.lineWidth = 10;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(xs[i] + R + 4, y);
          ctx.lineTo(xs[i + 1] - R - 6, y);
          ctx.stroke();
        }
        const color = k > i ? d.color("drag") : d.color("text");
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(xs[i] + R + 4, y);
        ctx.lineTo(xs[i + 1] - R - 10, y);
        ctx.stroke();
        arrowHead(xs[i + 1] - R - 4, y, 0, color);
        ctx.restore();
        write((xs[i] + xs[i + 1]) / 2, y - 14, "C", "text", { size: 13 });
      });
      /* feedback from e3; it glows on the third step, when C³e₁ = Ce₃ comes back */
      const coef = [-state.a[0], -state.a[1], -state.a[2]];
      const back = k === 3;
      [0, 1].forEach((i) => {
        const c = coef[i];
        const color = c === 0 ? d.alpha(d.color("muted"), 0.35) : d.color("image");
        const depth = (i === 0 ? 0.34 : 0.21) * h;
        const x1 = xs[2] - R * 0.4;
        const x2 = xs[i] + R * 0.4;
        ctx.save();
        const path = () => {
          ctx.beginPath();
          ctx.moveTo(x1, y + R);
          ctx.bezierCurveTo(x1, y + depth, x2, y + depth, x2, y + R + 8);
        };
        if (back && c !== 0) {
          path();
          ctx.strokeStyle = d.alpha(d.color("image"), glowA);
          ctx.lineWidth = 10 + Math.abs(c) * 1.1;
          ctx.stroke();
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = c === 0 ? 1.4 : 1.6 + Math.abs(c) * 1.1;
        if (c === 0) ctx.setLineDash([5, 5]);
        path();
        ctx.stroke();
        ctx.setLineDash([]);
        arrowHead(x2, y + R + 2, -Math.PI / 2, color);
        ctx.restore();
        // the outer arc (−a₀) passes just under the inner one: −a₁ is named inside its own arc
        const ly = i === 0 ? y + depth * 0.78 + 14 : y + depth * 0.75 - 11;
        write((x1 + x2) / 2, ly, `−a${"₀₁"[i]}=${minus(c)}`, c === 0 ? "faint" : "image", { size: 13 });
      });
      {
        const c = coef[2];
        const color = c === 0 ? d.alpha(d.color("muted"), 0.35) : d.color("image");
        ctx.save();
        if (back && c !== 0) {
          ctx.strokeStyle = d.alpha(d.color("image"), glowA);
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.arc(xs[2], y - R - 18, 18, Math.PI * 0.85, Math.PI * 2.15);
          ctx.stroke();
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = c === 0 ? 1.4 : 1.6 + Math.abs(c) * 1.1;
        if (c === 0) ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(xs[2], y - R - 18, 18, Math.PI * 0.85, Math.PI * 2.15);
        ctx.stroke();
        ctx.restore();
        write(xs[2], y - R - 50, `−a₂=${minus(c)}`, c === 0 ? "faint" : "image", { size: 13 });
      }
      /* nodes; the vector reached so far (Cᵏe₁) is drawn in the drag colour with a glow */
      const reachedName = ["e₁", "Ce₁", "C²e₁"];
      ["e₁", "e₂", "e₃"].forEach((name, i) => {
        const here = k < 3 && i === k;
        const hit = back && coef[i] !== 0;
        ctx.save();
        if (here || hit) {
          ctx.beginPath();
          ctx.arc(xs[i], y, R + 5, 0, Math.PI * 2);
          ctx.strokeStyle = d.alpha(d.color(here ? "drag" : "image"), glowA);
          ctx.lineWidth = 8;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(xs[i], y, R, 0, Math.PI * 2);
        ctx.fillStyle = d.alpha(d.color(here ? "drag" : "subspace"), 0.16);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = d.color(here ? "drag" : "subspace");
        ctx.stroke();
        ctx.restore();
        write(xs[i], y, name, "text", { size: narrow ? 14 : 16 });
        // above e₂; for e₃ (whose loop and −a₂ sit above it) at its upper left
        if (i === 1 && k >= 1) write(xs[1], y - R - 14, `=${reachedName[1]}`, "drag", { size: narrow ? 11.5 : 13, weight: 650 });
        if (i === 2 && k >= 2) write(xs[2] - R - 4, y - R - 12, `=${reachedName[2]}`, "drag", { size: narrow ? 11.5 : 13, weight: 650, align: "right" });
      });
      const combo = coef
        .map((c, i) => ({ c, v: `e${"₁₂₃"[i]}` }))
        .filter(({ c }) => c !== 0)
        .map(({ c, v }, i) => `${c < 0 ? "−" : i ? "+" : ""}${Math.abs(c) === 1 ? "" : Math.abs(c)}${v}`)
        .join("") || "0";
      const captions = [
        rcCopy("从 e₁ 出发：按“C 作用一次”", "Start at e₁: select Apply C"),
        "Ce₁=e₂",
        "C²e₁=Ce₂=e₃",
        `C³e₁=Ce₃=−a₀e₁−a₁e₂−a₂e₃=${combo}`,
      ];
      write(w / 2, h - 38, captions[k], k === 3 ? "image" : "drag", { size: narrow ? 12 : 14, weight: 700 });
      write(w / 2, h - 16, `Ce₁=e₂, Ce₂=e₃, Ce₃=${combo}`, "muted", { size: narrow ? 11 : 12.5, weight: 600 });
    }

    function drawAssemble(d) {
      const ctx = d.ctx;
      const [w, h] = size(d);
      const narrow = w < 520;
      const glowA = (d.pal.dark ? 0.2 : 0.16) * state.flash;
      const n = state.placed;
      const write = (x, yy, str, color, opts = {}) =>
        d.text(at(d, x, yy), str, color, { font: `${opts.weight || 700} ${opts.size || 14}px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif`, align: opts.align || "center" });
      /* the three invariant factors */
      const py = h * 0.12;
      const px = [w * 0.17, w * 0.45, w * 0.78];
      const pw = [narrow ? 62 : 80, narrow ? 84 : 104, narrow ? 120 : 150];
      ASSEMBLE.factors.forEach((f, i) => {
        const current = n === i + 1;
        const used = n > i;
        ctx.save();
        roundRect(ctx, px[i] - pw[i] / 2, py - 16, pw[i], 32, 16);
        if (current) {
          ctx.strokeStyle = d.alpha(d.color(f.color), glowA);
          ctx.lineWidth = 9;
          ctx.stroke();
        }
        ctx.fillStyle = d.alpha(d.color(f.color), used ? 0.16 : 0.06);
        ctx.fill();
        ctx.strokeStyle = d.alpha(d.color(f.color), i === 0 && used ? 0.45 : 1);
        ctx.lineWidth = 1.4;
        if (i === 0 && used) ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.restore();
        write(px[i], py, f.name, f.color === "axis" ? "muted" : f.color, { size: narrow ? 12 : 14 });
      });
      /* the 3×3 matrix being assembled */
      const cell = Math.min(w * 0.13, h * 0.13, 64);
      const gx = w / 2 - 1.5 * cell;
      const gy = h * 0.3;
      ctx.save();
      ctx.strokeStyle = d.color("text");
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(gx - 6, gy);
      ctx.lineTo(gx - 12, gy);
      ctx.lineTo(gx - 12, gy + 3 * cell);
      ctx.lineTo(gx - 6, gy + 3 * cell);
      ctx.moveTo(gx + 3 * cell + 6, gy);
      ctx.lineTo(gx + 3 * cell + 12, gy);
      ctx.lineTo(gx + 3 * cell + 12, gy + 3 * cell);
      ctx.lineTo(gx + 3 * cell + 6, gy + 3 * cell);
      ctx.stroke();
      ctx.restore();
      const blocks = [];
      if (n >= 2) blocks.push({ at: 0, M: companionOf(ASSEMBLE.factors[1].poly), color: "v1", step: 2 });
      if (n >= 3) blocks.push({ at: 1, M: companionOf(ASSEMBLE.factors[2].poly), color: "v2", step: 3 });
      const owner = (i, j) => blocks.find((b) => i >= b.at && j >= b.at && i < b.at + b.M.length && j < b.at + b.M.length);
      for (let i = 0; i < 3; i += 1)
        for (let j = 0; j < 3; j += 1) {
          const b = owner(i, j);
          const cx = gx + j * cell + cell / 2;
          const cy = gy + i * cell + cell / 2;
          if (b) write(cx, cy, minus(b.M[i - b.at][j - b.at]), b.color, { size: narrow ? 15 : 18 });
          else if (n >= 3) write(cx, cy, "0", "faint", { size: narrow ? 14 : 16, weight: 600 });
          else {
            ctx.save();
            ctx.setLineDash([2, 3]);
            ctx.strokeStyle = d.alpha(d.color("axis"), 0.5);
            ctx.strokeRect(gx + j * cell + 6, gy + i * cell + 6, cell - 12, cell - 12);
            ctx.restore();
          }
        }
      blocks.forEach((b) => {
        const x0 = gx + b.at * cell;
        const y0 = gy + b.at * cell;
        const s = b.M.length * cell;
        ctx.save();
        if (b.step === n) {
          ctx.strokeStyle = d.alpha(d.color(b.color), glowA);
          ctx.lineWidth = 9;
          ctx.strokeRect(x0 + 2, y0 + 2, s - 4, s - 4);
        }
        ctx.strokeStyle = d.color(b.color);
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x0 + 2, y0 + 2, s - 4, s - 4);
        ctx.restore();
        /* dashed link from the factor to its block */
        const f = b.step - 1;
        ctx.save();
        ctx.setLineDash([2, 3]);
        ctx.strokeStyle = d.alpha(d.color(b.color), 0.7);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px[f], py + 16);
        ctx.lineTo(x0 + s / 2, y0);
        ctx.stroke();
        ctx.restore();
      });
      const captions = [
        rcCopy("每个非常数不变因子给出一个伴随块，按“放入下一块”", "Select Next factor to build the form"),
        rcCopy("d₁=1 是 0 次多项式：伴随块是 0 阶，不占位置", "d₁ = 1: no block"),
        rcCopy("d₂=λ−1 → C(λ−1)=(1)，放在左上角", "Place C(λ−1) = (1) first"),
        rcCopy("d₃=λ²+λ−2 → C(λ²+λ−2)，接着沿对角线放", "Place C(λ²+λ−2) next"),
      ];
      write(w / 2, h - 30, captions[n], n ? (n === 1 ? "muted" : ASSEMBLE.factors[n - 1].color) : "muted", { size: narrow ? 12 : 14 });
    }

    function readCompanion(open) {
      sliders().forEach((sl, i) => {
        sl.value = state.a[i];
        ctrlCard.querySelector(`[data-av="${i}"]`).textContent = minus(state.a[i]);
      });
      ctrlCard.querySelector("[data-dpoly]").innerHTML = tex(`d(\\lambda)=${ptex(dpoly())}`);
      ctrlCard.querySelector("[data-step]").disabled = state.k >= 3;
      if (!open) {
        readCard.innerHTML = `<h4>${rcCopy("伴随矩阵", "Companion matrix")}</h4>${rcCopy(waitNote(`${tex("C")}、最小多项式与不变因子`), `<p class="ch7l-muted">Make a prediction to see the matrix, then interact to reveal its minimal polynomial and invariant factors.</p>`)}`;
        return;
      }
      const C = K.mat(companion());
      const minimal = K.minimalPolynomial(C);
      const mp = P.make(minimal.map((x) => x));
      const inv = P.invariantFactors(P.charMatrix(companion()));
      const shown = Boolean(flow?.revealed);
      const powers = ["e_1", "Ce_1=e_2", "C^2e_1=e_3", `C^3e_1=${["e_1", "e_2", "e_3"].map((v, i) => ({ c: -state.a[i], v })).filter(({ c }) => c).map(({ c, v }, i) => `${c < 0 ? "-" : i ? "+" : ""}${Math.abs(c) === 1 ? "" : Math.abs(c)}${v}`).join("") || "0"}`];
      readCard.innerHTML = `<h4>${rcCopy("伴随矩阵", "Companion matrix")}</h4><div>${texD(`C=${numMatrix(C)}`)}</div>
        <p>${tex(powers.slice(0, state.k + 1).join(",\\ "))}</p>
        <ul class="ch8l-list"><li>${tex(`|\\lambda E-C|=${pfac(P.det(P.charMatrix(companion())))}`)}</li>
        ${shown ? `<li>${rcCopy("最小多项式", "Minimal polynomial")} ${tex(pfac(mp))}</li>
        <li>${rcCopy("不变因子", "Invariant factors")} ${tex(inv.map(pfac).join(",\\ "))}</li>` : ""}</ul>
        ${shown ? `<p class="ch7l-muted">${P.eq(mp, dpoly()) ? rcCopy(`最小多项式就是 ${tex(String.raw`d(\lambda)`)}。`, `The minimal polynomial is ${tex(String.raw`d(\lambda)`)}. `) : ""}${tex(String.raw`e_1,\ Ce_1,\ C^2e_1`)} ${rcCopy("恰好是", " are exactly ")}${tex(String.raw`e_1,\ e_2,\ e_3`)}${rcCopy("。", ".")}</p>` : `<p class="ch7l-muted">${rcCopy(`让 ${tex("C")} 作用到 ${tex("C^3e_1")}，或拖动滑块，最小多项式与不变因子随后出现。`, `Apply ${tex("C")} until you reach ${tex("C^3e_1")}, or move a slider, to reveal the minimal polynomial and invariant factors.`)}</p>`}`;
    }

    function readAssemble(open) {
      ctrlCard.querySelector("[data-place]").disabled = state.placed >= 3;
      if (!open) {
        readCard.innerHTML = `<h4>${rcCopy("有理标准形", "Rational canonical form")}</h4>${rcCopy(waitNote("伴随块"), `<p class="ch7l-muted">Make a prediction before assembling the companion blocks.</p>`)}`;
        return;
      }
      const items = [];
      if (state.placed >= 1) items.push(`<li>${tex("d_1=1")}${rcCopy("：0 阶，跳过", ": degree zero, no block")}</li>`);
      if (state.placed >= 2) items.push(`<li>${tex(`C(\\lambda-1)=${numMatrix(K.mat(companionOf(ASSEMBLE.factors[1].poly)))}`)}</li>`);
      if (state.placed >= 3) items.push(`<li>${tex(`C(\\lambda^2+\\lambda-2)=${numMatrix(K.mat(companionOf(ASSEMBLE.factors[2].poly)))}`)}</li>`);
      let html = `<h4>${rcCopy("有理标准形", "Rational canonical form")}</h4><ul class="ch8l-list">${items.join("") || `<li class="ch7l-muted">${rcCopy("还没有放入伴随块。", "No companion blocks placed yet.")}</li>`}</ul>`;
      if (state.placed >= 3 && flow?.revealed) {
        const Rm = [
          [1, 0, 0],
          [0, 0, 2],
          [0, 1, -1],
        ];
        const inv = P.invariantFactors(P.charMatrix(Rm));
        html += `<p>${tex("R=\\operatorname{diag}\\bigl(C(\\lambda-1),C(\\lambda^2+\\lambda-2)\\bigr)")}</p><div>${texD(`R=${numMatrix(K.mat(Rm))}`)}</div><p>${rcCopy("验算：", "Check: ")}${tex("\\lambda E-R")}${rcCopy(" 的不变因子是 ", " has invariant factors ")}${tex(inv.map(pfac).join(",\\ "))}${rcCopy("。", ".")}</p>`;
      }
      readCard.innerHTML = html;
    }

    function redraw() {
      const open = Boolean(flow?.predicted);
      ui.bars[1].style.display = state.mode === "companion" ? "" : "none";
      plane.setDraw((d) => (state.mode === "companion" ? drawCompanion(d) : drawAssemble(d)));
      if (state.mode === "companion") readCompanion(open);
      else readAssemble(open);
    }

    function setMode(mode) {
      state.mode = mode;
      ui.stage.querySelector("canvas")?.setAttribute("aria-label", mode === "companion"
        ? rcCopy("伴随矩阵作用在 e₁, e₂, e₃ 上", "A companion matrix acting on e₁, e₂, and e₃")
        : rcCopy("拼成有理标准形的伴随块", "Companion blocks assembled into rational canonical form"));
      state.k = 0;
      state.placed = 0;
      state.flash = 0;
      buildControls();
      flow = gate(ui.gateHost, ui.result, mode === "companion" ? COMPANION_PREDICT : ASSEMBLE_PREDICT);
      redraw();
    }

    K.chips(
      ui.bars[0],
      [
        ["companion", rcCopy("一个伴随矩阵", "One companion matrix")],
        ["assemble", rcCopy("拼出有理标准形", "Assemble the rational canonical form")],
      ],
      setMode,
      "companion",
    );
    K.chips(
      ui.bars[1],
      Object.entries(COMPANION_PRESETS).map(([key, v]) => [key, tex(`d(\\lambda)=${v.label}`)]),
      (key) => {
        state.a = COMPANION_PRESETS[key].a.slice();
        flow?.acted();
        redraw();
      },
      "p1",
    );
    setMode("companion");
    return () => {
      cancelAnimationFrame(flashAnim);
      plane.destroy();
    };
  }

  /* ---------- figures (inline SVG, themed by the Chapter 7 figure classes) ---------- */

  const FIGURES = {};

  /* §4: three matrices with |λE−A|=(λ−2)³ and three different lists of invariant factors. */
  FIGURES.sameCharPoly = () => {
    const en = Boolean(window.LAI18n?.english);
    const cols = [
      { x: 90, name: "A₁=2E", ones: [], d: ["λ−2", "λ−2", "λ−2"] },
      { x: 270, name: "A₂", ones: [[1, 0]], d: ["1", "λ−2", "(λ−2)²"] },
      { x: 450, name: "A₃", ones: [[1, 0], [2, 1]], d: ["1", "1", "(λ−2)³"] },
    ];
    const s = 24;
    const body = cols
      .map(({ x, name, ones, d }) => {
        let g = `<text x="${x}" y="22" text-anchor="middle" class="ch7f-text">${name}</text>`;
        const x0 = x - 1.5 * s;
        const y0 = 36;
        g += `<path d="M${x0 - 4} ${y0}h-4v${3 * s}h4M${x0 + 3 * s + 4} ${y0}h4v${3 * s}h-4" class="ch7f-stroke is-muted" style="stroke-width:1.4"/>`;
        for (let i = 0; i < 3; i += 1)
          for (let j = 0; j < 3; j += 1) {
            const one = ones.some(([a, b]) => a === i && b === j);
            const v = i === j ? "2" : one ? "1" : "0";
            g += `<text x="${x0 + j * s + s / 2}" y="${y0 + i * s + s / 2 + 5}" text-anchor="middle" class="${v === "0" ? "ch7f-small" : one ? "ch7f-text is-coral" : "ch7f-text"}">${v}</text>`;
          }
        d.forEach((t, k) => {
          const y = 132 + k * 34;
          const unit = t === "1";
          g += `<rect x="${x - 62}" y="${y}" width="124" height="26" rx="8" class="ch7f-box${unit ? "" : " is-accent"}"/><text x="${x}" y="${y + 18}" text-anchor="middle" class="${unit ? "ch7f-small" : "ch7f-text is-accent"}">d${"₁₂₃"[k]}=${t}</text>`;
        });
        return g;
      })
      .join("");
    const label = en
      ? "Three matrices with characteristic polynomial (λ−2)³ and three different lists of invariant factors"
      : "特征多项式都是 (λ−2)³ 的三个矩阵有三组不同的不变因子";
    const caption = en
      ? '<text x="270" y="260" text-anchor="middle" class="ch7f-small">Same characteristic polynomial (λ−2)³.</text><text x="270" y="278" text-anchor="middle" class="ch7f-small">Different invariant factors, so no two are similar.</text>'
      : '<text x="270" y="262" text-anchor="middle" class="ch7f-small">三者的特征多项式都是 (λ−2)³，不变因子各不相同，两两不相似</text>';
    return `<svg class="ch7f-svg" viewBox="0 0 540 ${en ? 286 : 270}" role="img" aria-label="${label}">${body}${caption}</svg>`;
  };

  /* ---------- theorem blocks ---------- */

  function renderFormal(root, section) {
    const f = section.theory;
    if (!root || !f) return;
    const ponder = (p) =>
      p ? `<details class="ch3l-ponder"><summary><span>${window.LAI18n?.english ? "Pause and think" : "停一下"}</span>${p.q}</summary><p>${p.a}</p></details>` : "";
    const figure = (key) => (FIGURES[key] ? `<figure class="ch7l-figure ch8l-figure">${FIGURES[key]()}</figure>` : "");
    root.innerHTML = `<h2>${window.LAI18n?.english ? "Theorems and methods" : "定理与方法"}</h2><div class="ch7l-formal">${f.blocks
      .map(
        (b) =>
          `<article class="ch7l-theorem"><h3>${b.title}</h3>${b.tex ? `<div class="ch7l-theorem-math">${texD(b.tex)}</div>` : ""}${b.figure ? figure(b.figure) : ""}${b.text ? `<p>${b.text}</p>` : ""}${ponder(b.ponder)}</article>`,
      )
      .join("")}${f.pitfalls?.length ? `<div class="ch7l-pitfalls"><h3>${window.LAI18n?.english ? "Common pitfalls" : "容易错在哪里"}</h3><ul>${f.pitfalls.map((p) => `<li>${p}</li>`).join("")}</ul></div>` : ""}</div>`;
  }

  /* Theorem blocks always; a lab when given, moved above the theorem blocks. */
  function register(id, lab) {
    defineLessonRenderer("ch8", id, {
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

  register("lambda-matrix", scanLab);
  register("smith-form", smithLab);
  register("invariant-factors", minorLab);
  register("similarity-criterion");
  register("elementary-divisors", divisorLab);
  register("jordan-derivation", towerLab);
  register("rational-canonical-form", companionLab);
})();
