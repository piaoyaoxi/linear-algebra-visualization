(() => {
  const M = () => window.Ch3Math;
  const tex = (source) => M().tex(source);
  const texD = (source) => M().texD(source);
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;

  function formalShell(title, lead, body) {
    return `<h2>${title}</h2><div class="ch3-formal"><p class="ch3-formal-lead">${lead}</p>${body}</div>`;
  }
  function module(number, title, subtitle, body) {
    return `<section class="ch3-module"><div class="ch3-module-heading"><span>${number}</span><div><h3>${title}</h3><p>${subtitle}</p></div></div>${body}</section>`;
  }
  function cards(items) {
    return `<div class="ch3-card-grid">${items.map(([kicker, title, text]) => `<article class="ch3-card"><span class="kicker">${kicker}</span><h4>${title}</h4><p>${text}</p></article>`).join("")}</div>`;
  }

  function formalHigherDegree(root) {
    if (!root) return;
    root.innerHTML = formalShell(
      tr("选学：结式消元", "Optional: Elimination by Resultants"),
      tr("消元的三个动作照样适用：消去一个变量，回代求另一个变量，最后验解。运算对象从线性方程的行换成了一元多项式的系数表。", "The same three steps still apply: eliminate a variable, substitute to find the other, and verify each solution. Instead of rows of a linear system, work with coefficient lists of single-variable polynomials."),
      module(
        "01",
        tr("Sylvester 矩阵与结式", "The Sylvester matrix and resultant"),
        tr("公共根问题被编码为一个行列式", "A determinant detects common roots"),
        tr(`<div class="ch3-theorem-row"><div>${texD(String.raw`\operatorname{Res}_x(f,g)=\det S_x(f,g)`)}</div><p>把 ${tex("f")}、${tex("g")} 按 ${tex("x")} 的次数排列系数并错位堆叠，得到 Sylvester 矩阵。次数正常时，行列式为零恰好表示两多项式关于 ${tex("x")} 有公共根。</p></div>`, `<div class="ch3-theorem-row"><div>${texD(String.raw`\operatorname{Res}_x(f,g)=\det S_x(f,g)`)}</div><p>List the coefficients of ${tex("f")} and ${tex("g")} in descending powers of ${tex("x")}, then stack shifted copies to form the Sylvester matrix. When specialization preserves the degrees, its determinant vanishes exactly when the polynomials share a root over an algebraic closure.</p></div>`),
      ) +
        module(
          "02",
          tr("结式只负责候选", "The resultant gives candidates"),
          tr("完整解还需要回代与边界检查", "Back-substitute and check for degenerate cases"),
          cards([
            [tr("选择", "Choose"), tr("先选消元变量", "Choose the variable to eliminate"), tr("优先选择次数较低、系数较简单的方向。", "Look for lower degrees and simpler coefficients.")],
            [tr("候选", "Find candidates"), tr("解结式多项式", "Solve the resultant equation"), tr("得到被保留变量的可能取值，包含重根和复根信息。", "Find candidate values for the retained variable, including repeated and complex roots.")],
            [tr("确认", "Verify"), tr("逐点回代验解", "Substitute and check each point"), tr("求另一坐标，并排除退化或变形过程产生的伪候选。", "Find the other coordinate. Discard spurious candidates, including those caused by a drop in degree.")],
          ]),
        ),
    );
  }

  const PRESETS = {
    crossing: {
      label: tr("圆与割线", "Circle and secant"),
      equations: ["x^2+y^2-1=0", "x-y=0"],
      describe: tr(`单位圆与直线 ${tex("x=y")} 有两个横截交点。`, `The unit circle and the line ${tex("x=y")} meet transversely at two points.`),
      // the question asks how many solutions this system has: before a guess, no count and no line
      cover: tr(`第一条是单位圆，第二条是直线 ${tex("x=y")}。`, `The first equation describes the unit circle; the second describes the line ${tex("x=y")}.`),
      modes: {
        x: {
          variable: "x",
          kept: "y",
          polys: ["f=x^2+(y^2-1)", "g=x-y"],
          sylvester: String.raw`\begin{bmatrix}1&0&y^2-1\\1&-y&0\\0&1&-y\end{bmatrix}`,
          resultant: "2y^2-1",
          candidateText: "y=\\pm\\dfrac{\\sqrt2}{2}",
          lines: [{ value: Math.SQRT1_2, label: "y = √2/2" }, { value: -Math.SQRT1_2, label: "y = −√2/2" }],
        },
        y: {
          variable: "y",
          kept: "x",
          polys: ["f=y^2+(x^2-1)", "g=y-x"],
          sylvester: String.raw`\begin{bmatrix}1&0&x^2-1\\1&-x&0\\0&1&-x\end{bmatrix}`,
          resultant: "2x^2-1",
          candidateText: "x=\\pm\\dfrac{\\sqrt2}{2}",
          lines: [{ value: Math.SQRT1_2, label: "x = √2/2" }, { value: -Math.SQRT1_2, label: "x = −√2/2" }],
        },
      },
      candidates: [
        { x: Math.SQRT1_2, y: Math.SQRT1_2, multiplicity: 1, tex: "\\left(\\tfrac{\\sqrt2}{2},\\tfrac{\\sqrt2}{2}\\right)" },
        { x: -Math.SQRT1_2, y: -Math.SQRT1_2, multiplicity: 1, tex: "\\left(-\\tfrac{\\sqrt2}{2},-\\tfrac{\\sqrt2}{2}\\right)" },
      ],
      // points where a candidate line meets the circle but not the line x = y
      rejected: [
        { x: -Math.SQRT1_2, y: Math.SQRT1_2, tex: "\\left(-\\tfrac{\\sqrt2}{2},\\tfrac{\\sqrt2}{2}\\right)", why: "x-y=-\\sqrt2\\ne0" },
        { x: Math.SQRT1_2, y: -Math.SQRT1_2, tex: "\\left(\\tfrac{\\sqrt2}{2},-\\tfrac{\\sqrt2}{2}\\right)", why: "x-y=\\sqrt2\\ne0" },
      ],
      curve: "circle-line",
    },
    tangent: {
      label: tr("抛物线与切线", "Parabola and tangent"),
      equations: ["y-x^2=0", "y-2x+1=0"],
      describe: tr(`抛物线 ${tex("y=x^2")} 与直线 ${tex("y=2x-1")} 在 ${tex("(1,1)")} 相切。`, `The parabola ${tex("y=x^2")} and the line ${tex("y=2x-1")} are tangent at ${tex("(1,1)")}.`),
      modes: {
        x: {
          variable: "x",
          kept: "y",
          polys: ["f=x^2-y", "g=2x-(y+1)"],
          sylvester: String.raw`\begin{bmatrix}1&0&-y\\2&-(y+1)&0\\0&2&-(y+1)\end{bmatrix}`,
          resultant: "(y-1)^2",
          candidateText: "y=1\\quad(m=2)",
          lines: [{ value: 1, label: "y = 1" }],
          // y = 1 also meets the parabola at (−1, 1), which is not on the tangent line
          rejected: [{ x: -1, y: 1, tex: "(-1,1)", why: "y-2x+1=4\\ne0" }],
        },
        y: {
          variable: "y",
          kept: "x",
          polys: ["f=y-x^2", "g=y-(2x-1)"],
          sylvester: String.raw`\begin{bmatrix}1&-x^2\\1&-(2x-1)\end{bmatrix}`,
          resultant: "(x-1)^2",
          candidateText: "x=1\\quad(m=2)",
          lines: [{ value: 1, label: "x = 1" }],
          rejected: [],
        },
      },
      candidates: [{ x: 1, y: 1, multiplicity: 2, tex: "(1,1)" }],
      curve: "parabola-tangent",
    },
    noReal: {
      label: tr("无实交点", "No real intersections"),
      equations: ["x^2+y^2+1=0", "x-y=0"],
      describe: tr("第一条方程在实平面中没有点，但在复数域中仍可讨论公共根。", "The first equation has no points in the real plane, though the two polynomials can still share complex roots."),
      modes: {
        x: {
          variable: "x",
          kept: "y",
          polys: ["f=x^2+(y^2+1)", "g=x-y"],
          sylvester: String.raw`\begin{bmatrix}1&0&y^2+1\\1&-y&0\\0&1&-y\end{bmatrix}`,
          resultant: "2y^2+1",
          candidateText: "y=\\pm\\dfrac{i}{\\sqrt2}",
          lines: [],
        },
        y: {
          variable: "y",
          kept: "x",
          polys: ["f=y^2+(x^2+1)", "g=y-x"],
          sylvester: String.raw`\begin{bmatrix}1&0&x^2+1\\1&-x&0\\0&1&-x\end{bmatrix}`,
          resultant: "2x^2+1",
          candidateText: "x=\\pm\\dfrac{i}{\\sqrt2}",
          lines: [],
        },
      },
      candidates: [],
      curve: "no-real",
    },
  };

  function interactiveHigherDegree(root) {
    if (!root) return;
    root.innerHTML = `
      <h2>${tr("交互实验", "Interactive lab")}</h2>
      <div class="ch3-lab" data-ch3-lab="resultant">
        <div class="ch3-lab-head"><h3>${tr("从曲线交点到一元方程", "From curve intersections to one variable")}</h3><p>${tr("每点一次“下一步”只做一个代数动作：整理、写 Sylvester 矩阵、求结式、解候选根、回代。第 4 步把候选值画成直线，第 5 步只留下两条曲线的公共点；选“抛物线与切线”，看二重根怎样对应相切。", "Each click on Next advances one step: list coefficients, build the Sylvester matrix, compute the resultant, find candidates, and verify. Step 4 plots candidate lines. Step 5 identifies the actual intersections. Use the tangent preset to see how a double root can arise.")}</p></div>
        <div data-resultant-gate></div>
        <div class="ch3-presets">
          <button type="button" class="is-active" data-preset="crossing">${tr("圆与割线", "Circle and secant")}</button>
          <button type="button" data-preset="tangent">${tr("抛物线与切线", "Parabola and tangent")}</button>
          <button type="button" data-preset="noReal">${tr("无实交点", "No real intersections")}</button>
        </div>
        <div class="ch3-control-row">
          <span>${tr("消去变量", "Eliminate")}</span>
          <label class="form-check"><input class="form-check-input" type="radio" name="ch3-eliminate" value="x" checked data-mode /><span class="form-check-label">${tex("x")}</span></label>
          <label class="form-check"><input class="form-check-input" type="radio" name="ch3-eliminate" value="y" data-mode /><span class="form-check-label">${tex("y")}</span></label>
          <button type="button" data-prev>${tr("上一步", "Previous")}</button>
          <button type="button" class="button primary is-primary" data-next>${tr("下一步", "Next")}</button>
          <button type="button" data-reset>${tr("重新开始", "Restart")}</button>
        </div>
        <div class="ch3-lab-grid">
          <div class="ch3-stage"><canvas data-canvas aria-label="${tr("二元曲线与候选交点", "Curves and candidate intersections")}"></canvas></div>
          <div class="ch3-side">
            <div class="ch3-meter is-3">
              <div class="ch3-meter-card" data-stage-card><strong>${tr("当前阶段", "Stage")}</strong><span data-stage>—</span></div>
              <div class="ch3-meter-card"><strong>${tr("实候选", "Real candidates")}</strong><span data-candidate-count>—</span></div>
              <div class="ch3-meter-card"><strong>${tr("已验证", "Verified")}</strong><span data-verified-count>—</span></div>
            </div>
            <div class="ch3-panel"><h4>${tr("原方程", "Original equations")}</h4><div data-equations></div><p class="ch3-note" data-description></p></div>
            <div class="ch3-panel"><h4>${tr("当前说明", "What happens here")}</h4><p data-explanation></p></div>
          </div>
        </div>
        <div class="ch3-resultant-steps">
          <section data-step="1"><h4>${tr("1 · 按消元变量整理", "1 · List coefficients")}</h4><div data-polys></div></section>
          <section data-step="2"><h4>${tr("2 · Sylvester 矩阵", "2 · Sylvester matrix")}</h4><div data-sylvester></div></section>
          <section data-step="3"><h4>${tr("3 · 结式", "3 · Resultant")}</h4><div data-resultant></div></section>
          <section data-step="4"><h4>${tr("4 · 候选根", "4 · Candidate roots")}</h4><div data-candidates></div></section>
          <section data-step="5"><h4>${tr("5 · 回代验解", "5 · Verify by substitution")}</h4><div data-verification></div></section>
        </div>
        <div class="viz-callout" data-conclusion></div>
      </div>`;

    const scope = M().createScope(root);
    const canvas = root.querySelector("[data-canvas]");
    const labels = [tr("观察原系统", "Inspect the system"), tr("整理系数", "List coefficients"), tr("构造矩阵", "Build the matrix"), tr("计算结式", "Compute the resultant"), tr("求候选根", "Find candidate roots"), tr("回代验解", "Verify by substitution")];
    const state = { key: "crossing", mode: "x", step: 0 };
    let gate = null;

    function current() {
      const preset = PRESETS[state.key];
      return { preset, mode: preset.modes[state.mode] };
    }
    // the example the question is about stays covered until a prediction is picked
    const covered = () => Boolean(gate && !gate.picked && PRESETS[state.key].cover);

    function drawCurve(ctx, frame, fn, color, width = 2.4) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      let started = false;
      for (let x = -3.2; x <= 3.2; x += 0.025) {
        const y = fn(x);
        if (!Number.isFinite(y) || Math.abs(y) > 4) {
          started = false;
          continue;
        }
        const point = M().toCanvas(frame, [x, y]);
        if (!started) { ctx.moveTo(...point); started = true; }
        else ctx.lineTo(...point);
      }
      ctx.stroke();
      ctx.restore();
    }

    const cv = () => {
      const st = getComputedStyle(document.body);
      const read = (name, fallback) => st.getPropertyValue(name).trim() || fallback;
      return {
        v1: read("--cv-v1", "#2a64a8"), v2: read("--cv-v2", "#c4552f"), image: read("--cv-image", "#8c4f86"),
        axis: read("--cv-axis", "#8a8d84"), paper: read("--cv-paper", "#fdfcf8"), text: read("--text", "#1d211e"),
      };
    };
    const FONT = "'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";

    function label(ctx, text, x, y, color, align = "left") {
      ctx.save();
      ctx.font = `italic 600 13px ${FONT}`;
      ctx.textAlign = align;
      if (window.LAI18n?.english) {
        const width = canvas.clientWidth;
        const textWidth = ctx.measureText(text).width;
        const leftInset = align === "right" ? textWidth : 0;
        const rightInset = align === "right" ? 0 : textWidth;
        x = Math.max(5 + leftInset, Math.min(width - 5 - rightInset, x));
      }
      ctx.lineWidth = 4; ctx.strokeStyle = cv().paper; ctx.strokeText(text, x, y);
      ctx.fillStyle = color; ctx.fillText(text, x, y);
      ctx.restore();
    }

    /*
     * Step 4 draws each real candidate as a line (y = c when x is eliminated, x = c otherwise);
     * the line meets f = 0 in the probe points. Step 5 keeps the points on both curves (filled,
     * glowing) and crosses out the rest. In the tangent preset, the double root comes from tangency.
     */
    function draw() {
      // marks whether the second equation's curve is on the canvas (read by the regression smoke)
      canvas.toggleAttribute("data-second-curve", !covered());
      const sized = M().sizeCanvas(canvas);
      if (!sized) return;
      const { ctx } = sized;
      const frame = M().drawAxes(ctx, sized.width, sized.height, Math.round(Math.max(52, Math.min(84, sized.height / 4.2))));
      const c = cv();
      const { preset, mode } = current();
      if (preset.curve === "circle-line") {
        ctx.save();
        ctx.strokeStyle = c.v1;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(frame.cx, frame.cy, frame.scale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (covered()) {
          ctx.save();
          ctx.font = `600 13px ${FONT}`;
          ctx.lineWidth = 4; ctx.strokeStyle = c.paper; ctx.strokeText(tr("先在上方猜一猜，再画出直线 x=y", "Predict first to show x = y"), 16, 28);
          ctx.fillStyle = frame.p.muted;
          ctx.fillText(tr("先在上方猜一猜，再画出直线 x=y", "Predict first to show x = y"), 16, 28);
          ctx.restore();
          return;
        }
        drawCurve(ctx, frame, (x) => x, c.v2);
      } else if (preset.curve === "parabola-tangent") {
        drawCurve(ctx, frame, (x) => x * x, c.v1);
        drawCurve(ctx, frame, (x) => 2 * x - 1, c.v2);
      } else {
        drawCurve(ctx, frame, (x) => x, c.v2);
        ctx.fillStyle = frame.p.muted;
        ctx.font = `600 13px ${FONT}`;
        ctx.fillText(tr("x²+y²+1=0 在实平面中没有轨迹", "No real curve for x\u00b2 + y\u00b2 + 1 = 0"), 16, 28);
      }
      if (state.step < 4) return;
      const horizontal = mode.kept === "y";
      (mode.lines || []).forEach((line, i) => {
        ctx.save();
        ctx.strokeStyle = c.image; ctx.lineWidth = 1.4; ctx.setLineDash([6, 5]);
        ctx.beginPath();
        if (horizontal) {
          const [, py] = M().toCanvas(frame, [0, line.value]);
          ctx.moveTo(0, py); ctx.lineTo(sized.width, py);
        } else {
          const [px] = M().toCanvas(frame, [line.value, 0]);
          ctx.moveTo(px, 0); ctx.lineTo(px, sized.height);
        }
        ctx.stroke();
        ctx.restore();
        if (horizontal) {
          const [, py] = M().toCanvas(frame, [0, line.value]);
          label(ctx, line.label, sized.width - 12, py + (line.value >= 0 ? -8 : 18), c.image, "right");
        } else {
          const [px] = M().toCanvas(frame, [line.value, 0]);
          label(ctx, line.label, px + (line.value >= 0 ? 8 : -8), 22 + i * 18, c.image, line.value >= 0 ? "left" : "right");
        }
      });
      if (!(mode.lines || []).length) {
        ctx.save(); ctx.fillStyle = c.image; ctx.font = `600 13px ${FONT}`;
        ctx.fillText(tr("结式没有实根：没有可画的候选直线", "No real roots to plot"), 16, 50); ctx.restore();
      }
      const rejected = preset.rejected || mode.rejected || [];
      const verified = state.step >= 5;
      const probe = (pt) => {
        const [px, py] = M().toCanvas(frame, [pt.x, pt.y]);
        ctx.save(); ctx.strokeStyle = c.image; ctx.lineWidth = 1.6; ctx.fillStyle = c.paper;
        ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
      };
      rejected.forEach((pt) => {
        if (!verified) { probe(pt); return; }
        const [px, py] = M().toCanvas(frame, [pt.x, pt.y]);
        ctx.save(); ctx.strokeStyle = c.axis; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(px - 5, py - 5); ctx.lineTo(px + 5, py + 5); ctx.moveTo(px + 5, py - 5); ctx.lineTo(px - 5, py + 5); ctx.stroke();
        ctx.restore();
        label(ctx, tr("舍去", "Reject"), px - 9, py - 9, c.axis, "right");
      });
      preset.candidates.forEach((pt) => {
        if (!verified) { probe(pt); return; }
        const [px, py] = M().toCanvas(frame, [pt.x, pt.y]);
        ctx.save();
        ctx.globalAlpha = 0.2; ctx.fillStyle = c.image;
        ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1; ctx.strokeStyle = c.paper; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        label(ctx, pt.multiplicity > 1 ? tr("二重根：相切", "Double root") : tr("公共点", "Common point"), px + 12, py + 18, c.image);
      });
    }

    function render() {
      const { preset, mode } = current();
      root.querySelector("[data-stage]").textContent = labels[state.step];
      root.querySelector("[data-candidate-count]").textContent = state.step >= 4 ? String((mode.lines || []).length) : "—";
      root.querySelector("[data-verified-count]").textContent = state.step >= 5 ? String(preset.candidates.length) : "0";
      root.querySelector("[data-equations]").innerHTML = preset.equations.map((eq) => `<div>${tex(eq)}</div>`).join("");
      root.querySelector("[data-description]").innerHTML = covered() ? preset.cover : preset.describe;
      const explanations = [
        tr(`先观察两条曲线，并决定消去 ${tex(mode.variable)}、保留 ${tex(mode.kept)}。`, `Inspect the curves. You will eliminate ${tex(mode.variable)} and keep ${tex(mode.kept)}.`),
        tr(`把两个方程都看成关于 ${tex(mode.variable)} 的多项式，其系数只含 ${tex(mode.kept)}。`, `Treat both equations as polynomials in ${tex(mode.variable)} with coefficients depending only on ${tex(mode.kept)}.`),
        tr("按次数错位排列系数；矩阵大小由两个多项式的次数决定。", "Shift and stack the coefficient lists. The two degrees determine the matrix size."),
        tr(`取 Sylvester 矩阵的行列式，得到只含 ${tex(mode.kept)} 的结式。`, `Take the determinant of the Sylvester matrix to obtain the resultant in ${tex(mode.kept)} alone.`),
        tr(`解结式，得到 ${tex(mode.kept)} 的候选值；重数记录在候选中。`, `Solve the resultant equation to get candidate values of ${tex(mode.kept)}, keeping track of root multiplicity.`),
        tr("把候选值代回原方程，求另一坐标并逐点验证。", "Substitute each candidate to find the other coordinate, then verify both equations."),
      ];
      root.querySelector("[data-explanation]").innerHTML = explanations[state.step];
      root.querySelector("[data-polys]").innerHTML = mode.polys.map((poly) => `<div>${tex(poly)}</div>`).join("");
      root.querySelector("[data-sylvester]").innerHTML = texD(String.raw`S_${mode.variable}(f,g)=${mode.sylvester}`);
      root.querySelector("[data-resultant]").innerHTML = texD(String.raw`\operatorname{Res}_${mode.variable}(f,g)=${mode.resultant}`);
      root.querySelector("[data-candidates]").innerHTML = tex(mode.candidateText);
      const rejected = preset.rejected || mode.rejected || [];
      root.querySelector("[data-verification]").innerHTML = preset.candidates.length
        ? preset.candidates.map((point) => tr(`<div class="ch3-verification-item"><b class="viz-badge">${point.multiplicity > 1 ? `${point.multiplicity} 重` : "单根"}</b> ${tex(point.tex)}：两个原方程均为 0</div>`, `<div class="ch3-verification-item"><b class="viz-badge">${point.multiplicity > 1 ? "Double root" : "Simple root"}</b> ${tex(point.tex)} satisfies both equations.</div>`)).join("")
          + rejected.map((point) => tr(`<div class="ch3-verification-item is-rejected"><b class="viz-badge">舍去</b> ${tex(point.tex)}：在第一条曲线上，但 ${tex(point.why)}</div>`, `<div class="ch3-verification-item is-rejected"><b class="viz-badge">Rejected</b> ${tex(point.tex)} lies on the first curve, but ${tex(point.why)}.</div>`)).join("")
        : tr("没有实候选；实平面中无需回代出交点。", "There are no real candidates, so no real points to verify.");
      root.querySelectorAll("[data-step]").forEach((section) => {
        const step = Number(section.dataset.step);
        section.hidden = state.step < step;
        section.classList.toggle("is-current", state.step === step);
      });
      root.querySelector("[data-prev]").disabled = state.step === 0;
      root.querySelector("[data-next]").disabled = state.step === 5;
      // stepping on to the verification answers the question: “下一步” stays locked until a prediction
      gate?.relock();
      root.querySelector("[data-conclusion]").innerHTML = state.step < 5
        ? tr("结式结果目前仍是候选信息；完成回代前，不把候选点标记为最终解。", "The resultant gives candidates only. Verify them before identifying solutions.")
        : preset.candidates.length
          ? tr(`${preset.candidates.length} 个实点通过原方程验证${rejected.length ? `，${rejected.length} 个只在一条曲线上的点被舍去` : ""}。${state.key === "tangent" ? `结式的二重根对应两条曲线在 ${tex("(1,1)")} 相切。` : ""}`, `${preset.candidates.length === 1 ? "One real point satisfies" : `${preset.candidates.length} real points satisfy`} both equations.${rejected.length ? ` ${rejected.length} points on just one curve are rejected.` : ""}${state.key === "tangent" ? ` The double root corresponds to tangency at ${tex("(1,1)")}.` : ""}`)
          : tr("结式没有实根，因此原系统没有实公共点；在复数域中仍存在候选。", "The resultant has no real roots. The system has no real intersections, but complex candidates remain.");
      M().pulse(root.querySelector("[data-stage-card]"));
      draw();
      // the prediction is about the circle and the secant: only that example answers it
      if (state.step === 5 && state.key === "crossing") gate?.acted();
      else if (state.step === 5 && gate?.picked && !gate.revealed) {
        const note = root.querySelector("[data-resultant-gate] .ch3l-predict-feedback");
        if (note) note.textContent = tr("这道题问的是“圆与割线”：切回它，走完五步，结论随后出现。", "This prediction is about the circle and secant. Return to that preset and complete the five steps.");
      }
    }

    root.querySelectorAll("[data-preset]").forEach((button) => scope.listen(button, "click", () => {
      root.querySelectorAll("[data-preset]").forEach((item) => item.classList.toggle("is-active", item === button));
      state.key = button.dataset.preset;
      state.step = 0;
      render();
    }));
    root.querySelectorAll("[data-mode]").forEach((input) => scope.listen(input, "change", () => {
      if (!input.checked) return;
      state.mode = input.value;
      state.step = 0;
      render();
    }));
    scope.listen(root.querySelector("[data-next]"), "click", () => { state.step = Math.min(5, state.step + 1); render(); });
    scope.listen(root.querySelector("[data-prev]"), "click", () => { state.step = Math.max(0, state.step - 1); render(); });
    scope.listen(root.querySelector("[data-reset]"), "click", () => { state.step = 0; render(); });
    scope.resize(draw);
    gate = window.LAPredictGate?.mount(root.querySelector("[data-resultant-gate]"), {
      root,
      manual: true,
      key: "visuals/ch3/section7-presentation.js#candidates",
      onPick: () => render(),
      question: tr(`圆 ${tex("x^2+y^2=1")} 与直线 ${tex("x=y")}：消去 ${tex("x")}，结式 ${tex("2y^2-1")} 给出 ${tex("y=\\pm\\tfrac{\\sqrt2}{2}")}。两条水平线 ${tex("y=\\pm\\tfrac{\\sqrt2}{2}")} 与圆共有 4 个交点。方程组有几个实数解？`, `For the circle ${tex("x^2+y^2=1")} and the line ${tex("x=y")}, eliminating ${tex("x")} gives the resultant ${tex("2y^2-1")} and candidates ${tex("y=\\pm\\tfrac{\\sqrt2}{2}")}. The two horizontal lines at those y-values meet the circle in four points altogether. How many are real solutions of the system?`),
      options: [
        [tr(`2 个：只有同时在直线 ${tex("x=y")} 上的交点`, `Two: only the intersections that also lie on ${tex("x=y")}`), true, ""],
        [tr("4 个：每个交点都是解", "Four: all are solutions"), false, tr(`${tex("\\left(-\\tfrac{\\sqrt2}{2},\\tfrac{\\sqrt2}{2}\\right)")} 在圆上，但不满足 ${tex("x-y=0")}。`, `${tex("\\left(-\\tfrac{\\sqrt2}{2},\\tfrac{\\sqrt2}{2}\\right)")} is on the circle but does not satisfy ${tex("x-y=0")}.`)],
        [tr("1 个", "One"), false, tr("两条水平线上各有一个点同时在两条曲线上。", "Each horizontal line contains exactly one point on both curves.")],
        [tr(`0 个：${tex("\\tfrac{\\sqrt2}{2}")} 不是有理数`, `None: ${tex("\\tfrac{\\sqrt2}{2}")} is irrational`), false, tr("实数解不要求是有理数。", "A real solution need not be rational.")],
      ],
      right: tr(`✓ 结式的根只给出被保留变量的候选值；候选直线与第一条曲线的交点，还要回代第二个方程。圆与割线的 4 个交点里，只有 ${tex("\\left(\\tfrac{\\sqrt2}{2},\\tfrac{\\sqrt2}{2}\\right)")}、${tex("\\left(-\\tfrac{\\sqrt2}{2},-\\tfrac{\\sqrt2}{2}\\right)")} 通过。`, `✓ The resultant gives candidate values for the retained variable. A point on the circle along a candidate line still has to satisfy the second equation. Only ${tex("\\left(\\tfrac{\\sqrt2}{2},\\tfrac{\\sqrt2}{2}\\right)")} and ${tex("\\left(-\\tfrac{\\sqrt2}{2},-\\tfrac{\\sqrt2}{2}\\right)")} satisfy both equations.`),
    });
    render();
    return scope.cleanup;
  }

  defineLessonRenderer("ch3", "binary-higher-degree", { formal: formalHigherDegree, interactive: interactiveHigherDegree });
})();
