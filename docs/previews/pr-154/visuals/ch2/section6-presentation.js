(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  const { M, tex, display, aEntry, formalShell, module, proofSteps, misconception } = window.Ch2PresentationUtils;

  function mountCofactor(root) {
    const controller = new AbortController();
    const { signal } = controller;
    const matrix = [[1, 2, 0], [0, 3, 0], [4, 5, 6]];
    // start outside row 2: a₂₂ is the one entry the question is about, so selecting it would point at the answer
    let active = { row: 0, col: 0 };
    let route = { type: "row", index: 1 };
    const gate = window.LAPredictGate?.mount(root.querySelector("[data-cof-gate]"), {
      root: root.querySelector(".ch2-lab"),
      manual: true,
      key: "visuals/ch2/section6-presentation.js#row2",
      question: tr(`第 2 行是 ${tex("(0,3,0)")}。按第 2 行展开时，真正要算几个 2 阶余子式？`, `Row 2 is ${tex("(0,3,0)")}. How many 2×2 minors do you need to compute when expanding along that row?`),
      options: [
        [tr(`1 个：只有 ${tex("a_{22}")} 不为 0`, `One: only ${tex("a_{22}")} is nonzero`), true, ""],
        [tr("3 个：每个元素一个", "Three, one for each entry"), false, tr("零元素那一项是 0×A₂ⱼ=0，它的余子式不必算。", "For a zero entry, 0 × A₂ⱼ = 0. You can skip its minor.")],
        [tr(`0 个：这一行有 0，${tex("\\det")} 就是 0`, `None: a zero entry makes the determinant zero`), false, tr("一行里有 0 只消去对应的项；a₂₂A₂₂=3×6=18 仍要算。", "A zero in the row removes only its own term. You still need to compute a₂₂A₂₂.")],
        [tr("2 个：两个 0 各算一个", "Two, one for each zero entry"), false, tr("要算的是非零元素的余子式；两个 0 的项直接为 0。", "Compute the minor for the nonzero entry. The terms from the two zero entries already vanish.")],
      ],
      right: tr(`✓ 两个零块直接为 0，只剩一块：${tex("\\det A=a_{22}A_{22}=3\\times6=18")}。展开时挑零最多的行或列。`, `✓ The two zero entries contribute nothing, leaving ${tex("\\det A=a_{22}A_{22}=3\\times6=18")}. Look for a row or column with the most zeros.`),
      onPick: () => render(),
      onReveal: () => render(),
    });
    const open = () => !gate || gate.revealed;

    function cofactor(row, col) {
      const minor = M().minorMatrix(matrix, row, col);
      const minorValue = M().det2(minor);
      const sign = (row + col) % 2 === 0 ? 1 : -1;
      return { minor, minorValue, sign, value: sign * minorValue };
    }

    function expansion(type, index) {
      const allItems = [];
      let total = 0;
      for (let cursor = 0; cursor < 3; cursor += 1) {
        const row = type === "row" ? index : cursor;
        const col = type === "row" ? cursor : index;
        const element = matrix[row][col];
        const cof = cofactor(row, col);
        const contribution = element * cof.value;
        allItems.push({ row, col, element, ...cof, contribution });
        total += contribution;
      }
      return {
        allItems,
        items: allItems.filter((item) => Math.abs(item.element) > M().EPS),
        total,
      };
    }

    function renderMatrix() {
      const table = root.querySelector("[data-cof-table]");
      const cut = root.querySelector("[data-cut-matrix]");
      cut.style.setProperty("--cut-row", `${(active.row + 0.5) * 33.333}%`);
      cut.style.setProperty("--cut-col", `${(active.col + 0.5) * 33.333}%`);
      table.innerHTML = matrix.map((row, rowIndex) => `<tr>${row.map((value, colIndex) => {
        const deleted = rowIndex === active.row || colIndex === active.col;
        const selected = rowIndex === active.row && colIndex === active.col;
        return `<td class="${selected ? "is-selected" : ""}${deleted ? " is-deleted" : ""}"><button type="button" data-r="${rowIndex}" data-c="${colIndex}" aria-label="${tr(`选择第 ${rowIndex + 1} 行第 ${colIndex + 1} 列元素`, `Select entry in row ${rowIndex + 1}, column ${colIndex + 1}: ${value}`)}">${value}</button></td>`;
      }).join("")}</tr>`).join("");
      table.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
          active = { row: Number(button.dataset.r), col: Number(button.dataset.c) };
          render();
        }, { signal });
      });
    }

    function renderRoutes() {
      const routes = [];
      for (const type of ["row", "col"]) {
        for (let index = 0; index < 3; index += 1) {
          const result = expansion(type, index);
          routes.push({ type, index, cost: result.items.length });
        }
      }
      const container = root.querySelector("[data-route-list]");
      // before the prediction the routes are locked and their counts hidden
      const locked = gate && !gate.picked;
      container.innerHTML = routes.map((item) => `<button type="button" class="${open() && route.type === item.type && route.index === item.index ? "is-active" : ""}" data-route-type="${item.type}" data-route-index="${item.index}" ${locked ? `disabled title="${tr("先在上方猜一猜", "Make a prediction above first")}"` : ""}>${item.type === "row" ? tr(`第 ${item.index + 1} 行`, `Row ${item.index + 1}`) : tr(`第 ${item.index + 1} 列`, `Column ${item.index + 1}`)}${open() ? tr(` · ${item.cost} 个非零项`, ` · ${item.cost} ${item.cost === 1 ? "minor" : "minors"} to compute`) : ""}</button>`).join("");
      container.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
          route = { type: button.dataset.routeType, index: Number(button.dataset.routeIndex) };
          // the question is about row 2: only that route judges the guess; other routes keep it
          if (route.type === "row" && route.index === 1) gate?.acted();
          render();
        }, { signal });
      });
    }

    // one tile a_ij × A_ij per entry of the route; tiles of zero entries are greyed
    function renderExpansionTiles(result) {
      const tiles = result.allItems.map((item) => {
        const zero = Math.abs(item.element) <= M().EPS;
        const c = `A_{${item.row + 1}${item.col + 1}}`;
        return `<figure class="ch2-cof-tile${zero ? " is-zero" : ""}">
          <span>${aEntry(item.row + 1, item.col + 1)}${tex(`\\times`)}${tex(c)}</span>
          <strong>${zero ? tex(`0\\times ${c}=0`) : tex(`${M().formatNum(item.element, 3)}\\times${item.value < 0 ? `(${M().formatNum(item.value, 3)})` : M().formatNum(item.value, 3)}=${M().formatNum(item.contribution, 3)}`)}</strong>
          <small>${zero ? tr("不必算余子式", "No minor needed") : tr(`要算 ${tex(`M_{${item.row + 1}${item.col + 1}}`)}`, `Compute ${tex(`M_{${item.row + 1}${item.col + 1}}`)}`)}</small>
        </figure>`;
      });
      return `${tiles.join('<b class="ch2-cof-op">+</b>')}<b class="ch2-cof-op">=</b><figure class="ch2-cof-tile is-sum"><span>${tex("\\det A")}</span><strong>${tex(M().formatNum(result.total, 3))}</strong></figure>`;
    }

    /*
     * The six terms of the 3-order determinant, sgn(p)·a₁ₚ₁a₂ₚ₂a₃ₚ₃ in lexicographic order. The two
     * terms that contain the selected a_ij share that factor; what is left is (−1)^{i+j}M_ij = A_ij.
     */
    const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    const permSign = (p) => {
      let inv = 0;
      for (let i = 0; i < 3; i += 1) for (let j = i + 1; j < 3; j += 1) if (p[i] > p[j]) inv += 1;
      return inv % 2 ? -1 : 1;
    };
    const sub = (r, c) => `a_{${r + 1}${c + 1}}`;
    function renderLeibniz() {
      // the six-term panel explains the answer, so it opens with the verdict
      const panel = root.querySelector("[data-leibniz]");
      panel.hidden = !open();
      if (!open()) return;
      const { row: i, col: j } = active;
      const terms = PERMS.map((p) => ({
        p,
        sign: permSign(p),
        hit: p[i] === j,
        value: permSign(p) * p.reduce((acc, c, r) => acc * matrix[r][c], 1),
      }));
      const tiles = terms.map((t, k) => `<figure class="ch2-leib-term${t.hit ? " is-hit" : ""}">
          <span>${tex(`${t.sign > 0 ? (k ? "+" : "") : "-"}${t.p.map((c, r) => sub(r, c)).join("")}`)}</span>
          <small>${tex(M().formatNum(t.value, 3))}</small>
        </figure>`).join("");
      // the two hits with a_ij taken out
      const hits = terms.filter((t) => t.hit);
      const rest = (t) => t.p.map((c, r) => (r === i ? "" : sub(r, c))).join("");
      const inner = hits.map((t, k) => `${t.sign > 0 ? (k ? "+" : "") : "-"}${rest(t)}`).join("");
      const rows = [0, 1, 2].filter((r) => r !== i);
      const cols = [0, 1, 2].filter((c) => c !== j);
      const minor = `${sub(rows[0], cols[0])}${sub(rows[1], cols[1])}-${sub(rows[0], cols[1])}${sub(rows[1], cols[0])}`;
      const ij = `${i + 1}${j + 1}`;
      const selected = cofactor(i, j);
      const sum = hits.reduce((acc, t) => acc + t.value, 0);
      root.querySelector("[data-leibniz]").innerHTML = `
        <p class="ch2-leib-title">${tr(`${tex("\\det A")} 的 6 项中，含 ${tex(sub(i, j))} 的恰好 2 项`, `Exactly two of the six terms in ${tex("\\det A")} contain ${tex(sub(i, j))}`)}</p>
        <div class="ch2-leib-terms">${tiles}</div>
        <p class="ch2-leib-factor">${tex(`${sub(i, j)}\\bigl(${inner}\\bigr)=(-1)^{${i + 1}+${j + 1}}\\,${sub(i, j)}\\bigl(${minor}\\bigr)=${sub(i, j)}\\,A_{${ij}}`)}</p>
        <p class="ch2-leib-value">${tr(`括号里正是 ${tex(`M_{${ij}}`)} 的两项，符号为 ${tex(`(-1)^{${i + 1}+${j + 1}}=${selected.sign > 0 ? "+1" : "-1"}`)}；这两项之和为 ${tex(`${M().formatNum(matrix[i][j], 3)}\\times${selected.value < 0 ? `(${M().formatNum(selected.value, 3)})` : M().formatNum(selected.value, 3)}=${M().formatNum(sum, 3)}`)}。`, `The factored terms give the minor ${tex(`M_{${ij}}`)} with positional sign ${tex(`(-1)^{${i + 1}+${j + 1}}=${selected.sign > 0 ? "+1" : "-1"}`)}. Their combined contribution is ${tex(`${M().formatNum(matrix[i][j], 3)}\\times${selected.value < 0 ? `(${M().formatNum(selected.value, 3)})` : M().formatNum(selected.value, 3)}=${M().formatNum(sum, 3)}`)}.`)}</p>`;
    }

    function render() {
      renderMatrix();
      renderLeibniz();
      renderRoutes();
      const selected = cofactor(active.row, active.col);
      root.querySelector("[data-pos]").innerHTML = aEntry(active.row + 1, active.col + 1);
      root.querySelector("[data-mij]").textContent = M().formatNum(selected.minorValue, 3);
      root.querySelector("[data-sign]").textContent = selected.sign > 0 ? "+1" : "−1";
      root.querySelector("[data-cij]").textContent = M().formatNum(selected.value, 3);
      root.querySelector("[data-minor-table]").innerHTML = selected.minor
        .map((line) => `<tr>${line.map((value) => `<td>${value}</td>`).join("")}</tr>`)
        .join("");
      root.querySelector("[data-cut-label]").textContent = tr(`删去第 ${active.row + 1} 行与第 ${active.col + 1} 列`, `Delete row ${active.row + 1} and column ${active.col + 1}`);
      root.querySelectorAll("[data-board] span").forEach((span, index) => {
        const row = Math.floor(index / 3);
        const col = index % 3;
        span.classList.toggle("is-active", row === active.row && col === active.col);
      });
      const result = expansion(route.type, route.index);
      const omitted = result.allItems.length - result.items.length;
      root.querySelector("[data-route-title]").textContent = route.type === "row" ? tr(`沿第 ${route.index + 1} 行展开`, `Expand along row ${route.index + 1}`) : tr(`沿第 ${route.index + 1} 列展开`, `Expand along column ${route.index + 1}`);
      const explorer = root.querySelector("[data-route-reading]");
      explorer.hidden = !open();
      const wait = root.querySelector("[data-route-wait]");
      wait.hidden = open();
      if (!open()) {
        wait.textContent = gate?.picked && !(route.type === "row" && route.index === 1)
          ? tr("题目问的是第 2 行：点「第 2 行」，看它的各项怎样相加。", "The prediction is about row 2. Select Row 2 to see how its terms add up.")
          : tr("猜好之后，点「第 2 行」，看它的各项怎样相加。", "After making a prediction, select Row 2 to see how its terms add up.");
      }
      if (open()) {
        root.querySelector("[data-expand]").innerHTML = renderExpansionTiles(result);
        root.querySelector("[data-cost]").textContent = tr(`${result.items.length} 个非零余子式`, `${result.items.length} ${result.items.length === 1 ? "minor" : "minors"} to compute`);
        root.querySelector("[data-omitted]").textContent = omitted ? tr(`${omitted} 个零元素的项直接为 0。`, `${omitted} ${omitted === 1 ? "term vanishes" : "terms vanish"} because ${omitted === 1 ? "its entry is" : "their entries are"} zero.`) : tr("本路线没有零元素可省。", "This row or column contains no zero entries to skip.");
      }
      M().pulseClass(root.querySelector("[data-cij-card]"));
    }

    const board = root.querySelector("[data-board]");
    board.innerHTML = Array.from({ length: 9 }, (_, index) => {
      const row = Math.floor(index / 3);
      const col = index % 3;
      const plus = (row + col) % 2 === 0;
      return `<span class="${plus ? "plus" : "minus"}">${plus ? "+" : "−"}</span>`;
    }).join("");
    render();
    return () => controller.abort();
  }

  defineLessonRenderer("ch2", "cofactor-expansion", {
    formal(formal) {
      if (!formal) return;
      formal.innerHTML = formalShell(
        tr("从删行删列到按行列展开", "From deleting entries to cofactor expansion"),
        tr("三个对象要严格区分：余子矩阵是矩阵，余子式是它的行列式，代数余子式再加入位置符号。", "Keep three objects distinct: the minor submatrix, its determinant (the minor), and that determinant multiplied by its positional sign (the cofactor)."),
        module("01", tr("代数余子式", "Cofactors"), tr("位置符号把每条低阶路径接回原排列符号。", "The positional sign matches the signs in the smaller determinant to those in the original permutation expansion."), `
          <div class="ch2-def-stack">
            <article class="ch2-def"><span class="kicker">${tr("余子矩阵", "Minor submatrix")}</span><strong>${tr(`删去第 ${tex("i")} 行与第 ${tex("j")} 列`, `Delete row ${tex("i")} and column ${tex("j")}`)}</strong><p>${tr(`得到一个 ${tex("(n-1)")} 阶矩阵。`, `The remaining square matrix has order ${tex("n-1")}.`)}</p></article>
            <article class="ch2-def"><span class="kicker">${tr("余子式", "Minor")}</span><strong>${tex("M_{ij}")}</strong><p>${tr("对余子矩阵取行列式，结果是标量。", "Take the determinant of the minor submatrix to obtain a scalar.")}</p></article>
            <article class="ch2-def"><span class="kicker">${tr("代数余子式", "Cofactor")}</span><strong>${tex("A_{ij}=(-1)^{i+j}M_{ij}")}</strong><p>${tr(`棋盘符号由 ${tex("i+j")} 的奇偶决定。`, `The positional sign depends on whether ${tex("i+j")} is even or odd.`)}</p></article>
          </div>
        `) + module("02", tr("展开公式与路线选择", "Expansion formulas and choice of row or column"), tr("结果固定，计算量由所选方向决定。", "The result is the same for every row or column, but some expansions take less work."), `
          <div class="ch2-def-stack">
            <article class="ch2-def"><span class="kicker">${tr(`按第 ${tex("i")} 行`, `Along row ${tex("i")}`)}</span><strong>${display("\\det(A)=\\sum_{j=1}^{n}a_{ij}A_{ij}")}</strong><p>${tr(`第 ${tex("i")} 行中的每个元素与对应代数余子式配对。`, `Multiply each entry in row ${tex("i")} by its cofactor and add the products.`)}</p></article>
            <article class="ch2-def"><span class="kicker">${tr(`按第 ${tex("j")} 列`, `Along column ${tex("j")}`)}</span><strong>${display("\\det(A)=\\sum_{i=1}^{n}a_{ij}A_{ij}")}</strong><p>${tr("优先选择零多的方向，减少需要计算的低阶行列式。", "Choose a row or column with many zeros to reduce the number of smaller determinants you need to compute.")}</p></article>
          </div>
        `) + module("03", tr("交叉恒等式为什么等于零", "Why the cross sum is zero"), tr("把一行复制到另一行，再沿被替换行展开。", "Copy a row into a different row’s place and expand along the replaced row."), proofSteps([
          tr(`固定两行 ${tex("r\\ne s")}，考虑和 ${tex("\\sum_j a_{rj}A_{sj}")}。`, `Fix two distinct rows ${tex("r\\ne s")} and consider the sum ${tex("\\sum_j a_{rj}A_{sj}")}.`),
          tr(`构造一个新行列式：把原矩阵第 ${tex("s")} 行替换成第 ${tex("r")} 行，其余行保持不变。`, `Make a new matrix by replacing row ${tex("s")} with a copy of row ${tex("r")}, leaving all other rows unchanged.`),
          tr(`沿新矩阵第 ${tex("s")} 行展开，得到的正是 ${tex("\\sum_j a_{rj}A_{sj}")}。`, `Expand the new determinant along row ${tex("s")}. Its cofactors delete that row, so they are unchanged, and the result is exactly ${tex("\\sum_j a_{rj}A_{sj}")}.`),
          tr(`新矩阵的第 ${tex("r")}、${tex("s")} 行相同，所以其行列式为 0，交叉和也等于 0。`, `Rows ${tex("r")} and ${tex("s")} of the new matrix are equal. Its determinant is zero, so the cross sum is zero.`),
        ]) + misconception([
          tr(`棋盘符号帮助记忆，定义仍是 ${tex("(-1)^{i+j}")}。`, `The checkerboard is a mnemonic for the positional sign ${tex("(-1)^{i+j}")}.`),
          tr("一行中出现零只会消去相应项，不会自动使整个行列式为零。", "A zero entry removes its own term, not the entire determinant."),
          tr("展开式中的负贡献应作为独立带符号项读取，不能把‘+ −’当作新的运算规则。", "A negative product is a signed term. Adding it is just subtraction."),
        ])),
      );
    },
    interactive(root) {
      if (!root) return;
      root.innerHTML = `
        <h2>${tr("交互实验", "Interactive lab")}</h2>
        <div class="ch2-lab">
          <div class="ch2-lab-head"><h3>${tr("余子式 · 删去一行与一列", "Minors: delete a row and column")}</h3></div>
          <div data-cof-gate></div>
          <p class="ch2-lab-hint">${tr("点击元素后，横线与竖线划去对应行列；剩余元素保持相对位置组成余子矩阵。", "Select an entry. The horizontal and vertical lines cross out its row and column. The remaining entries keep their relative positions in the minor submatrix.")}</p>
          <div class="ch2-lab-grid ch2-cofactor-top">
            <div class="ch2-matrix-box ch2-cofactor-visual">
              <div class="ch2-cut-matrix" data-cut-matrix>
                <table class="ch2-matrix-table" data-cof-table aria-label="${tr("余子式选择矩阵", "Matrix for selecting an entry")}"></table>
                <i class="ch2-cut-line is-row" aria-hidden="true"></i>
                <i class="ch2-cut-line is-col" aria-hidden="true"></i>
              </div>
              <div class="ch2-cofactor-arrow" aria-hidden="true">→</div>
              <div class="ch2-minor-result">
                <span>${tr("剩余元素保持相对位置", "Keep the remaining entries in order")}</span>
                <table class="ch2-matrix-table ch2-minor-table" data-minor-table aria-label="${tr("余子矩阵", "Minor submatrix")}"></table>
              </div>
              <strong class="ch2-cut-label" data-cut-label></strong>
              <div class="ch2-sign-board"><span>${tr("位置符号", "Positional sign")}</span><div class="ch2-checkerboard" data-board aria-label="${tr("代数余子式符号棋盘", "Checkerboard of cofactor signs")}"></div></div>
            </div>
            <div class="ch2-side">
              <div class="ch2-meter is-2">
                <div class="ch2-meter-card"><strong>${tr("选中", "Selected entry")}</strong><span data-pos></span></div>
                <div class="ch2-meter-card"><strong>${tex("M_{ij}")}</strong><span data-mij></span></div>
                <div class="ch2-meter-card"><strong>${tr("位置符号", "Positional sign")}</strong><span data-sign></span></div>
                <div class="ch2-meter-card" data-cij-card><strong>${tex("A_{ij}")}</strong><span data-cij></span></div>
              </div>
              <div class="ch2-note">${tr("先在矩阵里任选一个元素，读取“余子矩阵 → 余子式 → 代数余子式”的对应关系。", "Select an entry and follow the sequence: submatrix, minor, cofactor.")}</div>
            </div>
          </div>
          <div class="ch2-leibniz" data-leibniz aria-live="polite"></div>
          <div class="ch2-route-explorer">
            <div class="ch2-presets ch2-route-list" data-route-list></div>
            <div class="ch2-note" data-route-wait>${tr("猜好之后，点「第 2 行」，看它的各项怎样相加。", "After making a prediction, select Row 2 to see how its terms add up.")}</div>
            <div class="ch2-note" data-route-reading hidden><strong data-route-title></strong> · <span data-cost></span><div class="ch2-cof-tiles" data-expand></div><span data-omitted></span></div>
          </div>
        </div>`;
      return mountCofactor(root);
    },
  });
})();
