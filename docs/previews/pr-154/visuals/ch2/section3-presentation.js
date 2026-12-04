(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  const { M, tex, display, aEntry, productTermHtml, formalShell, module, proofSteps, misconception } = window.Ch2PresentationUtils;

  function mountSelectionGrid(root) {
    const controller = new AbortController();
    const { signal } = controller;
    const n = 3;
    let chosen = Array(n).fill(null);
    let triangular = false;
    let pathFrame = 0;
    const gate = window.LAPredictGate?.mount(root.querySelector("[data-term-gate]"), {
      root: root.querySelector(".ch2-lab"),
      manual: true,
      key: "visuals/ch2/section3-presentation.js#upper",
      question: tr("把矩阵换成上三角（主对角线下方全是 0）。六条合法路径里，有几条的乘积可能不为 0？", "Switch to an upper triangular matrix, with zeros below the main diagonal. How many of the six admissible products can be nonzero?"),
      options: [
        [tr("只有 1 条：主对角线", "Just one: the main diagonal"), true, ""],
        [tr("3 条：带正号的三条", "Three: the terms with plus signs"), false, tr("符号与是否为 0 无关；其余五条每条都至少经过一个对角线下方的 0。", "The sign does not determine whether a term vanishes. Each of the five nonidentity paths picks at least one zero below the diagonal.")],
        [tr("6 条都可能", "All six"), false, tr("除主对角线外，每条路径都要在某一行走到对角线左下方，那里是 0。", "Every path other than the main diagonal picks an entry below the diagonal in some row. That entry is zero.")],
        [tr("一条也没有", "None"), false, tr("主对角线不经过下方的 0，a₁₁a₂₂a₃₃ 一般不为 0。", "The main diagonal avoids those zeros; a₁₁a₂₂a₃₃ can be nonzero.")],
      ],
      right: tr(`✓ 五条路径都踩到对角线下方的 0，只剩主对角线：上三角行列式 ${tex("=a_{11}a_{22}a_{33}")}。`, `✓ Five paths pick a zero below the diagonal. Only the main diagonal can contribute: ${tex("\\det A=a_{11}a_{22}a_{33}")}.`),
      onReveal: () => paintTerms(),
    });

    // on an upper triangular matrix, the five paths that pick a zero are greyed out
    function paintTerms() {
      const open = triangular && (!gate || gate.revealed);
      root.querySelectorAll("[data-six]").forEach((button) => {
        const permutation = button.dataset.six.split("").map(Number);
        const zero = permutation.some((col, row) => row > col - 1);
        button.classList.toggle("is-zero-path", open && zero);
        button.querySelector(".ch2-term-zero")?.remove();
        if (open && zero) button.insertAdjacentHTML("beforeend", `<b class="ch2-term-zero">= 0</b>`);
      });
      const sum = root.querySelector("[data-six-sum]");
      if (sum) {
        sum.hidden = !open;
        sum.innerHTML = open ? tr(`五条路径为 0，${tex("\\det A=a_{11}a_{22}a_{33}")}`, `Five products vanish: ${tex("\\det A=a_{11}a_{22}a_{33}")}`) : "";
      }
    }

    function labelAt(row, col) {
      if (triangular && row > col) return tex("0");
      return aEntry(row + 1, col + 1);
    }

    function currentPermutation() {
      return chosen.every((col) => col !== null) ? chosen.map((col) => col + 1) : null;
    }

    function schedulePath() {
      cancelAnimationFrame(pathFrame);
      pathFrame = requestAnimationFrame(() => {
        const permutation = currentPermutation();
        const svg = root.querySelector("[data-term-path]");
        const scene = root.querySelector("[data-term-scene]");
        if (!permutation || !svg || !scene) {
          if (svg) svg.innerHTML = "";
          return;
        }
        // every path stays inside the matrix: one segment from each row's choice to the next row's
        const sceneRect = scene.getBoundingClientRect();
        const points = permutation.map((col, row) => {
          const node = root.querySelector(`[data-main-r="${row}"][data-main-c="${col - 1}"]`);
          const rect = node.getBoundingClientRect();
          return { x: rect.left - sceneRect.left + rect.width / 2, y: rect.top - sceneRect.top + rect.height / 2 };
        });
        svg.setAttribute("viewBox", `0 0 ${sceneRect.width} ${sceneRect.height}`);
        svg.innerHTML = points.slice(0, -1).map((point, index) => {
          const next = points[index + 1];
          return `<line x1="${point.x}" y1="${point.y}" x2="${next.x}" y2="${next.y}" />`;
        }).join("");
      });
    }

    function matrixRows() {
      return Array.from({ length: n }, (_, row) => `
        <tr>${Array.from({ length: n }, (_, col) => {
          const selected = chosen[row] === col;
          const usedElsewhere = chosen.some((value, otherRow) => otherRow !== row && value === col);
          const hit = selected && triangular && row > col;
          const zero = triangular && row > col;
          return `<td class="${selected ? "is-selected" : ""}${hit ? " is-zero-hit" : ""}${zero ? " is-zero-cell" : ""}${usedElsewhere ? " is-locked-col" : ""}"><button type="button" data-main-r="${row}" data-main-c="${col}" data-r="${row}" data-c="${col}" aria-pressed="${selected}" ${usedElsewhere && !selected ? "disabled" : ""}>${labelAt(row, col)}</button></td>`;
        }).join("")}</tr>
      `).join("");
    }

    function render() {
      const table = root.querySelector("[data-select-table]");
      const permutation = currentPermutation();
      table.innerHTML = matrixRows();

      table.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
          const row = Number(button.dataset.r);
          const col = Number(button.dataset.c);
          tour += 1;
          chosen[row] = chosen[row] === col ? null : col;
          const message = root.querySelector("[data-select-msg]");
          message.textContent = tr("继续选择：每行每列恰好一个。", "Keep going: choose one entry per row and per column.");
          message.className = "ch2-note";
          render();
        }, { signal });
      });

      if (!permutation) {
        root.querySelector("[data-perm-out]").textContent = tr("未完成", "Incomplete");
        root.querySelector("[data-term-out]").textContent = "—";
        root.querySelector("[data-sign-out]").textContent = "—";
        root.querySelector("[data-zero-out]").textContent = "—";
        root.querySelector("[data-term-path]").innerHTML = "";
        return;
      }
      const sign = M().signFromPerm(permutation);
      const containsForcedZero = triangular && permutation.some((col, row) => row > col - 1);
      root.querySelector("[data-perm-out]").textContent = permutation.join("");
      root.querySelector("[data-term-out]").innerHTML = productTermHtml(permutation);
      root.querySelector("[data-sign-out]").textContent = sign > 0 ? "+" : "−";
      root.querySelector("[data-zero-out]").textContent = containsForcedZero ? tr("合法，但贡献为 0", "Admissible; equals 0") : tr("合法，可能非零", "Admissible; may be nonzero");
      const message = root.querySelector("[data-select-msg]");
      message.textContent = containsForcedZero
        ? tr("这条路径满足每行每列各一次，因此是合法项；上三角结构使它选中了主对角线下方的零。", "The path uses each row and column once, so it is admissible. Its product is zero because it picks a zero below the main diagonal.")
        : tr("合法取项已完成：排列、乘积和符号已经同步。", "Admissible selection complete. Read off the permutation, sign, and product.");
      message.className = containsForcedZero ? "ch2-note is-zero" : "ch2-note is-positive";
      schedulePath();
    }

    /*
     * On the upper triangular matrix, walk the six paths one by one: each path is drawn on the
     * matrix and the zero below the diagonal it picks is circled; the main diagonal comes last.
     */
    let tour = 0;
    const TOUR = ["132", "213", "231", "312", "321", "123"];
    const markTerm = (key) => root.querySelectorAll("[data-six]").forEach((item) => item.classList.toggle("is-active", item.dataset.six === key));
    async function walkPaths() {
      const token = ++tour;
      for (const key of TOUR) {
        if (token !== tour || !triangular) return;
        chosen = key.split("").map((value) => Number(value) - 1);
        markTerm(key);
        render();
        if (!M().reducedMotion()) await new Promise((resolve) => setTimeout(resolve, 950));
      }
    }

    root.querySelector("[data-select-reset]").addEventListener("click", () => {
      tour += 1;
      chosen = Array(n).fill(null);
      render();
    }, { signal });
    root.querySelector("[data-select-231]").addEventListener("click", async () => {
      tour += 1;
      chosen = Array(n).fill(null);
      render();
      const path = [1, 2, 0];
      for (let row = 0; row < path.length; row += 1) {
        chosen[row] = path[row];
        render();
        if (!M().reducedMotion()) await new Promise((resolve) => setTimeout(resolve, 180));
      }
    }, { signal });
    root.querySelector("[data-triangle-toggle]").addEventListener("click", (event) => {
      triangular = !triangular;
      event.currentTarget.classList.toggle("is-active", triangular);
      event.currentTarget.textContent = triangular ? tr("恢复一般矩阵", "Restore general matrix") : tr("观察上三角矩阵", "Show upper triangular matrix");
      render();
      if (triangular) gate?.acted();
      paintTerms();
      if (triangular) walkPaths();
      else tour += 1;
    }, { signal });

    const terms = root.querySelector("[data-six-terms]");
    terms.innerHTML = M().permutations(3).map((permutation) => {
      const sign = M().signFromPerm(permutation);
      return `<button type="button" data-six="${permutation.join("")}" class="ch2-term-btn" aria-label="${tr(`排列 ${permutation.join("")} 对应项`, `Term for permutation ${permutation.join("")}`)}">${sign > 0 ? "+" : "−"}${productTermHtml(permutation)}</button>`;
    }).join("");
    terms.querySelectorAll("[data-six]").forEach((button) => {
      button.addEventListener("click", () => {
        tour += 1;
        chosen = button.dataset.six.split("").map((value) => Number(value) - 1);
        terms.querySelectorAll("button").forEach((item) => item.classList.toggle("is-active", item === button));
        render();
      }, { signal });
    });

    render();
    window.addEventListener("resize", schedulePath, { signal, passive: true });
    return () => {
      cancelAnimationFrame(pathFrame);
      controller.abort();
    };
  }

  defineLessonRenderer("ch2", "n-order-determinant", {
    formal(formal) {
      if (!formal) return;
      formal.innerHTML = formalShell(
        tr("n 阶定义：带符号的合法取项求和", "The determinant of order n: a signed sum"),
        tr("合法取项解决‘选哪些元素’，排列奇偶解决‘带什么符号’。两部分合在一起得到统一定义。", "The row and column rules tell us which entries to multiply. The permutation parity gives each product its sign. Together they define the determinant."),
        module("01", tr("Leibniz 定义", "Leibniz definition"), tr("每个排列生成且只生成一个乘积项。", "Each permutation gives exactly one product."), `
          <article class="ch2-def ch2-formula-block"><span class="kicker">${tr("定义", "Definition")}</span><strong>${display("\\det(A)=\\sum_{\\sigma\\in S_n}\\operatorname{sgn}(\\sigma)\\prod_{i=1}^{n}a_{i,\\sigma(i)}")}</strong><p>${tr(`求和范围 ${tex("S_n")} 包含全部 ${tex("n!")} 个排列。第 ${tex("i")} 行选择第 ${tex("\\sigma(i)")} 列，因此每行每列各出现一次。`, `The set ${tex("S_n")} contains all ${tex("n!")} permutations. In row ${tex("i")}, select column ${tex("\\sigma(i)")}; each row and column is used exactly once.`)}</p></article>
        `) + module("02", tr("从一般定义回到二阶与三阶", "The 2×2 and 3×3 cases"), tr(`熟悉公式只是列出较小 ${tex("n")} 的全部排列。`, `The familiar formulas simply list every permutation for small ${tex("n")}.`), `
          <div class="ch2-card-grid">
            <article class="ch2-card"><span class="kicker">${tex("n=2")}</span><h4>${tex("a_{11}a_{22}-a_{12}a_{21}")}</h4><p>${tr(`排列 ${tex("12")} 为偶，${tex("21")} 为奇。`, `Permutation ${tex("12")} is even and ${tex("21")} is odd.`)}</p></article>
            <article class="ch2-card"><span class="kicker">${tex("n=3")}</span><h4>${tr("三正三负，共六项", "Three plus, three minus")}</h4><p>${tr("对角线法则可辅助记忆三阶，定义仍来自六个排列。", "The diagonal rule is a mnemonic for the six terms given by the permutations.")}</p></article>
            <article class="ch2-card"><span class="kicker">${tr("合法与非零", "Admissible vs. nonzero")}</span><h4>${tr("两个概念必须分开", "An admissible term can vanish")}</h4><p>${tr("路径合法只说明下标结构正确；若选中零元素，该项仍贡献 0。", "Admissibility depends on the indices. If a path selects a zero entry, its contribution is zero.")}</p></article>
          </div>
          <article class="ch2-def ch2-formula-block"><span class="kicker">${tr("三阶完整展开", "The full 3×3 expansion")}</span><strong>${display("\\begin{aligned}\\det(A)={}&a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}\\\\&-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}\\end{aligned}")}</strong></article>
        `) + module("03", tr("上三角矩阵为什么只剩一项", "Why only one upper triangular term can survive"), tr("零结构会消去除恒等排列外的所有合法路径。", "The zeros make every term except the identity-permutation term vanish."), proofSteps([
          tr(`恒等排列 ${tex("\\sigma(i)=i")} 选择主对角线，得到 ${tex("a_{11}a_{22}\\cdots a_{nn}")}。`, `The identity permutation ${tex("\\sigma(i)=i")} selects the main diagonal and gives ${tex("a_{11}a_{22}\\cdots a_{nn}")}.`),
          tr(`若 ${tex("\\sigma")} 不是恒等排列，则必存在某个 ${tex("i")} 使 ${tex("\\sigma(i)<i")}。`, `If ${tex("\\sigma")} is not the identity, then ${tex("\\sigma(i)<i")} for some ${tex("i")}. Indeed, the sums of the indices and their images agree, so a strict increase at one index requires a decrease at another.`),
          tr(`上三角矩阵在 ${tex("i>j")} 时有 ${tex("a_{ij}=0")}，因此该排列项含有零因子。`, `In an upper triangular matrix, ${tex("a_{ij}=0")} whenever ${tex("i>j")}. This term therefore contains a zero factor.`),
          tr("所以只有恒等排列项可能非零，行列式等于主对角线乘积。", "Only the identity-permutation term can be nonzero, so the determinant is the product of the main diagonal entries."),
        ]) + misconception([
          tr("合法项必须同时满足每行与每列各一次；只满足列条件仍可能遗漏某一行。", "An admissible term must use every row and every column exactly once. Using every column still allows you to skip a row."),
          tr("对角线法则只适用于二阶与三阶；四阶及以上回到定义、性质与展开。", "Use the familiar diagonal rules only for 2×2 and 3×3 determinants. For larger matrices, use the definition, determinant properties, or cofactor expansion."),
          tr("上三角的非恒等路径同样合法，只是因零结构贡献 0。", "Nonidentity paths are still admissible in an upper triangular matrix. They contribute zero because they pick zero entries."),
        ])),
      );
    },
    interactive(root) {
      if (!root) return;
      root.innerHTML = `
        <h2>${tr("交互实验", "Interactive lab")}</h2>
        <div class="ch2-lab">
          <div class="ch2-lab-head"><h3>${tr("Leibniz 取项 · 从矩阵到一项", "From matrix to Leibniz term")}</h3></div>
          <div data-term-gate></div>
          <p class="ch2-lab-hint">${tr("每行选择一个元素。已经使用的列会被锁定；完成后依次读出排列、符号与乘积项。", "Choose one entry per row. Used columns are locked. Once the path is complete, read off its permutation, sign, and product.")}</p>
          <div class="ch2-term-workbench">
            <div class="ch2-term-scene" data-term-scene>
              <svg class="ch2-term-path" data-term-path aria-hidden="true"></svg>
              <div class="ch2-determinant-view">
                <span>${tr("原行列式", "Determinant")}</span>
                <table class="ch2-matrix-table ch2-term-matrix" data-select-table aria-label="${tr("三阶行列式取项网格", "Selection grid for a 3×3 determinant")}"></table>
              </div>
            </div>
            <div class="ch2-term-reading">
              <div class="ch2-term-flow" aria-live="polite">
                <span>${tr("排列", "Permutation")} <strong data-perm-out>${tr("未完成", "Incomplete")}</strong></span>
                <i>→</i><span>${tr("符号", "Sign")} <strong data-sign-out>—</strong></span>
                <i>→</i><span>${tr("乘积", "Product")} <strong data-term-out>—</strong></span>
                <i>→</i><span data-zero-out>—</span>
              </div>
              <div class="ch2-note" data-select-msg aria-live="polite">${tr("继续选择：每行每列恰好一个。", "Keep going: choose one entry per row and per column.")}</div>
              <div class="ch2-toolbar">
                <button type="button" data-select-reset>${tr("清空", "Clear")}</button>
                <button type="button" data-select-231>${tr("播放排列 231", "Show permutation 231")}</button>
                <button type="button" class="is-primary" data-triangle-toggle>${tr("观察上三角矩阵", "Show upper triangular matrix")}</button>
              </div>
            </div>
            <div class="ch2-term-index"><strong>${tr("六条合法路径", "Six admissible paths")}</strong><div data-six-terms></div><p class="ch2-six-sum" data-six-sum hidden></p></div>
          </div>
        </div>`;
      return mountSelectionGrid(root);
    },
  });
})();
