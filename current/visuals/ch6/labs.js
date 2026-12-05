/*
 * Chapter 6 labs. Abstract vectors (polynomials) are drawn as curves and,
 * through a basis, as points of the shared 3D scene. Every lab asks for a
 * prediction before its conclusion opens. Ranks, dimensions and equalities are
 * decided with exact rationals (Ch3Math); handles snap to halves so the values
 * stay exact.
 */
(() => {
  const K = () => window.Ch6Kit;
  const M = () => window.Ch3Math;
  const S = () => window.LAScene3D;
  const tex = (s) => K().tex(s);
  const texD = (s) => K().texD(s);
  const F = (x) => M().parseF(x);
  const num = (x) => M().toNumber(x);
  const fmt = (x) => M().latexF(x);
  const el = (...a) => K().el(...a);
  const vecTex = (v) => K().vecTex(v);
  const SUB = "₁₂₃";
  /*
   * Colour roles (docs/design-spec.md §2): the first and second vector take v1
   * and v2; a third vector takes drag when the student moves it, else subspace.
   */
  const COLORS = ["v1", "v2", "subspace"];
  const COLORS_DRAG3 = ["v1", "v2", "drag"];

  function pairViews(lab, leftTitle, rightTitle) {
    const pair = el("div", "ch6l-pair");
    const left = el("div", "ch6l-view", `<div class="ch6l-view-title">${leftTitle}</div>`);
    const right = el("div", "ch6l-view", `<div class="ch6l-view-title">${rightTitle}</div>`);
    const plotBox = el("div", "ch6l-plotbox");
    left.append(plotBox);
    pair.append(left, right);
    lab.append(pair);
    return { left, right, plotBox };
  }

  function stageBody(lab) {
    const body = el("div", "ch6l-body");
    const stage = el("div", "ch6l-stage");
    const side = el("aside", "ch6l-side");
    body.append(stage, side);
    lab.append(body);
    return { stage, side };
  }

  function rangeInput(label, key, min, max, step, value) {
    return `<label class="ch6l-range"><span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-${key} /><b data-${key}-v>${value}</b></label>`;
  }

  const fv = (v) => v.map(F);

  /*
   * A matrix whose j-th column carries the colour role of the j-th vector.
   * KaTeX (trust off) only accepts literal colours, so the columns are marked
   * with sentinel colours and swapped for theme variables after rendering.
   */
  const COL_SENTINEL = ["#0a0c01", "#0a0c02", "#0a0c03"];
  function colourColumnsTex(rows) {
    return `\\begin{pmatrix}${rows.map((r) => r.map((x, j) => `\\textcolor{${COL_SENTINEL[j]}}{${fmt(x)}}`).join("&")).join("\\\\")}\\end{pmatrix}`;
  }
  function colourColumnsHtml(html, roles) {
    return roles.reduce((out, role, j) => out.split(`color:${COL_SENTINEL[j]}`).join(`color:var(--cv-${role})`), String(html));
  }

  /* ================= §3 维数·基与坐标 ================= */

  function coordinatesLab(root) {
    const tr = (zh, en) => window.LAI18n?.english ? en : zh;
    const lab = K().labShell(root, {
      title: tr("多项式与它的坐标点", "Polynomials and their coordinate points"),
      task: tr(`${tex("P[x]_3")} 中取基 ${tex("1,x,x^2")}，每个多项式 ${tex("a_0+a_1x+a_2x^2")} 对应坐标 ${tex("(a_0,a_1,a_2)")}。左图是曲线，右图是坐标点；拖动右图的圆点，左边的曲线跟着变。`, `In ${tex("P[x]_3")}, use the basis ${tex("1,x,x^2")}. The polynomial ${tex("a_0+a_1x+a_2x^2")} becomes the point ${tex("(a_0,a_1,a_2)")}. Drag a coordinate point to change its polynomial graph.`),
    });
    const PRESETS = {
      lay: { label: tr(`${tex("1+2x^2")}，${tex("4+x+5x^2")}，${tex("3+2x")}`, `${tex("1+2x^2")}, ${tex("4+x+5x^2")}, ${tex("3+2x")}`), polys: [[1, 0, 2], [4, 1, 5], [3, 2, 0]], range: 5.5, cam: { yaw: -0.75, pitch: 0.36 } },
      // seen from here the chain 2p₂ → +p₃ bends visibly instead of lining up with q
      basis: { label: tr(`${tex("1+x")}，${tex("x+x^2")}，${tex("1+x^2")}`, `${tex("1+x")}, ${tex("x+x^2")}, ${tex("1+x^2")}`), polys: [[1, 1, 0], [0, 1, 1], [1, 0, 1]], range: 3.5, cam: { yaw: -1.9, pitch: 0.45 } },
    };
    const Q = [1, 2, 3];
    const state = { key: "lay", polys: PRESETS.lay.polys.map((p) => p.slice()), c: [F(0), F(0), F(0)], revealed: false };

    const toolbar = el("div", "ch6l-toolbar");
    lab.append(toolbar);
    const { plotBox, right } = pairViews(lab, tr("函数图像", "Polynomial graphs"), tr(`坐标空间（基 ${tex("1,x,x^2")}）`, `Coordinate space (basis ${tex("1,x,x^2")})`));
    const scene = S().create(right, { range: 5.5, label: tr("三个多项式的坐标点", "Coordinate points of three polynomials"), hint: tr("拖动圆点改变多项式 · 拖动空白处旋转", "Drag a point to change its polynomial. Drag the background to orbit."), axisNames: ["1", "x", "x²"], yaw: -0.75, pitch: 0.36, spreadLabels: true, labelSafe: true });
    const grid = el("div", "ch6l-grid2");
    const controls = el("div", "ch6l-card");
    const info = el("div", "ch6l-card");
    grid.append(controls, info);
    lab.append(grid);
    const gateHost = el("div");
    const result = K().resultBox("");
    lab.append(gateHost, result);
    let gate = null;
    const acted = () => gate?.acted();

    /* The conclusion explains the polynomials now on screen. */
    function conclusion(ps, det) {
      const lead = tr(`坐标把 ${tex("P[x]_3")} 一对一地搬到 ${tex("P^3")}，并且保持加法和数乘。于是 ${tex("p_1,p_2,p_3")} 线性相关，当且仅当三个坐标点与原点共面。`, `Coordinates identify ${tex("P[x]_3")} with ${tex("P^3")} and preserve addition and scalar multiplication. Thus ${tex("p_1,p_2,p_3")} are dependent exactly when the three points and the origin are coplanar.`);
      const cert = M().relationCertificate(ps);
      if (cert.dependent) {
        const pairwise = [[0, 1], [0, 2], [1, 2]].every(([i, j]) => M().rankOf(K().colsToRows([ps[i], ps[j]])) === 2);
        return tr(`<p>${lead}现在 ${tex(M().latexRelation(cert.coeffs, ["p_1", "p_2", "p_3"]))}：三个坐标点与原点共面，${tex("p_1,p_2,p_3")} 线性相关，不是基。${pairwise ? "三条曲线两两不成比例，三个一起仍然相关。" : ""}</p>`, `<p>${lead} Here ${tex(M().latexRelation(cert.coeffs, ["p_1", "p_2", "p_3"]))}, so the three points are coplanar with the origin. The polynomials do not form a basis.${pairwise ? " No two are scalar multiples, but the three are dependent together." : ""}</p>`);
      }
      const part = M().particularSolution([0, 1, 2].map((k) => [ps[0][k], ps[1][k], ps[2][k], fv(Q)[k]]));
      return tr(`<p>${lead}现在坐标矩阵的行列式为 ${tex(fmt(det))}，不为 0：三个坐标点不与原点共面，${tex("p_1,p_2,p_3")} 是一组基。于是每个 ${tex("q")} 恰有一组坐标，${tex("q=1+2x+3x^2")} 的坐标是 ${tex(vecTex(part.x))}，三段折线只有这一种走法停在 ${tex("q")}。</p>`, `<p>${lead} The coordinate determinant is ${tex(fmt(det))}, which is nonzero. The points are not coplanar with the origin, so the three polynomials form a basis. Every polynomial has unique coordinates in this basis. For ${tex("q=1+2x+3x^2")}, they are ${tex(vecTex(part.x))}: only one choice of coefficients makes the chain end at ${tex("q")}.</p>`);
    }

    controls.innerHTML = `<h4>${tr(`组合 ${tex("c_1p_1+c_2p_2+c_3p_3")}，目标 ${tex("q=1+2x+3x^2")}`, `Combine ${tex("c_1p_1+c_2p_2+c_3p_3")} to reach ${tex("q=1+2x+3x^2")}`)}</h4>
      ${[0, 1, 2].map((i) => rangeInput(tex(`c_${i + 1}`), `c${i}`, -3, 3, 0.5, 0)).join("")}
      <div class="ch6l-actions"><button type="button" class="ch6l-btn is-primary" data-solve>${tr(`解出 ${tex("q")} 的坐标`, `Solve for ${tex("q")}`)}</button><button type="button" class="ch6l-btn" data-look>${tr("沿平面看", "View edge-on")}</button><button type="button" class="ch6l-btn" data-reset>${tr("回到默认视角", "Reset view")}</button></div>`;

    const polysF = () => state.polys.map(fv);

    function combo() {
      const ps = polysF();
      return [0, 1, 2].map((k) => ps.reduce((s, p, i) => M().add(s, M().mul(state.c[i], p[k])), F(0)));
    }

    function redraw() {
      const ps = polysF();
      const cm = combo();
      const qF = fv(Q);
      const hit = cm.every((x, k) => M().eq(x, qF[k]));
      const anyC = state.c.some((c) => !M().isZero(c));
      const curves = ps.map((p, i) => ({ f: (x) => K().polyEval(p, x), color: COLORS_DRAG3[i], width: 2.2 }));
      curves.unshift({ f: (x) => K().polyEval(qF, x), color: "faint", width: 5, opacity: 0.45 });
      if (anyC) curves.push({ f: (x) => K().polyEval(cm, x), color: "image", width: 3 });
      plotBox.innerHTML =
        K().plot({ x: [-2.5, 2.5], y: [-6, 12], ystep: 2, curves, label: tr("三个多项式与组合的图像", "Graphs of the polynomials and their combination") }) +
        K().legend([
          ...ps.map((p, i) => [COLORS_DRAG3[i], tex(`p_${i + 1}=${K().polyTex(p)}`)]),
          ["faint", tex("q=1+2x+3x^2")],
          ...(anyC ? [["image", tr("组合", "Combination")]] : []),
        ]);

      scene.setObjects(() => {
        const vs = ps.map((p) => p.map(num));
        const objs = state.revealed ? [...K().spanObjects(ps, "subspace", { alpha: 0.1 })] : [];
        vs.forEach((v, i) => objs.push({ type: "arrow", to: v, color: COLORS_DRAG3[i], width: 2.2, label: `p${SUB[i]}` }));
        /*
         * Head-to-tail chain c₁p₁ → +c₂p₂ → +c₃p₃, each step in its vector's
         * colour; a dotted gap remains until the chain ends exactly on q.
         */
        let tail = [0, 0, 0];
        ps.forEach((p, i) => {
          if (M().isZero(state.c[i])) return;
          const head = S().vec.add(tail, p.map((x) => num(M().mul(x, state.c[i]))));
          objs.push({ type: "arrow", from: tail, to: head, color: COLORS_DRAG3[i], width: 3.2, label: `c${SUB[i]}p${SUB[i]}`, labelAt: S().vec.add(tail, S().vec.mul(S().vec.sub(head, tail), S().vec.len(tail) < 1e-9 ? 0.78 : 0.42)) });
          tail = head;
        });
        if (anyC && !hit) objs.push({ type: "segment", a: tail, b: Q, color: "axis", dash: [2, 3], width: 1.2 });
        objs.push({ type: "point", p: Q, color: hit ? "image" : "axis", r: hit ? 7.5 : 6.5, hollow: !hit, label: "q" });
        return objs;
      });
      scene.setHandles(
        state.polys.map((_, i) => ({
          color: "drag",
          snap: 0.5,
          get: () => state.polys[i],
          set: (p) => {
            if (!gate?.predicted) return;
            state.polys[i] = p;
            redraw();
            acted();
          },
        })),
      );

      const cols = ps;
      const rows = K().colsToRows(cols);
      const rank = M().rankOf(rows);
      const det = M().determinant(rows);
      const cert = M().relationCertificate(ps);
      let html = `<h4>${tr("读数", "Readouts")}</h4><p>${tr("坐标矩阵", "Coordinate matrix")} ${tex(`(X_1,X_2,X_3)=${K().matTex(rows)}`)}</p>`;
      if (state.revealed) {
        html += tr(`<p>${tex(`\\det=${fmt(det)}`)}，秩 ${tex(`=${rank}`)}</p>`, `<p>${tex(`\\det=${fmt(det)}`)}, rank ${tex(`=${rank}`)}</p>`);
        html += cert.dependent
          ? tr(`<p class="ch6l-bad">线性相关：${tex(M().latexRelation(cert.coeffs, ["p_1", "p_2", "p_3"]))}，不是基</p>`, `<p class="ch6l-bad">Dependent: ${tex(M().latexRelation(cert.coeffs, ["p_1", "p_2", "p_3"]))}. Not a basis.</p>`)
          : tr(`<p class="ch6l-ok">线性无关，是 ${tex("P[x]_3")} 的一组基</p>`, `<p class="ch6l-ok">Independent: a basis of ${tex("P[x]_3")}.</p>`);
      } else {
        html += tr(`<p class="ch6l-muted">先在下方猜一猜，再看秩的判定。</p>`, `<p class="ch6l-muted">Make a prediction below to reveal the rank test.</p>`);
      }
      html += `<p>${tex(`c_1p_1+c_2p_2+c_3p_3=${K().polyTex(cm)}`)}</p>`;
      html += hit ? tr(`<p class="ch6l-ok">命中 ${tex("q")}：坐标为 ${tex(vecTex(state.c))}</p>`, `<p class="ch6l-ok">Reached ${tex("q")} with coefficients ${tex(vecTex(state.c))}.</p>`) : "";
      if (hit && state.revealed && rank === 3) html += tr(`<p class="ch6l-muted">三段折线恰好停在 ${tex("q")}。换任何一个系数，终点都会离开 ${tex("q")}：基下的坐标唯一。</p>`, `<p class="ch6l-muted">The chain ends at ${tex("q")}. Changing any one coefficient moves the endpoint away from ${tex("q")}: the basis coordinates are unique.</p>`);
      info.innerHTML = html;
      if (state.revealed) result.innerHTML = `<strong>${tr("结论", "Conclusion")}</strong>${conclusion(ps, det)}`;
      info.dataset.rank = String(rank);
      info.dataset.hit = String(hit);
      controls.querySelectorAll("[data-c0-v],[data-c1-v],[data-c2-v]").forEach((b, i) => (b.innerHTML = tex(fmt(state.c[i]))));
    }

    function solve() {
      const ps = polysF();
      const qF = fv(Q);
      const aug = [0, 1, 2].map((k) => [ps[0][k], ps[1][k], ps[2][k], qF[k]]);
      const part = M().particularSolution(aug);
      const box = info;
      if (!part.ok) {
        redraw();
        box.insertAdjacentHTML("beforeend", tr(`<p class="ch6l-bad">${tex("q")} 不在 ${tex("L(p_1,p_2,p_3)")} 中：没有任何组合等于 ${tex("q")}。</p>`, `<p class="ch6l-bad">${tex("q")} is outside ${tex("L(p_1,p_2,p_3)")}. No combination reaches it.</p>`));
        return;
      }
      state.c = part.x;
      controls.querySelectorAll("input[type=range]").forEach((input, i) => (input.value = String(num(state.c[i]))));
      redraw();
      if (M().rankOf(aug.map((r) => r.slice(0, 3))) < 3) box.insertAdjacentHTML("beforeend", tr(`<p class="ch6l-muted">这只是其中一组：三者相关时，组合方式不唯一。</p>`, `<p class="ch6l-muted">This is one possible combination. The three polynomials are dependent, so the coefficients are not unique.</p>`));
    }

    function load(key) {
      if (gate && !gate.predicted) return;
      state.key = key;
      state.polys = PRESETS[key].polys.map((p) => p.slice());
      state.c = [F(0), F(0), F(0)];
      controls.querySelectorAll("input[type=range]").forEach((input) => (input.value = "0"));
      scene.setCamera(PRESETS[key].cam, false);
      scene.setRange(PRESETS[key].range, false);
      redraw();
      acted();
    }

    K().chips(toolbar, Object.entries(PRESETS).map(([k, v]) => [k, v.label]), load, "lay");
    controls.querySelectorAll("input[type=range]").forEach((input, i) =>
      input.addEventListener("input", () => {
        state.c[i] = F(Number(input.value));
        redraw();
        acted();
      }),
    );
    controls.querySelector("[data-solve]").addEventListener("click", () => {
      acted();
      solve();
    });
    controls.querySelector("[data-reset]").addEventListener("click", () => scene.setCamera(PRESETS[state.key].cam));
    controls.querySelector("[data-look]").addEventListener("click", () => {
      if (!gate?.predicted) return;
      const ps = polysF();
      const nonzero = ps.find((p) => p.some((x) => !M().isZero(x)));
      if (nonzero) scene.lookAlong(nonzero.map(num));
      acted();
    });

    gate = K().predictGate(
      gateHost,
      {
        question: tr(`${tex("p_1=1+2x^2,\\ p_2=4+x+5x^2,\\ p_3=3+2x")} 是 ${tex("P[x]_3")} 的一组基吗？`, `Do ${tex("p_1=1+2x^2,\\ p_2=4+x+5x^2,\\ p_3=3+2x")} form a basis of ${tex("P[x]_3")}?`),
        options: [
          { text: tr("是，三个多项式两两不成比例", "Yes, no pair are scalar multiples"), why: tr("两两不成比例保证不了三个一起无关。旋转右图，看三个坐标点和原点的位置关系。", "Pairwise independence does not imply that all three are independent. Rotate the view to compare the three points and the origin.") },
          { text: tr("是，个数恰好等于维数 3", "Yes, there are three in a space of dimension three"), why: tr("个数对上之后，还要线性无关。", "The number of vectors is right, but they must also be linearly independent.") },
          { text: tr("不是，三个坐标点与原点共面", "No, the three coordinate points and the origin are coplanar"), correct: true },
          { text: tr("无法用坐标判断", "Coordinates cannot decide this"), why: tr("坐标保持线性组合，相关性可以完全在坐标里判断。", "Coordinates preserve linear combinations, so they determine dependence.") },
        ],
        right: tr(`点“沿平面看”，三个点排成一条线：${tex("p_1,p_2,p_3")} 线性相关。`, `Select “View edge-on” to see the three points line up in the projection. The three polynomials are dependent.`),
      },
      () => {
        state.revealed = true;
        result.hidden = false;
        redraw();
      },
    );

    // Keep the question tied to its original three polynomials until a guess is made.
    // Camera rotation and zoom remain available before the prediction.
    const syncBasisPrediction = () => {
      const locked = !gate?.predicted;
      controls.querySelector("[data-look]").disabled = locked;
      toolbar.querySelectorAll("button").forEach((button) => { button.disabled = locked; });
    };
    gateHost.addEventListener("click", (event) => {
      if (event.target.closest("button[data-i]")) syncBasisPrediction();
    });
    syncBasisPrediction();
    redraw();
    return () => scene.destroy();
  }

  /* ================= §4 基变换与坐标变换 ================= */

  function changeOfBasisLab(root) {
    const tr = (zh, en) => window.LAI18n?.english ? en : zh;
    const lab = K().labShell(root, {
      title: tr("同一条曲线，换一组基", "Same curve, different basis"),
      task: tr(`旧基 ${tex("\\varepsilon=(1,x,x^2)")}，新基 ${tex("\\eta=(1,\\,x-a,\\,(x-a)^2)")}。拖动 ${tex("a")}：曲线 ${tex("p")} 和它的旧坐标 ${tex("X")} 都不动，新基和新坐标 ${tex("Y")} 在变。`, `The old basis is ${tex("\\varepsilon=(1,x,x^2)")}, and the new one is ${tex("\\eta=(1,\\,x-a,\\,(x-a)^2)")}. Move ${tex("a")} to change the new basis and coordinates ${tex("Y")}. The curve ${tex("p")} and its old coordinates ${tex("X")} stay fixed.`),
    });
    const PRESETS = {
      sq1: { label: tex("p=x^2-1"), p: [-1, 0, 1] },
      sq: { label: tex("p=x^2"), p: [0, 0, 1] },
      lin: { label: tex("p=1+x"), p: [1, 1, 0] },
    };
    const state = { key: "sq1", a: F(0), revealed: false };
    const toolbar = el("div", "ch6l-toolbar");
    lab.append(toolbar);
    const { plotBox, right } = pairViews(lab, tr("函数图像", "Function graphs"), tr(`旧坐标空间（基 ${tex("1,x,x^2")}）`, `Old coordinate space (basis ${tex("1,x,x^2")})`));
    const scene = S().create(right, { range: 3, label: tr("新基向量与固定的坐标点", "New basis vectors and the fixed coordinate point"), hint: tr("拖动空白处旋转", "Drag the background to orbit."), axisNames: ["1", "x", "x²"], yaw: -0.6, pitch: 0.4, clampLabels: true });
    const controls = el("div", "ch6l-controls is-one");
    controls.innerHTML = rangeInput(tex("a"), "a", -2, 2, 0.5, 0);
    lab.append(controls);
    const info = el("div", "ch6l-status ch6l-matrices");
    lab.append(info);
    const gateHost = el("div");
    const result = K().resultBox(tr(`<p>新坐标就是 Taylor 系数：${tex("Y=\\bigl(p(a),\\,p'(a),\\,\\tfrac12p''(a)\\bigr)^T")}。前两项 ${tex("Y_1+Y_2(x-a)")} 正是 ${tex("x=a")} 处的切线。${tex("A_a")} 的第 ${tex("j")} 列是新基第 ${tex("j")} 个向量在旧基下的坐标，坐标变换为 ${tex("X=A_aY")}：右图中沿新基走 ${tex("Y_1\\eta_1+Y_2\\eta_2+Y_3\\eta_3")}，终点仍是固定的 ${tex("X")}。</p>`, `<p>The new coordinates are the Taylor coefficients ${tex("Y=\\bigl(p(a),\\,p'(a),\\,\\tfrac12p''(a)\\bigr)^T")}. The first two terms, ${tex("Y_1+Y_2(x-a)")}, give the tangent line at ${tex("x=a")}. Column ${tex("j")} of ${tex("A_a")} shows the old coordinates of the new basis vector ${tex("\\eta_j")}. The formula ${tex("X=A_aY")} says the steps ${tex("Y_1\\eta_1+Y_2\\eta_2+Y_3\\eta_3")} still reach the fixed point ${tex("X")}.</p>`));
    lab.append(gateHost, result);

    function data() {
      const p = PRESETS[state.key].p.map(F);
      const a = state.a;
      const a2 = M().mul(a, a);
      const Y = [M().add(M().add(p[0], M().mul(p[1], a)), M().mul(p[2], a2)), M().add(p[1], M().mul(F(2), M().mul(p[2], a))), p[2]];
      const A = [
        [F(1), M().neg(a), a2],
        [F(0), F(1), M().mul(F(-2), a)],
        [F(0), F(0), F(1)],
      ];
      return { p, a, Y, A, X: p };
    }

    function redraw() {
      const { p, a, Y, A, X } = data();
      const an = num(a);
      const curves = [
        { f: () => 1, color: COLORS[0], width: 1.6, opacity: 0.45 },
        { f: (x) => x - an, color: COLORS[1], width: 1.6, opacity: 0.45 },
        { f: (x) => (x - an) ** 2, color: COLORS[2], width: 1.6, opacity: 0.45 },
        { f: (x) => K().polyEval(p, x), color: "text", width: 3.2 },
      ];
      if (state.revealed) curves.push({ f: (x) => num(Y[0]) + num(Y[1]) * (x - an), color: "image", width: 2.4 });
      plotBox.innerHTML =
        K().plot({
          x: [-3, 3],
          y: [-3, 5],
          curves,
          vlines: [{ x: an, color: "drag", opacity: 0.5 }],
          points: [{ x: an, y: num(Y[0]), color: "drag", r: 5.5 }],
          label: tr("固定曲线与新基函数", "The fixed curve and the new basis functions"),
        }) +
        K().legend([
          ["text", tex(`p=${K().polyTex(p)}`)],
          [COLORS[0], tex("\\eta_1=1")],
          [COLORS[1], tex("\\eta_2=x-a")],
          [COLORS[2], tex("\\eta_3=(x-a)^2")],
          ...(state.revealed ? [["image", tr("前两项（切线）", "First two terms (tangent)")]] : []),
        ]);

      const cols = [0, 1, 2].map((j) => A.map((r) => num(r[j])));
      const chain = [[0, 0, 0]];
      if (state.revealed) cols.forEach((c, j) => chain.push(S().vec.add(chain[chain.length - 1], S().vec.mul(c, num(Y[j])))));
      scene.setObjects(() => {
        const objs = cols.map((c, j) => ({ type: "arrow", to: c, color: COLORS[j], width: 2.2, alpha: 0.85, label: `η${SUB[j]}` }));
        chain.slice(1).forEach((head, j) => {
          const tail = chain[j];
          if (S().vec.len(S().vec.sub(head, tail)) > 1e-9) objs.push({ type: "arrow", from: tail, to: head, color: COLORS[j], width: 3.4 });
        });
        objs.push({ type: "point", p: X.map(num), color: "text", r: 7, label: "X" });
        return K().placeLabels(scene, objs, { axisNames: ["1", "x", "x²"] });
      });
      // zoom so the basis vectors and the chain fill the view
      scene.fitRange([...cols, ...chain, X.map(num)], { pad: 1.25, min: 1.5, max: 5 });

      const check = M().matVec(A, Y).every((x, i) => M().eq(x, X[i]));
      info.innerHTML = `<div>${colourColumnsHtml(texD(`A_a=${colourColumnsTex(A)}`), COLORS)}</div>
        <div>${texD(`X=${K().colTex(X)}`)}</div>
        <div>${state.revealed ? texD(`Y=${K().colTex(Y)}`) : texD("Y=\\;?")}</div>
        <p>${state.revealed ? `${tex(`A_aY=${vecTex(M().matVec(A, Y))}^T`)} ${check ? `<span class="ch6l-ok">${tex("=X")}</span>` : ""}` : tr(`先猜一猜 ${tex("a=1")} 时的 ${tex("Y")}，再揭示新坐标。`, `Predict ${tex("Y")} at ${tex("a=1")} before revealing the coordinates.`)}</p>`;
      info.dataset.check = String(check);
      const out = controls.querySelector("[data-a-v]");
      out.innerHTML = tex(fmt(a));
    }

    let gate = null;
    // the question is about p = x²−1 at a = 1: only reaching that state grades the guess
    const actedOnAsked = () => {
      if (state.key === "sq1" && M().eq(state.a, F(1))) gate?.acted();
    };
    K().chips(toolbar, Object.entries(PRESETS).map(([k, v]) => [k, v.label]), (k) => {
      state.key = k;
      redraw();
      actedOnAsked();
    }, "sq1");
    controls.querySelector("[data-a]").addEventListener("input", (e) => {
      state.a = F(Number(e.target.value));
      redraw();
      actedOnAsked();
    });
    gate = K().predictGate(
      gateHost,
      {
        question: tr(`取 ${tex("p=x^2-1")}，${tex("a=1")}。${tex("p")} 在新基 ${tex("1,\\,x-1,\\,(x-1)^2")} 下的坐标 ${tex("Y")} 是什么？（提示：把 ${tex("x")} 写成 ${tex("(x-1)+1")}。）`, `For ${tex("p=x^2-1")} and ${tex("a=1")}, what are the coordinates ${tex("Y")} in the new basis ${tex("1,\\,x-1,\\,(x-1)^2")}? Hint: Write ${tex("x")} as ${tex("(x-1)+1")}.`),
        options: [
          { text: tex("(-1,0,1)^T"), why: tr("这是旧坐标 X，只有 a=0 时两者相同。", "This is the old coordinate column X. For this polynomial, X and Y agree only when a = 0.") },
          { text: tex("(1,-2,1)^T"), why: tr("这是 (x−1)² 在旧基下的坐标，也就是 A₁ 的第三列。", "These are the old coordinates of (x−1)²: column 3 of A₁.") },
          { text: tex("(0,2,1)^T"), correct: true },
          { text: tex("(0,1,1)^T"), why: tr("第二个坐标是 p 在 x=1 处的斜率。", "The second coordinate is the slope of p at x = 1.") },
        ],
        right: tr(`${tex("x^2-1=0+2(x-1)+(x-1)^2")}。左图中 ${tex("a=1")} 处的点落在 ${tex("x")} 轴上，切线斜率为 2。`, `${tex("x^2-1=0+2(x-1)+(x-1)^2")}. The point at ${tex("a=1")} lies on the ${tex("x")}-axis, and the tangent there has slope 2.`),
        actHint: tr("记下了你的猜测。取 p=x²−1，把 a 拖到 1，结论随后出现。", "Prediction recorded. Choose p = x² − 1 and move a to 1 to reveal the result."),
      },
      () => {
        state.revealed = true;
        result.hidden = false;
        redraw();
      },
    );
    redraw();
    return () => scene.destroy();
  }

  /* ================= subspace helpers (§6, §7) ================= */

  /* Exact intersection of L(U) and L(W): basis vectors of U ∩ W. */
  function intersectionBasis(Ugens, Wgens) {
    const Bu = K().independent(Ugens);
    const Bw = K().independent(Wgens);
    if (!Bu.length || !Bw.length) return { Bu, Bw, basis: [] };
    const cols = [...Bu, ...Bw.map((w) => w.map(M().neg))];
    const { basis } = M().nullspaceBasis(K().colsToRows(cols));
    const vecs = basis.map((coef) => [0, 1, 2].map((k) => Bu.reduce((s, u, i) => M().add(s, M().mul(coef[i], u[k])), F(0))));
    return { Bu, Bw, basis: vecs };
  }

  /* Scale an exact vector to small integers for display. */
  function primitive(v) {
    const den = v.reduce((l, x) => (l * x.d) / gcd(l, x.d), 1);
    let ints = v.map((x) => (x.n * den) / x.d);
    const g = ints.reduce((a, b) => gcd(a, b), 0) || 1;
    ints = ints.map((x) => x / g);
    const first = ints.find((x) => x !== 0);
    if (first < 0) ints = ints.map((x) => -x);
    return ints.map((x) => F(x));
  }
  const gcd = (a, b) => window.LAExact.gcd(a, b);

  const interText = (zh, en) => window.LAI18n?.english ? en : zh;
  const spaceName = (d) => [tex("\\{0\\}"), interText("一条直线", "a line"), interText("一个平面", "a plane"), tex("\\mathbb R^3")][d];
  // after a Chinese word: a formula name takes the usual space, a Chinese name none
  const isSpace = (d) => interText(`是${d === 0 || d === 3 ? " " : ""}${spaceName(d)}`, `is ${spaceName(d)}`);

  /* ================= §6 子空间的交与和 ================= */

  function intersectionLab(root) {
    const lab = K().labShell(root, {
      title: interText("两个子空间合起来有多大", "How large is the sum of two subspaces?"),
      task: interText(`${tex("U=L(u_1,u_2)")} 与 ${tex("W")} 是 ${tex("\\mathbb R^3")} 中过原点的子空间。拖动生成向量的端点（每次半格），看交 ${tex("U\\cap W")} 与和 ${tex("U+W")} 怎样变化。`, `${tex("U=L(u_1,u_2)")} and ${tex("W")} are subspaces of ${tex("\\mathbb R^3")}. Move a generator endpoint (in half-unit steps) to see how the intersection ${tex("U\\cap W")} and sum ${tex("U+W")} change.`),
    });
    const PRESETS = {
      planes: { label: interText("两个平面", "Distinct planes"), mode: "planes", w: [[1, 1, 0], [1, -1, 2]] },
      same: { label: interText("两平面重合", "Same plane"), mode: "planes", w: [[1, 1, 2], [1, -1, 0]] },
      line: { label: interText("平面与直线", "Plane and line"), mode: "line", w: [[1, 1, 0]] },
      lineIn: { label: interText("直线落进平面", "Line in plane"), mode: "line", w: [[1, 1, 2]] },
    };
    const state = { key: "planes", u: [[1, 0, 1], [0, 1, 1]], w: PRESETS.planes.w.map((v) => v.slice()), revealed: false };
    const toolbar = el("div", "ch6l-toolbar");
    lab.append(toolbar);
    const { stage, side } = stageBody(lab);
    const scene = S().create(stage, { range: 2.5, label: interText("两个子空间、它们的交与和", "Two subspaces and their intersection and sum"), yaw: -0.85, pitch: 0.38, spreadLabels: true, labelSafe: true });
    const info = el("div", "ch6l-card");
    const tools = el("div", "ch6l-actions");
    tools.innerHTML = `<button type="button" class="ch6l-btn" data-look>${interText("沿交线看", "Look along the intersection")}</button><button type="button" class="ch6l-btn" data-reset>${interText("回到默认视角", "Reset view")}</button>`;
    const gateHost = el("div");
    const result = K().resultBox(interText(`<p>维数公式 <span class="la-keep">${tex("\\dim U+\\dim W=\\dim(U+W)+\\dim(U\\cap W)")}。</span>在 ${tex("\\mathbb R^3")} 中 ${tex("\\dim(U+W)\\le3")}，所以两个平面的交至少是 ${tex("2+2-3=1")} 维：沿交线看，两个平面都缩成直线，交点就是那条公共直线。平面与直线一般只交于原点，和是 ${tex("\\mathbb R^3")}；直线落进平面后，交是这条直线，和退回平面。</p>`, `<p>The dimension formula is <span class="la-keep">${tex("\\dim U+\\dim W=\\dim(U+W)+\\dim(U\\cap W)")}.</span> In ${tex("\\mathbb R^3")}, ${tex("\\dim(U+W)\\le3")}, so two planes share at least ${tex("2+2-3=1")} dimension. Viewed along their intersection line, distinct planes project to lines that cross at the projection of their shared line. A line outside a plane meets it only at the origin, and their sum is ${tex("\\mathbb R^3")}. If the line lies in the plane, the intersection is the line and the sum is the plane.</p>`));
    side.append(info, tools, gateHost, result);

    function compute() {
      const U = state.u.map(fv);
      const W = state.w.map(fv);
      const { Bu, Bw, basis } = intersectionBasis(U, W);
      const sum = M().rankOf(K().colsToRows([...U, ...W]));
      return { U, W, Bu, Bw, basis, sum };
    }

    /*
     * Basis of U∩W (α, green), extended inside U by β (blue) and inside W by
     * γ (vermilion): α,β is a basis of U, α,γ of W, and α,β,γ of U+W, so the
     * shared α is counted once.
     */
    function extendBasis(start, gens) {
      const out = [];
      gens.forEach((g) => {
        const all = [...start, ...out, g];
        if (M().rankOf(K().colsToRows(all)) === all.length) out.push(g);
      });
      return out;
    }

    function redraw() {
      const { U, W, Bu, Bw, basis, sum } = compute();
      const inter = basis.length;
      const alphas = basis.map(primitive);
      const betas = extendBasis(alphas, Bu);
      const gammas = extendBasis(alphas, Bw);
      const name = (letter, i, n) => (n > 1 ? `${letter}${SUB[i]}` : letter);
      scene.setObjects(() => {
        const objs = [...K().spanObjects(Bu, "v1", { label: "U" }), ...K().spanObjects(Bw, "v2", { label: "W", alpha: 0.12 })];
        if (state.revealed && inter === 1) objs.push({ type: "line", dir: basis[0].map(num), color: "subspace", width: 4.2, label: "U∩W" });
        const ghost = state.revealed;
        U.forEach((v, i) => objs.push({ type: "arrow", to: v.map(num), color: "v1", width: 2.4, label: ghost ? undefined : `u${SUB[i]}`, ghost }));
        W.forEach((v, i) => objs.push({ type: "arrow", to: v.map(num), color: "v2", width: 2.4, label: ghost ? undefined : `w${SUB[i]}`, ghost }));
        if (state.revealed) {
          // a long primitive vector would leave the view; any non-zero multiple is a basis of U∩W
          const fit = (v) => {
            const len = S().vec.len(v);
            return len > 2.2 ? S().vec.mul(v, 1.6 / len) : v;
          };
          alphas.forEach((v, i) => objs.push({ type: "arrow", to: fit(v.map(num)), color: "subspace", width: 3.4, label: name("α", i, alphas.length) }));
          betas.forEach((v, i) => objs.push({ type: "arrow", to: v.map(num), color: "v1", width: 3.4, label: name("β", i, betas.length) }));
          gammas.forEach((v, i) => objs.push({ type: "arrow", to: v.map(num), color: "v2", width: 3.4, label: name("γ", i, gammas.length) }));
        }
        return objs;
      });
      scene.setHandles([
        ...state.u.map((_, i) => ({ color: "drag", snap: 0.5, get: () => state.u[i], set: (p) => ((state.u[i] = p), redraw(), actedOnAsked()) })),
        ...state.w.map((_, i) => ({ color: "drag", snap: 0.5, get: () => state.w[i], set: (p) => ((state.w[i] = p), redraw(), actedOnAsked()) })),
      ]);
      const dU = Bu.length;
      const dW = Bw.length;
      let html = interText(`<h4>维数账本</h4><p>${tex(`\\dim U=${dU}`)}（${spaceName(dU)}），${tex(`\\dim W=${dW}`)}（${spaceName(dW)}）</p>`, `<h4>Dimension ledger</h4><p>${tex(`\\dim U=${dU}`)} (${spaceName(dU)}), ${tex(`\\dim W=${dW}`)} (${spaceName(dW)})</p>`);
      if (state.revealed) {
        html += interText(`<p>${tex(`\\dim(U\\cap W)=${inter}`)}${inter ? `，${inter === 1 ? tex(`U\\cap W=L(${vecTex(primitive(basis[0]))})`) : `${tex("U\\cap W")} 是整个平面`}` : "，只有零向量"}</p>`, `<p>${tex(`\\dim(U\\cap W)=${inter}`)}${inter ? inter === 1 ? `; ${tex(`U\\cap W=L(${vecTex(primitive(basis[0]))})`)}` : `. The planes coincide.` : ". Only the zero vector is shared."}</p>`);
        html += interText(`<p>${tex(`\\dim(U+W)=${sum}`)}，${tex("U+W")} ${isSpace(sum)}</p>`, `<p>${tex(`\\dim(U+W)=${sum}`)}; ${tex("U+W")} ${isSpace(sum)}</p>`);
        // names carry the arrow colours: β → v1 (sentinel 0), γ → v2 (1), α → subspace (2)
        const tn = (letter, list, j) => list.map((_, i) => `\\textcolor{${COL_SENTINEL[j]}}{\\${letter}${list.length > 1 ? `_${i + 1}` : ""}}`);
        const A = tn("alpha", alphas, 2);
        const B = tn("beta", betas, 0);
        const G = tn("gamma", gammas, 1);
        const basisOf = (names) => names.join(",");
        html += colourColumnsHtml(
          `<ul class="ch6l-bases">
          <li>${interText(`${tex("U")} 的基 ${tex(basisOf([...A, ...B]))}`, `Basis of ${tex("U")}: ${tex(basisOf([...A, ...B]))}`)}</li>
          <li>${interText(`${tex("W")} 的基 ${tex(basisOf([...A, ...G]))}`, `Basis of ${tex("W")}: ${tex(basisOf([...A, ...G]))}`)}</li>
          <li>${interText(`${tex("U+W")} 的基 ${tex(basisOf([...A, ...B, ...G]))}${A.length ? `，其中 ${tex(basisOf(A))} 只数一次` : ""}`, `Basis of ${tex("U+W")}: ${tex(basisOf([...A, ...B, ...G]))}${A.length ? `; count ${tex(basisOf(A))} only once` : ""}`)}</li>
        </ul>`,
          COLORS,
        );
        html += `<p class="ch6l-ok">${tex(`\\dim(U+W)=${dU}+${dW}-${inter}=${sum}`)}</p>`;
      } else {
        html += interText(`<p class="ch6l-muted">先猜一猜，再看交与和的维数。</p>`, `<p class="ch6l-muted">Predict the outcome before revealing the dimensions of the intersection and sum.</p>`);
      }
      info.innerHTML = html;
      info.dataset.ledger = [dU, dW, inter, sum].join(",");
      info.dataset.bases = [alphas.length, betas.length, gammas.length].join(",");
      tools.querySelector("[data-look]").disabled = !state.revealed || inter !== 1;
    }

    let gate = null;
    /*
     * The question is about two different planes: only an action that leaves two
     * different planes on screen grades the guess. The other presets can be explored
     * freely; the guess stays until the student comes back to two planes.
     */
    function actedOnAsked() {
      const { Bu, Bw, sum } = compute();
      if (Bu.length === 2 && Bw.length === 2 && sum === 3) gate?.acted();
    }
    function load(key) {
      scene.setHandles([]);
      state.key = key;
      state.u = [[1, 0, 1], [0, 1, 1]];
      state.w = PRESETS[key].w.map((v) => v.slice());
      scene.resetView(false);
      redraw();
    }

    K().chips(toolbar, Object.entries(PRESETS).map(([k, v]) => [k, v.label]), (key) => {
      load(key);
      actedOnAsked();
    }, "planes");
    tools.querySelector("[data-look]").addEventListener("click", () => {
      const { basis } = compute();
      if (basis.length === 1) scene.lookAlong(basis[0].map(num));
    });
    tools.querySelector("[data-reset]").addEventListener("click", () => scene.resetView());
    gate = K().predictGate(
      gateHost,
      {
        question: interText(`${tex("\\mathbb R^3")} 中两个不同的过原点平面，交可以只有零向量吗？`, `Can two distinct planes through the origin in ${tex("\\mathbb R^3")} meet only at the zero vector?`),
        options: [
          { text: interText("可以，只要两个平面错开得足够开", "Yes, if the planes are far enough apart"), why: interText("拖动 w₁、w₂ 试试：只要两个平面不重合，绿色交线就一直在。", "Move w₁ or w₂. While the planes are distinct, the green intersection line remains.") },
          { text: interText("可以，两个平面互相垂直时", "Yes, if the planes are perpendicular"), why: interText("xy 平面与 xz 平面互相垂直，仍交于 x 轴。", "The xy- and xz-planes are perpendicular, yet share the x-axis.") },
          { text: interText("不可以，交至少是一条直线", "No, they share at least a line"), correct: true },
          { text: interText("取决于观察角度", "It depends on the viewing angle"), why: interText("交是两个集合的公共部分，与怎么看无关。", "The intersection is the set of points in both planes. The camera angle does not change it.") },
        ],
        right: interText(`${tex("2+2-3=1")}：${tex("U+W")} 最多是 ${tex("\\mathbb R^3")}，所以交至少 1 维。点“沿交线看”。`, `${tex("2+2-3=1")}: the sum ${tex("U+W")} has dimension at most 3, so the intersection has dimension at least 1. Select “Look along the intersection”.`),
        actHint: interText("记下了你的猜测。在两个不同的平面上拖动一个端点，结论随后出现。", "Prediction recorded. Move a generator endpoint while keeping two distinct planes to reveal the result."),
      },
      () => {
        state.revealed = true;
        result.hidden = false;
        redraw();
      },
    );
    load("planes");
    return () => scene.destroy();
  }

  /* ================= §7 子空间的直和 ================= */

  function directSumLab(root) {
    const tr = (zh, en) => window.LAI18n?.english ? en : zh;
    const MODES = {
      split: {
        label: tr(`直线 ${tex("\\oplus")} 平面`, `Line ${tex("\\oplus")} plane`),
        task: tr(`${tex("W")} 是水平面，${tex("U=L(u)")} 是一条斜线。拖动 ${tex("v")}：它沿 ${tex("U")} 的方向落到 ${tex("W")} 上，分成 ${tex("v=u'+w'")}。再拖动 ${tex("u")}，让直线向平面倾斜。`, `${tex("W")} is the horizontal plane and ${tex("U=L(u)")} is a slanted line. Move ${tex("v")} to see how projecting along ${tex("U")} gives ${tex("v=u'+w'")}. Then drag ${tex("u")} to tilt the line toward the plane.`),
        predict: {
          question: tr(`把 ${tex("u")} 压低，让直线越来越贴近平面 ${tex("W")}（但不落进去），${tex("v")} 的两个分量会怎样？`, `Keep ${tex("v")} fixed outside ${tex("W")}. If you lower ${tex("u")} so the line approaches the plane without entering it, how do the lengths of the components change?`),
          options: [
            { text: tr("越来越长", "They grow longer"), correct: true },
            { text: tr("长度不变，只转方向", "They keep their lengths and only change direction"), why: tr("压低 u，看 u′ 的箭头。", "Lower u and track the u′ arrow.") },
            { text: tr("越来越短", "They get shorter"), why: tr("u 的高度越小，要走更多倍的 u 才能升到 v 的高度。", "As u flattens, you need a larger multiple of u to reach the height of v.") },
            { text: tr("立刻变成正交分解", "The decomposition becomes orthogonal"), why: tr("分解沿 U 的方向进行，与是否垂直无关。", "The decomposition follows U, whether or not U is perpendicular to W.") },
          ],
          right: tr(`${tex("u'=tu")}，其中 ${tex("t=v_3/u_3")}。${tex("u_3\\to0")} 时 ${tex("t")} 无限增大；${tex("u_3=0")} 时 ${tex("U\\subset W")}，${tex("U+W=W")}，直和不再成立。`, `${tex("u'=tu")}, where ${tex("t=v_3/u_3")}. As the direction approaches the plane with the horizontal part fixed, ${tex("u_3\\to0")} and ${tex("|t|")} grows without bound for nonzero ${tex("v_3")}. At ${tex("u_3=0")}, ${tex("U\\subset W")} and ${tex("U+W=W")}, so the sum is no longer direct.`),
          actHint: tr("记下了你的猜测。把 u 压低一次（拖动 u 或点“把 u 压低”），结论随后出现。", "Prediction recorded. Drag u lower or select “Lower u” to reveal the result."),
        },
        result: (kind) =>
          ({
            direct: tr(`<p>${tex("U\\cap W=\\{0\\}")} 且 <span class="la-keep">${tex("\\dim U+\\dim W=3")}，</span>所以 <span class="la-keep">${tex("\\mathbb R^3=U\\oplus W")}，</span>每个 ${tex("v")} 恰有一种分解 ${tex("v=u'+w'")}。分解沿着 ${tex("U")} 的方向，画出的平行四边形一般不是矩形。直线越贴近平面，${tex("u'=tu")} 中的 ${tex("t=v_3/u_3")} 越大，两个分量越长。</p>`, `<p>Since ${tex("U\\cap W=\\{0\\}")} and <span class="la-keep">${tex("\\dim U+\\dim W=3")},</span> we have <span class="la-keep">${tex("\\mathbb R^3=U\\oplus W")}.</span> Every ${tex("v")} has a unique decomposition ${tex("v=u'+w'")}. The parallelogram need not be a rectangle. For a fixed ${tex("v")} outside the plane, both components grow as the line tilts closer to the plane.</p>`),
            outside: tr(`<p>现在 ${tex("u")} 落进了 ${tex("W")}：${tex("U\\subset W")}，${tex("U\\cap W=U")}，${tex("U+W=W")} 只是平面，不再是直和。${tex("v")} 在平面外，没有任何分解；把 ${tex("v")} 也放进平面，分解就有无穷多种。</p>`, `<p>The line lies in the plane: ${tex("U\\subset W")}, ${tex("U\\cap W=U")}, and ${tex("U+W=W")}, so the sum is not direct. The current ${tex("v")} lies outside the plane and has no decomposition. Move it into the plane to get infinitely many decompositions.</p>`),
            inside: tr(`<p>现在 ${tex("u")} 和 ${tex("v")} 都在 ${tex("W")} 里：${tex("U\\subset W")}，${tex("U\\cap W=U\\ne\\{0\\}")}，${tex("U+W=W")} 不是直和。图中两个不同的平行四边形给出同一个 ${tex("v")}：沿 ${tex("U")} 走多少都可以，分解有无穷多种。</p>`, `<p>Both ${tex("u")} and ${tex("v")} now lie in ${tex("W")}. With ${tex("U\\subset W")} and ${tex("U\\cap W=U\\ne\\{0\\}")}, the sum ${tex("U+W=W")} is not direct. The two parallelograms reach the same ${tex("v")}. You can take any step along ${tex("U")} and make up the rest in the plane, giving infinitely many decompositions.</p>`),
          })[kind],
      },
      three: {
        label: tr("同一平面内三条直线", "Three lines in a plane"),
        task: tr(`${tex("W_1,W_2,W_3")} 是三条过原点的直线，两两只交于原点。拖动 ${tex("w_3")} 的端点，看 ${tex("W_1+W_2+W_3")} 是不是直和。`, `${tex("W_1,W_2,W_3")} start as three distinct lines through the origin. Move the endpoint of ${tex("w_3")} to test whether ${tex("W_1+W_2+W_3")} is direct.`),
        predict: {
          question: tr(`三条直线都在水平面里，两两只交于原点。${tex("W_1+W_2+W_3")} 是直和吗？`, `Three distinct lines lie in the horizontal plane and meet pairwise only at the origin. Is ${tex("W_1+W_2+W_3")} a direct sum?`),
          options: [
            { text: tr("是，两两交为零就够了", "Yes, because each pair meets only at zero"), why: tr("看紫色箭头：零向量有一种非零分解。", "The purple arrows show a nontrivial decomposition of zero.") },
            { text: tr("要看三条直线是否互相垂直", "It depends on whether the lines are perpendicular"), why: tr("直和与夹角无关，只看维数。", "The angles between the lines do not determine whether the sum is direct.") },
            { text: tr("不是，零向量有非零的分解", "No, zero has a nontrivial decomposition"), correct: true },
          ],
          right: tr(`${tex("k_1w_1+k_2w_2+k_3w_3=0")} 有非零解，三段箭头首尾相接回到原点。维数 ${tex("1+1+1=3")}，和空间却只是 2 维的平面。`, `${tex("k_1w_1+k_2w_2+k_3w_3=0")} has a nontrivial solution: the arrows form a closed chain. The individual dimensions add to ${tex("1+1+1=3")}, but the sum is a two-dimensional plane.`),
          actHint: tr("记下了你的猜测。点“从上方看”，或在水平面里拖动 w₃，结论随后出现。", "Prediction recorded. Select “View from above” or drag w₃ within the horizontal plane."),
        },
        result: (kind) =>
          `${tr(`<p>多个子空间的和是直和，当且仅当每个 ${tex("W_i")} 与其余子空间之和只交于零，也等价于 ${tex("\\dim(W_1+W_2+W_3)=\\dim W_1+\\dim W_2+\\dim W_3")}。`, `<p>The sum is direct exactly when each ${tex("W_i")} intersects the sum of the others only at zero. Equivalently, ${tex("\\dim(W_1+W_2+W_3)=\\dim W_1+\\dim W_2+\\dim W_3")}. `)}${
            kind === "direct"
              ? tr(`现在 ${tex("w_3")} 离开了水平面，${tex("\\dim(W_1+W_2+W_3)=3=1+1+1")}，直和成立，${tex("\\mathbb R^3=W_1\\oplus W_2\\oplus W_3")}。`, `${tex("w_3")} is now outside the horizontal plane, so ${tex("\\dim(W_1+W_2+W_3)=3=1+1+1")} and ${tex("\\mathbb R^3=W_1\\oplus W_2\\oplus W_3")}.`)
              : tr(`现在 ${tex("W_3\\subset W_1+W_2")}，和空间只有 2 维，条件失败：零向量有非零的分解。把 ${tex("w_3")} 拖出水平面，三个维数之和等于 3，直和成立。`, `${tex("W_3\\subset W_1+W_2")}, so the sum has dimension 2 and zero has a nontrivial decomposition. Move ${tex("w_3")} out of the horizontal plane to make the sum direct.`)
          }</p>`,
      },
    };
    const lab = K().labShell(root, { title: tr("分解什么时候唯一", "When is the decomposition unique?"), task: MODES.split.task });
    const state = { mode: "split", u: [1, 0.5, 1], v: [-1, 2, 2], w3: [1, 1, 0], revealed: false };
    const toolbar = el("div", "ch6l-toolbar");
    lab.append(toolbar);
    const { stage, side } = stageBody(lab);
    const scene = S().create(stage, { range: 3, label: tr("直线与平面的直和分解", "Decomposition into a line and a plane"), yaw: -0.9, pitch: 0.32, clampLabels: true });
    const info = el("div", "ch6l-card");
    const tools = el("div", "ch6l-actions");
    // one prediction per mode; switching modes keeps the other mode's guess
    const gateHosts = { split: el("div"), three: el("div") };
    const gates = {};
    const result = K().resultBox("");
    side.append(info, tools, gateHosts.split, gateHosts.three, result);
    const W1 = [1, 0, 0];
    const W2 = [0, 1, 0];

    // A line needs a nonzero direction vector: refuse to drag it onto the origin.
    const nonzero = (p, prev) => (p.every((x) => Math.abs(x) < 1e-12) ? prev : p);

    function drawSplit() {
      const u = fv(state.u);
      const v = fv(state.v);
      const uz = u[2];
      const ok = !M().isZero(uz);
      const t = ok ? M().div(v[2], uz) : null;
      const uc = ok ? u.map((x) => M().mul(x, t)) : null;
      const wc = ok ? v.map((x, k) => M().sub(x, uc[k])) : null;
      const splits = ok
        ? []
        : [1, -1].map((s) => {
            const ucS = u.map((x) => M().mul(x, F(s)));
            return { t: s, uc: ucS, wc: v.map((x, k) => M().sub(x, ucS[k])) };
          });
      tools.querySelector("[data-vflat]")?.toggleAttribute("hidden", ok || M().isZero(v[2]));
      scene.setObjects(() => {
        const objs = [
          { type: "plane", n: [0, 0, 1], d: 0, color: "v2", alpha: 0.12, label: "W" },
          { type: "line", dir: state.u, color: "v1", width: 2, alpha: 0.7, label: "U" },
          { type: "arrow", to: state.u, color: "v1", width: 2, alpha: 0.7, label: "u" },
        ];
        if (ok) {
          const ucn = uc.map(num);
          const wcn = wc.map(num);
          objs.push({ type: "polygon", pts: [[0, 0, 0], ucn, state.v, wcn], color: "drag", alpha: 0.07, strokeAlpha: 0 });
          objs.push({ type: "segment", a: ucn, b: state.v, color: "axis", dash: [5, 4], width: 1.4 });
          objs.push({ type: "segment", a: wcn, b: state.v, color: "axis", dash: [5, 4], width: 1.4 });
          objs.push({ type: "arrow", to: ucn, color: "v1", width: 3.4, label: "u′" });
          objs.push({ type: "arrow", to: wcn, color: "v2", width: 3.4, label: "w′" });
        } else if (state.revealed && M().isZero(v[2])) {
          // U ⊂ W and v ∈ W: two different parallelograms give the same v.
          splits.forEach(({ uc: ucF, wc: wcF }, k) => {
            const ucn = ucF.map(num);
            const wcn = wcF.map(num);
            const ghost = k === 1;
            objs.push({ type: "polygon", pts: [[0, 0, 0], ucn, state.v, wcn], color: "drag", alpha: ghost ? 0.04 : 0.08, strokeAlpha: 0 });
            objs.push({ type: "segment", a: ucn, b: state.v, color: "axis", dash: [5, 4], width: 1.2 });
            objs.push({ type: "segment", a: wcn, b: state.v, color: "axis", dash: [5, 4], width: 1.2 });
            objs.push({ type: "arrow", to: ucn, color: "v1", width: 3, ghost, label: ghost ? "u″" : "u′" });
            objs.push({ type: "arrow", to: wcn, color: "v2", width: 3, ghost, label: ghost ? "w″" : "w′" });
          });
        }
        objs.push({ type: "arrow", to: state.v, color: "drag", width: 3.4, label: "v" });
        return K().placeLabels(scene, objs, { handles: [state.u, state.v] });
      });
      scene.setHandles([
        {
          color: "drag",
          snap: 0.5,
          get: () => state.u,
          set: (p) => {
            const before = Math.abs(state.u[2]);
            if (!gates.split?.predicted) return;
            state.u = nonzero(p, state.u);
            redraw();
            if (lowered(before)) acted();
          },
        },
        { color: "drag", snap: 0.5, get: () => state.v, set: (p) => { if (!gates.split?.predicted) return; state.v = p; redraw(); } },
      ]);
      const inter = ok ? 0 : 1;
      const sum = ok ? 3 : 2;
      let html = `<h4>${tr("读数", "Readouts")}</h4><p>${tex(`u=${vecTex(u)},\\ v=${vecTex(v)}`)}</p>`;
      if (state.revealed) {
        html += `<p>${tex(`\\dim(U\\cap W)=${inter}`)}${tr("，", ", ")}${tex(`\\dim(U+W)=${sum}`)}</p>`;
        if (ok) {
          html += tr(`<p>${tex(`u'=${fmt(t)}\\,u=${vecTex(uc)}`)}</p><p>${tex(`w'=v-u'=${vecTex(wc)}`)}</p><p class="ch6l-ok">${tex("\\mathbb R^3=U\\oplus W")}，分解唯一</p>`, `<p>${tex(`u'=${fmt(t)}\\,u=${vecTex(uc)}`)}</p><p>${tex(`w'=v-u'=${vecTex(wc)}`)}</p><p class="ch6l-ok">${tex("\\mathbb R^3=U\\oplus W")}: unique decomposition</p>`);
        } else if (M().isZero(v[2])) {
          html += tr(`<p class="ch6l-bad">${tex("U\\subset W")}：${tex("v")} 在 ${tex("W")} 内，分解有无穷多种</p>`, `<p class="ch6l-bad">${tex("U\\subset W")}: ${tex("v")} lies in ${tex("W")} and has infinitely many decompositions.</p>`);
          html += splits.map(({ uc: a, wc: b }, k) => `<p>${tex(`v=${vecTex(a)}+${vecTex(b)}`)}${k ? tr("（虚线）", " (dashed)") : ""}</p>`).join("");
        } else {
          html += tr(`<p class="ch6l-bad">${tex("U\\subset W")}：${tex("v")} 不在 ${tex("U+W=W")} 中，无法分解</p>`, `<p class="ch6l-bad">${tex("U\\subset W")}: ${tex("v")} is outside ${tex("U+W=W")} and has no decomposition.</p>`);
        }
      } else {
        html += tr(`<p class="ch6l-muted">先猜一猜，再看分量的数值。</p>`, `<p class="ch6l-muted">Make a prediction before revealing the components.</p>`);
      }
      info.innerHTML = html;
      info.dataset.state = ok ? "direct" : "inside";
      setResult(ok ? "direct" : M().isZero(v[2]) ? "inside" : "outside");
    }

    function drawThree() {
      const vs = [W1, W2, state.w3].map(fv);
      const rank = M().rankOf(K().colsToRows(vs));
      const pairOk = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => M().rankOf(K().colsToRows([vs[i], vs[j]])) === 2);
      const cert = M().relationCertificate(vs);
      scene.setObjects(() => {
        const objs = [{ type: "plane", n: [0, 0, 1], d: 0, color: "faint", alpha: 0.08 }];
        vs.forEach((v, i) => {
          const vn = v.map(num);
          if (S().vec.len(vn) < 1e-9) return;
          objs.push({ type: "line", dir: vn, color: COLORS_DRAG3[i], width: 1.8, alpha: 0.65, label: `W${SUB[i]}` });
          objs.push({ type: "arrow", to: vn, color: COLORS_DRAG3[i], width: 2.6, label: `w${SUB[i]}` });
        });
        if (state.revealed && cert.dependent && rank === 2) {
          let tail = [0, 0, 0];
          vs.forEach((v, i) => {
            const head = S().vec.add(tail, v.map((x) => num(M().mul(x, cert.coeffs[i]))));
            if (S().vec.len(S().vec.sub(head, tail)) > 1e-9) objs.push({ type: "arrow", from: tail, to: head, color: "image", width: 3.2 });
            tail = head;
          });
        }
        return K().placeLabels(scene, objs, { handles: [state.w3] });
      });
      scene.setHandles([{ color: "drag", snap: 0.5, get: () => state.w3, set: (p) => { if (!gates.three?.predicted) return; state.w3 = nonzero(p, state.w3); redraw(); if (threeInPlane()) acted(); } }]);
      const pairsText = pairOk.every(Boolean) ? tr(`两两交为 ${tex("\\{0\\}")}`, `The pairwise intersections are ${tex("\\{0\\}")}`) : tr("有两条直线重合", "Two of the lines coincide");
      let html = `<h4>${tr("读数", "Readouts")}</h4><p>${pairsText}</p>`;
      if (state.revealed) {
        html += tr(`<p>${tex(`\\dim(W_1+W_2+W_3)=${rank}`)}，维数之和 ${tex("=3")}</p>`, `<p>${tex(`\\dim(W_1+W_2+W_3)=${rank}`)}; individual dimensions add to 3.</p>`);
        html += rank === 3
          ? tr(`<p class="ch6l-ok">直和：${tex("\\mathbb R^3=W_1\\oplus W_2\\oplus W_3")}</p>`, `<p class="ch6l-ok">Direct sum: ${tex("\\mathbb R^3=W_1\\oplus W_2\\oplus W_3")}</p>`)
          : tr(`<p class="ch6l-bad">不是直和：${tex(M().latexRelation(cert.coeffs, ["w_1", "w_2", "w_3"]))}</p>`, `<p class="ch6l-bad">Not a direct sum: ${tex(M().latexRelation(cert.coeffs, ["w_1", "w_2", "w_3"]))}</p>`);
      } else {
        html += tr(`<p class="ch6l-muted">先猜一猜，再看维数。</p>`, `<p class="ch6l-muted">Make a prediction before revealing the dimensions.</p>`);
      }
      info.innerHTML = html;
      info.dataset.state = rank === 3 ? "direct" : "not-direct";
      setResult(rank === 3 ? "direct" : "not-direct");
    }

    const acted = () => gates[state.mode]?.acted();
    /*
     * Each question names its own situation, and only an action in that situation grades
     * the guess: in “直线 ⊕ 平面” lowering u while it stays out of W; in “三条直线” a look
     * or a drag while all three lines lie in the horizontal plane, pairwise different.
     */
    const lowered = (before) => state.u[2] !== 0 && Math.abs(state.u[2]) < before;
    function threeInPlane() {
      const vs = [W1, W2, state.w3].map(fv);
      return state.w3[2] === 0 && [[0, 1], [0, 2], [1, 2]].every(([i, j]) => M().rankOf(K().colsToRows([vs[i], vs[j]])) === 2);
    }
    function setResult(kind) {
      result.innerHTML = `<strong>${tr("结论", "Conclusion")}</strong>${MODES[state.mode].result(kind)}`;
      result.dataset.kind = kind;
    }

    function redraw() {
      if (state.mode === "split") drawSplit();
      else drawThree();
    }

    function syncDirectSumTools() {
      const locked = !gates[state.mode]?.predicted;
      tools.querySelectorAll("[data-low], [data-flat], [data-vflat], [data-lift], [data-top]")
        .forEach((button) => { button.disabled = locked; });
    }

    Object.values(gateHosts).forEach((host) => host.addEventListener("click", (event) => {
      if (event.target.closest("button[data-i]")) syncDirectSumTools();
    }));

    function setTools() {
      tools.innerHTML =
        state.mode === "split"
          ? `<button type="button" class="ch6l-btn" data-low>${tr(`把 ${tex("u")} 压低`, `Lower ${tex("u")}`)}</button><button type="button" class="ch6l-btn" data-flat>${tr(`让 ${tex("u")} 落进平面`, `Move ${tex("u")} into plane`)}</button><button type="button" class="ch6l-btn" data-vflat hidden>${tr(`让 ${tex("v")} 也落进平面`, `Move ${tex("v")} into plane`)}</button><button type="button" class="ch6l-btn" data-reset>${tr(`回到默认视角`, `Reset view`)}</button>`
          : `<button type="button" class="ch6l-btn" data-lift>${tr(`把 ${tex("w_3")} 抬出平面`, `Lift ${tex("w_3")}`)}</button><button type="button" class="ch6l-btn" data-top>${tr(`从上方看`, `View from above`)}</button><button type="button" class="ch6l-btn" data-reset>${tr(`回到默认视角`, `Reset view`)}</button>`;
      tools.querySelector("[data-reset]").addEventListener("click", () => scene.resetView());
      tools.querySelector("[data-low]")?.addEventListener("click", () => {
        const before = Math.abs(state.u[2]);
        state.u = [state.u[0], state.u[1], Math.sign(state.u[2] || 1) * Math.min(0.5, before / 2 || 0.5)];
        redraw();
        if (lowered(before)) acted();
      });
      tools.querySelector("[data-flat]")?.addEventListener("click", () => {
        state.u = [state.u[0], state.u[1], 0];
        redraw();
      });
      tools.querySelector("[data-vflat]")?.addEventListener("click", () => {
        state.v = [state.v[0], state.v[1], 0];
        redraw();
        // look nearly straight down so both parallelograms in W are open
        scene.lookAlong([0.2, -0.3, 1]);
      });
      tools.querySelector("[data-lift]")?.addEventListener("click", () => {
        state.w3 = [state.w3[0], state.w3[1], 1.5];
        redraw();
      });
      tools.querySelector("[data-top]")?.addEventListener("click", () => {
        scene.lookAlong([0, 0, 1]);
        if (threeInPlane()) acted();
      });
      syncDirectSumTools();
    }

    function load(mode) {
      state.mode = mode;
      state.u = [1, 0.5, 1];
      state.v = [-1, 2, 2];
      state.w3 = [1, 1, 0];
      lab.querySelector(".ch6l-head p").innerHTML = MODES[mode].task;
      gates[mode] ||= K().predictGate(gateHosts[mode], MODES[mode].predict, () => {
        if (state.mode !== mode) return;
        state.revealed = true;
        result.hidden = false;
        redraw();
      });
      Object.entries(gateHosts).forEach(([k, host]) => (host.hidden = k !== mode));
      state.revealed = gates[mode].revealed;
      result.hidden = !state.revealed;
      setTools();
      scene.resetView(false);
      redraw();
    }

    K().chips(toolbar, Object.entries(MODES).map(([k, v]) => [k, v.label]), load, "split");
    load("split");
    return () => scene.destroy();
  }

  /* ================= §8 线性空间的同构 ================= */

  const isoCopy = (zh, en) => window.LAI18n?.english ? en : zh;
  function isomorphismLab(root) {
    const lab = K().labShell(root, {
      title: isoCopy("两张“坐标”，同一套运算", "Two coordinate maps, the same linear operations"),
      task: isoCopy(`左图是 ${tex("p")}、${tex("q")} 和 ${tex("p+q")} 三条曲线，右图是它们在 ${tex("\\mathbb R^3")} 中的像。拖动右图中 ${tex("p")}、${tex("q")} 的像（每次半格），看 ${tex("p+q")} 的像是否落在平行四边形的第四个顶点。`, `The graphs of ${tex("p")}, ${tex("q")}, and ${tex("p+q")} are on the left; their images in ${tex("\\mathbb R^3")} are on the right. Drag the images of ${tex("p")} and ${tex("q")} in half-unit steps. Does the image of ${tex("p+q")} reach the fourth corner of the parallelogram?`),
    });
    const MODES = {
      coef: { label: isoCopy(`系数：${tex("\\sigma(p)=(a_0,a_1,a_2)")}`, `Coefficients: ${tex("\\sigma(p)=(a_0,a_1,a_2)")}`), name: "σ" },
      value: { label: isoCopy(`取值：${tex("\\tau(p)=(p(0),p(1),p(2))")}`, `Evaluation: ${tex("\\tau(p)=(p(0),p(1),p(2))")}`), name: "τ" },
      square: { label: isoCopy(`把 ${tex("a_2")} 换成 ${tex("a_2^2")}`, `Replace ${tex("a_2")} with ${tex("a_2^2")}`), name: "f" },
    };
    const state = { mode: "coef", p: [1, -1, 0.5].map(F), q: [0, 1.5, -0.5].map(F), revealed: false };
    const toolbar = el("div", "ch6l-toolbar");
    lab.append(toolbar);
    const { plotBox, right } = pairViews(lab, isoCopy(`${tex("P[x]_3")} 中的三条曲线`, `Three graphs in ${tex("P[x]_3")}`), isoCopy(`像所在的 ${tex("\\mathbb R^3")}`, `Images in ${tex("\\mathbb R^3")}`));
    const scene = S().create(right, { range: 1.7, label: isoCopy("像与平行四边形", "Images and the parallelogram rule"), hint: isoCopy("拖动圆点改变多项式 · 拖动空白处旋转", "Drag a handle to change a polynomial. Drag the background to rotate."), yaw: 2.7, pitch: 0.65, spreadLabels: true, labelSafe: true });
    const info = el("div", "ch6l-status");
    const gateHost = el("div");
    const result = K().resultBox(isoCopy(`<p>${tex("\\tau")} 保持加法和数乘：${tex("(p+q)(k)=p(k)+q(k)")}。它是单射，因为次数小于 3 的多项式若有 0、1、2 三个根，只能是零多项式；两边维数都是 3，所以 ${tex("\\tau")} 也是满射，是同构。拖动 ${tex("\\tau(p)")} 时，左图的曲线始终穿过三个指定高度的点，这就是插值。同构不唯一：${tex("\\sigma")} 与 ${tex("\\tau")} 是两个不同的同构。第三种对应把二次项系数平方，${tex("p+q")} 的像可能偏离第四个顶点，所以该映射不保持加法。</p>`, `<p>The evaluation map ${tex("\\tau")} preserves addition and scalar multiplication. For example, ${tex("(p+q)(k)=p(k)+q(k)")}. It is injective: a polynomial of degree less than 3 that vanishes at 0, 1, and 2 must be zero. Both spaces have dimension 3, so ${tex("\\tau")} is also surjective and is an isomorphism. When you drag ${tex("\\tau(p)")}, the polynomial interpolates the three prescribed values. The coefficient map ${tex("\\sigma")} and the evaluation map ${tex("\\tau")} are different isomorphisms. Squaring the quadratic coefficient generally breaks additivity: the image of ${tex("p+q")} can miss the fourth corner.</p>`));
    lab.append(info, gateHost, result);

    const add = (a, b) => a.map((x, i) => M().add(x, b[i]));
    function image(p) {
      if (state.mode === "coef") return p;
      if (state.mode === "value") return [0, 1, 2].map((k) => K().polyEvalF(p, k));
      return [p[0], p[1], M().mul(p[2], p[2])];
    }
    /* Inverse of σ or τ (Newton interpolation through x = 0, 1, 2). */
    function preimage(y) {
      if (state.mode === "coef") return y;
      const d1 = M().sub(y[1], y[0]);
      const d2 = M().add(M().sub(y[2], M().mul(F(2), y[1])), y[0]);
      const a2 = M().div(d2, F(2));
      return [y[0], M().sub(d1, a2), a2];
    }

    function redraw() {
      const s = add(state.p, state.q);
      const ip = image(state.p);
      const iq = image(state.q);
      const is = image(s);
      const corner = add(ip, iq);
      const closes = is.every((x, i) => M().eq(x, corner[i]));
      const pts = [];
      if (state.mode === "value") {
        [0, 1, 2].forEach((k) => {
          pts.push({ x: k, y: num(ip[k]), color: "v1", r: 4.5 });
          pts.push({ x: k, y: num(iq[k]), color: "v2", r: 4.5 });
          pts.push({ x: k, y: num(is[k]), color: "image", r: 5 });
        });
      }
      plotBox.innerHTML =
        K().plot({
          x: [-1.5, 3],
          y: [-3, 4],
          curves: [
            { f: (x) => K().polyEval(state.p, x), color: "v1", width: 2.2 },
            { f: (x) => K().polyEval(state.q, x), color: "v2", width: 2.2 },
            { f: (x) => K().polyEval(s, x), color: "image", width: 3 },
          ],
          vlines: state.mode === "value" ? [0, 1, 2].map((x) => ({ x, color: "faint", opacity: 0.5 })) : [],
          points: pts,
          label: isoCopy("p、q 与 p+q 的图像", "Graphs of p, q, and p+q"),
        }) +
        K().legend([
          ["v1", tex(`p=${K().polyTex(state.p)}`)],
          ["v2", tex(`q=${K().polyTex(state.q)}`)],
          ["image", tex(`p+q=${K().polyTex(s)}`)],
        ]);
      const name = MODES[state.mode].name;
      scene.setObjects(() => {
        const [P, Q, Sn, C] = [ip, iq, is, corner].map((v) => v.map(num));
        const objs = [
          // placed first, so the vertex keeps its label next to it
          ...(closes ? [] : [{ type: "label", p: C, text: isoCopy("第四个顶点", "Fourth vertex"), color: "axis", font: "600 14px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif" }]),
          { type: "polygon", pts: [[0, 0, 0], P, C, Q], color: "axis", alpha: 0.06, strokeAlpha: 0.6, dash: [5, 4] },
          { type: "arrow", to: P, color: "v1", width: 2.8, label: `${name}(p)` },
          { type: "arrow", to: Q, color: "v2", width: 2.8, label: `${name}(q)` },
          // with a gap at the tip, the label moves to the shaft so it stays off the gap
          { type: "arrow", to: Sn, color: "image", width: 3.2, label: `${name}(p+q)`, ...(closes ? {} : { labelAt: S().vec.mul(Sn, 0.55) }) },
        ];
        if (!closes) {
          // the gap that additivity would close, in the second-vector / error colour
          objs.push({ type: "segment", a: Sn, b: C, color: "v2", width: 3.4, glow: true });
          objs.push({ type: "point", p: C, color: "axis", r: 5.5, hollow: true });
        }
        return objs;
      });
      scene.setHandles(
        state.mode === "square"
          ? []
          : ["p", "q"].map((key) => ({
              color: "drag",
              snap: 0.5,
              get: () => image(state[key]).map(num),
              set: (pt) => {
                state[key] = preimage(fv(pt));
                redraw();
                gate?.acted();
              },
            })),
      );
      info.dataset.closes = String(closes);
      info.innerHTML = `${tex(`${name}(p)=${vecTex(ip)},\\ ${name}(q)=${vecTex(iq)}`)}<br>${tex(`${name}(p+q)=${vecTex(is)}`)}${isoCopy("，", "; ")}${tex(`${name}(p)+${name}(q)=${vecTex(corner)}`)}${isoCopy("：", ": ")}${
        closes ? `<span class="ch6l-ok">${isoCopy("两者相等，平行四边形闭合", "Equal: the parallelogram closes.")}</span>` : `<span class="ch6l-bad">${isoCopy("两者不等，加法没有被保持", "Unequal: addition fails here.")}</span>`
      }${closes ? "" : isoCopy(`<br>从 ${tex(`${name}(p+q)`)} 到第四个顶点的线段：${tex(`${name}(p)+${name}(q)-${name}(p+q)=${vecTex(corner.map((x, i) => M().sub(x, is[i])))}`)}`, `<br>Displacement from ${tex(`${name}(p+q)`)} to the fourth vertex: ${tex(`${name}(p)+${name}(q)-${name}(p+q)=${vecTex(corner.map((x, i) => M().sub(x, is[i])))}`)}`)}`;
    }

    let gate = null;
    K().chips(toolbar, Object.entries(MODES).map(([k, v]) => [k, v.label]), (k) => {
      state.mode = k;
      redraw();
      // without handles to drag, magnify the parallelogram so the gap is easy to see
      if (k === "square") {
        const s = add(state.p, state.q);
        scene.fitView([[0, 0, 0], image(state.p), image(state.q), image(s), add(image(state.p), image(state.q))].map((v) => v.map(num)), { pad: 1.35, max: 2 });
      } else scene.resetFit();
      gate?.acted();
    }, "coef");
    gate = K().predictGate(
      gateHost,
      {
        question: isoCopy(`取实数域，${tex("\\tau(p)=(p(0),p(1),p(2))")} 是 ${tex("P[x]_3")} 到 ${tex("\\mathbb R^3")} 的同构吗？`, `Is ${tex("\\tau(p)=(p(0),p(1),p(2))")} an isomorphism from the real polynomial space ${tex("P[x]_3")} to ${tex("\\mathbb R^3")}?`),
        options: [
          { text: isoCopy(`不是，像不是 ${tex("p")} 的系数`, `No: the image is not the coefficient tuple of ${tex("p")}.`), why: isoCopy("同构只要求保持运算并且是双射，没有要求用系数。切到“取值”模式拖一拖。", "An isomorphism is a linear bijection. It need not use coefficients. Try dragging a handle in Evaluation mode.") },
          { text: isoCopy("是", "Yes"), correct: true },
          { text: isoCopy("不是，它不保持加法", "No: it does not preserve addition."), why: isoCopy("切到“取值”模式，看平行四边形是否闭合。", "Switch to Evaluation and see whether the sum reaches the fourth corner.") },
          { text: isoCopy("只对一次多项式成立", "Only for polynomials of degree at most 1."), why: isoCopy("τ 对 P[x]₃ 中每个多项式都有定义；拖动 τ(p) 的三个坐标试试。", "The map τ is defined on every polynomial of degree less than 3. Try changing the coordinates of τ(p).") },
        ],
        right: isoCopy(`${tex("\\tau")} 线性，并且右图任意一点都对应唯一一条过三点的曲线。`, `${tex("\\tau")} is linear. Every point on the right specifies three values at distinct inputs and hence exactly one polynomial of degree less than 3.`),
      },
      () => {
        state.revealed = true;
        result.hidden = false;
      },
    );
    redraw();
    return () => scene.destroy();
  }

  /* ---------- registration ---------- */

  const LABS = {
    "basis-coordinates": coordinatesLab,
    "change-of-basis": changeOfBasisLab,
    "intersection-sum": intersectionLab,
    "direct-sum": directSumLab,
    isomorphism: isomorphismLab,
  };

  ["sets-maps", "vector-space-definition", "basis-coordinates", "change-of-basis", "subspaces", "intersection-sum", "direct-sum", "isomorphism"].forEach((id) => {
    const lab = LABS[id];
    defineLessonRenderer("ch6", id, {
      formal: (root, section) => K().renderFormal(root, section),
      interactive: lab
        ? (root, section, page) => {
            if (!root) return undefined;
            K().placeAboveFormal(root, section, page);
            return lab(root);
          }
        : undefined,
    });
  });
})();
