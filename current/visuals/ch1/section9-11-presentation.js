(() => {
  const M = () => window.Ch1Math;
  const tex = (source) => (window.texInline ? window.texInline(source) : source);
  const listen = (...args) => window.ch1Listen?.(...args);

  function integerDivisors(value) {
    const n = Math.abs(Math.trunc(value));
    if (n === 0) return [0];
    const result = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) result.push(i);
    return result;
  }

  function rationalCandidates(poly) {
    const p = M().normalizePoly(poly);
    const constant = Math.abs(p[0].n);
    const leading = Math.abs(p[p.length - 1].n);
    const values = new Map();
    integerDivisors(constant).forEach((numerator) => {
      integerDivisors(leading).forEach((denominator) => {
        if (!denominator) return;
        [1, -1].forEach((sign) => {
          const candidate = M().R(sign * numerator, denominator);
          values.set(M().formatR(candidate), candidate);
        });
      });
    });
    return [...values.values()].sort(M().rCmp);
  }

  const L9 = (zh, en) => window.LAI18n?.english ? en : zh;

  function mountRationalLab(root) {
    const examples = {
      root: {
        label: "2x³+x²−x−1",
        poly: M().poly(["-1", "-1", "1", "2"]),
        note: L9("有理根定理给候选；每个候选仍需精确代入。", "The rational root theorem gives candidates. Evaluate the polynomial at each one to check."),
      },
      eisenstein: {
        label: "x⁵+10x+5",
        poly: M().poly(["5", "10", "0", "0", "0", "1"]),
        note: L9("取 p=5，满足艾森斯坦判别法的三个条件。", "The prime p = 5 satisfies all three conditions of Eisenstein’s criterion."),
      },
      quartic: {
        label: "x⁴+4",
        poly: M().poly(["4", "0", "0", "0", "1"]),
        note: L9("没有有理根，但它仍可分成两个二次式；用来阻止错误推理。", "No rational roots, but this quartic still factors into two quadratics."),
      },
    };
    let current = "root";
    let prime = 5;

    function eisenstein(poly, p) {
      const coefficients = poly.map((c) => c.d === 1 ? c.n : NaN);
      if (coefficients.some((c) => !Number.isInteger(c))) {
        return { applicable: false, checks: [false, false, false], message: L9("先清分母并本原化为整系数多项式。", "Clear denominators first. You can then divide out the common factor of the coefficients.") };
      }
      const top = coefficients.length - 1;
      const c1 = coefficients[top] % p !== 0;
      const c2 = coefficients.slice(0, top).every((c) => c % p === 0);
      const c3 = coefficients[0] % (p * p) !== 0;
      return {
        applicable: c1 && c2 && c3,
        checks: [c1, c2, c3],
        message: c1 && c2 && c3
          ? L9(`p=${p} 满足全部条件：在 ℚ[x] 中不可约。`, `All three conditions hold for p = ${p}: irreducible over the rationals.`)
          : L9(`p=${p} 未通过全部条件：这条判据没有给出结论，并不表示可约。`, `Not all conditions hold for p = ${p}: the test gives no verdict.`),
      };
    }

    function render() {
      const item = examples[current];
      const poly = item.poly;
      root.querySelector("[data-rational-poly]").innerHTML = tex(M().formatPolyTex(poly));
      root.querySelector("[data-rational-note]").textContent = item.note;
      const candidates = rationalCandidates(poly);
      root.querySelector("[data-candidate-count]").textContent = L9(`候选 ${candidates.length} 个（约分、去重、含正负）`, `${candidates.length} candidate${candidates.length === 1 ? '' : 's'} in lowest terms, with duplicates removed and both signs included.`);
      root.querySelector("[data-candidates]").innerHTML = candidates.map((candidate) => {
        const value = M().evalPoly(poly, candidate);
        const isRoot = M().rIsZero(value);
        return `<article class="ch1-candidate ${isRoot ? "is-root" : ""}">
          <strong>${tex(M().formatRTex(candidate))}</strong>
          <span>${tex(`f(${M().formatRTex(candidate)})=${M().formatRTex(value)}`)}</span>
          <em>${isRoot ? L9("是根", "Root") : L9("不是根", "Not a root")}</em>
        </article>`;
      }).join("") || `<p>${L9("常数项为 0 时先提出 x，再对剩余多项式使用定理。", "If the constant term is zero, factor out powers of x before listing the remaining candidates.")}</p>`;

      const result = eisenstein(poly, prime);
      const labels = [
        L9(`${prime} 不整除首项系数`, `${prime} does not divide the leading coefficient`),
        L9(`${prime} 整除其余所有系数（缺项 0 也计入）`, `${prime} divides every other coefficient, including zeros`),
        L9(`${prime ** 2} 不整除常数项`, `${prime ** 2} does not divide the constant term`),
      ];
      root.querySelector("[data-eisenstein-checks]").innerHTML = labels.map((label, index) => `
        <div class="ch1-check-row ${result.checks[index] ? "is-ok" : "is-bad"}">
          <span>${result.checks[index] ? "✓" : "×"}</span><p>${label}</p>
        </div>`).join("");
      const status = root.querySelector("[data-eisenstein-status]");
      status.textContent = result.message;
      status.className = `ch1-status ${result.applicable ? "is-ok" : "is-warn"}`;
      root.querySelector("[data-prime-value]").textContent = String(prime);
      root.querySelectorAll("[data-rational-example]").forEach((button) => button.classList.toggle("is-active", button.dataset.rationalExample === current));
      root.querySelectorAll("[data-prime]").forEach((button) => button.classList.toggle("is-active", Number(button.dataset.prime) === prime));
    }

    root.querySelectorAll("[data-rational-example]").forEach((button) => listen(button, "click", () => {
      current = button.dataset.rationalExample;
      render();
    }));
    root.querySelectorAll("[data-prime]").forEach((button) => listen(button, "click", () => {
      prime = Number(button.dataset.prime);
      render();
    }));
    render();
  }

  function monomialKey(exp) {
    return exp.join(",");
  }

  function canonical(expression) {
    const map = new Map();
    expression.forEach(({ c, e }) => {
      const key = monomialKey(e);
      map.set(key, (map.get(key) || 0) + c);
    });
    return [...map.entries()]
      .filter(([, coefficient]) => coefficient !== 0)
      .map(([key, c]) => ({ c, e: key.split(",").map(Number) }))
      .sort((a, b) => {
        const da = a.e.reduce((sum, value) => sum + value, 0);
        const db = b.e.reduce((sum, value) => sum + value, 0);
        if (da !== db) return db - da;
        for (let i = 0; i < a.e.length; i++) if (a.e[i] !== b.e[i]) return b.e[i] - a.e[i];
        return 0;
      });
  }

  function permute(expression, permutation) {
    return canonical(expression.map(({ c, e }) => ({ c, e: permutation.map((source) => e[source]) })));
  }

  function expressionEquals(a, b) {
    const A = canonical(a);
    const B = canonical(b);
    return A.length === B.length && A.every((term, index) => term.c === B[index].c && monomialKey(term.e) === monomialKey(B[index].e));
  }

  function expressionTex(expression) {
    const vars = ["x", "y", "z"];
    const terms = canonical(expression);
    if (!terms.length) return "0";
    return terms.map((term, index) => {
      const absolute = Math.abs(term.c);
      const factors = term.e.map((power, i) => {
        if (!power) return "";
        return power === 1 ? vars[i] : `${vars[i]}^{${power}}`;
      }).join("");
      const body = factors ? `${absolute === 1 ? "" : absolute}${factors}` : String(absolute);
      const sign = term.c < 0 ? "-" : index ? "+" : "";
      return `${sign}${body}`;
    }).join("");
  }

  const L11 = (zh, en) => window.LAI18n?.english ? en : zh;

  function mountSymmetry(root) {
    const expressions = {
      squares: {
        label: "x²+y²+z²",
        terms: [{ c: 1, e: [2, 0, 0] }, { c: 1, e: [0, 2, 0] }, { c: 1, e: [0, 0, 2] }],
      },
      orbit: {
        label: "Σsym x²y",
        terms: [
          [2,1,0],[2,0,1],[1,2,0],[0,2,1],[1,0,2],[0,1,2],
        ].map((e) => ({ c: 1, e })),
      },
      nonsym: {
        label: "x²+y",
        terms: [{ c: 1, e: [2,0,0] }, { c: 1, e: [0,1,0] }],
      },
      cyclic: {
        label: "x²y+y²z+z²x",
        terms: [{ c: 1, e: [2,1,0] }, { c: 1, e: [0,2,1] }, { c: 1, e: [1,0,2] }],
      },
    };
    const state = { current: "squares", permutation: [0,1,2], rewrite: "squares", step: 0 };
    const rewriteSteps = {
      squares: [
        { title: L11("目标", "Target"), formula: "x^2+y^2+z^2" },
        { title: L11("展开 σ₁²", "Expand σ₁²"), formula: "\\sigma_1^2=x^2+y^2+z^2+2\\sigma_2" },
        { title: L11("移项", "Rearrange"), formula: "x^2+y^2+z^2=\\sigma_1^2-2\\sigma_2" },
      ],
      orbit: [
        { title: L11("目标轨道和", "Target orbit sum"), formula: "\\sum_{sym}x^2y" },
        { title: L11("展开 σ₁σ₂", "Expand σ₁σ₂"), formula: "\\sigma_1\\sigma_2=\\sum_{sym}x^2y+3xyz" },
        { title: L11("识别 σ₃", "Identify σ₃"), formula: "\\sigma_1\\sigma_2=\\sum_{sym}x^2y+3\\sigma_3" },
        { title: L11("移项", "Rearrange"), formula: "\\sum_{sym}x^2y=\\sigma_1\\sigma_2-3\\sigma_3" },
      ],
    };

    function composePermutation(next) {
      state.permutation = next.map((source) => state.permutation[source]);
    }

    function render() {
      const item = expressions[state.current];
      const transformed = permute(item.terms, state.permutation);
      const unchanged = expressionEquals(item.terms, transformed);
      root.querySelector("[data-sym-before]").innerHTML = tex(expressionTex(item.terms));
      root.querySelector("[data-sym-after]").innerHTML = tex(expressionTex(transformed));
      root.querySelector("[data-permutation]").textContent = `${L11("当前变量顺序：", "Current variable order: ")}${state.permutation.map((index) => ["x","y","z"][index]).join(L11("，", ", "))}`;
      const status = root.querySelector("[data-sym-status]");
      status.textContent = unchanged ? L11("这次置换后保持不变", "Unchanged by this permutation") : L11("这次置换后改变", "Changed by this permutation");
      status.className = `ch1-status ${unchanged ? "is-ok" : "is-bad"}`;
      const allSymmetric = [[1,0,2],[0,2,1]].every((permutation) => expressionEquals(item.terms, permute(item.terms, permutation)));
      root.querySelector("[data-global-status]").textContent =
        state.current === "cyclic"
          ? L11("三循环保持不变，但换位 x↔y 会改变：循环对称不等于全对称。", "The 3-cycle leaves it unchanged, but swapping x and y changes it. It is not symmetric.")
          : allSymmetric
            ? L11("通过生成换位检查：全对称。", "Both generating transpositions leave it unchanged. It is symmetric.")
            : L11("存在换位使表达式改变：不是全对称。", "A transposition changes the expression. It is not symmetric.");
      root.querySelectorAll("[data-sym-expression]").forEach((button) => button.classList.toggle("is-active", button.dataset.symExpression === state.current));

      const steps = rewriteSteps[state.rewrite];
      state.step = Math.min(state.step, steps.length - 1);
      root.querySelector("[data-rewrite-step]").textContent = `${state.step + 1} / ${steps.length}`;
      root.querySelector("[data-rewrite-title]").textContent = steps[state.step].title;
      root.querySelector("[data-rewrite-formula]").innerHTML = tex(steps[state.step].formula);
      root.querySelector("[data-rewrite-prev]").disabled = state.step === 0;
      root.querySelector("[data-rewrite-next]").disabled = state.step === steps.length - 1;
      root.querySelectorAll("[data-rewrite-kind]").forEach((button) => button.classList.toggle("is-active", button.dataset.rewriteKind === state.rewrite));
      root.querySelector("[data-orbit]").innerHTML = expressions.orbit.terms.map((term) => `<span>${tex(expressionTex([term]))}</span>`).join("");
    }

    root.querySelectorAll("[data-sym-expression]").forEach((button) => listen(button, "click", () => {
      state.current = button.dataset.symExpression;
      state.permutation = [0,1,2];
      render();
    }));
    listen(root.querySelector("[data-swap-xy]"), "click", () => {
      composePermutation([1,0,2]);
      render();
    });
    listen(root.querySelector("[data-cycle]"), "click", () => {
      composePermutation([1,2,0]);
      render();
    });
    listen(root.querySelector("[data-permutation-reset]"), "click", () => {
      state.permutation = [0,1,2];
      render();
    });
    root.querySelectorAll("[data-rewrite-kind]").forEach((button) => listen(button, "click", () => {
      state.rewrite = button.dataset.rewriteKind;
      state.step = 0;
      render();
    }));
    listen(root.querySelector("[data-rewrite-prev]"), "click", () => {
      state.step -= 1;
      render();
    });
    listen(root.querySelector("[data-rewrite-next]"), "click", () => {
      state.step += 1;
      render();
    });
    listen(root.querySelector("[data-rewrite-reset]"), "click", () => {
      state.step = 0;
      render();
    });
    render();
  }

  function interactive9(el) {
    el.innerHTML = `<h2>${L9("交互实验", "Interactive Lab")}</h2><div class="ch1-lab">
      <div class="ch1-lab-head"><h3>${L9("有理根筛选器与素数透镜", "Testing Rational Roots and Prime Divisibility")}</h3><p>${L9("候选根显示精确代值；艾森斯坦判别法的条件不满足时只写“未判定”，绝不误报“可约”。", "Evaluate each rational-root candidate exactly. Try a prime in Eisenstein’s criterion: if any condition fails, the test gives no verdict.")}</p></div>
      <div class="ch1-control-groups">
        <div class="ch1-controls">
          <button type="button" class="is-active" data-rational-example="root">2x³+x²−x−1</button>
          <button type="button" data-rational-example="eisenstein">x⁵+10x+5</button>
          <button type="button" data-rational-example="quartic">${L9("x⁴+4 反例", "Counterexample: x⁴ + 4")}</button>
        </div>
        <div class="ch1-controls">
          <span>${L9("素数 p：", "Prime p:")}</span>
          <button type="button" data-prime="2">2</button>
          <button type="button" data-prime="3">3</button>
          <button type="button" class="is-active" data-prime="5">5</button>
        </div>
      </div>
      <div class="ch1-readout">
        <div>f = <strong data-rational-poly></strong></div>
        <p class="ch1-muted" data-rational-note></p>
      </div>
      <div class="ch1-lab-grid">
        <section class="ch1-panel">
          <h4>${L9("有理根候选", "Rational-Root Candidates")}</h4>
          <p class="ch1-muted" data-candidate-count></p>
          <div class="ch1-candidate-grid" data-candidates></div>
        </section>
        <section class="ch1-panel">
          <h4>${L9("艾森斯坦判别法：p=", "Eisenstein’s Criterion: p = ")}<span data-prime-value></span></h4>
          <div class="ch1-check-list" data-eisenstein-checks></div>
          <div><span data-eisenstein-status></span></div>
        </section>
      </div>
    </div>`;
    mountRationalLab(el);
  }

  function interactive11(el) {
    el.innerHTML = `<h2>${L11("交互实验", "Interactive Lab")}</h2><div class="ch1-lab">
      <div class="ch1-lab-head"><h3>${L11("置换轨道与 σ 改写", "Permutation Orbits and Rewriting in σ")}</h3><p>${L11("表达式先按指数向量规范化再比较。三循环与换位分开测试，避免把循环对称误当全对称。", "Combine like terms before comparing expressions. Test a 3-cycle and a transposition separately to see why cyclic invariance alone does not give symmetry.")}</p></div>
      <div class="ch1-controls">
        <button type="button" class="is-active" data-sym-expression="squares">x²+y²+z²</button>
        <button type="button" data-sym-expression="orbit">Σsym x²y</button>
        <button type="button" data-sym-expression="cyclic">${L11("循环对称反例", "Cyclic counterexample")}</button>
        <button type="button" data-sym-expression="nonsym">x²+y</button>
      </div>
      <div class="ch1-controls">
        <button type="button" data-swap-xy>${L11("换位 x↔y", "Swap x ↔ y")}</button>
        <button type="button" data-cycle>${L11("三循环 x→y→z→x", "Cycle x → y → z → x")}</button>
        <button type="button" data-permutation-reset>${L11("恢复变量顺序", "Reset variable order")}</button>
      </div>
      <div class="ch1-lab-grid">
        <section class="ch1-panel">
          <div class="ch1-readout">
            <div>${L11("原式：", "Original: ")}<strong data-sym-before></strong></div>
            <div>${L11("置换后：", "After the permutation: ")}<strong data-sym-after></strong></div>
            <div class="ch1-muted" data-permutation></div>
            <div><span data-sym-status></span></div>
            <p data-global-status></p>
          </div>
          <h4>${L11("x²y 的完整轨道", "Full orbit of x²y")}</h4>
          <div class="ch1-orbit" data-orbit></div>
        </section>
        <section class="ch1-panel">
          <div class="ch1-controls">
            <button type="button" class="is-active" data-rewrite-kind="squares">${L11("平方和改写", "Rewrite the sum of squares")}</button>
            <button type="button" data-rewrite-kind="orbit">${L11("六项轨道和改写", "Rewrite the six-term orbit sum")}</button>
          </div>
          <div class="ch1-rewrite-stage">
            <span>${L11("步骤 ", "Step ")}<strong data-rewrite-step></strong></span>
            <h4 data-rewrite-title></h4>
            <div data-rewrite-formula></div>
          </div>
          <div class="ch1-controls">
            <button type="button" data-rewrite-prev>${L11("上一步", "Previous")}</button>
            <button type="button" data-rewrite-next>${L11("下一步", "Next")}</button>
            <button type="button" data-rewrite-reset>${L11("重置", "Reset")}</button>
          </div>
        </section>
      </div>
    </div>`;
    mountSymmetry(el);
  }

  defineLessonRenderer("ch1", "rational-polynomials", { interactive: interactive9 });
  defineLessonRenderer("ch1", "symmetric-polynomials", { interactive: interactive11 });
})();