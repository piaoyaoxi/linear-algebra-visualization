(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  const mathInline = (source) => (window.texInline ? window.texInline(source) : `<code>${source}</code>`);
  const mathDisplay = (source) => (window.texDisplay ? window.texDisplay(source) : `<code>${source}</code>`);

  const transposePresets = {
    rectangle: {
      label: tr("长方形", "Rectangular"),
      values: [
        [1, 2, 3],
        [4, 5, 6],
      ],
    },
    square: {
      label: tr("方阵", "Square"),
      values: [
        [1, 2],
        [3, 4],
      ],
    },
    symmetric: {
      label: tr("对称矩阵", "Symmetric"),
      values: [
        [2, -1],
        [-1, 3],
      ],
    },
  };

  function matrixTex(values) {
    return `\\begin{bmatrix}${values.map((row) => row.join("&")).join("\\\\")}\\end{bmatrix}`;
  }

  function transpose(values) {
    return values[0].map((_, col) => values.map((row) => row[col]));
  }

  // numbers read as text: a true minus sign, never a hyphen
  const shown = (value) => String(value).replace(/^-/, "−");

  function matrixGrid(values, className = "") {
    const cols = values[0]?.length || 1;
    return `<div class="s2-matrix-grid ${className}" style="--s2-cols:${cols}">${values
      .flatMap((row, rowIndex) =>
        row.map(
          (value, colIndex) =>
            `<span data-row="${rowIndex}" data-col="${colIndex}">${shown(value)}</span>`,
        ),
      )
      .join("")}</div>`;
  }

  function operationMatrix(values, label) {
    return `
      <div class="s2-operation-matrix">
        <span class="s2-operation-label">${mathInline(label)}</span>
        ${matrixGrid(values)}
      </div>
    `;
  }

  function renderFormal(formal) {
    if (!formal || formal.dataset.sectionTwoReady === "true") return;

    formal.innerHTML = `
      <h2>${tr("先把运算规则放进同一张地图", "How the operations fit together")}</h2>
      <div class="s2-foundation">
        <p class="s2-lead">${tr("加法与数乘在相同位置上工作；转置改变行列方向；乘法先通过尺寸闸门，再把一行与一列配对。每条规则都回答一个具体问题，不需要把它们混成一串公式背诵。", "Addition and scalar multiplication work entry by entry. Transposition exchanges rows and columns. For multiplication, check the dimensions, then pair a row with a column.")}</p>

        <section class="s2-module" aria-labelledby="s2-basic-operations-title">
          <div class="s2-module-heading">
            <span>01</span>
            <div>
              <h3 id="s2-basic-operations-title">${tr("加法与数乘：对齐后逐项操作", "Addition and scalar multiplication: work entry by entry")}</h3>
              <p>${tr("切换运算，观察同一位置上的数字怎样变化。", "Switch operations and see how the entry at each position changes.")}</p>
            </div>
          </div>
          <div class="s2-basic-lab" data-s2-basic-lab>
            <div class="s2-chip-bar" role="group" aria-label="${tr("选择矩阵运算", "Choose a matrix operation")}">
              <button type="button" class="is-active" data-basic-mode="add" aria-pressed="true">${mathInline("A+B")}</button>
              <button type="button" data-basic-mode="scale" aria-pressed="false">${mathInline("2A")}</button>
            </div>
            <div class="s2-operation-flow" data-basic-flow></div>
            <div class="s2-rule-note" data-basic-note aria-live="polite"></div>
          </div>
        </section>

        <section class="s2-module" aria-labelledby="s2-transpose-title">
          <div class="s2-module-heading">
            <span>02</span>
            <div>
              <h3 id="s2-transpose-title">${tr("转置翻折：每个元素沿主对角线换位置", "Transpose: reflect entries across the main diagonal")}</h3>
              <p>${tr(`行变列，形状从 ${mathInline("m\\times n")} 变为 ${mathInline("n\\times m")}；元素本身不改变。`, `Rows become columns, and the dimensions change from ${mathInline("m\\times n")} to ${mathInline("n\\times m")}. The values themselves do not change.`)}</p>
            </div>
          </div>
          <div class="s2-transpose-lab" data-s2-transpose-lab>
            <div class="s2-transpose-toolbar">
              <div class="s2-chip-bar" role="group" aria-label="${tr("选择转置示例", "Choose a transpose example")}">
                ${Object.entries(transposePresets)
                  .map(
                    ([id, item], index) =>
                      `<button type="button" class="${index === 0 ? "is-active" : ""}" data-transpose-preset="${id}" aria-pressed="${index === 0}">${item.label}</button>`,
                  )
                  .join("")}
              </div>
              <button class="s2-action-button" type="button" data-transpose-toggle>${tr("沿主对角线翻折", "Transpose")}</button>
            </div>
            <div class="s2-transpose-stage">
              <div class="s2-transpose-copy">
                <span data-transpose-name>${mathInline("A")}</span>
                <strong data-transpose-shape>${mathInline("2\\times3")}</strong>
              </div>
              <div class="s2-transpose-matrix" data-transpose-matrix aria-label="${tr("转置矩阵动画", "Matrix transposition animation")}"></div>
              <div class="s2-diagonal-cue" aria-hidden="true"></div>
            </div>
            <p class="s2-transpose-readout" data-transpose-readout aria-live="polite"></p>
          </div>
          <div class="s2-property-grid">
            <article><span>${tr("翻折两次", "Transpose twice")}</span>${mathDisplay("(A^T)^T=A")}</article>
            <article><span>${tr("保持加法", "Distributes over addition")}</span>${mathDisplay("(A+B)^T=A^T+B^T")}</article>
            <article><span>${tr("保持数乘", "Commutes with scalar multiplication")}</span>${mathDisplay("(\\lambda A)^T=\\lambda A^T")}</article>
            <article><span>${tr("乘积要倒序", "Reverses the factors")}</span>${mathDisplay("(AB)^T=B^TA^T")}</article>
          </div>
        </section>

        <section class="s2-module" aria-labelledby="s2-size-title">
          <div class="s2-module-heading">
            <span>03</span>
            <div>
              <h3 id="s2-size-title">${tr("尺寸闸门：内部尺寸匹配，外侧尺寸留下", "Multiplication: match the inner dimensions")}</h3>
              <p>${tr("改变四个尺寸，闸门会立即判断乘法是否成立。", "Change the four dimensions to see whether the product is defined.")}</p>
            </div>
          </div>
          <div class="s2-size-gate" data-s2-size-gate>
            <div class="s2-size-controls">
              <label><span>${tr(`${mathInline("A")} 的行数 ${mathInline("m")}`, `Rows of ${mathInline("A")}: ${mathInline("m")}`)}</span><select data-size="m">${[1, 2, 3, 4].map((n) => `<option${n === 2 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
              <label><span>${tr(`${mathInline("A")} 的列数 ${mathInline("n")}`, `Columns of ${mathInline("A")}: ${mathInline("n")}`)}</span><select data-size="n">${[1, 2, 3, 4].map((n) => `<option${n === 3 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
              <label><span>${tr(`${mathInline("B")} 的行数 ${mathInline("r")}`, `Rows of ${mathInline("B")}: ${mathInline("r")}`)}</span><select data-size="r">${[1, 2, 3, 4].map((n) => `<option${n === 3 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
              <label><span>${tr(`${mathInline("B")} 的列数 ${mathInline("p")}`, `Columns of ${mathInline("B")}: ${mathInline("p")}`)}</span><select data-size="p">${[1, 2, 3, 4].map((n) => `<option${n === 2 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
            </div>
            <div class="s2-gate-stage">
              <div class="s2-dimension-card"><span>${mathInline("A")}</span><strong data-size-a>${mathInline("2\\times3")}</strong></div>
              <div class="s2-gate-symbol" data-gate-symbol aria-hidden="true">×</div>
              <div class="s2-dimension-card"><span>${mathInline("B")}</span><strong data-size-b>${mathInline("3\\times2")}</strong></div>
              <div class="s2-gate-equals is-open" data-gate-eq aria-hidden="true" title="${tr("等于", "Equal")}">=</div>
              <div class="s2-dimension-card is-result" data-size-result-card><span>${mathInline("AB")}</span><strong data-size-result>${mathInline("2\\times2")}</strong></div>
            </div>
            <p class="s2-gate-message" data-size-message aria-live="polite"></p>
          </div>
        </section>

        <section class="s2-module" aria-labelledby="s2-laws-title">
          <div class="s2-module-heading">
            <span>04</span>
            <div>
              <h3 id="s2-laws-title">${tr("单位矩阵、结合律与作用方向", "Identity, associativity, and order of application")}</h3>
              <p>${tr("把“保持不变”“重新打包”和“交换顺序”分开理解。", "Compare what happens when you insert an identity, regroup the factors, or change their order.")}</p>
            </div>
          </div>
          <div class="s2-law-grid">
            <article class="s2-law-card">
              <span class="s2-card-kicker">${tr("单位矩阵", "Identity matrix")}</span>
              <div class="s2-machine-line"><strong>${mathInline("A")}</strong><i>→ ${mathInline("E")} →</i><strong>${mathInline("A")}</strong></div>
              <p>${tr(`${mathInline("EA=A")} 与 ${mathInline("AE=A")} 都表示穿过一个不改变对象的过程。`, `Both ${mathInline("EA=A")} and ${mathInline("AE=A")} express that an identity of the appropriate size changes nothing.`)}</p>
            </article>
            <article class="s2-law-card">
              <span class="s2-card-kicker">${tr("结合律", "Associativity")}</span>
              <div class="s2-packaging-line"><span>${mathInline("(AB)C")}</span><i>=</i><span>${mathInline("A(BC)")}</span></div>
              <p>${tr(`括号只改变先把哪两步打包；从输入出发，实际经过 ${mathInline("C")}、${mathInline("B")}、${mathInline("A")} 的顺序不变。`, `The parentheses change which factors are grouped. Starting from the input, the transformations still act in the order ${mathInline("C")}, ${mathInline("B")}, ${mathInline("A")}.`)}</p>
            </article>
            <article class="s2-law-card">
              <span class="s2-card-kicker">${tr("通常不交换", "Order matters in general")}</span>
              <div class="s2-compare-matrices">${mathInline("AB=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")}<i>≠</i>${mathInline("BA=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}</div>
              <p>${tr("交换矩阵会交换过程顺序；某些特殊矩阵可以交换，但不能默认成立。", "Swapping the matrices reverses the order of the transformations. Some pairs commute, but most need not.")}</p>
            </article>
          </div>
          <div class="s2-side-preview">
            <div><span>${tr(`左乘 ${mathInline("PA")}`, `Left multiplication: ${mathInline("PA")}`)}</span><strong>${tr(`${mathInline("PA")} 的每一行是 ${mathInline("A")} 的各行的组合`, `Each row of ${mathInline("PA")} is a linear combination of the rows of ${mathInline("A")}`)}</strong></div>
            <div><span>${tr(`右乘 ${mathInline("AP")}`, `Right multiplication: ${mathInline("AP")}`)}</span><strong>${tr(`${mathInline("AP")} 的每一列是 ${mathInline("A")} 的各列的组合`, `Each column of ${mathInline("AP")} is a linear combination of the columns of ${mathInline("A")}`)}</strong></div>
            <p>${tr(`${mathInline("P")} 取初等矩阵时，左乘就是对 ${mathInline("A")} 做一次初等行变换，右乘就是做一次初等列变换。`, `For elementary ${mathInline("P")}, multiplying ${mathInline("A")} on the left performs one elementary row operation; multiplying on the right performs one elementary column operation.`)}</p>
          </div>
        </section>

        <section class="s2-module s2-extension-module" aria-labelledby="s2-extension-title">
          <div class="s2-module-heading">
            <span>05</span>
            <div>
              <h3 id="s2-extension-title">${tr("延伸观察", "Further ideas")}</h3>
            </div>
          </div>
          <div class="s2-extension-grid">
            <details><summary>${tr("矩阵幂：重复同一个过程", "Matrix powers: repeat a transformation")}</summary><p>${tr(`${mathInline("A^kx")} 表示连续施加 ${mathInline("k")} 次 ${mathInline("A")}；结合律保证可以按不同方式分组计算。`, `For square ${mathInline("A")}, ${mathInline("A^kx")} applies it ${mathInline("k")} times. Associativity lets you group the factors as convenient.`)}</p></details>
            <details><summary>${tr("非零矩阵也可能乘出零矩阵", "Nonzero matrices can have a zero product")}</summary><p>${tr(`${mathInline("B")} 可以先把所有输入送入某个方向，而 ${mathInline("A")} 恰好把这个方向全部消掉，于是 ${mathInline("A")}、${mathInline("B")} 都非零但 ${mathInline("AB=0")}。`, `${mathInline("B")} can map every input into a line that ${mathInline("A")} sends to zero. Then ${mathInline("A")} and ${mathInline("B")} are both nonzero, but ${mathInline("AB=0")}.`)}</p></details>
            <details><summary>${tr("邻接矩阵的幂可以计数路径", "Powers of an adjacency matrix count walks")}</summary><p>${tr(`在网络中，${mathInline("(M^k)_{ij}")} 可以记录从节点 ${mathInline("i")} 到节点 ${mathInline("j")} 的 ${mathInline("k")} 步路径数量；它体现“连续 ${mathInline("k")} 步”的复合含义。`, `For an adjacency matrix ${mathInline("M")}, the entry ${mathInline("(M^k)_{ij}")} counts walks of length ${mathInline("k")} from vertex ${mathInline("i")} to vertex ${mathInline("j")}. A walk may revisit a vertex.`)}</p></details>
          </div>
        </section>
      </div>
    `;

    bindBasicOperations(formal);
    bindTransposeLab(formal);
    bindSizeGate(formal);
    formal.dataset.sectionTwoReady = "true";
  }

  function bindBasicOperations(root) {
    const lab = root.querySelector("[data-s2-basic-lab]");
    if (!lab) return;
    const matrixA = [
      [1, 2, -1],
      [0, 3, 1],
    ];
    const matrixB = [
      [2, -1, 4],
      [1, 0, -2],
    ];
    const add = matrixA.map((row, i) => row.map((value, j) => value + matrixB[i][j]));
    const scale = matrixA.map((row) => row.map((value) => 2 * value));
    const flow = lab.querySelector("[data-basic-flow]");
    const note = lab.querySelector("[data-basic-note]");
    const buttons = [...lab.querySelectorAll("[data-basic-mode]")];

    const render = (mode) => {
      buttons.forEach((button) => {
        const active = button.dataset.basicMode === mode;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      if (mode === "scale") {
        flow.innerHTML = `
          <div class="s2-scalar-token">2</div><span class="s2-flow-symbol">×</span>
          ${operationMatrix(matrixA, "A")}<span class="s2-flow-symbol">=</span>
          ${operationMatrix(scale, "2A")}
        `;
        note.innerHTML = `<strong>${tr("同一个比例作用于所有位置。", "The same scalar multiplies every entry.")}</strong><span>${tr(`矩阵的形状保持 ${mathInline("2\\times3")} 不变。`, `The matrix is still ${mathInline("2\\times3")}.`)}</span>`;
        return;
      }
      flow.innerHTML = `
        ${operationMatrix(matrixA, "A")}<span class="s2-flow-symbol">+</span>
        ${operationMatrix(matrixB, "B")}<span class="s2-flow-symbol">=</span>
        ${operationMatrix(add, "A+B")}
      `;
      note.innerHTML = `<strong>${tr("同型矩阵才能相加。", "Only matrices of the same size can be added.")}</strong><span>${tr(`两个 ${mathInline("2\\times3")} 矩阵按对应位置相加；${mathInline("2\\times3")} 与 ${mathInline("3\\times2")} 无法逐项对齐。`, `Add two ${mathInline("2\\times3")} matrices entry by entry. The entries of a ${mathInline("2\\times3")} and a ${mathInline("3\\times2")} matrix cannot be paired this way.`)}</span>`;
    };

    lab.addEventListener("click", (event) => {
      const button = event.target.closest("[data-basic-mode]");
      if (button) render(button.dataset.basicMode);
    });
    render("add");
  }

  function bindTransposeLab(root) {
    const lab = root.querySelector("[data-s2-transpose-lab]");
    if (!lab) return;
    const stage = lab.querySelector("[data-transpose-matrix]");
    const shape = lab.querySelector("[data-transpose-shape]");
    const name = lab.querySelector("[data-transpose-name]");
    const readout = lab.querySelector("[data-transpose-readout]");
    const toggle = lab.querySelector("[data-transpose-toggle]");
    const presetButtons = [...lab.querySelectorAll("[data-transpose-preset]")];
    let presetId = "rectangle";
    let flipped = false;

    const rebuildCells = (original) => {
      stage.innerHTML = original
        .flatMap((row, rowIndex) =>
          row.map(
            (value, colIndex) =>
              `<span style="--cell-row:${rowIndex};--cell-col:${colIndex}" data-source-row="${rowIndex}" data-source-col="${colIndex}">${shown(value)}</span>`,
          ),
        )
        .join("");
      stage.dataset.transposePreset = presetId;
    };

    const render = ({ rebuild = false } = {}) => {
      const original = transposePresets[presetId].values;
      const shown = flipped ? transpose(original) : original;
      const rows = shown.length;
      const cols = shown[0].length;
      if (rebuild || stage.dataset.transposePreset !== presetId) rebuildCells(original);
      stage.style.setProperty("--s2-transpose-rows", rows);
      stage.style.setProperty("--s2-transpose-cols", cols);
      stage.querySelectorAll("span[data-source-row]").forEach((cell) => {
        const sourceRow = Number(cell.dataset.sourceRow);
        const sourceCol = Number(cell.dataset.sourceCol);
        cell.style.setProperty("--cell-row", flipped ? sourceCol : sourceRow);
        cell.style.setProperty("--cell-col", flipped ? sourceRow : sourceCol);
      });
      name.innerHTML = mathInline(flipped ? "A^T" : "A");
      shape.innerHTML = mathInline(`${rows}\\times${cols}`);
      toggle.innerHTML = flipped ? tr(`翻折回 ${mathInline("A")}`, `Return to ${mathInline("A")}`) : tr("沿主对角线翻折", "Transpose");
      readout.innerHTML = flipped
        ? tr(`${mathInline("a_{ij}")} 已移动到 ${mathInline("a_{ji}")}；当前显示 ${mathInline(`A^T=${matrixTex(shown)}`)}。`, `Entry ${mathInline("a_{ij}")} has moved to position ${mathInline("(j,i)")}. Now showing ${mathInline(`A^T=${matrixTex(shown)}`)}.`)
        : tr(`当前显示 ${mathInline(`A=${matrixTex(original)}`)}；翻折后第 ${mathInline("i")} 行会成为第 ${mathInline("i")} 列。`, `Now showing ${mathInline(`A=${matrixTex(original)}`)}. Transposing turns row ${mathInline("i")} into column ${mathInline("i")}.`);
      lab.classList.toggle("is-flipped", flipped);
    };

    toggle.addEventListener("click", () => {
      flipped = !flipped;
      render();
    });

    presetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        presetId = button.dataset.transposePreset;
        flipped = false;
        presetButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        render({ rebuild: true });
      });
    });
    render({ rebuild: true });
  }

  function bindSizeGate(root) {
    const gate = root.querySelector("[data-s2-size-gate]");
    if (!gate) return;
    const controls = Object.fromEntries(
      [...gate.querySelectorAll("[data-size]")].map((select) => [select.dataset.size, select]),
    );
    const render = () => {
      const m = Number(controls.m.value);
      const n = Number(controls.n.value);
      const r = Number(controls.r.value);
      const p = Number(controls.p.value);
      const open = n === r;
      gate.querySelector("[data-size-a]").innerHTML = mathInline(`${m}\\times${n}`);
      gate.querySelector("[data-size-b]").innerHTML = mathInline(`${r}\\times${p}`);
      gate.querySelector("[data-size-result]").innerHTML = open ? mathInline(`${m}\\times${p}`) : "—";
      gate.querySelector("[data-size-result-card]").classList.toggle("is-blocked", !open);
      const eq = gate.querySelector("[data-gate-eq]");
      if (eq) {
        eq.textContent = open ? "=" : "≠";
        eq.classList.toggle("is-open", open);
      }
      gate.classList.toggle("is-open", open);
      gate.querySelector("[data-size-message]").innerHTML = open
        ? `<strong>${tr("闸门打开：", "Product defined:")}</strong>${tr(`${mathInline("A")} 的列数 ${n} 与 ${mathInline("B")} 的行数 ${r} 匹配，结果保留外侧尺寸 ${mathInline(`${m}\\times${p}`)}。`, `The ${n} columns of ${mathInline("A")} match the ${r} rows of ${mathInline("B")}. The product is ${mathInline(`${m}\\times${p}`)}.`)}`
        : `<strong>${tr("闸门关闭：", "Product undefined:")}</strong>${tr(`${mathInline("A")} 的列数是 ${n}，${mathInline("B")} 的行数是 ${r}，中间尺寸无法配对。`, `${mathInline("A")} has ${n} columns, while ${mathInline("B")} has ${r} rows. The inner dimensions do not match.`)}`;
    };
    Object.values(controls).forEach((select) => select.addEventListener("change", render));
    render();
  }

  // Multiplication interactive is owned by section2-continuous.js (single continuous lab).
  function renderInteractive(interactive) {
    window.mountSection2ContinuousLab?.(interactive);
    return () => window.teardownSection2ContinuousLab?.();
  }

  defineLessonRenderer("ch4", "matrix-operations", {
    formal: renderFormal,
    interactive: renderInteractive,
  });
})();
