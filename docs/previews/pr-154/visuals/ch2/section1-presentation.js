(() => {
  const { M, tex, display, aEntry, productTermHtml, formalShell, module, proofSteps, misconception, taskBox } = window.Ch2PresentationUtils;
  const t = (zh, en) => window.LAI18n?.english ? en : zh;
  // ---------- §1 ----------
  function mountDetMeter(root) {
    const controller = new AbortController();
    const { signal } = controller;
    const canvas = root.querySelector("[data-ch2-canvas]");
    // quarter steps keep every entry and det exact (det = 7/8 at the start)
    const state = { matrix: [[1, 0.5], [0.25, 1]], view: null, dragging: -1, animating: false, zoom: 1 };
    /*
     * The view is fixed: the origin sits in the middle and one grid square is always area 1,
     * so a bigger |det| is a bigger shape on screen. Zoom only changes how many squares fit.
     * At zoom 1 the columns' whole drag range (±2.5) is in view.
     */
    const ZOOMS = [0.55, 0.75, 1, 1.4, 2];
    let zoomIndex = 2;
    const zoomKey = {};
    function view() {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width || canvas.clientWidth || 520;
      const height = rect.height || canvas.clientHeight || 420;
      return { origin: { x: width / 2, y: height / 2 }, scale: (Math.min(width, height) / (2 * 2.75)) * state.zoom };
    }
    const snap = (x) => Math.round(x * 4) / 4;
    const lab = root.querySelector(".ch2-lab");
    const gate = window.LAPredictGate?.mount(root.querySelector("[data-orient-gate]"), {
      root: lab,
      key: "visuals/ch2/section1-presentation.js#orient",
      question: `${t("从第 1 列转到第 2 列（取较小的那个角）。如果这一转是顺时针的，", "Turn from column 1 to column 2 through the smaller angle. If the turn is clockwise, what is the sign of ")}${tex("\\det")}${t(" 的符号是什么？", "?")}`,
      options: [
        [t("负", "Negative"), true, ""],
        [t("正", "Positive"), false, t("逆时针才给正号。把第 2 列拖到第 1 列的另一侧，看紫色的转向弧。", "A counterclockwise turn gives a positive sign. Drag column 2 across the line through column 1 and watch the purple arc.")],
        [tex("\\det=0"), false, t("det=0 时两列共线，没有转角。", "When the columns are collinear, there is no clockwise or counterclockwise orientation to distinguish.")],
        [t("要看平行四边形面积多大", "It depends on the area"), false, t("面积给出 |det|，符号只由转向决定。", "The area gives the magnitude of det. The direction of the turn determines its sign.")],
      ],
      right: `${t("✓ 逆时针为正，顺时针为负，", "✓ Counterclockwise gives a positive determinant; clockwise gives a negative one. ")}${tex("|\\det|")}${t(" 是面积。两列共线时转角消失，", " gives the area. When the columns are collinear, ")}${tex("\\det=0")}${t("；拖着第 2 列穿过第 1 列所在的直线，转向弧随之翻转。", ". Drag column 2 across the line through column 1 to reverse the turn.")}`,
      onPick: () => { if (!state.animating) draw(state.matrix); },
      onReveal: () => { if (!state.animating) draw(state.matrix); },
    });
    // the turning arc names the sign rule, so it waits for a prediction and a first move
    const open = () => !gate || gate.revealed;
    // the sign of det answers the question: until a prediction, the readouts give only |det|
    const signed = () => !gate || gate.picked;
    const presets = {
      identity: [[1, 0], [0, 1]],
      scale2: [[2, 0], [0, 1]],
      shear: [[1, 1], [0, 1]],
      mirror: [[-1, 0], [0, 1]],
      collinear: [[1, 2], [0.5, 1]],
      negative2: [[-2, 0], [0, 1]],
    };

    function readControls() {
      return [
        [Number(root.querySelector('[data-key="a"]').value), Number(root.querySelector('[data-key="b"]').value)],
        [Number(root.querySelector('[data-key="c"]').value), Number(root.querySelector('[data-key="d"]').value)],
      ];
    }

    // labels = the settled matrix: while a preset slides, the sliders move but the numbers show where it lands
    function writeControls(matrix, labels = matrix) {
      const values = { a: [0, 0], b: [0, 1], c: [1, 0], d: [1, 1] };
      Object.entries(values).forEach(([key, [i, j]]) => {
        const input = root.querySelector(`[data-key="${key}"]`);
        const label = root.querySelector(`[data-val="${key}"]`);
        if (input) input.value = String(matrix[i][j]);
        if (label) label.textContent = M().formatFrac(labels[i][j]);
      });
    }

    function syncReadout(matrix) {
      const det = M().det2(matrix);
      const detStatus = M().detStatus(det);
      // a zero det has no sign, so the collapse status stays visible before the prediction
      const status = signed() || detStatus.key === "zero" ? detStatus : { label: "—", cls: "" };
      const detElement = root.querySelector("[data-det]");
      detElement.textContent = signed() ? M().formatFrac(det) : "?";
      detElement.className = status.cls;
      root.querySelector("[data-abs]").textContent = M().formatFrac(Math.abs(det));
      const statusElement = root.querySelector("[data-status]");
      statusElement.textContent = t(status.label, {
        positive: "Preserved",
        negative: "Reversed",
        zero: Math.abs(det) < M().EPS ? "Collapsed" : "Nearly collapsed",
      }[status.key] || status.label);
      statusElement.className = `ch2-status ${status.cls}`;
      const f = (x) => {
        const v = M().formatFrac(x).replace("−", "-").replace(/^(-?)(\d+)\/(\d+)$/, "$1\\tfrac{$2}{$3}");
        return x < 0 ? `(${v})` : v;
      };
      root.querySelector("[data-formula]").innerHTML = tex(`${f(matrix[0][0])}\\cdot${f(matrix[1][1])}-${f(matrix[0][1])}\\cdot${f(matrix[1][0])}`);
      const hint = root.querySelector("[data-zero-hint]");
      hint.hidden = Math.abs(det) > 0.25;
      if (!hint.hidden) hint.textContent = Math.abs(det) < M().EPS ? t("两列已经共线：二维面积完全消失。", "The columns are collinear. The area is zero.") : t("接近零：继续拖动会穿过维度塌缩边界。", "Near zero. Drag a column across the line through the other to see the area collapse.");
      M().pulseClass(root.querySelector("[data-det-card]"));
    }

    function paint(matrix) {
      const det = M().det2(state.target || matrix);
      state.view = M().drawTransformScene(canvas, matrix, {
        firstLabel: t("第 1 列", "Column 1"),
        secondLabel: t("第 2 列", "Column 2"),
        caption: `${signed() ? `det = ${M().formatFrac(det)}` : `|det| = ${M().formatFrac(Math.abs(det))}`}${t(" · 一格面积为 1", " · Grid square area: 1")}`,
        orientation: open(),
        minorGrid: true,
        // keep labels clear of the zoom control in the top-right corner
        avoid: [{ x: canvas.getBoundingClientRect().width - 140, y: 0, w: 140, h: 48 }],
        ...view(),
      });
    }

    function draw(matrix) {
      paint(matrix);
      writeControls(matrix, state.target || matrix);
      syncReadout(state.target || matrix);
    }

    // a new preset interrupts a running one: it starts from where the columns are now
    let run = 0;
    async function goTo(target) {
      const id = ++run;
      M().cancelAnim(canvas);
      const from = M().cloneMat(state.matrix);
      state.animating = true;
      state.target = M().cloneMat(target);
      writeControls(state.matrix, target);
      syncReadout(target);
      try {
        await M().animateTo(canvas, from, target, 650, (current) => {
          state.matrix = M().cloneMat(current);
          paint(current);
          writeControls(current, target);
        });
        if (id !== run) return;
        state.matrix = M().cloneMat(target);
        state.target = null;
        draw(state.matrix);
      } finally {
        if (id === run) {
          state.animating = false;
          state.target = null;
        }
      }
    }

    root.querySelectorAll("[data-key]").forEach((input) => {
      input.addEventListener("input", () => {
        if (state.animating) return;
        state.matrix = readControls();
        draw(state.matrix);
      }, { signal });
    });

    root.querySelectorAll("[data-preset]").forEach((button) => {
      button.addEventListener("click", () => {
        root.querySelectorAll("[data-preset]").forEach((item) => item.classList.toggle("is-active", item === button));
        goTo(presets[button.dataset.preset]);
      }, { signal });
    });

    // zooming is not an action on the columns: it neither counts for the prediction nor moves them
    root.querySelectorAll("[data-zoom]").forEach((button) => {
      ["pointerup", "click"].forEach((type) => button.addEventListener(type, (event) => event.stopPropagation(), { signal }));
      button.addEventListener("click", () => {
        const step = Number(button.dataset.zoom);
        zoomIndex = step ? M().clamp(zoomIndex + step, 0, ZOOMS.length - 1) : 2;
        root.querySelector('[data-zoom="-1"]').disabled = zoomIndex === 0;
        root.querySelector('[data-zoom="1"]').disabled = zoomIndex === ZOOMS.length - 1;
        M().animateTo(zoomKey, state.zoom, ZOOMS[zoomIndex], 260, (z) => {
          state.zoom = z;
          paint(state.matrix);
        });
      }, { signal });
    });

    const nearEnd = (event) => {
      const rect = canvas.getBoundingClientRect();
      const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      const distances = state.view.endpoints.map((end) => Math.hypot(end.x - point.x, end.y - point.y));
      const nearest = distances[0] <= distances[1] ? 0 : 1;
      return distances[nearest] > 34 ? -1 : nearest;
    };

    canvas.addEventListener("pointerdown", (event) => {
      if (state.animating || !state.view) return;
      const nearest = nearEnd(event);
      if (nearest < 0) return;
      state.dragging = nearest;
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add("is-dragging");
    }, { signal });

    canvas.addEventListener("pointermove", (event) => {
      if (state.dragging < 0 && state.view && event.pointerType === "mouse") canvas.classList.toggle("is-grabbable", !state.animating && nearEnd(event) >= 0);
      if (state.dragging < 0 || !state.view) return;
      const rect = canvas.getBoundingClientRect();
      const x = snap(M().clamp((event.clientX - rect.left - state.view.origin.x) / state.view.scale, -2.5, 2.5));
      const y = snap(M().clamp(-(event.clientY - rect.top - state.view.origin.y) / state.view.scale, -2.5, 2.5));
      if (state.dragging === 0) {
        state.matrix[0][0] = x;
        state.matrix[1][0] = y;
      } else {
        state.matrix[0][1] = x;
        state.matrix[1][1] = y;
      }
      draw(state.matrix);
    }, { signal });

    const stopDrag = () => {
      state.dragging = -1;
      canvas.classList.remove("is-dragging");
    };
    canvas.addEventListener("pointerup", stopDrag, { signal });
    canvas.addEventListener("pointercancel", stopDrag, { signal });
    window.addEventListener("resize", () => document.body.contains(canvas) && draw(state.matrix), { signal, passive: true });

    draw(state.matrix);
    // the subscript labels use KaTeX's fonts; redraw once they are ready
    document.fonts?.ready.then(() => document.body.contains(canvas) && !state.animating && draw(state.matrix));
    return () => {
      controller.abort();
      M().cancelAnim(canvas);
      M().cancelAnim(zoomKey);
    };
  }

  defineLessonRenderer("ch2", "determinant-intro", {
    formal(formal) {
      if (!formal) return;
      formal.innerHTML = formalShell(
        t("从平行四边形到有向面积", "From parallelograms to signed area"),
        `${t("二维图像负责建立直觉：矩阵的两列决定变换后的两条生成边。一般 ", "The columns of the matrix are the two edges that generate the image of the unit square. Section 3 defines the determinant of order ")}${tex("n")}${t(" 阶结论将在 §3 通过排列求和定义得到严格支撑。", " using a sum over permutations.")}`,
        module("01", t("二阶公式的几何落点", "The geometry of the 2 × 2 formula"), t("同一公式同时读取面积、方向与塌缩。", "One formula captures area, orientation, and dimension collapse."), `
          <div class="ch2-def-stack">
            <article class="ch2-def"><span class="kicker">${t("公式", "Formula")}</span><strong>${display("\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=ad-bc")}</strong><p>${t("两列张成的平行四边形有向面积为 ", "The signed area of the parallelogram spanned by the columns is ")}${tex("ad-bc")}${t("，普通面积取绝对值。", ". Take the absolute value to get the ordinary area.")}</p></article>
            <article class="ch2-def"><span class="kicker">${t("符号", "Sign")}</span><strong>${t("正号保持定向，负号翻转定向", "Positive preserves orientation; negative reverses it")}</strong><p>${t("符号记录有序基的方向；它不把普通几何面积变成负数。", "The sign records the orientation of the ordered columns. Ordinary area is always nonnegative.")}</p></article>
            <article class="ch2-def"><span class="kicker">${t("零值", "Zero")}</span><strong>${t("共线使二维面积消失", "Collinear columns give zero area")}</strong><p>${t("两列线性相关时，输出只能落在直线或点上，完整二维信息无法恢复。", "When the two columns are linearly dependent, the image is a line or a point. The transformation cannot be inverted.")}</p></article>
          </div>
        `) +
        module("02", t("从零值连接到可逆与唯一解", "Zero determinants, invertibility, and unique solutions"), t("三个表述描述同一个二维边界。", "Three ways to recognize when a plane collapses."), proofSteps([
          `${tex("\\det(A)=0")}${t(" 表示两列张成的平行四边形面积为 0。", " means the parallelogram spanned by the columns has area zero.")}`,
          t("面积为 0 等价于两列共线，因此列向量线性相关。", "The area is zero exactly when the columns are collinear, so the columns are linearly dependent."),
          t("列向量无法构成平面的基，变换会丢失一个方向。", "The columns do not form a basis of the plane. The image loses at least one dimension."),
          `${t("丢失方向后无法唯一撤回，方程 ", "Once a dimension is lost, the map cannot be inverted. The equation ")}${tex("Ax=b")}${t(" 也不再对所有 ", " cannot have exactly one solution for any ")}${tex("b")}${t(" 保证唯一解。", ".")}`,
        ]) + misconception([
          `${tex("\\det(A)=1")}${t(" 只说明有向面积倍率为 1，并不要求 ", " means that signed area is unchanged. It does not require ")}${tex("A=E")}${t("。", ".")}`,
          `${tex("\\det<0")}${t(" 表示定向翻转；普通面积仍为 ", " means orientation is reversed. The ordinary area of the transformed unit square is still ")}${tex("|\\det|")}${t("。", ".")}`,
        ]) + taskBox(t("试一试", "Try it"), `${t("在下面的实验里拖动一列，让 ", "In the experiment below, drag a column so that ")}${tex("\\det")}${t(" 连续穿过 0：", " passes through zero. Watch ")}${tex("|\\det|")}${t(" 连续地缩到 0 再变大，定向在 0 的两侧相反。", " shrink to zero and then grow again. The orientations on either side of zero are opposite.")}`)),
      );
    },
    interactive(root) {
      if (!root) return;
      root.innerHTML = `
        <h2>${t("交互实验", "Interactive experiment")}</h2>
        <div class="ch2-lab">
          <div class="ch2-lab-head"><h3>${t("有向面积 · 拖动两列", "Signed area: drag the columns")}</h3></div>
          <div data-orient-gate></div>
          <p class="ch2-lab-hint">${t("拖动两根列向量的端点（每次四分之一格），也可以使用滑杆与预设。视角固定，一格面积为 1，平行四边形占几格，", "Drag either column tip in quarter-grid steps, or use the sliders and presets. Grid square area: 1, so the number of squares the parallelogram covers is ")}${tex("|\\det|")}${t(" 就是几；猜过并动手后，紫色弧标出从第 1 列到第 2 列的转向。", ". Make a prediction and move a column to reveal the purple arc from column 1 to column 2.")}</p>
          <div class="ch2-lab-grid ch2-area-layout">
            <div class="ch2-stage"><canvas data-ch2-canvas aria-label="${t("可拖动两列向量的有向面积画布", "Signed area diagram with draggable column vectors")}"></canvas><div class="ch2-zoom" role="group" aria-label="${t("缩放视图", "Diagram zoom")}"><button type="button" data-zoom="-1" aria-label="${t("缩小", "Zoom out")}">−</button><button type="button" data-zoom="0" aria-label="${t("恢复原始大小", "Reset zoom")}">1:1</button><button type="button" data-zoom="1" aria-label="${t("放大", "Zoom in")}">+</button></div></div>
            <div class="ch2-side">
              <div class="ch2-meter">
                <div class="ch2-meter-card" data-det-card><strong>${tex("\\det")}</strong><span data-det>1</span></div>
                <div class="ch2-meter-card"><strong>${tex("|\\det|")}</strong><span data-abs>1</span></div>
                <div class="ch2-meter-card"><strong>${t("状态", "Status")}</strong><span data-status class="ch2-status is-positive">${t("方向保持", "Preserved")}</span></div>
              </div>
              <div class="ch2-note">${t("计算：", "Calculation: ")}<strong data-formula></strong></div>
              <div class="ch2-note is-zero" data-zero-hint hidden></div>
              <div class="ch2-sliders">
                ${["a", "b", "c", "d"].map((key) => `<label><span>${tex(key)}</span><input data-key="${key}" type="range" min="-2.5" max="2.5" step="0.25" aria-label="${t("矩阵元素 ", "Matrix entry ")}${key}" /><span data-val="${key}">0</span></label>`).join("")}
              </div>
              <div class="ch2-side-presets">
                <span>${t("预设", "Presets")}</span>
                <div class="ch2-presets">
                  <button type="button" data-preset="identity">${t("单位", "Identity")}</button>
                  <button type="button" data-preset="scale2">${t("面积 ", "Area ")}${tex("\\times2")}</button>
                  <button type="button" data-preset="shear">${t("剪切 ", "Shear ")}${tex("\\det=1")}</button>
                  <button type="button" data-preset="mirror">${t("镜像", "Reflect")}</button>
                  <button type="button" data-preset="collinear">${t("共线", "Collinear")}</button>
                  <button type="button" data-preset="negative2">${t("镜像 ", "Reflect ")}${tex("\\times2")}</button>
                </div>
              </div>
            </div>
          </div>
        </div>`;
      return mountDetMeter(root);
    },
  });

})();
