(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  const { M, tex, display, aEntry, productTermHtml, formalShell, module, proofSteps, misconception, taskBox } = window.Ch2PresentationUtils;
  // ---------- §4 ----------
  function mountColumnOperations(root) {
    const controller = new AbortController();
    const { signal } = controller;
    // integer columns, so every determinant on the way is an exact integer
    const initial = [[2, 1], [1, 2]];
    let matrix = M().cloneMat(initial);
    const baseDet = M().det2(initial);
    let factor = 1;
    const ledger = [];
    const history = [];
    const beforeCanvas = root.querySelector("[data-row-before]");
    const canvas = root.querySelector("[data-row-canvas]");
    let animating = false;
    let guide = null;
    /*
     * Both canvases share one view (same scale, same origin), so equal areas look equal:
     * the view frames the initial columns and the current ones, and glides when that box changes.
     */
    let world = null;
    const viewKey = {};
    const size = () => {
      const rect = canvas.getBoundingClientRect();
      return { width: rect.width || 360, height: rect.height || 320 };
    };
    const frame = (...matrices) => {
      const { width, height } = size();
      return M().fitWorld([initial, ...matrices], width, height, { pad: 34 });
    };
    const lerpWorld = (from, to, t) => ({ cx: M().lerp(from.cx, to.cx, t), cy: M().lerp(from.cy, to.cy, t), scale: M().lerp(from.scale, to.scale, t) });
    // the height over C₁ answers the prediction, so it appears with the verdict
    const revealed = () => !gate || gate.revealed;
    const gate = window.LAPredictGate?.mount(root.querySelector("[data-op-gate]"), {
      root: root.querySelector(".ch2-lab"),
      manual: true,
      key: "visuals/ch2/section4-presentation.js#add",
      question: tr(`两列 ${tex("C_1")}、${tex("C_2")} 围成平行四边形。做倍加 ${tex("C_2\\leftarrow C_2+C_1")} 以后，它的有向面积 ${tex("\\det")} 会怎样？`, `Columns ${tex("C_1")} and ${tex("C_2")} span a parallelogram. What happens to its signed area under the replacement ${tex("C_2\\leftarrow C_2+C_1")}?`),
      options: [
        [tr("不变", "It stays the same"), true, ""],
        [tr("变大：多加了一列", "It increases because we added a column"), false, tr("C₂ 的端点沿平行于 C₁ 的虚线滑动，底 C₁ 和金色的高都没变。", "The tip of C₂ slides parallel to C₁. Neither the base nor the altitude changes.")],
        [tr("变成原来的两倍", "It doubles"), false, tr("倍加不是倍乘；面积仍是 3。", "This is column replacement, not scaling. The signed area stays the same.")],
        [tr("变号", "It changes sign"), false, tr("只有交换两列才变号；倍加不改变两列的先后次序。", "Swapping reverses orientation. This replacement preserves the signed area.")],
      ],
      right: tr(`✓ ${tex("C_2")} 的端点沿着与 ${tex("C_1")} 平行的直线滑动：底不变、高（金色虚线）不变，所以 ${tex("\\det")} 不变。交换乘 −1，倍乘 ${tex("C_1\\times2")} 乘 2，倍加乘 1。`, `✓ The tip of ${tex("C_2")} slides parallel to ${tex("C_1")}. The base and the signed altitude (gold dashed line) stay the same, so the determinant does too. Swapping gives a factor of −1, doubling ${tex("C_1")} gives 2, and this replacement gives 1.`),
    });

    function matrixHtml(value) {
      return tex(`\\begin{bmatrix}${M().formatNum(value[0][0], 2)}&${M().formatNum(value[0][1], 2)}\\\\${M().formatNum(value[1][0], 2)}&${M().formatNum(value[1][1], 2)}\\end{bmatrix}`);
    }

    function snapshot() {
      history.push({ matrix: M().cloneMat(matrix), factor, ledger: ledger.slice() });
    }

    function sync() {
      const det = M().det2(matrix);
      gate?.relock();
      root.querySelector("[data-mat]").innerHTML = matrixHtml(matrix);
      root.querySelector("[data-cur-det]").textContent = M().formatNum(det, 3);
      root.querySelector("[data-factor]").textContent = M().formatNum(factor, 3);
      root.querySelector("[data-base-det]").textContent = M().formatNum(baseDet, 3);
      root.querySelector("[data-check]").textContent = M().formatNum(baseDet * factor, 3);
      root.querySelector("[data-ledger]").innerHTML = ledger.length ? ledger.map((line) => `<li>${line}</li>`).join("") : tr("<li>起点：累计倍率 1</li>", "<li>Start: cumulative factor 1</li>");
      root.querySelector("[data-op-undo]").disabled = history.length === 0 || animating;
      if (!world) world = frame(matrix);
      paint(matrix, world, tr(`当前 det=${M().formatNum(det, 3)} · 虚线是初始图形`, `det = ${M().formatNum(det, 3)} · dashed: original`));
    }

    function paint(current, view, caption) {
      const { width, height } = size();
      const { origin, scale } = M().worldView(view, width, height);
      const shared = { firstLabel: "C₁", secondLabel: "C₂", orientation: true, showUnit: false, altitude: revealed(), altitudeLabel: tr("高", "Height"), origin, scale };
      M().drawTransformScene(canvas, current, { ...shared, ghost: initial, guide, guideLabel: guide ? tr("平行于 C₁", "Parallel to C₁") : "", caption });
      M().drawTransformScene(beforeCanvas, initial, { ...shared, caption: tr(`固定参照 · det=${M().formatNum(baseDet, 3)}`, `Original · det = ${M().formatNum(baseDet, 3)}`) });
    }

    // move the columns from `from` to `to` while the shared view glides to frame both ends
    function glide(from, to, duration, caption) {
      const startWorld = world || frame(from);
      const endWorld = frame(from, to);
      const finalWorld = frame(to);
      return M().animateTo(viewKey, 0, 1, duration, (t) => {
        // the view settles on the larger box first, then eases onto the final one
        const view = t < 0.5 ? lerpWorld(startWorld, endWorld, Math.min(1, t * 2.4)) : lerpWorld(endWorld, finalWorld, (t - 0.5) * 2);
        world = view;
        paint(M().lerpMat2(from, to, M().easeInOutCubic(t)), view, caption);
      });
    }

    async function apply(next, multiplier, line, track = null) {
      if (animating) return;
      snapshot();
      animating = true;
      factor *= multiplier;
      ledger.push(line.html);
      // C₁ ← 2C₁ keeps C₂ and the direction of C₁, so the slide line of an earlier shear stays valid
      guide = track || (multiplier === 2 ? guide : null);
      // the readouts show where the move lands; the orientation arc turns over during a swap
      root.querySelector("[data-cur-det]").textContent = M().formatNum(M().det2(next), 3);
      root.querySelector("[data-mat]").innerHTML = matrixHtml(next);
      try {
        await glide(M().cloneMat(matrix), next, track ? 900 : 560, line.text);
        matrix = M().cloneMat(next);
      } finally {
        animating = false;
        if (track) gate?.acted();
        sync();
      }
    }

    async function jumpTo(next) {
      animating = true;
      try {
        await glide(M().cloneMat(matrix), next, 380, "");
        matrix = M().cloneMat(next);
      } finally {
        animating = false;
        sync();
      }
    }

    root.querySelector("[data-op-swap]").addEventListener("click", () => apply(
      [[matrix[0][1], matrix[0][0]], [matrix[1][1], matrix[1][0]]],
      -1,
      { text: tr("C₁ ↔ C₂　累计倍率 ×(−1)", "C₁ ↔ C₂ · ×(−1)"), html: tr(`${tex("C_1\\leftrightarrow C_2")}　累计倍率 ${tex("\\times(-1)")}`, `${tex("C_1\\leftrightarrow C_2")} · ${tex("\\times(-1)")}`) },
    ), { signal });
    root.querySelector("[data-op-scale]").addEventListener("click", () => apply(
      [[matrix[0][0] * 2, matrix[0][1]], [matrix[1][0] * 2, matrix[1][1]]],
      2,
      { text: tr("C₁ ← 2C₁　累计倍率 ×2", "C₁ ← 2C₁ · ×2"), html: tr(`${tex("C_1\\leftarrow 2C_1")}　累计倍率 ${tex("\\times2")}`, `${tex("C_1\\leftarrow 2C_1")} · ${tex("\\times2")}`) },
    ), { signal });
    // the tip of C₂ slides along the line through it parallel to C₁
    root.querySelector("[data-op-add]").addEventListener("click", () => apply(
      [[matrix[0][0], matrix[0][1] + matrix[0][0]], [matrix[1][0], matrix[1][1] + matrix[1][0]]],
      1,
      { text: tr("倍加：C₂ ← C₂+C₁　累计倍率 ×1", "C₂ ← C₂+C₁ · ×1"), html: tr(`倍加：${tex("C_2\\leftarrow C_2+C_1")}　累计倍率 ${tex("\\times1")}`, `${tex("C_2\\leftarrow C_2+C_1")} · ${tex("\\times1")}`) },
      { point: [matrix[0][1], matrix[1][1]], dir: [matrix[0][0], matrix[1][0]] },
    ), { signal });
    root.querySelector("[data-op-undo]").addEventListener("click", () => {
      if (animating || !history.length) return;
      const previous = history.pop();
      factor = previous.factor;
      guide = null;
      ledger.splice(0, ledger.length, ...previous.ledger);
      jumpTo(previous.matrix);
    }, { signal });
    root.querySelector("[data-op-reset]").addEventListener("click", () => {
      if (animating) return;
      factor = 1;
      guide = null;
      ledger.length = 0;
      history.length = 0;
      jumpTo(M().cloneMat(initial));
    }, { signal });
    window.addEventListener("resize", () => {
      if (!document.body.contains(canvas) || animating) return;
      world = frame(matrix);
      sync();
    }, { signal, passive: true });

    sync();
    document.fonts?.ready.then(() => document.body.contains(canvas) && !animating && sync());
    return () => {
      controller.abort();
      M().cancelAnim(viewKey);
    };
  }

  defineLessonRenderer("ch2", "determinant-properties", {
    formal(formal) {
      if (!formal) return;
      formal.innerHTML = formalShell(
        tr("分别线性与交替性统一全部计算规则", "Multilinearity, alternation, and the determinant rules"),
        tr(`交互直接展示列操作，因为平行四边形的生成边就是矩阵的列。由 ${tex("\\det(A^T)=\\det(A)")}，所有结论逐字转化为行操作版本。`, `The lab changes columns because they span the parallelogram. Since ${tex("\\det(A^T)=\\det(A)")}, each column rule has an identical row version.`),
        module("01", tr("两条结构性质", "Two structural properties"), tr("先抓住母性质，再记住派生规则。", "Use the basic properties to derive the computational rules."), `
          <div class="ch2-def-stack">
            <article class="ch2-def"><span class="kicker">${tr("分别线性", "Multilinearity")}</span><strong>${tex("D(\\ldots,u+v,\\ldots)=D(\\ldots,u,\\ldots)+D(\\ldots,v,\\ldots)")}</strong><p>${tr("固定其余行或列后，对单独一个位置线性。", "The determinant is linear in one row or column while all the others are held fixed.")}</p></article>
            <article class="ch2-def"><span class="kicker">${tr("交替性", "Alternation")}</span><strong>${tr("交换两行或两列，行列式变号", "Swapping two rows or columns negates the determinant")}</strong><p>${tr("同一组生成向量的次序翻转，定向随之翻转。", "Reversing the order of two spanning vectors reverses orientation in the nondegenerate case.")}</p></article>
          </div>
        `) + module("02", tr("三类初等变换", "Three elementary operations"), tr("每一步都对应一个明确倍率。", "Each operation has its own determinant factor."), `
          <div class="ch2-card-grid">
            <article class="ch2-card"><span class="kicker">${tr("交换", "Swap")}</span><h4>${tex("\\times(-1)")}</h4><p>${tr("绝对值不变，定向翻转。", "The magnitude stays the same; orientation reverses for a nonzero determinant.")}</p></article>
            <article class="ch2-card"><span class="kicker">${tr("倍乘", "Scaling")}</span><h4>${tex("\\times\\lambda")}</h4><p>${tr("一条生成边缩放，体积同比缩放。", "Scaling one spanning vector multiplies signed volume by the same scalar.")}</p></article>
            <article class="ch2-card"><span class="kicker">${tr("倍加", "Replacement")}</span><h4>${tex("\\times1")}</h4><p>${tr("产生剪切，底与高的乘积保持。", "In the plane, the shape shears while its base and signed altitude stay the same.")}</p></article>
          </div>
        `) + module("03", tr("派生结论的依赖链", "What follows from the basic properties"), tr("证明时回到结构，计算时使用结论。", "Prove the rules from the basic properties, then use them in calculations."), proofSteps([
          tr("两行相同：交换后矩阵未变，但行列式应变号，因此只能为 0。", "Equal rows: the matrix is unchanged by swapping them, so over the reals the sign change forces the determinant to be zero. Equivalently, pair terms in the Leibniz sum under the swap; each pair cancels."),
          tr("一行加另一行的倍数：按分别线性拆开，新增项含两行相同而为 0。", "Row replacement: expand by linearity in the row being changed. The extra determinant has two equal rows after factoring out the scalar, so it vanishes."),
          tr("三角矩阵：用倍加逐步消元或直接由定义，最终只剩主对角线乘积。", "Triangular matrices: the Leibniz formula shows that every term except the main diagonal product vanishes. If the diagonal entries are all nonzero, elimination by row replacements also yields the formula."),
          tr(`${tex("\\det(\\lambda A)=\\lambda^n\\det(A)")}：${tex("n")} 行都各自提出一个 ${tex("\\lambda")}。`, `${tex("\\det(\\lambda A)=\\lambda^n\\det(A)")}: each of the ${tex("n")} rows contributes one factor of ${tex("\\lambda")}.`),
        ]) + misconception([
          tr(`${tex("\\det(A+B)")} 一般不满足整体线性；线性只针对一行或一列。`, `The determinant is generally not linear in the entire matrix. It is linear in just one row or column at a time, with the others held fixed.`),
          tr(`实验里做的是列操作。由 ${tex("\\det(A^T)=\\det(A)")}，行操作的倍率与对应的列操作相同。`, `The lab shows column operations. By ${tex("\\det(A^T)=\\det(A)")}, the corresponding row operations have the same factors.`),
        ])),
      );
    },
    interactive(root) {
      if (!root) return;
      root.innerHTML = `
        <h2>${tr("交互实验", "Interactive lab")}</h2>
        <div class="ch2-lab">
          <div class="ch2-lab-head"><h3>${tr("三种列操作 · 对比几何变化", "Compare the geometry of three column operations")}</h3></div>
          <div data-op-gate></div>
          <p class="ch2-lab-hint">${tr(`平行四边形由两列生成，所以画面直接操作列。两幅图比例相同，面积可以直接比较；右图的虚线是初始图形，读数同步验证当前 ${tex("\\det")}=初始 ${tex("\\det")}×累计倍率。`, `The two columns span the parallelogram. Both plots use the same scale, and the dashed outline on the right shows the original shape. Use the readouts to check that the current determinant equals the original determinant times the cumulative factor.`)}</p>
          <div class="ch2-operation-layout">
            <div class="ch2-compare-stage">
              <div><span>${tr("变换前 · 固定参照", "Before · original")}</span><div class="ch2-stage"><canvas data-row-before aria-label="${tr("列操作前的有向面积", "Signed area before column operations")}"></canvas></div></div>
              <b aria-hidden="true">→</b>
              <div><span>${tr("变换后 · 当前状态", "After · current")}</span><div class="ch2-stage"><canvas data-row-canvas aria-label="${tr("列操作后的有向面积", "Signed area after column operations")}"></canvas></div></div>
            </div>
            <div class="ch2-operation-summary">
              <div class="ch2-note">${tr("当前矩阵", "Current matrix")}<br /><strong data-mat></strong></div>
              <div class="ch2-meter is-2">
                <div class="ch2-meter-card"><strong>${tr(`当前 ${tex("\\det")}`, `Current ${tex("\\det")}`)}</strong><span data-cur-det></span></div>
                <div class="ch2-meter-card"><strong>${tr(`初始 ${tex("\\det")}`, `Original ${tex("\\det")}`)}</strong><span data-base-det></span></div>
                <div class="ch2-meter-card"><strong>${tr("累计倍率", "Cumulative factor")}</strong><span data-factor></span></div>
                <div class="ch2-meter-card"><strong>${tr("初始×倍率", "Original × factor")}</strong><span data-check></span></div>
              </div>
              <div class="ch2-ledger"><strong>${tr("操作账本", "Operation log")}</strong><ol data-ledger></ol></div>
            </div>
            <div class="ch2-toolbar ch2-wide-controls">
              <button type="button" class="is-primary" data-op-add>${tr(`倍加 ${tex("C_2\\leftarrow C_2+C_1")}`, `Replace ${tex("C_2\\leftarrow C_2+C_1")}`)}</button>
              <button type="button" data-op-swap>${tr(`交换 ${tex("C_1")}、${tex("C_2")}`, `Swap ${tex("C_1")} and ${tex("C_2")}`)}</button>
              <button type="button" data-op-scale>${tex("C_1\\times2")}</button>
              <button type="button" data-op-undo>${tr("撤销", "Undo")}</button>
              <button type="button" data-op-reset>${tr("重置", "Reset")}</button>
            </div>
          </div>
        </div>`;
      return mountColumnOperations(root);
    },
  });
})();
