(() => {
  "use strict";
  const M = () => window.Ch1Math;
  const sectionTwoText = (zh, en) => window.LAI18n?.english ? en : zh;
  const tex = (value) => (window.texInline ? window.texInline(String(value)) : String(value));
  const display = (value) => (window.texDisplay ? window.texDisplay(String(value)) : String(value));
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

  function renderFormal(el, section) {
    if (!el) return;
    const f = section.theory || {};
    const english = window.LAI18n?.english;
    const definitions = (f.definitions || []).slice(0, 3).map((item) => `<article class="definition-row"><strong>${item.title}</strong><p>${item.text}</p></article>`).join("");
    const pitfalls = (f.pitfalls || []).length ? `<div class="ch1-pitfalls"><strong>${english ? "Common pitfalls" : "常见误区"}</strong><ul>${f.pitfalls.slice(0, 3).map((item) => `<li>${item}</li>`).join("")}</ul></div>` : "";
    el.innerHTML = `<h2>${f.title || (english ? "Definitions and theorems" : "定理与概念")}</h2>
      <div class="lesson-formal-layout ch1-formal">
        ${f.intro ? `<p class="lesson-formal-intro">${f.intro}</p>` : ""}
        ${f.equation ? `<div class="ch1-formal-equation">${display(f.equation)}</div>` : ""}
        ${definitions ? `<div class="definition-stack">${definitions}</div>` : ""}
        ${pitfalls}
        ${f.note ? `<p class="ch1-next-note"><strong>${f.noteLabel || (english ? "Next section" : "下一节")}</strong>${f.note}</p>` : ""}
      </div>`;
  }

  function lab(el, title, description, controls, body) {
    el.innerHTML = `<h2>${window.LAI18n?.english ? "Interactive experiment" : "交互实验"}</h2><div class="ch1-lab">
      <div class="ch1-lab-head"><h3>${title}</h3><p>${description}</p></div>
      ${controls ? `<div class="ch1-controls">${controls}</div>` : ""}
      ${body}
    </div>`;
  }

  function selectButtons(root, selector, selected) {
    root.querySelectorAll(selector).forEach((button) => button.classList.toggle("is-active", button === selected));
  }

  function readStrip(root, key) {
    const inputs = [...root.querySelectorAll(`[data-${key}]`)];
    const values = inputs.map((input) => {
      try { input.setCustomValidity(""); return M().parseR(input.value); }
      catch (error) { input.setCustomValidity(sectionTwoText("请输入整数、小数或分数，如 -3/2", "Enter an integer, decimal, or fraction such as -3/2.")); return M().R(0); }
    });
    return M().normalizePoly(values);
  }

  window.Ch1UI = { tex, display, esc, renderFormal, lab, selectButtons, readStrip };

  // §2 — coefficient strip and exact convolution
  function mountCoefficients(root) {
    const state = { f: M().poly([2, -1, 0, 3]), g: M().poly([-2, 1, 1, -3]), mode: "mul", k: 3, scale: M().R(2) };
    const bounds = { xMin: -2.5, xMax: 2.5, yMin: -8, yMax: 8 };
    const inputLength = 5;
    function result() {
      if (state.mode === "add") return M().polyAdd(state.f, state.g);
      if (state.mode === "sub") return M().polySub(state.f, state.g);
      if (state.mode === "scale") return M().polyScale(state.f, state.scale);
      return M().polyMul(state.f, state.g);
    }
    function contributions() {
      const rows = [];
      if (state.mode !== "mul") return rows;
      for (let i = 0; i < state.f.length; i++) {
        const j = state.k - i;
        if (j < 0 || j >= state.g.length) continue;
        rows.push({ i, j, value: M().rMul(state.f[i], state.g[j]) });
      }
      return rows;
    }
    function paint(rebuildInputs = false) {
      const out = result();
      if (rebuildInputs) {
        root.querySelector("[data-f-strip]").innerHTML = M().coefficientStrip(state.f, { editable: true, key: "f", length: inputLength });
        root.querySelector("[data-g-strip]").innerHTML = M().coefficientStrip(state.g, { editable: true, key: "g", length: inputLength });
      }
      root.querySelector("[data-out-strip]").innerHTML = M().coefficientStrip(out);
      root.querySelector("[data-f-tex]").innerHTML = tex(M().formatPolyTex(state.f));
      root.querySelector("[data-g-tex]").innerHTML = tex(M().formatPolyTex(state.g));
      root.querySelector("[data-out-tex]").innerHTML = tex(M().formatPolyTex(out));
      const degreeLine = (p, name) => (M().isZeroPoly(p) ? `${tex(`\\deg ${name}`)} ${sectionTwoText("未定义（零多项式）", "is undefined (zero polynomial)")}` : tex(`\\deg ${name}=${M().deg(p)}`));
      root.querySelector("[data-deg-f]").innerHTML = degreeLine(state.f, "f");
      root.querySelector("[data-deg-g]").innerHTML = degreeLine(state.g, "g");
      root.querySelector("[data-deg-out]").textContent = M().isZeroPoly(out) ? sectionTwoText("未定义（零多项式）", "Undefined (zero polynomial)") : M().deg(out);
      root.querySelector("[data-k-value]").textContent = state.k;
      root.querySelector("[data-k-eq]").innerHTML = tex(`k=${state.k}`);
      const rows = contributions();
      root.querySelector("[data-contributions]").innerHTML = state.mode === "mul" ? (rows.length ? rows.map((row) => `<tr><td>${tex(`a_${row.i}`)}</td><td>${tex(`b_${row.j}`)}</td><td>${tex(M().formatRTex(row.value))}</td></tr>`).join("") : `<tr><td colspan="3">${sectionTwoText("该次数没有配对", "No pairs for this power")}</td></tr>`) : `<tr><td colspan="3">${window.LAI18n?.english ? `Switch to multiplication to see every pair with ${tex("i+j=k")}.` : `切换到乘法后查看 ${tex("i+j=k")} 的完整配对。`}</td></tr>`;
      const coefficient = out[state.k] || M().R(0);
      root.querySelector("[data-k-coeff]").innerHTML = tex(M().formatRTex(coefficient));
      root.querySelector("[data-scale-box]").hidden = state.mode !== "scale";
      root.querySelector("[data-k-box]").hidden = state.mode !== "mul";
      // the i+j=k contributions only describe a product; hide them for f±g and λf
      const analysis = root.querySelector(".ch1-coeff-analysis");
      if (analysis) analysis.hidden = state.mode !== "mul";
      M().drawPolynomial(root.querySelector(".ch1-stage:not(.ch1-zero-stage) canvas"), out, { bounds, caption: sectionTwoText("结果多项式的图像", "Resulting polynomial") });
    }
    root.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.matches("[data-f], [data-g]")) {
        state.f = readStrip(root, "f"); state.g = readStrip(root, "g"); paint(false);
      }
    });
    root.querySelector("[data-k]").addEventListener("input", (event) => { state.k = Number(event.target.value); paint(false); });
    root.querySelector("[data-scale]").addEventListener("change", (event) => { try { state.scale = M().parseR(event.target.value); event.target.setCustomValidity(""); } catch { event.target.setCustomValidity(sectionTwoText("请输入整数、小数或分数", "Enter an integer, decimal, or fraction.")); } paint(false); });
    root.querySelectorAll("[data-mode]").forEach((button) => button.addEventListener("click", () => { state.mode = button.dataset.mode; selectButtons(root, "[data-mode]", button); paint(false); }));
    root.querySelectorAll("[data-preset]").forEach((button) => button.addEventListener("click", () => {
      if (button.dataset.preset === "cancel") { state.f = M().poly([1, 0, 0, 2]); state.g = M().poly([0, 1, 0, -2]); state.mode = "add"; }
      else if (button.dataset.preset === "fraction") { state.f = M().poly(["1/2", "-3/2", 0, 1]); state.g = M().poly(["-1/2", "3/2", 1]); state.mode = "mul"; }
      else if (button.dataset.preset === "zero") { state.f = M().poly([0]); state.g = M().poly([1, 2]); state.mode = "add"; }
      else { state.f = M().poly([2, -1, 0, 3]); state.g = M().poly([-2, 1, 1, -3]); state.mode = "mul"; }
      root.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("is-active", b.dataset.mode === state.mode));
      paint(true);
    }));
    M().observeCanvas(root.querySelector(".ch1-stage:not(.ch1-zero-stage)"), () => paint(false));
    paint(true);
  }

  /*
   * §2 opening module: the section question “can the middle 0 be dropped?”.
   * f = 3x³ − x + 2 ↔ (2, −1, 0, 3). Dropping the 0 gives (2, −1, 3) ↔ 3x² − x + 2:
   * the 3 moves from the x³ slot to the x² slot, and the two curves differ
   * (f − h = 3x²(x − 1), equal only at x = 0 and x = 1; f(2) = 24, h(2) = 12).
   */
  function mountZeroModule(root) {
    const box = root.querySelector("[data-zero-module]");
    if (!box) return;
    const f = M().poly([2, -1, 0, 3]);
    const h = M().poly([2, -1, 3]);
    const bounds = { xMin: -1.6, xMax: 2.4, yMin: -4, yMax: 26 };
    let dropped = false;
    const stage = box.querySelector(".ch1-zero-stage");
    const canvas = stage.querySelector("canvas");
    const toggle = box.querySelector("[data-zero-toggle]");
    const after = box.querySelector("[data-zero-after]");
    const readout = box.querySelector("[data-zero-readout]");

    function draw() {
      const pal = M().getPalette ? M().getPalette() : null;
      const st = getComputedStyle(canvas);
      const v1 = st.getPropertyValue("--cv-v1").trim() || pal?.v1 || "#2a64a8";
      const v2 = st.getPropertyValue("--cv-v2").trim() || pal?.v2 || "#c4552f";
      const axis = st.getPropertyValue("--cv-axis").trim() || "#8a8d84";
      const series = [{ p: f, color: v1, width: 2.4 }];
      if (dropped) series.push({ p: h, color: v2, width: 2.4 });
      const points = dropped ? [{ x: 2, y: 24, color: v1, r: 4.5 }, { x: 2, y: 12, color: v2, r: 4.5 }] : [];
      const cam = M().drawPolynomial(canvas, f, { bounds, series, points, clipToBounds: true });
      const ctx = canvas.getContext("2d");
      ctx.save();
      ctx.font = "italic 600 14px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
      const put = (text, x, y, color, dx = 8, dy = 0) => { const p = cam.toScreen(x, y); ctx.fillStyle = color; ctx.fillText(text, p.x + dx, p.y + dy); };
      put("3x³ − x + 2", 1.62, 14.5, v1, -110, 0);
      if (dropped) {
        put("3x² − x + 2", -1.55, 15.5, v2, 0, 0);
        const top = cam.toScreen(2, 24);
        const bottom = cam.toScreen(2, 0);
        ctx.strokeStyle = axis; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(bottom.x, bottom.y); ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = "600 13px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
        put("24", 2, 24, v1, 9, 4);
        put("12", 2, 12, v2, 9, 4);
      }
      ctx.restore();
    }

    function paint() {
      after.hidden = !dropped;
      toggle.textContent = dropped ? sectionTwoText("恢复中间的 0", "Restore the middle 0") : sectionTwoText("删去中间的 0", "Remove the middle 0");
      readout.hidden = !dropped || !gate?.revealed;
      draw();
    }

    const gate = window.LAPredictGate?.mount(box.querySelector("[data-zero-gate]"), {
      root: box,
      manual: true,
      key: "visuals/ch1/section1-4-presentation.js#middle-zero",
      question: (window.LAI18n?.english ? `The coefficient sequence of ${tex("f(x)=3x^3-x+2")} is ${tex("(2,-1,0,3)")}. If you remove the middle zero to get ${tex("(2,-1,3)")}, does the sequence still represent the same polynomial?` : `${tex("f(x)=3x^3-x+2")} 的系数序列是 ${tex("(2,-1,0,3)")}。删去中间的 0，写成 ${tex("(2,-1,3)")}，还是同一个多项式吗？`),
      options: [
        [(window.LAI18n?.english ? `No. The 3 moves to the ${tex("x^2")} position, giving ${tex("3x^2-x+2")}.` : `不是：3 挪到了 ${tex("x^2")} 的位置，变成 ${tex("3x^2-x+2")}`), true, ""],
        [sectionTwoText("是：系数为 0 的项本来就不存在", "Yes. A term with coefficient zero is already absent."), false, (window.LAI18n?.english ? `The zero marks the position for ${tex("x^2")}. Removing it shifts every subsequent coefficient by one position.` : `0 本身不贡献，但它占着 ${tex("x^2")} 的位置；删掉后，后面的系数都往前挪一位。`)],
        [sectionTwoText("是：只是写法更短", "Yes. This is just a shorter way to write it."), false, (window.LAI18n?.english ? `${tex("(2,-1,3)")} represents ${tex("2-x+3x^2")}, which equals 12 at x = 2, whereas f(2) = 24.` : `${tex("(2,-1,3)")} 读作 ${tex("2-x+3x^2")}，在 x=2 处的值是 12，而 f(2)=24。`)],
        [sectionTwoText("只有次数变了，图像不变", "Only the degree changes; the graph stays the same."), false, sectionTwoText("两条曲线只在 x=0 和 x=1 处相交，其他地方都分开了。", "The curves intersect only at x = 0 and x = 1.")],
      ],
      right: (window.LAI18n?.english ? `✓ Entry ${tex("k")} (starting at 0) is the coefficient of ${tex("x^k")}. Keep the zero to preserve the positions of later coefficients. Two polynomials are equal precisely when coefficients at every power agree.` : `✓ 系数序列的第 ${tex("k")} 位就是 ${tex("x^k")} 的系数，位置本身就是次数。中间的 0 必须保留；两个多项式相等，指每个同次项的系数都相等。`),
    });

    toggle.addEventListener("click", () => {
      dropped = !dropped;
      if (dropped) gate?.acted();
      paint();
    });
    M().observeCanvas(stage, draw);
    paint();
  }

  function interactive2(el, section) {
    lab(el, sectionTwoText("系数带工作台", "Coefficient workbench"), section.interactive.description,
      `<button type="button" data-mode="mul" class="is-active">${tex("fg")}</button><button type="button" data-mode="add">${tex("f+g")}</button><button type="button" data-mode="sub">${tex("f-g")}</button><button type="button" data-mode="scale">${tex("\\lambda f")}</button><span class="ch1-control-separator"></span><button type="button" data-preset="default">${sectionTwoText("默认", "Default")}</button><button type="button" data-preset="cancel">${sectionTwoText("首项抵消", "Leading terms cancel")}</button><button type="button" data-preset="fraction">${sectionTwoText("分数系数", "Fractional coefficients")}</button><button type="button" data-preset="zero">${sectionTwoText("零多项式", "Zero polynomial")}</button>`,
      `<section class="ch1-learning-module ch1-zero-module" data-zero-module>
         <div class="ch1-module-heading"><span>01</span><div><h4>${sectionTwoText("中间的 0 能不能省掉", "Can you drop the middle zero?")}</h4></div></div>
         <div data-zero-gate></div>
         <div class="ch1-zero-body">
           <div class="ch1-zero-strips">
             <div class="ch1-zero-strip is-f"><b>${tex("f")}${sectionTwoText(" 的系数", " coefficients")}</b>${M().coefficientStrip(M().poly([2, -1, 0, 3]))}</div>
             <div class="ch1-zero-strip is-h" data-zero-after hidden><b>${sectionTwoText("删去 0 后", "After removing the zero")}</b>${M().coefficientStrip(M().poly([2, -1, 3]))}</div>
             <div class="ch1-zero-actions"><button type="button" class="ch3l-btn is-primary" data-zero-toggle>${sectionTwoText("删去中间的 0", "Remove the middle 0")}</button></div>
             <p class="ch1-zero-readout" data-zero-readout hidden>${window.LAI18n?.english ? `At ${tex("x=2")}, ${tex("f(2)=24")}, while ${tex("3\\cdot2^2-2+2=12")}. The difference is ${tex("3x^2(x-1)")}, which vanishes only at ${tex("x=0")} and ${tex("x=1")}.` : `${tex("x=2")} 时，${tex("f(2)=24")}，而 ${tex("3\\cdot2^2-2+2=12")}。两者之差 ${tex("3x^2(x-1)")}，只在 ${tex("x=0")}、${tex("x=1")} 处为 0。`}</p>
           </div>
           <div class="ch1-stage ch1-zero-stage"><canvas aria-label="${sectionTwoText("3x³−x+2 与 3x²−x+2 的图像", "Graphs of 3x³−x+2 and 3x²−x+2")}"></canvas></div>
         </div>
       </section>
       <div class="ch1-two-col"><div class="ch1-panel"><div><h4>${tex("f")}${sectionTwoText(" 的系数带", " coefficients")}</h4><div data-f-strip></div><div class="ch1-inline-equation">${tex("f=")}<span data-f-tex></span> · <span data-deg-f></span></div></div><div><h4>${tex("g")}${sectionTwoText(" 的系数带", " coefficients")}</h4><div data-g-strip></div><div class="ch1-inline-equation">${tex("g=")}<span data-g-tex></span> · <span data-deg-g></span></div></div><div data-scale-box hidden><label class="ch1-field">${tex("\\lambda")}${sectionTwoText("（支持分数）", " (fractions allowed)")}<input type="text" value="2" data-scale></label></div><div data-k-box hidden><label class="ch1-slider-row"><span>${sectionTwoText("结果次数 ", "Power in product: ")}${tex("k")}</span><input type="range" min="0" max="8" value="3" data-k><output data-k-value>3</output></label></div></div><div class="ch1-stage"><canvas aria-label="${sectionTwoText("结果多项式固定坐标图像", "Graph of the resulting polynomial on fixed axes")}"></canvas></div></div>
       <div class="ch1-result-band"><div><span>${sectionTwoText("结果", "Result")}</span><strong data-out-tex></strong><small>${sectionTwoText("次数：", "Degree: ")}<span data-deg-out></span></small></div><div data-out-strip></div></div>
       <div class="ch1-two-col"><div><h4>${sectionTwoText("指定次数贡献", "Contributing pairs")}</h4><div class="ch1-table-wrap"><table class="ch1-table"><thead><tr><th>${tex("f")}${sectionTwoText(" 项", " term")}</th><th>${tex("g")}${sectionTwoText(" 项", " term")}</th><th>${sectionTwoText("乘积", "Product")}</th></tr></thead><tbody data-contributions></tbody></table></div></div><div class="ch1-callout"><strong>${tex("[x^k](fg)")}${sectionTwoText(" 的当前值", "")}</strong><p>${sectionTwoText("当 ", "For ")}<span data-k-eq></span>${sectionTwoText(" 时，系数为 ", " the coefficient is ")}<span data-k-coeff></span>${sectionTwoText("。", ".")}</p><p class="ch1-muted">${sectionTwoText("输入允许整数、小数与分数，例如 −3/2；计算在有理数上精确完成。", "Enter integers, decimals, or fractions such as −3/2. All calculations are exact over the rationals.")}</p></div></div>`);
    mountCoefficients(el);
    mountZeroModule(el);
  }

  // §3 — division stepper

  // §4 — extended Euclid and Bezout

  defineLessonRenderer("ch1", "number-fields", { formal: renderFormal });
  defineLessonRenderer("ch1", "univariate-polynomials", { formal: renderFormal, interactive: interactive2 });
  defineLessonRenderer("ch1", "polynomial-divisibility", { formal: renderFormal });
  defineLessonRenderer("ch1", "gcd-polynomials", { formal: renderFormal });
})();
