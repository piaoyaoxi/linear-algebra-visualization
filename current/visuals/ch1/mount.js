/* Chapter 1 lesson layer: §9–§11 theorem bands, each lab's task line and conclusion, and the §2 coefficient workbench layout. */
(() => {
  "use strict";

  if (window.Ch1UI?.renderFormal) {
    ["rational-polynomials", "multivariate-polynomials", "symmetric-polynomials"].forEach((sectionId) => {
      defineLessonRenderer("ch1", sectionId, { formal: window.Ch1UI.renderFormal });
    });
  }

  // One section-specific conclusion per lab, shown after the lab itself.
  const t = (source) => (window.texInline ? window.texInline(source) : source);
  const takeaways = {
    "univariate-polynomials": () => window.LAI18n?.english
      ? `Add or subtract coefficients at each power. The coefficient of ${t("x^k")} in the product is the sum of all ${t("a_ib_j")} with ${t("i+j=k")}.`
      : `加减按同次位置对齐；乘积中 ${t("x^k")} 的系数是所有满足 ${t("i+j=k")} 的 ${t("a_ib_j")} 之和。`,
    "polynomial-divisibility": () => window.LAI18n?.english
      ? `Dividing leading terms determines the next quotient term. Each subtraction leaves zero or strictly lowers the remainder's degree. At the end, ${t("f=qg+r")} and either ${t("r=0")} or ${t("\\deg r<\\deg g")}.`
      : `每一步用首项相除得到唯一的商项，余式次数严格下降；停止时 ${t("f=qg+r")}，且 ${t("r=0")} 或 ${t("\\deg r<\\deg g")}。`,
    "gcd-polynomials": () => window.LAI18n?.english
      ? `Taking remainders preserves common divisors. Normalize the last nonzero polynomial to get ${t("\\gcd(f,g)")}. Back-substitution gives ${t("s,t")} with ${t("sf+tg=\\gcd(f,g)")}.`
      : `取余不改变公因式；最后一个非零余式首一化就是 ${t("\\gcd(f,g)")}，回代得到的 ${t("s,t")} 满足 ${t("sf+tg=\\gcd(f,g)")}。`,
    "multiple-factors": () => window.LAI18n?.english
      ? `Two distinct roots stay simple, however close they are. Only when they coincide do they form a double root: the graph is tangent to the axis and ${t("\\gcd(f,f')\\ne1")}.`
      : `两根相距再近也是两个单根；只有精确重合时才成为二重根，此时曲线与横轴相切，${t("\\gcd(f,f')")} 也不再是 1。`,
    "polynomial-functions": () => window.LAI18n?.english
      ? `The remainder on dividing ${t("f")} by ${t("x-a")} is ${t("f(a)")}. A nonzero polynomial of degree ${t("n")} has at most ${t("n")} roots, and ${t("n+1")} points with distinct x-coordinates determine a unique polynomial of degree at most ${t("n")}.`
      : `${t("f")} 除以 ${t("x-a")} 的余式就是 ${t("f(a)")}；非零 ${t("n")} 次多项式至多有 ${t("n")} 个根；${t("n+1")} 个横坐标互异的点唯一确定次数不超过 ${t("n")} 的多项式。`,
    "complex-real-factorization": () => window.LAI18n?.english
      ? "Nonreal roots of real polynomials occur in conjugate pairs. Each pair gives a real quadratic factor with negative discriminant."
      : "实系数多项式的非实根成共轭对出现；一对共轭根合成一个判别式小于 0 的实二次因式。",
    "multivariate-polynomials": () => window.LAI18n?.english
      ? `The monomial ${t("x^iy^j")} corresponds to ${t("(i,j)")}. Multiplication adds exponent vectors; terms of the same total degree form one homogeneous component.`
      : `${t("x^iy^j")} 对应格点 ${t("(i,j)")}；单项式相乘时指数向量相加，总次数相同的项组成一个齐次部分。`,
  };

  function moduleHeading(number, title) {
    const heading = document.createElement("div");
    heading.className = "ch1-module-heading";
    heading.innerHTML = `<span>${number}</span><div><h4>${title}</h4></div>`;
    return heading;
  }

  function applyTask(section, lab) {
    const task = section.interactive?.task;
    const head = lab.querySelector(":scope > .ch1-lab-head");
    if (!head || !task) return;
    const line = head.querySelector(":scope > p");
    if (line) {
      line.classList.add("ch1-lab-task");
      line.innerHTML = task;
    }
  }

  function buildConclusion(section, lab) {
    const takeaway = takeaways[section.id];
    if (!takeaway) return;
    const conclusion = document.createElement("p");
    conclusion.className = "ch1-live-conclusion";
    conclusion.innerHTML = takeaway();
    lab.append(conclusion);
    // with a prediction box, the conclusion waits until the prediction is checked
    const gate = lab.querySelector(".ch3l-predict");
    if (!gate || gate.classList.contains("is-done")) return;
    conclusion.hidden = true;
    const observer = new MutationObserver(() => {
      if (!gate.classList.contains("is-done")) return;
      conclusion.hidden = false;
      observer.disconnect();
    });
    observer.observe(gate, { attributes: true, attributeFilter: ["class"] });
    window.ch1UseCleanup?.(() => observer.disconnect());
  }

  function installCoefficientHighlights(lab) {
    const update = () => {
      const mode = lab.querySelector("[data-mode].is-active")?.dataset.mode;
      lab.dataset.coefficientMode = mode || "add";
      lab.querySelectorAll(".ch1-strip-cell.is-contributor").forEach((cell) => cell.classList.remove("is-contributor"));
      if (mode !== "mul") return;
      lab.querySelectorAll("[data-contributions] tr").forEach((row) => {
        const cells = row.cells;
        if (!cells || cells.length < 2) return;
        const i = (cells[0].textContent.match(/\d+/) || [])[0];
        const j = (cells[1].textContent.match(/\d+/) || [])[0];
        if (i !== undefined) lab.querySelector(`[data-f="${i}"]`)?.closest(".ch1-strip-cell")?.classList.add("is-contributor");
        if (j !== undefined) lab.querySelector(`[data-g="${j}"]`)?.closest(".ch1-strip-cell")?.classList.add("is-contributor");
      });
    };
    const observer = new MutationObserver(update);
    const table = lab.querySelector("[data-contributions]");
    if (table) observer.observe(table, { subtree: true, childList: true, characterData: true });
    lab.addEventListener("click", () => queueMicrotask(update));
    lab.addEventListener("input", () => queueMicrotask(update));
    window.ch1UseCleanup?.(() => observer.disconnect());
    update();
  }

  function restructureCoefficientLab(lab) {
    if (lab.dataset.coefficientLayout === "true") return;
    const text = (zh, en) => window.LAI18n?.english ? en : zh;
    const controls = lab.querySelector(":scope > .ch1-controls");
    const pairs = [...lab.querySelectorAll(":scope > .ch1-two-col")];
    const sourcePair = pairs[0];
    const explanationPair = pairs[1];
    const sourcePanel = sourcePair?.querySelector(":scope > .ch1-panel");
    const stage = sourcePair?.querySelector(":scope > .ch1-stage");
    // the opening “middle 0” module keeps number 01; the workbench follows it
    const opener = lab.querySelector(":scope > [data-zero-module]");
    const n = (k) => String(k + (opener ? 1 : 0)).padStart(2, "0");
    const resultBand = lab.querySelector(":scope > .ch1-result-band");
    const fStrip = lab.querySelector("[data-f-strip]");
    const gStrip = lab.querySelector("[data-g-strip]");
    if (!controls || !sourcePanel || !stage || !resultBand || !fStrip || !gStrip || !explanationPair) return;

    const fBlock = fStrip.parentElement;
    const gBlock = gStrip.parentElement;
    const scaleBox = lab.querySelector("[data-scale-box]");
    const kBox = lab.querySelector("[data-k-box]");

    const workflow = document.createElement("div");
    workflow.className = "ch1-coeff-workflow";

    const editor = document.createElement("section");
    editor.className = "ch1-learning-module ch1-coeff-editor";
    editor.append(moduleHeading(n(1), text("输入系数", "Enter coefficients")));
    const editorGrid = document.createElement("div");
    editorGrid.className = "ch1-coeff-pair-grid";
    fBlock.classList.add("ch1-coeff-card", "is-f");
    gBlock.classList.add("ch1-coeff-card", "is-g");
    editorGrid.append(fBlock, gBlock);
    editor.append(editorGrid);

    const operation = document.createElement("section");
    operation.className = "ch1-learning-module ch1-coeff-operation";
    operation.append(moduleHeading(n(2), text("选择运算", "Choose an operation")));
    operation.append(controls);
    const parameterRow = document.createElement("div");
    parameterRow.className = "ch1-coeff-parameters";
    if (scaleBox) parameterRow.append(scaleBox);
    operation.append(parameterRow);

    const result = document.createElement("section");
    result.className = "ch1-learning-module ch1-coeff-result";
    result.append(moduleHeading(n(3), text("结果", "Result")));
    result.append(resultBand);

    const explanation = document.createElement("section");
    explanation.className = "ch1-learning-module ch1-coeff-analysis";
    explanation.append(moduleHeading(n(4), text("乘积中指定次数的全部贡献", "Contributions to one coefficient")));
    // the k slider sits above the table it drives (it was under the operation buttons, a
    // screen away from the table on a phone)
    if (kBox) {
      const kRow = document.createElement("div");
      kRow.className = "ch1-coeff-parameters";
      kRow.append(kBox);
      explanation.append(kRow);
    }
    const analysisGrid = document.createElement("div");
    analysisGrid.className = "ch1-coeff-analysis-grid";
    [...explanationPair.children].forEach((child) => analysisGrid.append(child));
    explanation.append(analysisGrid);

    const graph = document.createElement("details");
    graph.className = "ch1-graph-details";
    graph.open = false;
    graph.innerHTML = `<summary><span>${text("结果的函数图像", "Graph of the result")}</span></summary>`;
    graph.append(stage);

    // the graph of the result follows the result; the product's k-th coefficient comes last
    workflow.append(editor, operation, result, graph, explanation);
    // the section's question is the middle 0; the operations workbench folds away under it
    const more = document.createElement("details");
    more.className = "ch1-more-ops";
    more.innerHTML = `<summary><span>${text("更多运算", "More operations")}</span><small>${text("加、减、数乘与乘法：输入两组系数，读出结果的每一项", "Add, subtract, scale, or multiply. Enter two sets of coefficients to see each term of the result.")}</small></summary>`;
    more.append(workflow);
    more.addEventListener("toggle", () => { if (more.open) window.dispatchEvent(new Event("resize")); });
    (opener || lab.querySelector(":scope > .ch1-lab-head")).after(more);
    sourcePair.remove();
    explanationPair.remove();
    sourcePanel.remove();
    lab.dataset.coefficientLayout = "true";
    installCoefficientHighlights(lab);
  }

  function enhanceLesson(section, root) {
    const interactive = root.querySelector(`#${CSS.escape(section.id)}-interactive`);
    const lab = interactive?.querySelector(".ch1-lab");
    if (!lab || lab.dataset.ch1LearningReady === "true") return;
    lab.dataset.ch1LearningReady = "true";
    lab.classList.add("ch1-guided-lab", `ch1-section-${section.id}`);
    applyTask(section, lab);
    if (section.id === "univariate-polynomials") restructureCoefficientLab(lab);
    buildConclusion(section, lab);
  }

  function syncCoefficientDegreeLabels(root = document) {
    const slider = root.querySelector("[data-k]");
    if (!slider) return;
    root.querySelectorAll("[data-k-value]").forEach((node) => {
      node.textContent = slider.value;
    });
  }

  document.addEventListener("input", (event) => {
    if (event.target?.matches?.("[data-k]")) syncCoefficientDegreeLabels(document);
  });

  defineChapterEnhancer("ch1", (section, root) => {
    syncCoefficientDegreeLabels(root);
    enhanceLesson(section, root);
  });
})();
