(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  const inline = (source) => (window.texInline ? window.texInline(source) : `<code>${source}</code>`);
  const display = (source) => (window.texDisplay ? window.texDisplay(source) : `<code>${source}</code>`);
  const metaRow = (title, text) => `<div><dt>${title}</dt><dd>${text}</dd></div>`;
  const definition = (title, text) => `<article class="block-definition"><strong>${title}</strong><p>${text}</p></article>`;
  const formalShell = (title, intro, main, meta, definitions, noteTitle, noteText) => `<h2>${title}</h2><div class="block-formal"><p class="block-intro">${intro}</p><div class="block-map"><div class="block-map-main">${main}</div><dl class="block-meta">${meta}</dl></div><div class="block-definition-stack">${definitions}</div><div class="block-note"><strong>${noteTitle}</strong><p>${noteText}</p></div></div>`;

  function renderSection7Formal(formal) {
    if (!formal) return;
    formal.innerHTML = formalShell(
      tr("把“倍数”升级成矩阵块", "Replace the Scalar Multiplier with a Matrix Block"),
      tr("普通消元里可以用一行减去另一行的若干倍；分块消元里，可以用一整块行减去另一块行左乘合适矩阵后的结果。唯一新增的要求是：这个矩阵块的尺寸必须匹配。", "In ordinary elimination, you can subtract a scalar multiple of one row from another. In block elimination, multiply the first block row on the left by a matrix of compatible size, then subtract the result from the second block row."),
      display("R_2\\leftarrow R_2-CR_1"),
      [metaRow(tr("操作合法性", "When the operation is defined"), tr(`${inline("CR_1")} 必须和 ${inline("R_2")} 有相同的行列结构，才能相减。`, `For subtraction to be defined, ${inline("CR_1")} and ${inline("R_2")} must have the same dimensions.`)), metaRow(tr(`怎样构造 ${inline("P")}`, `Construction of ${inline("P")}`), tr("对分块单位矩阵执行同一个块行操作。", "Apply the same block row operation to the block identity matrix.")), metaRow(tr("为什么还是左乘", "Why multiply on the left?"), tr("左侧矩阵的块行组合右侧矩阵的块行，所以改变的是块行。", "The block rows of the left factor provide the coefficients for combining the block rows of the right factor."))].join(""),
      [definition(tr("块初等矩阵", "Elementary block matrix"), tr(`对 ${inline("\\begin{pmatrix}E&0\\\\0&E\\end{pmatrix}")} 做块行操作 ${inline("R_2\\leftarrow R_2-CR_1")}，得到 ${inline("\\begin{pmatrix}E&0\\\\-C&E\\end{pmatrix}")}。`, `Apply the block row operation ${inline("R_2\\leftarrow R_2-CR_1")} to ${inline("\\begin{pmatrix}E&0\\\\0&E\\end{pmatrix}")}. The resulting elementary block matrix is ${inline("\\begin{pmatrix}E&0\\\\-C&E\\end{pmatrix}")}.`)), definition(tr("消去左下块", "Eliminating the lower-left block"), tr(`当左下块恰好是 ${inline("C")} 时，左乘这个 ${inline("P")} 会把它变为 0；矩阵因此变成块上三角形式。`, `If the upper-left block is the identity and the lower-left block is ${inline("C")}, left multiplication by this ${inline("P")} makes the lower-left block zero. The result is block upper triangular.`)), definition(tr("应用逻辑", "Solving the simpler system"), tr("块上三角系统可以先解第一块，再代回第二块；这就是“块回代”。", "In general, solve a block upper triangular system from the last block upward by back-substitution. In this example, both off-diagonal blocks vanish, so the diagonal blocks can be solved independently."))].join(""),
      tr("与初等矩阵的关系", "Connection to elementary matrices"),
      tr(`初等矩阵中的数字倍数换成了矩阵 ${inline("C")}；同一操作先作用于分块单位矩阵，再通过左乘作用于原方程组。`, `The matrix ${inline("C")} replaces the scalar multiplier from an ordinary elementary operation. Apply the operation to the block identity first, then multiply the original system on the left by the resulting matrix.`),
    );
  }

  /*
   * §7 lab: the coupled system x = f, Cx + y = g with real 2×2 blocks.
   * The student picks the block X and left-multiplies by E = (I 0; X I):
   * the lower-left block becomes C + X and the right side g + Xf.
   * Only X = −C clears the coupling; then y = g − Cf can be read off.
   */
  const C7 = [[2, 1], [1, 1]]; // det C = 1, C⁻¹ = (1 −1; −1 2)
  const F7 = [1, -1];
  const G7 = [3, 2];
  const MULTIPLIERS = {
    negC: { label: "-C", X: [[-2, -1], [-1, -1]] },
    C: { label: "C", X: [[2, 1], [1, 1]] },
    negCinv: { label: "-C^{-1}", X: [[-1, 1], [1, -2]] },
    negI: { label: "-E", X: [[-1, 0], [0, -1]] },
  };
  const num = (v) => (v < 0 ? `−${-v}` : String(v));
  const add2 = (P, Q) => P.map((r, i) => r.map((v, j) => v + Q[i][j]));
  const apply2 = (P, v) => P.map((r) => r[0] * v[0] + r[1] * v[1]);
  const texM2 = (P) => `\\begin{pmatrix}${P.map((r) => r.join("&")).join("\\\\")}\\end{pmatrix}`;
  const texV2 = (v) => `\\begin{pmatrix}${v.join("\\\\")}\\end{pmatrix}`;

  // augmented [M | b] as 4 rows × 5 columns, with a class per cell role
  function augmented(lower, rhsLower) {
    const top = [[1, 0, 0, 0, F7[0]], [0, 1, 0, 0, F7[1]]];
    const bottom = [0, 1].map((i) => [lower[i][0], lower[i][1], i === 0 ? 1 : 0, i === 1 ? 1 : 0, rhsLower[i]]);
    return top.concat(bottom);
  }

  function augGrid(M, roles, was) {
    return `<table class="blk-grid bk7-grid"><tbody>${M.map((r, i) => `<tr class="${i === 1 ? "cut-below" : ""}">${r.map((v, j) => {
      const role = roles(i, j);
      const old = was?.[i]?.[j];
      const changed = old !== undefined && old !== v;
      const cls = [j === 1 ? "cut-right" : "", j === 3 ? "bk7-bar" : "", role, changed ? "is-new" : ""].filter(Boolean).join(" ");
      // the old value stays readable in (M | b) right beside; a changed cell is only tinted
      return `<td class="${cls}"><b>${num(v)}</b></td>`;
    }).join("")}</tr>`).join("")}</tbody></table>`;
  }

  function eGrid(X) {
    const E = [[1, 0, 0, 0], [0, 1, 0, 0], [X ? X[0][0] : "?", X ? X[0][1] : "?", 1, 0], [X ? X[1][0] : "?", X ? X[1][1] : "?", 0, 1]];
    return `<table class="blk-grid bk7-grid"><tbody>${E.map((r, i) => `<tr class="${i === 1 ? "cut-below" : ""}">${r.map((v, j) => `<td class="${[j === 1 ? "cut-right" : "", i > 1 && j < 2 ? "bk7-x" : ""].filter(Boolean).join(" ")}"><b>${typeof v === "number" ? num(v) : v}</b></td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }

  function renderSection7Interactive(section) {
    if (!section) return;
    const state = { pick: null, applied: null };
    section.innerHTML = `<h2>${tr("交互实验", "Interactive Lab")}</h2>
      <section class="ch3l-lab bk7-lab">
        <header class="ch3l-head"><h3>${tr(`用一次块行变换消去 ${inline("C")}`, `Eliminate ${inline("C")} in One Block Row Operation`)}</h3><p>${tr(`方程组 ${inline("x=f")}，${inline("Cx+y=g")} 中 ${inline("x")}、${inline("y")} 各有两个分量。选一个 ${inline("2\\times2")} 块 ${inline("X")}，把第一块行左乘 ${inline("X")} 后加到第二块行，也就是左乘 ${inline("P=\\begin{pmatrix}E&0\\\\X&E\\end{pmatrix}")}。`, `Consider ${inline("x=f")} and ${inline("Cx+y=g")}, where ${inline("x")} and ${inline("y")} each have two components. Choose a ${inline("2\\times2")} block ${inline("X")}. Multiply the first block row on the left by ${inline("X")} and add it to the second. This is left multiplication by ${inline("P=\\begin{pmatrix}E&0\\\\X&E\\end{pmatrix}")}.`)}</p></header>
        <div data-bk7-gate></div>
        <div class="blk-stage bk7-stage" data-bk7-stage></div>
        <div class="bk7-tools"><b class="bk7-tools-label">${tr(`选 ${inline("X")}`, `Choose ${inline("X")}`)}</b><div class="ch3l-toolbar">${Object.entries(MULTIPLIERS).map(([k, m]) => `<button type="button" class="ch3l-chip" data-x="${k}">${inline(m.label)}</button>`).join("")}</div></div>
        <div class="ch3l-actions bk7-actions"><button type="button" class="ch3l-btn is-primary" data-bk7-apply>${tr(`左乘 ${inline("P")}`, `Multiply by ${inline("P")} on the left`)}</button><button type="button" class="ch3l-btn" data-bk7-reset>${tr("重来", "Reset")}</button></div>
        <figure class="bk7-couple" data-bk7-couple aria-label="${tr("x 对 y 的耦合", "Coupling between the x and y equations")}"></figure>
        <div class="ch3l-card bk7-readout" data-bk7-readout></div>
      </section>`;
    const stage = section.querySelector("[data-bk7-stage]");
    const readout = section.querySelector("[data-bk7-readout]");
    const lab = section.querySelector(".bk7-lab");
    const startAug = augmented(C7, G7);
    const roles = (lowerZero) => (i, j) => {
      if (j === 4) return i < 2 ? "bk7-f" : lowerZero === undefined ? "bk7-g" : "bk7-res";
      if (i > 1 && j < 2) return lowerZero ? "bk7-zero" : "bk7-c";
      return "";
    };

    /*
     * Coupling diagram: x → y through the lower-left block. The arrow's weight follows
     * ‖C+X‖ / ‖C‖ (Frobenius); it fades out at C+X=0 and turns red and thicker when the
     * coupling grows (X = C gives 2C).
     */
    const couple = section.querySelector("[data-bk7-couple]");
    const norm = (P) => Math.hypot(...P.flat());
    function paintCouple(lower, label) {
      const k = norm(lower) / norm(C7);
      const zero = k === 0;
      const grow = k > 1 + 1e-9;
      const width = zero ? 1.2 : 1.6 + 2.4 * Math.min(k, 2);
      const tone = zero ? "is-zero" : grow ? "is-grow" : "";
      const head = zero ? "" : `<path class="bk7-link-head ${tone}" d="M246 44 l-${8 + width} -${4 + width / 2} v${8 + width} z"></path>`;
      couple.innerHTML = `<svg viewBox="0 0 320 96" role="img" aria-label="${zero ? tr("x 不再影响 y", "The second equation no longer contains x") : tr("x 通过左下块影响 y", "The lower-left block carries x into the second equation")}">
        <circle class="bk7-node is-x" cx="46" cy="44" r="20"></circle><text class="bk7-node-name" x="46" y="49" text-anchor="middle">x</text>
        <circle class="bk7-node is-y" cx="274" cy="44" r="20"></circle><text class="bk7-node-name" x="274" y="49" text-anchor="middle">y</text>
        <text class="bk7-node-note" x="46" y="86" text-anchor="middle">x = f</text>
        <text class="bk7-node-note" x="274" y="86" text-anchor="middle">${zero ? "y = g − Cf" : tr("y 还含 x", "Contains x")}</text>
        <line class="bk7-link ${tone}" x1="72" y1="44" x2="${zero ? 246 : 238}" y2="44" style="stroke-width:${width};opacity:${zero ? 0.3 : Math.min(1, 0.35 + 0.65 * k)}" ${zero ? 'stroke-dasharray="4 4"' : ""}></line>
        ${head}
        <text class="bk7-link-label ${tone}" x="160" y="30" text-anchor="middle">${label}</text>
      </svg>`;
    }

    function paint() {
      const m = state.pick ? MULTIPLIERS[state.pick] : null;
      section.querySelectorAll("[data-x]").forEach((b) => b.classList.toggle("is-active", b.dataset.x === state.pick));
      const before = `<div class="blk-mat"><span>${inline("(M\\mid b)")}</span>${augGrid(startAug, roles(undefined))}</div>`;
      if (!state.applied) {
        stage.innerHTML = `<div class="blk-mat"><span>${inline(m ? `P,\\ X=${m.label}` : "P")}</span>${eGrid(m ? m.X : null)}</div><b class="blk-op">×</b>${before}`;
        readout.innerHTML = `<div class="bk7-head"><b>${tr("左下块", "Lower-left block")}</b><strong>${inline("C")}</strong></div><p>${tr(`第二个方程 ${inline("Cx+y=g")} 同时含有 ${inline("x")} 和 ${inline("y")}，两组未知量耦合在一起。选好 ${inline("X")} 后按“左乘 ${inline("P")}”。`, `The second equation ${inline("Cx+y=g")} contains both ${inline("x")} and ${inline("y")}. Choose ${inline("X")}, then multiply on the left by ${inline("P")}.`)}</p>`;
        paintCouple(C7, "C");
        return;
      }
      const a = MULTIPLIERS[state.applied];
      const lower = add2(C7, a.X);
      const rhs = G7.map((v, i) => v + apply2(a.X, F7)[i]);
      const zero = lower.every((r) => r.every((v) => v === 0));
      const after = augmented(lower, rhs);
      paintCouple(lower, zero ? "C+X = 0" : state.applied === "C" ? "C+X = 2C" : "C+X ≠ 0");
      stage.innerHTML = `<div class="blk-mat"><span>${inline(`P,\\ X=${a.label}`)}</span>${eGrid(a.X)}</div><b class="blk-op">×</b>${before}<b class="blk-op">=</b><div class="blk-mat"><span>${inline("P(M\\mid b)")}</span>${augGrid(after, roles(zero), startAug)}</div>`;
      readout.innerHTML = zero
        ? `<div class="bk7-head"><b>${tr("左下块", "Lower-left block")}</b><strong class="ch3l-ok">${inline("C+X=0")}</strong></div><p>${tr(`第二块方程不再含 ${inline("x")}，两组未知量分开了：`, `The second equation no longer contains ${inline("x")}. The system is now decoupled:`)}</p><div class="blk-math">${display(`x=f=${texV2(F7)},\\qquad y=g-Cf=${texV2(rhs)}`)}</div>`
        : `<div class="bk7-head"><b>${tr("左下块", "Lower-left block")}</b><strong class="ch3l-bad">${inline(`C+X=${texM2(lower)}`)}</strong></div><p>${tr(`左下块没有变成 0，第二块方程仍含 ${inline("x")}：${inline(`${texM2(lower)}x+y=${texV2(rhs)}`)}。换一个 ${inline("X")} 再试。`, `The lower-left block is still nonzero, so the second equation still contains ${inline("x")}: ${inline(`${texM2(lower)}x+y=${texV2(rhs)}`)}. Try another choice of ${inline("X")}.`)}</p>`;
    }

    const gate = window.LAPredictGate?.mount(section.querySelector("[data-bk7-gate]"), {
      root: lab,
      manual: true,
      key: "visuals/ch4/block-presentation.js#s7",
      question: tr(`要让左下块 ${inline("C")} 变成 0，第二块行应加上第一块行左乘哪个块 ${inline("X")}？`, `Which block ${inline("X")} should multiply the first block row before it is added to the second, to make the lower-left block ${inline("C")} zero?`),
      options: [
        [inline("X=-C"), true, ""],
        [inline("X=C"), false, tr("左下块变成 C+C=2C，耦合反而加倍。", "The lower-left block becomes C + C = 2C, which doubles the coupling.")],
        [inline("X=-C^{-1}"), false, tr(`左下块变成 ${inline("C-C^{-1}")}，一般不为 0。`, `The lower-left block becomes ${inline("C-C^{-1}")}. It is not generally zero.`)],
        [inline("X=-E"), false, tr(`左下块变成 ${inline("C-E")}，只有 C=E 时才为 0。`, `The lower-left block becomes ${inline("C-E")}. This vanishes only if C equals E.`)],
      ],
      right: tr(`✓ 左下块变成 ${inline("C-C=0")}，右端变成 ${inline("g-Cf")}。普通消元里的倍数，在这里换成了矩阵块 ${inline("-C")}，乘在第一块行的左边。`, `✓ The lower-left block becomes ${inline("C-C=0")}, and the lower right-hand-side block becomes ${inline("g-Cf")}. The matrix block ${inline("-C")} takes the place of a scalar multiplier and acts on the left of the first block row.`),
    });

    section.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", () => {
      state.pick = b.dataset.x;
      state.applied = null;
      paint();
    }));
    section.querySelector("[data-bk7-apply]").addEventListener("click", () => {
      if (!state.pick) return;
      state.applied = state.pick;
      paint();
      gate?.acted();
    });
    section.querySelector("[data-bk7-reset]").addEventListener("click", () => {
      state.applied = null;
      paint();
    });
    paint();
  }

  defineLessonRenderer("ch4", "block-elementary-applications", { formal: renderSection7Formal, interactive: renderSection7Interactive });
})();
