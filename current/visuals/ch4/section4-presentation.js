(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  const inline = (source) => (window.texInline ? window.texInline(source) : `<code>${source}</code>`);
  const IDENTITY = [1, 0, 0, 1];
  const EPSILON = 1e-9;
  const SQUARE = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  // Diagonal of the unit square: tip sits on a clear geometric vertex
  // so students can verify arrow alignment by eye.
  const SAMPLE_VECTOR = [1, 1];

  // two-step preset: shear S first, then rotation R, so A = RS
  const SHEAR_S = [1, 1, 0, 1];
  const ROTATE_R = [0, -1, 1, 0];
  // x₁ ≠ x₂ on the line x + ker A for the rank-1 preset (ker A = span{(1, −1)})
  const KERNEL_INPUTS = [[0, 2], [3, -1]];

  const PRESETS = [
    {
      key: "shearRotate",
      label: tr("先剪切再旋转", "Shear, then rotate"),
      factors: [SHEAR_S, ROTATE_R],
      factorNames: ["S", "R"],
      matrix: [0, -1, 1, 1],
      description: tr(`先剪切 ${inline("S")}，再旋转 90°（${inline("R")}）：${inline("A=RS")}。两步都可逆，${inline("A")} 也可逆。`, `Apply the shear ${inline("S")}, then the 90° rotation ${inline("R")}: ${inline("A=RS")}. Both steps are invertible, so ${inline("A")} is invertible.`),
    },
    {
      key: "shear",
      label: tr("剪切", "Shear"),
      matrix: [1, 0.5, 0, 1],
      description: tr("网格被剪斜，但两个基方向仍然独立，完整的二维信息被保留下来。", "The shear skews the grid but keeps the two basis directions independent. No information is lost."),
    },
    {
      key: "rotation",
      label: tr("旋转 90°", "Rotate 90°"),
      matrix: [0, -1, 1, 0],
      description: tr("平面只改变方向，没有被压扁；逆变换是反向旋转 90°。", "The plane turns without collapsing. Rotate 90° in the opposite direction to undo it."),
    },
    {
      key: "scale",
      label: tr("非零伸缩", "Scale both axes"),
      matrix: [2, 0, 0, 0.5],
      description: tr("横向拉长、纵向压缩，但两个方向都没有消失，变换仍然可逆。", "The horizontal axis stretches and the vertical axis shrinks. Both directions survive, so the transformation is invertible."),
    },
    {
      key: "collapse",
      label: tr("压到直线", "Collapse to a line"),
      matrix: [1, 1, 0, 0],
      description: tr("二维平面被压到一条直线，不同输入可能得到同一个输出，信息无法恢复。", "The plane collapses onto a line. Distinct inputs can give the same output, so the output does not determine the input."),
    },
  ];

  const PRESET_MAP = Object.fromEntries(PRESETS.map((preset) => [preset.key, preset]));

  function normalizeConcepts(section) {
    return (section?.concepts || []).map((concept) =>
      Array.isArray(concept) ? { label: concept[0], text: concept[1] } : concept,
    );
  }

  function renderSection4Formal(formal, section) {
    if (!formal) return;
    const concepts = normalizeConcepts(section);
    formal.innerHTML = `
      <div class="section4-formal-head">
        <div>
          <span>${tr("从几何动作回到代数定义", "From Geometry to Algebra")}</span>
          <h2>${tr("定理概念", "Definitions and Criteria")}</h2>
        </div>
        <p>${tr("先抓住“做完能够原路返回”，再整理可逆的判定与计算。", "Start with what it means to undo a transformation, then see when an inverse exists and how to find it.")}</p>
      </div>
      <div class="section4-formal">
        <div class="definition-stack">
          ${concepts
            .map(
              (concept, index) => `
                <article class="definition-row${index === 0 ? " is-anchor" : ""}">
                  <span class="definition-index">${String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>${concept.label}</strong>
                    <p>${concept.text}</p>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function determinant(matrix) {
    return matrix[0] * matrix[3] - matrix[1] * matrix[2];
  }

  // the verdict "invertible or not" is exact; EPSILON only guards drawing
  function matrixRank(matrix) {
    const X = window.LAExact;
    return X.rankOf(X.matFromNumbers([[matrix[0], matrix[1]], [matrix[2], matrix[3]]]));
  }

  function inverse(matrix) {
    const det = determinant(matrix);
    if (Math.abs(det) < EPSILON) return null;
    return [matrix[3] / det, -matrix[1] / det, -matrix[2] / det, matrix[0] / det];
  }

  function multiply(left, right) {
    return [
      left[0] * right[0] + left[1] * right[2],
      left[0] * right[1] + left[1] * right[3],
      left[2] * right[0] + left[3] * right[2],
      left[2] * right[1] + left[3] * right[3],
    ];
  }

  function interpolate(from, to, amount) {
    return from.map((value, index) => value + (to[index] - value) * amount);
  }

  // factors F₀, F₁, … applied in order on the way out; undone from the last one on the way back
  function factorMatrix(factors, journey) {
    const n = factors.length;
    const steps = journey <= 1 ? factors : [...factors].reverse().map(inverse);
    const local = (journey <= 1 ? journey : journey - 1) * n;
    const k = Math.min(n - 1, Math.floor(local + 1e-9));
    let matrix = journey <= 1 ? IDENTITY : factors.reduce((acc, f) => multiply(f, acc), IDENTITY);
    for (let i = 0; i < k; i += 1) matrix = multiply(steps[i], matrix);
    return multiply(interpolate(IDENTITY, steps[k], Math.min(1, local - k)), matrix);
  }

  function effectiveMatrix(matrix, journey, factors) {
    if (factors) return factorMatrix(factors, journey);
    if (journey <= 1) return interpolate(IDENTITY, matrix, journey);
    const matrixInverse = inverse(matrix);
    if (!matrixInverse) return matrix;
    const undoProgress = journey - 1;
    const inverseInMotion = interpolate(IDENTITY, matrixInverse, undoProgress);
    return multiply(inverseInMotion, matrix);
  }

  function apply(matrix, point) {
    return [matrix[0] * point[0] + matrix[1] * point[1], matrix[2] * point[0] + matrix[3] * point[1]];
  }

  function cleanNumber(value) {
    if (Math.abs(value) < 0.005) return "0";
    const rounded = Math.round(value * 100) / 100;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  }

  // exact value as LaTeX: integers, or a fraction with a small denominator
  function fracLatex(value) {
    if (Math.abs(value) < 1e-9) return "0";
    for (let d = 1; d <= 12; d += 1) {
      const n = Math.round(value * d);
      if (Math.abs(value * d - n) < 1e-9) {
        if (d === 1) return String(n);
        return `${n < 0 ? "-" : ""}\\tfrac{${Math.abs(n)}}{${d}}`;
      }
    }
    return cleanNumber(value);
  }

  function matrixLatex(matrix) {
    return `\\begin{bmatrix}${fracLatex(matrix[0])}&${fracLatex(matrix[1])}\\\\${fracLatex(matrix[2])}&${fracLatex(matrix[3])}\\end{bmatrix}`;
  }

  function svgPoint(matrix, point, width = 420, height = 320, scale = 60) {
    const transformed = apply(matrix, point);
    return [width / 2 + transformed[0] * scale, height / 2 - transformed[1] * scale];
  }

  function lineMarkup(matrix, from, to, className) {
    const [x1, y1] = svgPoint(matrix, from);
    const [x2, y2] = svgPoint(matrix, to);
    return `<line class="${className}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
  }

  function gridMarkup(matrix, className) {
    const lines = [];
    for (let value = -4; value <= 4; value += 1) {
      lines.push(lineMarkup(matrix, [value, -4], [value, 4], value === 0 ? `${className} is-axis` : className));
      lines.push(lineMarkup(matrix, [-4, value], [4, value], value === 0 ? `${className} is-axis` : className));
    }
    return lines.join("");
  }

  function polygonPoints(matrix, points) {
    return points.map((point) => svgPoint(matrix, point).join(",")).join(" ");
  }

  function presetButtonMarkup(preset, first) {
    const isInvertible = matrixRank(preset.matrix) === 2;
    return `
      <button
        type="button"
        class="inverse-preset${first ? " is-active" : ""}${isInvertible ? "" : " is-singular"}"
        data-inverse-preset="${preset.key}"
        aria-pressed="${first ? "true" : "false"}"
      >
        <span class="inverse-preset-copy">
          <small><i aria-hidden="true"></i>${isInvertible ? tr("可逆", "Invertible") : tr("降秩", "Rank deficient")}</small>
          <strong>${preset.label}</strong>
        </span>
        <span class="inverse-preset-matrix">${inline(matrixLatex(preset.matrix))}</span>
      </button>
    `;
  }

  function renderSection4Interactive(interactive, section) {
    if (!interactive) return;
    const defaultPreset = PRESETS[0];

    interactive.innerHTML = `
      <h2>${tr("交互实验", "Interactive Lab")}</h2>
      <div class="inverse-transform-lab" data-inverse-transform-lab>
        <header class="inverse-lab-head">
          <div>
            <span class="inverse-lab-kicker">${tr("线性变换工作台", "Transformation Explorer")}</span>
            <h3>${tr(`${inline("A")} 改变平面，${inline("A^{-1}")} 把它还原`, `${inline("A")} transforms the plane; ${inline("A^{-1}")} restores it`)}</h3>
            <p>${section?.interactive?.task || tr(`选择一个矩阵 ${inline("A")}，观察基向量与网格如何变化；若两个方向都被保留，再应用逆矩阵回到单位变换。`, `Choose a matrix ${inline("A")} and watch what happens to the basis vectors and the grid. If the two directions remain independent, apply the inverse to recover the original grid.`)}</p>
          </div>
          <div class="inverse-core-rule" aria-label="${tr("二维矩阵可逆判据", "Invertibility test for a 2-by-2 matrix")}">
            <span>${tr("二维可逆判据", "Invertibility in 2D")}</span>
            <strong>${inline(tr("\\operatorname{rank}(A)=2\\iff A^{-1}\\text{ 存在}", "\\operatorname{rank}(A)=2\\iff A^{-1}\\text{ exists}"))}</strong>
          </div>
        </header>

        <div data-inverse-gate></div>

        <section class="inverse-preset-section" aria-label="${tr("选择线性变换", "Choose a linear transformation")}">
          <div class="inverse-compact-heading">
            <strong>${tr(`矩阵 ${inline("A")}`, `Matrix ${inline("A")}`)}</strong>
            <small>${tr("选择一个变换", "Select a transformation")}</small>
          </div>
          <div class="inverse-preset-grid">
            ${PRESETS.map((preset, index) => presetButtonMarkup(preset, index === 0)).join("")}
          </div>
        </section>

        <div class="inverse-workbench">
          <figure class="inverse-plane-card">
            <div class="inverse-plane-toolbar">
              <div>
                <span data-inverse-stage-label>${tr("单位变换", "Identity transformation")}</span>
                <strong data-inverse-stage-title>${tr("平面保持原样", "The plane is unchanged")}</strong>
              </div>
              <div class="inverse-plane-legend" aria-label="${tr("图例", "Legend")}">
                <span><i class="is-reference"></i>${tr("原网格", "Original grid")}</span>
                <span><i class="is-current"></i>${tr("当前网格", "Current grid")}</span>
              </div>
            </div>
            <div class="inverse-plane-wrap">
              <svg class="inverse-plane" viewBox="0 0 420 320" role="img" aria-label="${tr("矩阵 A 与逆矩阵作用在二维网格上的连续变化", "Animation of a 2D grid under A and its inverse")}">
                <g class="inverse-reference-grid">${gridMarkup(IDENTITY, "inverse-reference-line")}</g>
                <polygon class="inverse-reference-square" points="${polygonPoints(IDENTITY, SQUARE)}"></polygon>
                <g data-inverse-grid></g>
                <polygon class="inverse-current-square" data-inverse-square></polygon>
                <g data-inverse-kernel></g>
                <line class="inverse-basis is-x" data-inverse-basis-x />
                <line class="inverse-basis is-y" data-inverse-basis-y />
                <line class="inverse-sample-vector" data-inverse-vector />
                <circle class="inverse-origin-dot" data-inverse-origin r="4"></circle>
                <polygon class="inverse-arrowhead is-x" data-inverse-basis-x-head></polygon>
                <polygon class="inverse-arrowhead is-y" data-inverse-basis-y-head></polygon>
                <polygon class="inverse-arrowhead is-vector" data-inverse-vector-head></polygon>
                <text class="inverse-basis-label is-x" data-inverse-basis-x-label></text>
                <text class="inverse-basis-label is-y" data-inverse-basis-y-label></text>
                <text class="inverse-vector-label" data-inverse-vector-label></text>
              </svg>
            </div>
            <figcaption data-inverse-caption>${tr(`起点：单位正方形的两条邻边正是 ${inline("e_1")} 与 ${inline("e_2")}。`, `Start: ${inline("e_1")} and ${inline("e_2")} form two adjacent sides of the unit square.`)}</figcaption>
          </figure>

          <aside class="inverse-control-panel" aria-live="polite">
            <section class="inverse-stage-control" data-inverse-stage-control>
              <div class="inverse-control-heading">
                <div>
                  <span>${tr("变换路径", "Transformation path")}</span>
                  <strong>${tr("三个阶段", "Three stages")}</strong>
                </div>
                <div class="inverse-composition">
                  <span>${tr("当前复合", "Current composition")}</span>
                  <strong data-inverse-composition>${inline("E")}</strong>
                </div>
              </div>

              <ol class="inverse-journey" aria-label="${tr("逆变换的三个阶段", "Three stages of the transformation and its inverse")}">
                <li class="is-current" data-inverse-step="0">
                  <button type="button" data-inverse-jump="0">
                    <span>01</span><small>${tr("起点", "Start")}</small><strong>${inline("E")}</strong>
                  </button>
                </li>
                <li data-inverse-step="1">
                  <button type="button" data-inverse-jump="1">
                    <span>02</span><small>${tr(`应用 ${inline("A")}`, `Apply ${inline("A")}`)}</small><strong>${inline("A")}</strong>
                  </button>
                </li>
                <li data-inverse-step="2">
                  <button type="button" data-inverse-jump="2">
                    <span>03</span><small>${tr(`应用 ${inline("A^{-1}")}`, `Apply ${inline("A^{-1}")}`)}</small><strong>${inline("A^{-1}A=E")}</strong>
                  </button>
                </li>
              </ol>

              <div class="inverse-range-shell">
                <input
                  id="inverse-journey-progress"
                  data-inverse-progress
                  type="range"
                  min="0"
                  max="2"
                  step="0.01"
                  value="0"
                  aria-label="${tr("在单位变换、应用 A、应用 A 逆三个阶段之间拖动", "Scrub between the identity, applying A, and applying the inverse of A")}"
                />
                <div class="inverse-range-marks" aria-hidden="true"><i></i><i></i><i></i></div>
              </div>

              <p class="inverse-equation" data-inverse-equation>${inline("Ex=x")}</p>
              <div class="inverse-control-row">
                <button class="button primary is-primary" type="button" data-inverse-next><span>${tr(`应用 ${inline("A")}`, `Apply ${inline("A")}`)}</span></button>
                <button class="button ghost" type="button" data-inverse-reset>${tr("回到起点", "Back to Start")}</button>
              </div>
            </section>

            <section class="inverse-state-summary" data-inverse-verdict>
              <div class="inverse-decision-heading">
                <div>
                  <span data-inverse-verdict-kicker>${tr("二维保留", "Both dimensions remain")}</span>
                  <strong data-inverse-verdict-title>${tr(`${inline("A")} 可逆`, `${inline("A")} is invertible`)}</strong>
                </div>
                <div class="inverse-conclusion" data-inverse-conclusion>
                  <small data-inverse-conclusion-label>${tr("两侧逆", "Two-sided inverse")}</small>
                  <strong data-inverse-conclusion-formula>${inline("A^{-1}A=E")} · ${inline("AA^{-1}=E")}</strong>
                </div>
              </div>

              <dl class="inverse-facts">
                <div class="is-matrix"><dt>${tr(`矩阵 ${inline("A")}`, `Matrix ${inline("A")}`)}</dt><dd data-inverse-matrix>${inline(matrixLatex(defaultPreset.matrix))}</dd></div>
                <div><dt>${inline("\\operatorname{rank}(A)")}</dt><dd data-inverse-rank>2</dd></div>
                <div><dt>${inline("\\det(A)")}</dt><dd data-inverse-det>1</dd></div>
                <div><dt>${tr("空间", "Dimensions")}</dt><dd data-inverse-dimension>${inline("2\\to2")}</dd></div>
              </dl>
              <p class="inverse-explanation" data-inverse-explanation>${defaultPreset.description}</p>
            </section>
          </aside>
        </div>
      </div>
    `;

    const lab = interactive.querySelector("[data-inverse-transform-lab]");
    if (!lab) return;

    const elements = {
      grid: lab.querySelector("[data-inverse-grid]"),
      square: lab.querySelector("[data-inverse-square]"),
      basisX: lab.querySelector("[data-inverse-basis-x]"),
      basisY: lab.querySelector("[data-inverse-basis-y]"),
      basisXLabel: lab.querySelector("[data-inverse-basis-x-label]"),
      basisYLabel: lab.querySelector("[data-inverse-basis-y-label]"),
      vector: lab.querySelector("[data-inverse-vector]"),
      vectorLabel: lab.querySelector("[data-inverse-vector-label]"),
      basisXHead: lab.querySelector("[data-inverse-basis-x-head]"),
      basisYHead: lab.querySelector("[data-inverse-basis-y-head]"),
      vectorHead: lab.querySelector("[data-inverse-vector-head]"),
      originDot: lab.querySelector("[data-inverse-origin]"),
      stageLabel: lab.querySelector("[data-inverse-stage-label]"),
      stageTitle: lab.querySelector("[data-inverse-stage-title]"),
      caption: lab.querySelector("[data-inverse-caption]"),
      composition: lab.querySelector("[data-inverse-composition]"),
      equation: lab.querySelector("[data-inverse-equation]"),
      matrix: lab.querySelector("[data-inverse-matrix]"),
      rank: lab.querySelector("[data-inverse-rank]"),
      determinant: lab.querySelector("[data-inverse-det]"),
      dimension: lab.querySelector("[data-inverse-dimension]"),
      verdict: lab.querySelector("[data-inverse-verdict]"),
      verdictKicker: lab.querySelector("[data-inverse-verdict-kicker]"),
      verdictTitle: lab.querySelector("[data-inverse-verdict-title]"),
      explanation: lab.querySelector("[data-inverse-explanation]"),
      progress: lab.querySelector("[data-inverse-progress]"),
      next: lab.querySelector("[data-inverse-next]"),
      reset: lab.querySelector("[data-inverse-reset]"),
      controlRow: lab.querySelector(".inverse-control-row"),
      conclusion: lab.querySelector("[data-inverse-conclusion]"),
      conclusionLabel: lab.querySelector("[data-inverse-conclusion-label]"),
      conclusionFormula: lab.querySelector("[data-inverse-conclusion-formula]"),
      stageControl: lab.querySelector("[data-inverse-stage-control]"),
      kernel: lab.querySelector("[data-inverse-kernel]"),
      steps: [...lab.querySelectorAll("[data-inverse-step]")],
      jumpButtons: [...lab.querySelectorAll("[data-inverse-jump]")],
    };

    let presetKey = defaultPreset.key;
    let animationFrame = 0;
    let pauseTimer = 0;

    const gate = window.LAPredictGate?.mount(lab.querySelector("[data-inverse-gate]"), {
      root: lab,
      manual: true,
      key: "visuals/ch4/section4-presentation.js#order",
      question: tr(`${inline("A")} 先剪切（${inline("S")}），再旋转 90°（${inline("R")}），即 ${inline("A=RS")}。要把平面还原，应该先撤销哪一步？`, `The matrix ${inline("A")} applies a shear (${inline("S")}), then a 90° rotation (${inline("R")}), so ${inline("A=RS")}. Which step should you undo first to restore the plane?`),
      options: [
        [tr(`先撤销旋转（${inline("R^{-1}")}），再撤销剪切（${inline("S^{-1}")}）`, `Undo the rotation (${inline("R^{-1}")}), then the shear (${inline("S^{-1}")})`), true, ""],
        [tr(`先撤销剪切（${inline("S^{-1}")}），再撤销旋转（${inline("R^{-1}")}）`, `Undo the shear (${inline("S^{-1}")}), then the rotation (${inline("R^{-1}")})`), false, tr("旋转是最后做的，网格此时已经转过；必须先把它转回来，剪切才能被撤销。", "The rotation happened last. Rotate the grid back before undoing the shear.")],
        [tr("顺序无所谓，结果一样", "The order makes no difference"), false, tr("R⁻¹S⁻¹ 与 S⁻¹R⁻¹ 是两个不同的矩阵，只有后者把网格送回原位。", "R⁻¹S⁻¹ and S⁻¹R⁻¹ are different here. Only S⁻¹R⁻¹ restores the grid.")],
        [tr(`${inline("A")} 由两步合成，没有逆矩阵`, `The two-step composition ${inline("A")} has no inverse`), false, tr("剪切和旋转都可逆，合起来仍可逆，det A=1。", "The shear and the rotation are both invertible, so their product is invertible as well. Its determinant is 1.")],
      ],
      right: tr(`✓ 后做的先撤销：${inline("A^{-1}=(RS)^{-1}=S^{-1}R^{-1}")}，作用到 ${inline("Ax")} 上时先遇到 ${inline("R^{-1}")}。`, `✓ Undo the last step first: ${inline("A^{-1}=(RS)^{-1}=S^{-1}R^{-1}")}. When this acts on ${inline("Ax")}, ${inline("R^{-1}")} acts first.`),
      onPick: () => render(),
    });

    function stopAnimation() {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      if (pauseTimer) clearTimeout(pauseTimer);
      pauseTimer = 0;
    }

    // a two-step preset stops briefly after each factor, so each step can be seen
    function animateJourney(target, duration) {
      stopAnimation();
      const preset = PRESET_MAP[presetKey];
      const start = Number(elements.progress.value);
      const n = preset.factors?.length || 1;
      const stops = [];
      if (n > 1 && target > start) {
        for (let k = 1; k < n * 2; k += 1) {
          const v = k / n;
          if (v > start + 0.02 && v < target - 0.02) stops.push(v);
        }
      }
      stops.push(target);
      const each = n > 1 ? Math.max(480, duration / stops.length + 160) : duration;
      const run = (i) => animateTo(stops[i], each, () => {
        if (i + 1 >= stops.length) return;
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        pauseTimer = setTimeout(() => { pauseTimer = 0; run(i + 1); }, reduced ? 0 : 420);
      });
      run(0);
    }

    function animateTo(target, duration = 900, done) {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      const startValue = Number(elements.progress.value);
      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const actualDuration = reducedMotion ? 0 : duration;
      const start = performance.now();

      function tick(now) {
        if (!lab.isConnected) {
          stopAnimation();
          return;
        }
        const amount = actualDuration === 0 ? 1 : Math.min(1, (now - start) / actualDuration);
        const eased = 1 - Math.pow(1 - amount, 3);
        elements.progress.value = String(startValue + (target - startValue) * eased);
        render();
        if (amount < 1) animationFrame = requestAnimationFrame(tick);
        else {
          animationFrame = 0;
          render();
          done?.();
        }
      }

      animationFrame = requestAnimationFrame(tick);
    }

    function setLine(line, from, to) {
      line.setAttribute("x1", from[0]);
      line.setAttribute("y1", from[1]);
      line.setAttribute("x2", to[0]);
      line.setAttribute("y2", to[1]);
    }

    function setDot(dot, point) {
      if (!dot) return;
      dot.setAttribute("cx", point[0]);
      dot.setAttribute("cy", point[1]);
    }

    /**
     * Draw a slender filled arrowhead whose apex is exactly `to`.
     * Shaft stops inside the triangle so the sharp tip is the true endpoint.
     */
    function setArrow(line, head, from, to, length = 14, halfWidth = 4) {
      const dx = to[0] - from[0];
      const dy = to[1] - from[1];
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const px = -uy;
      const py = ux;
      // Keep a usable head even for very short collapsed vectors.
      const headLen = Math.min(length, Math.max(8, dist * 0.28));
      const headHalf = Math.min(halfWidth, headLen * 0.32);
      const base = [to[0] - ux * headLen, to[1] - uy * headLen];
      const left = [base[0] + px * headHalf, base[1] + py * headHalf];
      const right = [base[0] - px * headHalf, base[1] - py * headHalf];
      // Shaft ends inside the triangle body (not past the apex).
      const shaftEnd = [to[0] - ux * (headLen * 0.62), to[1] - uy * (headLen * 0.62)];
      setLine(line, from, shaftEnd);
      // Apex first — this pixel IS the mathematical endpoint.
      head.setAttribute("points", `${to[0]},${to[1]} ${left[0]},${left[1]} ${right[0]},${right[1]}`);
    }

    function setLabel(label, point, text) {
      label.setAttribute("x", point[0] + 10);
      label.setAttribute("y", point[1] - 10);
      label.textContent = text;
    }

    function setVectorLabel(label, point, text) {
      // Offset past the sharp tip so the label never covers the apex.
      label.setAttribute("x", point[0] + 11);
      label.setAttribute("y", point[1] - 3);
      label.setAttribute("dominant-baseline", "middle");
      label.setAttribute("text-anchor", "start");
      label.textContent = text;
    }

    function render() {
      const preset = PRESET_MAP[presetKey];
      const rank = matrixRank(preset.matrix);
      const det = determinant(preset.matrix);
      const isSingular = rank < 2;
      const maxJourney = isSingular ? 1 : 2;
      let journey = Math.min(Number(elements.progress.value), maxJourney);
      elements.progress.value = String(journey);
      // the fill ends under the thumb's centre, which travels 9px inside each end of the track
      elements.stageControl.style.setProperty("--journey-progress", `calc(9px + (100% - 18px) * ${journey / 2})`);

      const currentMatrix = effectiveMatrix(preset.matrix, journey, preset.factors);
      renderKernel(isSingular, currentMatrix, journey);
      const origin = svgPoint(currentMatrix, [0, 0]);
      const basisX = svgPoint(currentMatrix, [1, 0]);
      const basisY = svgPoint(currentMatrix, [0, 1]);
      const vectorTip = svgPoint(currentMatrix, SAMPLE_VECTOR);
      const stage = journey < 0.02 ? 0 : journey < 1.98 ? 1 : 2;
      const atA = Math.abs(journey - 1) < 0.02;
      const atIdentity = journey < 0.02;
      const restored = journey > 1.98;
      const movingBack = journey > 1.02 && !restored;

      elements.grid.innerHTML = gridMarkup(currentMatrix, "inverse-current-line");
      elements.square.setAttribute("points", polygonPoints(currentMatrix, SQUARE));
      setArrow(elements.basisX, elements.basisXHead, origin, basisX, 15, 4.2);
      setArrow(elements.basisY, elements.basisYHead, origin, basisY, 15, 4.2);
      setArrow(elements.vector, elements.vectorHead, origin, vectorTip, 14, 3.8);
      setDot(elements.originDot, origin);
      // two-factor presets: name the vectors by the last finished product (I, S, A=RS, S, I);
      // the name changes only when the next step has arrived
      const factorNames = preset.factors ? preset.factorNames : null;
      const settled = factorNames ? Math.min(4, Math.floor(journey * 2 + 0.04)) : -1;
      const prefix = factorNames ? ["", factorNames[0], "A", factorNames[0], ""][settled] : stage === 1 ? "A" : "";
      setLabel(elements.basisXLabel, basisX, `${prefix}e₁`);
      setLabel(elements.basisYLabel, basisY, `${prefix}e₂`);
      setVectorLabel(elements.vectorLabel, vectorTip, stage === 2 ? "A⁻¹Ax = x" : `${prefix}x`);

      elements.matrix.innerHTML = inline(matrixLatex(preset.matrix));
      elements.rank.innerHTML = inline(String(rank));
      elements.determinant.innerHTML = inline(fracLatex(det));
      elements.dimension.innerHTML = isSingular ? inline("2\\to1") : inline("2\\to2");
      elements.explanation.innerHTML = preset.description;

      lab.classList.toggle("is-singular", isSingular);
      lab.classList.toggle("is-restored", restored);
      elements.verdict.classList.toggle("is-singular", isSingular);
      elements.verdictKicker.textContent = isSingular ? tr("降为一维", "Collapsed to one dimension") : tr("二维保留", "Both dimensions remain");
      elements.verdictTitle.innerHTML = isSingular ? tr(`${inline("A")} 不可逆`, `${inline("A")} is singular`) : tr(`${inline("A")} 可逆`, `${inline("A")} is invertible`);
      elements.conclusion.classList.toggle("is-unavailable", isSingular);
      elements.conclusionLabel.textContent = isSingular ? tr("逆矩阵", "Inverse matrix") : tr("两侧逆", "Two-sided inverse");
      elements.conclusionFormula.innerHTML = isSingular
        ? inline(tr("A^{-1}\\text{ 不存在}", "A^{-1}\\text{ does not exist}"))
        : `${inline("A^{-1}A=E")}<i aria-hidden="true">·</i>${inline("AA^{-1}=E")}`;

      elements.steps.forEach((stepElement, index) => {
        stepElement.classList.toggle("is-current", index === stage);
        stepElement.classList.toggle("is-complete", index < stage || (index === 1 && restored));
        stepElement.classList.toggle("is-unavailable", isSingular && index === 2);
        const jumpButton = stepElement.querySelector("[data-inverse-jump]");
        if (jumpButton) {
          jumpButton.disabled = isSingular && index === 2;
          if (index === stage) jumpButton.setAttribute("aria-current", "step");
          else jumpButton.removeAttribute("aria-current");
        }
      });

      const two = preset.factors ? preset.factorNames : null;
      if (two && !atIdentity) {
        const [S, R] = two;
        const half = Math.abs(journey - 0.5) < 0.02 || Math.abs(journey - 1.5) < 0.02;
        if (restored) {
          elements.stageLabel.textContent = tr("逆变换完成", "Inverse applied");
          elements.stageTitle.textContent = tr("网格回到原位", "The grid is restored");
          elements.caption.innerHTML = tr(`先用 ${inline(`${R}^{-1}`)} 转回来，再用 ${inline(`${S}^{-1}`)} 剪回去：后做的一步先撤销。`, `First undo the rotation with ${inline(`${R}^{-1}`)}, then undo the shear with ${inline(`${S}^{-1}`)}. The last step is undone first.`);
          elements.composition.innerHTML = inline(`${S}^{-1}${R}^{-1}${R}${S}=E`);
          elements.equation.innerHTML = inline(`(${R}${S})^{-1}=${S}^{-1}${R}^{-1}`);
        } else if (journey > 1.02) {
          const second = journey > 1.5 + 0.02;
          elements.stageLabel.innerHTML = half ? tr(`已撤销 ${inline(R)}`, `${inline(R)} undone`) : second ? tr(`正在撤销 ${inline(S)}`, `Undoing ${inline(S)}`) : tr(`正在撤销 ${inline(R)}`, `Undoing ${inline(R)}`);
          elements.stageTitle.innerHTML = half ? tr("只剩剪切", "Only the shear remains") : second ? tr(`应用 ${inline(`${S}^{-1}`)}`, `Apply ${inline(`${S}^{-1}`)}`) : tr(`应用 ${inline(`${R}^{-1}`)}`, `Apply ${inline(`${R}^{-1}`)}`);
          elements.caption.innerHTML = half || second ? tr(`${inline(`${R}^{-1}`)} 已把旋转转回，网格回到只剪切过的样子。`, `The inverse rotation ${inline(`${R}^{-1}`)} leaves just the sheared grid.`) : tr(`最后做的是旋转，先用 ${inline(`${R}^{-1}`)} 把它转回来。`, `The rotation came last. Undo it first with ${inline(`${R}^{-1}`)}.`);
          elements.composition.innerHTML = inline(half || second ? `${R}^{-1}${R}${S}=${S}` : `${R}^{-1}A`);
          elements.equation.innerHTML = inline(half || second ? `${S}^{-1}(${S}x)\\longrightarrow x` : `${R}^{-1}(Ax)\\longrightarrow ${S}x`);
        } else {
          const second = journey > 0.5 + 0.02;
          elements.stageLabel.innerHTML = atA ? tr(`应用 ${inline("A")} 完成`, `${inline("A")} applied`) : half ? tr(`已应用 ${inline(S)}`, `${inline(S)} applied`) : second ? tr(`正在应用 ${inline(R)}`, `Applying ${inline(R)}`) : tr(`正在应用 ${inline(S)}`, `Applying ${inline(S)}`);
          elements.stageTitle.textContent = atA ? tr("先剪切，再旋转", "Shear, then rotate") : half || !second ? tr("第一步：剪切", "Step 1: Shear") : tr("第二步：旋转 90°", "Step 2: Rotate 90°");
          elements.caption.innerHTML = atA ? tr(`${inline(`A=${R}${S}`)}：剪切后的网格又转了 90°。`, `${inline(`A=${R}${S}`)}: the sheared grid has turned by 90°.`) : half || !second ? tr("剪切把竖直方向推斜。", "The shear tilts the vertical direction.") : tr("剪切后的整张网格再旋转 90°。", "The entire sheared grid then turns 90°.");
          elements.composition.innerHTML = inline(atA ? `A=${R}${S}` : half || !second ? S : `${R}${S}`);
          elements.equation.innerHTML = inline(atA ? `x\\mapsto ${R}(${S}x)=Ax` : half || !second ? `x\\longrightarrow ${S}x` : `${S}x\\longrightarrow ${R}(${S}x)`);
        }
      } else if (atIdentity) {
        elements.stageLabel.textContent = tr("单位变换", "Identity transformation");
        elements.stageTitle.textContent = tr("平面保持原样", "The plane is unchanged");
        elements.caption.innerHTML = tr(`起点：${inline("e_1")}、${inline("e_2")} 的端点与单位正方形的两个相邻顶点完全重合。`, `At the start, the tips of ${inline("e_1")} and ${inline("e_2")} are the two vertices adjacent to the origin in the unit square.`);
        elements.composition.innerHTML = inline("E");
        elements.equation.innerHTML = inline("Ex=x");
      } else if (restored) {
        elements.stageLabel.textContent = tr("逆变换完成", "Inverse applied");
        elements.stageTitle.textContent = tr("网格回到原位", "The grid is restored");
        elements.caption.innerHTML = tr(`恢复：${inline("A^{-1}Ae_1=e_1")}、${inline("A^{-1}Ae_2=e_2")}，单位正方形与向量 ${inline("x")} 一起回到原位。`, `The basis vectors are restored: ${inline("A^{-1}Ae_1=e_1")} and ${inline("A^{-1}Ae_2=e_2")}. Both the unit square and ${inline("x")} are back where they started.`);
        elements.composition.innerHTML = inline("A^{-1}A=E");
        elements.equation.innerHTML = inline("A^{-1}(Ax)=(A^{-1}A)x=Ex=x");
      } else if (isSingular && atA) {
        elements.stageLabel.innerHTML = tr(`应用 ${inline("A")} 完成`, `${inline("A")} applied`);
        elements.stageTitle.textContent = tr("二维被压成一维", "The plane collapses to a line");
        elements.caption.innerHTML = tr(`直线 ${inline("x+\\ker A")} 上的点全部落到同一点：知道 ${inline("Ax")} 也分不出原来是 ${inline("x_1")} 还是 ${inline("x_2")}。`, `All points on ${inline("x+\\ker A")} map to the same point. From ${inline("Ax")} alone, you cannot tell whether the input was ${inline("x_1")} or ${inline("x_2")}.`);
        elements.composition.innerHTML = inline("A");
        elements.equation.innerHTML = inline("x_1\\ne x_2,\\ Ax_1=Ax_2");
      } else if (atA) {
        elements.stageLabel.innerHTML = tr(`应用 ${inline("A")} 完成`, `${inline("A")} applied`);
        elements.stageTitle.textContent = tr("平面仍然是二维", "The image is still two-dimensional");
        elements.caption.innerHTML = tr(`${inline("A")} 已作用：${inline("Ae_1")}、${inline("Ae_2")} 正好构成变换后平行四边形的两条相邻边。`, `${inline("A")} has acted. Now ${inline("Ae_1")} and ${inline("Ae_2")} form the two adjacent sides of the transformed parallelogram.`);
        elements.composition.innerHTML = inline("A");
        elements.equation.innerHTML = inline("x\\mapsto Ax");
      } else {
        elements.stageLabel.innerHTML = movingBack ? tr(`正在应用 ${inline("A^{-1}")}`, `Applying ${inline("A^{-1}")}`) : tr(`正在应用 ${inline("A")}`, `Applying ${inline("A")}`);
        elements.stageTitle.textContent = movingBack ? tr("变换正在被撤销", "Undoing the transformation") : isSingular ? tr("平面正在坍缩", "The plane is collapsing") : tr("平面仍保持二维", "The image remains two-dimensional");
        elements.caption.innerHTML = movingBack
          ? tr(`${inline("A^{-1}")} 正在把 ${inline("A")} 的变化逐步撤回；彩色网格与浅色原网格重新重合。`, `The inverse ${inline("A^{-1}")} is undoing the action of ${inline("A")}. The colored grid moves back into alignment with the faint original grid.`)
          : isSingular
            ? tr("两个基方向逐渐合并，单位正方形的面积正在降为 0。", "The two basis directions approach the same line. The image of the unit square is losing area.")
            : tr(`${inline("A")} 同时移动两个基向量，并带动整张网格连续变形。`, `The matrix ${inline("A")} moves both basis vectors and transforms the entire grid.`);
        elements.composition.innerHTML = movingBack ? inline("A^{-1}A") : inline("A");
        elements.equation.innerHTML = movingBack ? inline("A^{-1}(Ax)\\longrightarrow x") : inline("x\\longrightarrow Ax");
      }

      let nextTarget = 1;
      let nextLabel = journey > 0.02 ? tr(`完成应用 ${inline("A")}`, `Finish applying ${inline("A")}`) : tr(`应用 ${inline("A")}`, `Apply ${inline("A")}`);
      let nextDisabled = false;
      if (restored) {
        nextTarget = 0;
        nextLabel = tr("重新演示", "Start Again");
      } else if (isSingular && atA) {
        nextTarget = 1;
        nextLabel = tr(`${inline("A^{-1}")} 不存在`, `${inline("A^{-1}")} does not exist`);
        nextDisabled = true;
      } else if (journey > 1.02) {
        nextTarget = 2;
        nextLabel = tr("完成还原", "Finish Restoring");
      } else if (atA) {
        nextTarget = 2;
        nextLabel = tr(`应用 ${inline("A^{-1}")}`, `Apply ${inline("A^{-1}")}`);
      }
      elements.next.dataset.inverseTarget = String(nextTarget);
      elements.next.innerHTML = `<span>${nextLabel}</span>`;
      elements.next.disabled = nextDisabled || Boolean(gate && !gate.picked);
      if (gate && !gate.picked) elements.next.title = tr("先在上方猜一猜", "Make a prediction above first");
      else elements.next.removeAttribute("title");
      const showReset = !atIdentity && !restored;
      elements.reset.hidden = !showReset;
      elements.controlRow.classList.toggle("is-single", !showReset);
      elements.conclusion.classList.toggle("is-active", restored);
      if (restored && preset.factors && !animationFrame && !pauseTimer) gate?.acted();
    }

    // rank-1 preset: the line x + ker A in the input plane (dashed), two inputs x₁ ≠ x₂ on it,
    // and their images, which meet at one point when A has acted
    function renderKernel(isSingular, currentMatrix, journey) {
      if (!isSingular || journey < 0.02) {
        elements.kernel.innerHTML = "";
        return;
      }
      const ends = [[-1, 3], [4.5, -2.5]];
      const [a1, a2] = ends.map((p) => svgPoint(IDENTITY, p));
      const [b1, b2] = ends.map((p) => svgPoint(currentMatrix, p));
      const parts = [
        `<line class="inverse-kernel-line" x1="${a1[0]}" y1="${a1[1]}" x2="${a2[0]}" y2="${a2[1]}" />`,
        `<line class="inverse-kernel-image" x1="${b1[0]}" y1="${b1[1]}" x2="${b2[0]}" y2="${b2[1]}" />`,
      ];
      const lineLabel = svgPoint(IDENTITY, [-0.5, 2.3]);
      parts.push(`<text class="inverse-kernel-text" x="${lineLabel[0] + 8}" y="${lineLabel[1]}">x + ker A</text>`);
      const met = journey > 0.98;
      KERNEL_INPUTS.forEach((input, i) => {
        const from = svgPoint(IDENTITY, input);
        const to = svgPoint(currentMatrix, input);
        parts.push(
          `<line class="inverse-kernel-path" x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" />`,
          `<circle class="inverse-kernel-ghost" cx="${from[0]}" cy="${from[1]}" r="4.5" />`,
          `<text class="inverse-kernel-label" x="${from[0] + (i === 0 ? -22 : 8)}" y="${from[1] + (i === 0 ? 5 : 16)}">x${i ? "₂" : "₁"}</text>`,
          `<circle class="inverse-kernel-dot" cx="${to[0]}" cy="${to[1]}" r="4.5" />`,
        );
        if (!met) parts.push(`<text class="inverse-kernel-label" x="${to[0] + 8}" y="${to[1] + (i === 0 ? -6 : 16)}">Ax${i ? "₂" : "₁"}</text>`);
      });
      if (met) {
        const p = svgPoint(currentMatrix, KERNEL_INPUTS[0]);
        parts.push(`<text class="inverse-kernel-label is-met" x="${p[0] + 8}" y="${p[1] + 20}">Ax₁ = Ax₂</text>`);
      }
      elements.kernel.innerHTML = parts.join("");
    }

    lab.querySelectorAll("[data-inverse-preset]").forEach((button) => {
      button.addEventListener("click", () => {
        stopAnimation();
        presetKey = button.dataset.inversePreset;
        elements.progress.value = "0";
        lab.querySelectorAll("[data-inverse-preset]").forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    });

    elements.progress.addEventListener("input", () => {
      stopAnimation();
      render();
    });
    elements.progress.addEventListener("change", () => {
      const maxJourney = matrixRank(PRESET_MAP[presetKey].matrix) < 2 ? 1 : 2;
      const target = Math.min(Math.round(Number(elements.progress.value)), maxJourney);
      animateJourney(target, 240);
    });
    elements.jumpButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const target = Number(button.dataset.inverseJump);
        if (target > 1 && matrixRank(PRESET_MAP[presetKey].matrix) < 2) return;
        animateJourney(target, target === 2 ? 900 : 620);
      });
    });
    elements.next.addEventListener("click", () => {
      const target = Number(elements.next.dataset.inverseTarget);
      animateJourney(target, target === 2 ? 900 : 620);
    });
    elements.reset.addEventListener("click", () => animateJourney(0, 700));

    render();
  }

  defineLessonRenderer("ch4", "matrix-inverse", {
    formal: renderSection4Formal,
    interactive: renderSection4Interactive,
  });
})();
