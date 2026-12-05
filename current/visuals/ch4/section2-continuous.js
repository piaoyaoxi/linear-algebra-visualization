(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  const MODEL = Object.freeze({
    A: [
      [2, 0],
      [0, 1],
    ],
    B: [
      [1, 1],
      [0, 1],
    ],
    AB: [
      [2, 2],
      [0, 1],
    ],
    BA: [
      [2, 1],
      [0, 1],
    ],
    I: [
      [1, 0],
      [0, 1],
    ],
    x: [1, 1],
  });

  /** @type {WeakMap<HTMLCanvasElement, { raf?: number, resolve?: (v?: unknown) => void }>} */
  const animationState = new WeakMap();
  /** @type {WeakMap<HTMLCanvasElement, number[][]>} */
  const currentMatrices = new WeakMap();
  /** @type {WeakMap<HTMLElement, { destroy: () => void }>} */
  const liveLabs = new WeakMap();
  /** @type {Set<HTMLElement>} */
  const activeRoots = new Set();

  let globalResizeBound = false;
  let globalThemeBound = false;

  const texInline = (source) => (window.texInline ? window.texInline(source) : `<code>${source}</code>`);
  const texDisplay = (source) => (window.texDisplay ? window.texDisplay(source) : `<code>${source}</code>`);

  function multiplyMatrixVector(matrix, vector) {
    return [
      matrix[0][0] * vector[0] + matrix[0][1] * vector[1],
      matrix[1][0] * vector[0] + matrix[1][1] * vector[1],
    ];
  }

  function interpolateMatrix(from, to, t) {
    return from.map((row, i) => row.map((value, j) => value + (to[i][j] - value) * t));
  }

  function interpolateVector(from, to, t) {
    return from.map((value, i) => value + (to[i] - value) * t);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  }

  function reducedMotion() {
    return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
  }

  function matrixTex(matrix) {
    return `\\begin{bmatrix}${matrix.map((row) => row.join("&")).join("\\\\")}\\end{bmatrix}`;
  }

  function vectorTex(vector) {
    return `\\begin{bmatrix}${vector.join("\\\\")}\\end{bmatrix}`;
  }

  const formatNumber = (value) => window.LANumber.decimal(value, 2);

  function getPalette() {
    const styles = getComputedStyle(document.body);
    return {
      text: styles.getPropertyValue("--text").trim() || "#10211d",
      muted: styles.getPropertyValue("--muted").trim() || "#68736f",
      line: styles.getPropertyValue("--cv-axis").trim() || "#8a8d84",
      /* transformed grid and cells are results; the two columns are v1 / v2 */
      teal: styles.getPropertyValue("--cv-image").trim() || "#8c4f86",
      tealStrong: styles.getPropertyValue("--cv-image").trim() || "#8c4f86",
      v1: styles.getPropertyValue("--cv-v1").trim() || "#2a64a8",
      coral: styles.getPropertyValue("--cv-v2").trim() || "#c4552f",
      blue: styles.getPropertyValue("--cv-image").trim() || "#8c4f86",
    };
  }

  const setupCanvas = (canvas) => window.LACanvas.setup(canvas);

  function pointFor(matrix, x, y, origin, scale) {
    const tx = matrix[0][0] * x + matrix[0][1] * y;
    const ty = matrix[1][0] * x + matrix[1][1] * y;
    return { x: origin.x + tx * scale, y: origin.y - ty * scale };
  }

  function drawLine(ctx, from, to, color, width = 1, alpha = 1) {
    if (!Number.isFinite(from.x + from.y + to.x + to.y)) return;
    if (Math.hypot(to.x - from.x, to.y - from.y) < 0.4) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  }

  function drawArrow(ctx, from, to, color, label, width = 3) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy);
    if (length < 3.5) return;
    const angle = Math.atan2(dy, dx);
    const head = Math.min(10, Math.max(6.5, length * 0.14));
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(to.x, to.y);
    ctx.lineTo(to.x - head * Math.cos(angle - Math.PI / 6.5), to.y - head * Math.sin(angle - Math.PI / 6.5));
    ctx.quadraticCurveTo(
      to.x - head * 0.35 * Math.cos(angle),
      to.y - head * 0.35 * Math.sin(angle),
      to.x - head * Math.cos(angle + Math.PI / 6.5),
      to.y - head * Math.sin(angle + Math.PI / 6.5),
    );
    ctx.closePath();
    ctx.fill();
    if (label) {
      ctx.font = "700 12px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
      const maxX = (ctx.canvas.clientWidth || 400) - 40;
      ctx.fillText(label, Math.min(to.x + 8, maxX), Math.max(to.y - 8, 16));
    }
    ctx.restore();
  }

  function drawTransformScene(canvas, matrix, options = {}) {
    if (!canvas) return;
    currentMatrices.set(canvas, matrix);
    canvas._s2cDrawOptions = options;
    const { ctx, width, height } = setupCanvas(canvas);
    const palette = getPalette();
    const origin = { x: width * 0.5, y: height * 0.56 };
    const scale = Math.min(width, height) / 8.6;
    const halfW = width / (2 * scale);
    const halfH = height / (2 * scale);
    const screenReach = Math.hypot(halfW, halfH) + 1.2;
    const col1Len = Math.hypot(matrix[0][0], matrix[1][0]);
    const col2Len = Math.hypot(matrix[0][1], matrix[1][1]);
    const minCol = Math.max(Math.min(col1Len || 0, col2Len || 0), 0);
    const maxCol = Math.max(col1Len, col2Len, 0);
    const allZero = maxCol < 1e-8;
    const domainReach = Math.min(48, Math.max(screenReach + 2, screenReach / Math.max(minCol || maxCol, 0.14) + 2));

    const refX = halfW + 1.4;
    const refY = halfH + 1.4;
    for (let i = Math.floor(-refY); i <= Math.ceil(refY); i += 1) {
      const isAxis = i === 0;
      drawLine(
        ctx,
        { x: origin.x - refX * scale, y: origin.y - i * scale },
        { x: origin.x + refX * scale, y: origin.y - i * scale },
        palette.line,
        isAxis ? 1.15 : 1,
        isAxis ? 0.26 : 0.09,
      );
    }
    for (let i = Math.floor(-refX); i <= Math.ceil(refX); i += 1) {
      const isAxis = i === 0;
      drawLine(
        ctx,
        { x: origin.x + i * scale, y: origin.y - refY * scale },
        { x: origin.x + i * scale, y: origin.y + refY * scale },
        palette.line,
        isAxis ? 1.15 : 1,
        isAxis ? 0.26 : 0.09,
      );
    }

    if (!allZero) {
      const iMin = Math.floor(-domainReach);
      const iMax = Math.ceil(domainReach);
      for (let i = iMin; i <= iMax; i += 1) {
        const isAxis = i === 0;
        drawLine(
          ctx,
          pointFor(matrix, -domainReach, i, origin, scale),
          pointFor(matrix, domainReach, i, origin, scale),
          isAxis ? palette.tealStrong : palette.teal,
          isAxis ? 1.3 : 1.05,
          isAxis ? 0.4 : 0.26,
        );
        drawLine(
          ctx,
          pointFor(matrix, i, -domainReach, origin, scale),
          pointFor(matrix, i, domainReach, origin, scale),
          isAxis ? palette.tealStrong : palette.teal,
          isAxis ? 1.3 : 1.05,
          isAxis ? 0.4 : 0.26,
        );
      }
    }

    const p00 = pointFor(matrix, 0, 0, origin, scale);
    const p10 = pointFor(matrix, 1, 0, origin, scale);
    const p11 = pointFor(matrix, 1, 1, origin, scale);
    const p01 = pointFor(matrix, 0, 1, origin, scale);
    const cellArea = Math.abs((p10.x - p00.x) * (p01.y - p00.y) - (p01.x - p00.x) * (p10.y - p00.y));
    if (cellArea > 2) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p00.x, p00.y);
      ctx.lineTo(p10.x, p10.y);
      ctx.lineTo(p11.x, p11.y);
      ctx.lineTo(p01.x, p01.y);
      ctx.closePath();
      ctx.fillStyle = palette.teal;
      ctx.globalAlpha = 0.1;
      ctx.fill();
      ctx.globalAlpha = 0.36;
      ctx.strokeStyle = palette.tealStrong;
      ctx.lineWidth = 1.45;
      ctx.stroke();
      ctx.restore();
    }

    drawArrow(ctx, origin, pointFor(matrix, 1, 0, origin, scale), palette.v1, options.firstLabel || "Ae₁", 3);
    drawArrow(ctx, origin, pointFor(matrix, 0, 1, origin, scale), palette.coral, options.secondLabel || "Ae₂", 3);

    // trail: the points x has already reached (plane coordinates), kept as dashed ghosts
    // and joined by a dotted path that ends at the current tip
    if (options.vector !== false && Array.isArray(options.trail) && options.trail.length) {
      const toScreen = ([px, py]) => ({ x: origin.x + px * scale, y: origin.y - py * scale });
      const tip = pointFor(matrix, MODEL.x[0], MODEL.x[1], origin, scale);
      ctx.save();
      ctx.strokeStyle = palette.blue;
      ctx.fillStyle = palette.blue;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.35;
      ctx.setLineDash([6, 5]);
      options.trail.forEach((point) => {
        const p = toScreen(point.at);
        if (Math.hypot(p.x - tip.x, p.y - tip.y) < 4) return;
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      });
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      options.trail.forEach((point, i) => {
        const p = toScreen(point.at);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.lineTo(tip.x, tip.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = "italic 600 13px 'LA Serif Latin', 'LA Serif SC', 'Songti SC', serif";
      options.trail.forEach((point) => {
        const p = toScreen(point.at);
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        if (point.label && Math.hypot(p.x - tip.x, p.y - tip.y) >= 4) {
          ctx.globalAlpha = 0.75;
          const [dx, dy] = point.offset || [-8, -10];
          ctx.fillText(point.label, p.x + dx, p.y + dy);
        }
      });
      ctx.restore();
    }

    if (options.vector !== false) {
      drawArrow(
        ctx,
        origin,
        pointFor(matrix, MODEL.x[0], MODEL.x[1], origin, scale),
        palette.blue,
        options.vectorLabel || "Mx",
        3.2,
      );
    }

    ctx.save();
    ctx.fillStyle = palette.text;
    ctx.globalAlpha = 0.74;
    ctx.beginPath();
    ctx.arc(origin.x, origin.y, allZero ? 4 : 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function cancelCanvasAnimation(canvas) {
    if (!canvas) return;
    const state = animationState.get(canvas);
    if (state?.raf) cancelAnimationFrame(state.raf);
    const resolve = state?.resolve;
    animationState.delete(canvas);
    if (resolve) resolve();
  }

  function animateCanvasSequence(canvas, keyframes, options = {}) {
    cancelCanvasAnimation(canvas);
    const duration = options.duration || 700;
    const pause = options.pause ?? 220;
    const baseDraw = options.drawOptions || {};
    const onStage = typeof options.onStage === "function" ? options.onStage : null;
    const stageDraw = typeof options.stageDrawOptions === "function" ? options.stageDrawOptions : null;

    if (reducedMotion() || keyframes.length < 2) {
      const final = keyframes[keyframes.length - 1];
      const finalStage = keyframes.length - 1;
      drawTransformScene(canvas, final.matrix, stageDraw?.(finalStage, finalStage) || baseDraw);
      onStage?.(finalStage, final, 1);
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      let index = 0;
      let segmentStart = 0;
      let pauseUntil = 0;
      let activeStage = 0;

      // second argument: index of the last keyframe already reached
      const drawOpts = () => stageDraw?.(activeStage, index) || baseDraw;

      const frame = (now) => {
        const state = animationState.get(canvas);
        if (!state || state.resolve !== resolve) return;

        const current = keyframes[index];
        const next = keyframes[index + 1];
        if (!next) {
          drawTransformScene(canvas, current.matrix, drawOpts());
          onStage?.(index, current, 1);
          animationState.delete(canvas);
          resolve();
          return;
        }

        if (!segmentStart) {
          segmentStart = now;
          activeStage = index;
          onStage?.(index, current, 0);
        }

        if (pauseUntil) {
          if (now < pauseUntil) {
            state.raf = requestAnimationFrame(frame);
            return;
          }
          pauseUntil = 0;
          segmentStart = now;
        }

        const t = Math.min(1, (now - segmentStart) / duration);
        const eased = easeInOutCubic(t);
        // Prefer destination stage labels once past half of the segment.
        activeStage = t >= 0.55 ? index + 1 : index;
        drawTransformScene(canvas, interpolateMatrix(current.matrix, next.matrix, eased), drawOpts());

        if (t >= 1) {
          index += 1;
          segmentStart = 0;
          activeStage = index;
          onStage?.(index, keyframes[index], 1);
          if (index < keyframes.length - 1 && pause > 0) pauseUntil = now + pause;
        }
        state.raf = requestAnimationFrame(frame);
      };

      animationState.set(canvas, { resolve, raf: requestAnimationFrame(frame) });
    });
  }

  function drawColumnScene(canvas, t) {
    const { ctx, width, height } = setupCanvas(canvas);
    const palette = getPalette();
    const origin = { x: width * 0.48, y: height * 0.7 };
    const scale = Math.min(width, height) / 5.4;
    const v1 = interpolateVector([1, 0], [2, 0], t);
    const v2 = interpolateVector([1, 1], [2, 1], t);
    const toPoint = (vector) => ({ x: origin.x + vector[0] * scale, y: origin.y - vector[1] * scale });

    for (let i = -5; i <= 5; i += 1) {
      const isAxis = i === 0;
      drawLine(
        ctx,
        { x: origin.x - 5 * scale, y: origin.y - i * scale },
        { x: origin.x + 5 * scale, y: origin.y - i * scale },
        palette.line,
        isAxis ? 1.15 : 1,
        isAxis ? 0.24 : 0.08,
      );
      drawLine(
        ctx,
        { x: origin.x + i * scale, y: origin.y - 5 * scale },
        { x: origin.x + i * scale, y: origin.y + 5 * scale },
        palette.line,
        isAxis ? 1.15 : 1,
        isAxis ? 0.24 : 0.08,
      );
    }

    const p0 = toPoint([0, 0]);
    const p1 = toPoint(v1);
    const p2 = toPoint([v1[0] + v2[0], v1[1] + v2[1]]);
    const p3 = toPoint(v2);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    ctx.fillStyle = palette.teal;
    ctx.globalAlpha = 0.1;
    ctx.fill();
    ctx.globalAlpha = 0.34;
    ctx.strokeStyle = palette.tealStrong;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();

    const label1 = t < 0.08 ? "b₁" : t > 0.92 ? "Ab₁" : tr("列₁", "Col. 1");
    const label2 = t < 0.08 ? "b₂" : t > 0.92 ? "Ab₂" : tr("列₂", "Col. 2");
    drawArrow(ctx, origin, p1, palette.v1, label1, 3.2);
    drawArrow(ctx, origin, p3, palette.coral, label2, 3.2);

    ctx.save();
    ctx.fillStyle = palette.text;
    ctx.globalAlpha = 0.74;
    ctx.beginPath();
    ctx.arc(origin.x, origin.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animateColumns(canvas, readout, target = 1) {
    cancelCanvasAnimation(canvas);
    const from = Number(canvas.dataset.progress || 0);
    if (reducedMotion()) {
      canvas.dataset.progress = String(target);
      drawColumnScene(canvas, target);
      updateColumnReadout(readout, target);
      return Promise.resolve();
    }
    const start = performance.now();
    const duration = 760;
    return new Promise((resolve) => {
      const step = (now) => {
        const state = animationState.get(canvas);
        if (!state || state.resolve !== resolve) return;
        const t = Math.min(1, (now - start) / duration);
        const progress = from + (target - from) * easeInOutCubic(t);
        canvas.dataset.progress = String(progress);
        drawColumnScene(canvas, progress);
        updateColumnReadout(readout, progress);
        if (t < 1) state.raf = requestAnimationFrame(step);
        else {
          animationState.delete(canvas);
          resolve();
        }
      };
      animationState.set(canvas, { resolve, raf: requestAnimationFrame(step) });
    });
  }

  function updateColumnReadout(readout, progress) {
    if (!readout) return;
    const b1 = interpolateVector([1, 0], [2, 0], progress);
    const b2 = interpolateVector([1, 1], [2, 1], progress);
    // Plain text vectors — avoids .tex-inline chip layout fights in the side panel.
    readout.innerHTML = `
      <div><span>${tr("第一列", "First column")}</span><strong class="s2c-plain-vec">(${formatNumber(b1[0])}, ${formatNumber(b1[1])})ᵀ</strong></div>
      <div><span>${tr("第二列", "Second column")}</span><strong class="s2c-plain-vec">(${formatNumber(b2[0])}, ${formatNumber(b2[1])})ᵀ</strong></div>
      <p>${progress < 0.98 ? tr("A 正在分别作用于 B 的两列；平行四边形随之变形。", "A transforms each column of B, changing the parallelogram.") : tr("两根向量现在正是 AB 的两列。", "These two vectors are now the columns of AB.")}</p>`;
  }

  function vectorLabelForCompose(stageIndex) {
    if (stageIndex <= 0) return "x";
    if (stageIndex === 1) return "Bx";
    return "ABx";
  }

  function renderLab(root) {
    root.innerHTML = `
      <h2>${tr("交互实验", "Interactive experiment")}</h2>
      <div class="s2c-lab" data-s2c-lab>
        <header class="s2c-header">
          <div>
            <h3>${tr("矩阵乘法：在连续画面里完成", "Matrix multiplication in motion")}</h3>
            <p>${tr(`取 ${texInline(`A=${matrixTex(MODEL.A)}`)}，${texInline(`B=${matrixTex(MODEL.B)}`)}，输入 ${texInline(`x=${vectorTex(MODEL.x)}`)}。`, `Use ${texInline(`A=${matrixTex(MODEL.A)}`)} and ${texInline(`B=${matrixTex(MODEL.B)}`)} with input ${texInline(`x=${vectorTex(MODEL.x)}`)}.`)}</p>
          </div>
          <div class="s2c-data-strip">
            <span>${texInline(`AB=${matrixTex(MODEL.AB)}`)}</span>
            <span>${texInline(`BA=${matrixTex(MODEL.BA)}`)}</span>
          </div>
        </header>

        <div class="s2c-tabs" role="tablist" aria-label="${tr("矩阵乘法的两种观察方式", "Two ways to explore matrix multiplication")}">
          <button type="button" class="is-active" role="tab" aria-selected="true" data-s2c-tab="compose">${tr("连续复合", "Composition")}</button>
          <button type="button" role="tab" aria-selected="false" data-s2c-tab="order">${tr("交换顺序", "Reverse the order")}</button>
        </div>

        <div class="s2c-panels">
          <section class="s2c-panel is-active" data-s2c-panel="compose" role="tabpanel">
            <div class="s2c-stage-copy">
              <p>${tr(`同一张网格先经过 ${texInline("B")}，再经过 ${texInline("A")}。紫色向量是输入 ${texInline("x")} 在当前变换下的像；虚线留下它经过的位置。`, `The grid is transformed first by ${texInline("B")}, then by ${texInline("A")}. The purple arrow shows where ${texInline("x")} is now, and the dashed line traces its path.`)}</p>
            </div>
            <div data-s2c-compose-gate></div>
            <div class="s2c-canvas-shell">
              <canvas class="s2c-main-canvas" data-s2c-compose-canvas aria-label="${tr("矩阵复合连续动画", "Animation of two successive matrix transformations")}"></canvas>
              <div class="s2c-stage-badge" data-s2c-compose-badge>${tr(`初始：单位网格与 ${texInline("x")}`, `Start: unit grid and ${texInline("x")}`)}</div>
            </div>
            <div class="s2c-controls">
              <button type="button" class="is-primary" data-s2c-compose-play>${tr(`播放 ${texInline("B\\to A")}`, `Play ${texInline("B\\to A")}`)}</button>
              <button type="button" data-s2c-compose-direct>${tr(`直接看 ${texInline("AB")}`, `Show ${texInline("AB")} directly`)}</button>
              <button type="button" data-s2c-compose-reset>${tr("重置", "Reset")}</button>
            </div>
            <div class="s2c-process-track" data-s2c-process-track>
              <span class="is-active" data-s2c-pt="0">${texInline("x=(1,1)^T")}</span><i>${tr(`经过 ${texInline("B")}`, `Apply ${texInline("B")}`)}</i><span data-s2c-pt="1">${texInline("Bx")}</span><i>${tr(`再经过 ${texInline("A")}`, `Then apply ${texInline("A")}`)}</i><span data-s2c-pt="2">${texInline("A(Bx)")}</span>
            </div>
            <div class="s2c-conclusion" data-s2c-compose-conclusion hidden>
              <strong>${texInline("A(Bx)=(AB)x")}</strong>
              <p>${tr(`两步的终点 ${texInline("(4,1)^T")} 正是乘积矩阵 ${texInline("AB")} 作用在 ${texInline("x")} 上的结果。矩阵乘法 ${texInline("AB")} 就是“先做 ${texInline("B")}，再做 ${texInline("A")}”这个复合变换的矩阵。`, `The two-step path ends at ${texInline("(4,1)^T")}, exactly where ${texInline("AB")} sends ${texInline("x")}. The product ${texInline("AB")} represents applying ${texInline("B")} first and then ${texInline("A")}.`)}</p>
            </div>
          </section>

          <section class="s2c-panel" data-s2c-panel="order" role="tabpanel" hidden>
            <div class="s2c-stage-copy">
              <p>${tr("从同一个单位方格出发，左右同时播放：左边先剪切后拉伸，右边先拉伸后剪切；中间状态不同，最终结果也不同。", "Both animations start from the unit square. AB shears, then stretches; BA stretches, then shears. Watch how the intermediate and final shapes differ.")}</p>
            </div>
            <div class="s2c-order-grid">
              <article>
                <header><strong>${texInline("AB")}</strong><span>${tr(`先 ${texInline("B")}，后 ${texInline("A")}`, `Apply ${texInline("B")} then ${texInline("A")}`)}</span></header>
                <div class="s2c-canvas-shell"><canvas data-s2c-order-ab aria-label="${tr("AB 的作用顺序动画", "Animation: B then A")}"></canvas><div class="s2c-stage-badge" data-s2c-order-ab-badge>${tr("初始", "Start")}</div></div>
                <div>${texDisplay(`AB=${matrixTex(MODEL.AB)}`)}</div>
              </article>
              <article>
                <header><strong>${texInline("BA")}</strong><span>${tr(`先 ${texInline("A")}，后 ${texInline("B")}`, `Apply ${texInline("A")} then ${texInline("B")}`)}</span></header>
                <div class="s2c-canvas-shell"><canvas data-s2c-order-ba aria-label="${tr("BA 的作用顺序动画", "Animation: A then B")}"></canvas><div class="s2c-stage-badge" data-s2c-order-ba-badge>${tr("初始", "Start")}</div></div>
                <div>${texDisplay(`BA=${matrixTex(MODEL.BA)}`)}</div>
              </article>
            </div>
            <div class="s2c-controls"><button type="button" class="is-primary" data-s2c-order-play>${tr("同步播放两种顺序", "Play both orders")}</button><button type="button" data-s2c-order-reset>${tr("重置", "Reset")}</button></div>
            <div class="s2c-conclusion"><strong>${texInline("AB\\ne BA")}</strong><p>${tr("第二个过程面对的中间图形不同，因此最终平行四边形和矩阵元素也不同。", "The second transformation receives a different shape in each order. The final parallelograms and the matrix entries differ.")}</p></div>
          </section>
        </div>

      </div>
    `;

    const controller = new AbortController();
    const { signal } = controller;

    bindTabs(root, signal);
    bindComposition(root, signal);
    bindColumns(root, signal);
    bindFormula(root, signal);
    bindOrder(root, signal);
    const observer = bindRedraw(root, signal);

    const destroy = () => {
      controller.abort();
      root.querySelectorAll("canvas").forEach((canvas) => cancelCanvasAnimation(canvas));
      observer?.disconnect();
      activeRoots.delete(root);
      liveLabs.delete(root);
    };

    liveLabs.set(root, { destroy });
    activeRoots.add(root);
  }

  function bindTabs(root, signal) {
    const tabs = [...root.querySelectorAll("[data-s2c-tab]")];
    const panels = [...root.querySelectorAll("[data-s2c-panel]")];
    const activate = (id, focus = false) => {
      tabs.forEach((tab) => {
        const active = tab.dataset.s2cTab === id;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        if (active && focus) tab.focus();
      });
      panels.forEach((panel) => {
        const active = panel.dataset.s2cPanel === id;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
      // Double rAF: wait until the panel is visible before measuring canvas size.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => redrawVisible(root));
      });
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab.dataset.s2cTab), { signal });
      tab.addEventListener(
        "keydown",
        (event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          let next = index;
          if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
          if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
          if (event.key === "Home") next = 0;
          if (event.key === "End") next = tabs.length - 1;
          activate(tabs[next].dataset.s2cTab, true);
        },
        { signal },
      );
    });
  }

  function setProcessStep(root, step) {
    const items = [...root.querySelectorAll("[data-s2c-process-track] span")];
    items.forEach((item, index) => item.classList.toggle("is-active", index === step));
  }

  function bindComposition(root, signal) {
    const panel = root.querySelector('[data-s2c-panel="compose"]');
    const canvas = root.querySelector("[data-s2c-compose-canvas]");
    const badge = root.querySelector("[data-s2c-compose-badge]");
    const conclusion = root.querySelector("[data-s2c-compose-conclusion]");
    const points = [...root.querySelectorAll("[data-s2c-pt]")];
    const Bx = multiplyMatrixVector(MODEL.B, MODEL.x);
    const ABx = multiplyMatrixVector(MODEL.AB, MODEL.x);
    const labels = [tr(`初始：单位网格与 ${texInline("x")}`, `Start: unit grid and ${texInline("x")}`), tr(`第一步：${texInline("B")} 完成剪切 ${texInline("\\to Bx")}`, `Step 1: shear by ${texInline("B")} ${texInline("\\to Bx")}`), tr(`第二步：${texInline("A")} 继续拉伸 ${texInline("\\to A(Bx)")}`, `Step 2: stretch by ${texInline("A")} ${texInline("\\to A(Bx)")}`)];
    const vec = (v) => `(${v[0]},${v[1]})^T`;
    const gate = window.LAPredictGate?.mount(root.querySelector("[data-s2c-compose-gate]"), {
      root: panel,
      manual: true,
      key: "visuals/ch4/section2-continuous.js#compose",
      question: tr(`${texInline("x")} 先经过 ${texInline("B")} 到达 ${texInline("Bx")}，再经过 ${texInline("A")} 到达 ${texInline("A(Bx)")}。这个终点和乘积矩阵 ${texInline("AB")} 一次作用得到的 ${texInline("(AB)x")} 相比会怎样？`, `Apply ${texInline("B")} to ${texInline("x")} to get ${texInline("Bx")}, then apply ${texInline("A")} to reach ${texInline("A(Bx)")}. How does this endpoint compare with ${texInline("(AB)x")}, obtained by applying ${texInline("AB")} directly?`),
      options: [
        [tr("两者是同一个点", "They coincide"), true, ""],
        [tr("不同：两步走得更远", "The two-step route ends farther away"), false, tr("两步的终点 (4, 1)ᵀ 和 (AB)x 完全重合。", "Both routes end at (4, 1)ᵀ.")],
        [tr(`只有 ${texInline("x")} 是 ${texInline("e_1")} 或 ${texInline("e_2")} 时才相同`, `They coincide only for ${texInline("x=e_1")} or ${texInline("x=e_2")}`), false, tr("对任意 x 都有 A(Bx)=(AB)x，AB 的每一列正是 A 作用在 B 的列上。", "For every x, A(Bx) = (AB)x. Each column of AB is A applied to the corresponding column of B.")],
        [tr(`和 ${texInline("(BA)x")} 是同一个点`, `The two-step route ends at ${texInline("(BA)x")}`), false, tr("(BA)x=(3, 1)ᵀ，那是先 A 后 B 的结果。", "(BA)x = (3, 1)ᵀ comes from applying A first, then B.")],
      ],
      right: tr(`✓ 两步的终点 ${texInline("A(Bx)=(4,1)^T")}，与 ${texInline("(AB)x")} 重合。${texInline("AB")} 就是“先 ${texInline("B")} 后 ${texInline("A")}”的复合变换的矩阵。`, `✓ The endpoint ${texInline("A(Bx)=(4,1)^T")} coincides with ${texInline("(AB)x")}. The matrix ${texInline("AB")} represents applying ${texInline("B")} first, then ${texInline("A")}.`),
      onReveal: () => {
        conclusion.hidden = false;
        points[2].innerHTML = texInline(`A(Bx)=(AB)x=${vec(ABx)}`);
      },
    });
    // stage = label stage, done = index of the last keyframe reached
    const stageDrawOptions = (stage, done = stage) => {
      const trail = [{ at: MODEL.x, label: "x", offset: [-16, -8] }];
      // Bx = (2, 1) is also the tip of ABe₂: its name sits above the point, the arrow's to the right
      if (done >= 1) trail.push({ at: Bx, label: "Bx", offset: [-18, -20] });
      if (done >= 2) trail.push({ at: ABx, label: "" });
      return {
        vector: true,
        vectorLabel: vectorLabelForCompose(stage),
        trail,
        // the columns are images of e₁, e₂ under what has been applied so far: I, B, then AB
        firstLabel: ["e₁", "Be₁", "ABe₁"][stage] || "ABe₁",
        secondLabel: ["e₂", "Be₂", "ABe₂"][stage] || "ABe₂",
      };
    };
    const reset = () => {
      cancelCanvasAnimation(canvas);
      drawTransformScene(canvas, MODEL.I, stageDrawOptions(0));
      badge.innerHTML = labels[0];
      setProcessStep(root, 0);
      points[1].innerHTML = texInline("Bx");
      if (!gate?.revealed) points[2].innerHTML = texInline("A(Bx)");
    };
    root.querySelector("[data-s2c-compose-play]")?.addEventListener(
      "click",
      async () => {
        points[1].innerHTML = texInline("Bx");
        await animateCanvasSequence(canvas, [{ matrix: MODEL.I }, { matrix: MODEL.B }, { matrix: MODEL.AB }], {
          stageDrawOptions,
          onStage: (index, _frame, t) => {
            const stage = Math.min(index, 2);
            badge.innerHTML = labels[stage];
            setProcessStep(root, stage);
            if (stage >= 1 && t === 1) points[1].innerHTML = texInline(`Bx=${vec(Bx)}`);
          },
        });
        if (currentMatrices.get(canvas) === MODEL.AB) {
          points[1].innerHTML = texInline(`Bx=${vec(Bx)}`);
          gate?.acted();
          if (!gate) conclusion.hidden = false;
        }
      },
      { signal },
    );
    root.querySelector("[data-s2c-compose-direct]")?.addEventListener(
      "click",
      () => {
        animateCanvasSequence(canvas, [{ matrix: MODEL.I }, { matrix: MODEL.AB }], {
          stageDrawOptions: (stage, done) => ({ ...stageDrawOptions(stage === 0 ? 0 : 2, 0), vectorLabel: stage === 0 ? "x" : "(AB)x" }),
          onStage: (index) => {
            badge.innerHTML = index === 0 ? labels[0] : tr(`一次完成：${texInline("AB")} 直接把 ${texInline("x")} 送到终点`, `In one step: ${texInline("AB")} sends ${texInline("x")} directly to the endpoint`);
            setProcessStep(root, index === 0 ? 0 : 2);
          },
        });
      },
      { signal },
    );
    root.querySelector("[data-s2c-compose-reset]")?.addEventListener("click", reset, { signal });
    reset();
  }

  function bindColumns(root, signal) {
    const canvas = root.querySelector("[data-s2c-column-canvas]");
    const readout = root.querySelector("[data-s2c-column-readout]");
    if (!canvas || !readout) return;
    canvas.dataset.progress = "0";
    drawColumnScene(canvas, 0);
    updateColumnReadout(readout, 0);
    root.querySelector("[data-s2c-column-play]")?.addEventListener("click", () => animateColumns(canvas, readout, 1), {
      signal,
    });
    root.querySelector("[data-s2c-column-reset]")?.addEventListener("click", () => animateColumns(canvas, readout, 0), {
      signal,
    });
  }

  function bindFormula(root, signal) {
    const stage = root.querySelector("[data-s2c-formula-stage]");
    const work = root.querySelector("[data-s2c-dot-work]");
    if (!stage || !work) return;
    const aCells = [...stage.querySelectorAll('[data-s2c-matrix="A"] span')];
    const bCells = [...stage.querySelectorAll('[data-s2c-matrix="B"] span')];
    const resultCells = [...stage.querySelectorAll("[data-s2c-result]")];
    let timers = [];

    const clearTimers = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };

    signal.addEventListener("abort", clearTimers);

    const select = (row, col) => {
      clearTimers();
      aCells.forEach((cell) => {
        cell.className = "";
      });
      bCells.forEach((cell) => {
        cell.className = "";
      });
      resultCells.forEach((cell) =>
        cell.classList.toggle("is-active", Number(cell.dataset.row) === row && Number(cell.dataset.col) === col),
      );
      const terms = MODEL.A[row].map((value, k) => ({
        a: value,
        b: MODEL.B[k][col],
        product: value * MODEL.B[k][col],
        aCell: aCells.find((cell) => Number(cell.dataset.row) === row && Number(cell.dataset.col) === k),
        bCell: bCells.find((cell) => Number(cell.dataset.row) === k && Number(cell.dataset.col) === col),
      }));

      work.innerHTML = `<span>${tr(`第 ${row + 1} 行 × 第 ${col + 1} 列`, `Row ${row + 1} × column ${col + 1}`)}</span><strong data-s2c-work-formula></strong><p data-s2c-work-note>${tr("准备依次配对。", "Pair entries in order.")}</p>`;
      const formula = work.querySelector("[data-s2c-work-formula]");
      const note = work.querySelector("[data-s2c-work-note]");
      const full = terms.map((term) => `${term.a}\\cdot${term.b}`).join("+");
      formula.innerHTML = texInline(`c_{${row + 1}${col + 1}}=${full}`);

      terms.forEach((term, index) => {
        timers.push(
          setTimeout(() => {
            terms.forEach((item) => {
              item.aCell?.classList.remove("is-pair-active");
              item.bCell?.classList.remove("is-pair-active");
            });
            term.aCell?.classList.add("is-row-source", "is-pair-active");
            term.bCell?.classList.add("is-column-source", "is-pair-active");
            note.textContent = tr(`第 ${index + 1} 对：${term.a} × ${term.b} = ${term.product}`, `Pair ${index + 1}: ${term.a} × ${term.b} = ${term.product}`);
          }, index * 520),
        );
      });
      timers.push(
        setTimeout(() => {
          terms.forEach((term) => {
            term.aCell?.classList.remove("is-pair-active");
            term.bCell?.classList.remove("is-pair-active");
            term.aCell?.classList.add("is-row-source");
            term.bCell?.classList.add("is-column-source");
          });
          formula.innerHTML = texInline(`c_{${row + 1}${col + 1}}=${full}=${MODEL.AB[row][col]}`);
          note.textContent = tr("所有配对乘积相加，得到这个结果元素。", "Add the products to obtain this entry.");
        }, terms.length * 520),
      );
    };

    resultCells.forEach((cell) =>
      cell.addEventListener("click", () => select(Number(cell.dataset.row), Number(cell.dataset.col)), { signal }),
    );
    select(0, 0);
  }

  function bindOrder(root, signal) {
    const abCanvas = root.querySelector("[data-s2c-order-ab]");
    const baCanvas = root.querySelector("[data-s2c-order-ba]");
    const abBadge = root.querySelector("[data-s2c-order-ab-badge]");
    const baBadge = root.querySelector("[data-s2c-order-ba-badge]");
    const drawOpts = { vector: false, firstLabel: tr("列1", "Col. 1"), secondLabel: tr("列2", "Col. 2") };
    const reset = () => {
      cancelCanvasAnimation(abCanvas);
      cancelCanvasAnimation(baCanvas);
      drawTransformScene(abCanvas, MODEL.I, drawOpts);
      drawTransformScene(baCanvas, MODEL.I, drawOpts);
      abBadge.textContent = tr("初始", "Start");
      baBadge.textContent = tr("初始", "Start");
    };
    root.querySelector("[data-s2c-order-play]")?.addEventListener(
      "click",
      () => {
        animateCanvasSequence(abCanvas, [{ matrix: MODEL.I }, { matrix: MODEL.B }, { matrix: MODEL.AB }], {
          drawOptions: drawOpts,
          onStage: (index) => {
            abBadge.innerHTML = [tr("初始", "Start"), tr(`${texInline("B")}：剪切`, `${texInline("B")}: shear`), tr(`${texInline("A")}：拉伸后得到 ${texInline("AB")}`, `${texInline("A")}: stretch to get ${texInline("AB")}`)][Math.min(index, 2)];
          },
        });
        animateCanvasSequence(baCanvas, [{ matrix: MODEL.I }, { matrix: MODEL.A }, { matrix: MODEL.BA }], {
          drawOptions: drawOpts,
          onStage: (index) => {
            baBadge.innerHTML = [tr("初始", "Start"), tr(`${texInline("A")}：先拉伸`, `${texInline("A")}: stretch first`), tr(`${texInline("B")}：剪切后得到 ${texInline("BA")}`, `${texInline("B")}: shear to get ${texInline("BA")}`)][Math.min(index, 2)];
          },
        });
      },
      { signal },
    );
    root.querySelector("[data-s2c-order-reset]")?.addEventListener("click", reset, { signal });
    reset();
  }

  function redrawVisible(root) {
    if (!root.isConnected) return;
    const compose = root.querySelector("[data-s2c-compose-canvas]");
    if (compose && compose.offsetParent !== null) {
      const opts = compose._s2cDrawOptions || { vectorLabel: "x", firstLabel: "e₁", secondLabel: "e₂" };
      drawTransformScene(compose, currentMatrices.get(compose) || MODEL.I, opts);
    }
    const column = root.querySelector("[data-s2c-column-canvas]");
    if (column && column.offsetParent !== null) drawColumnScene(column, Number(column.dataset.progress || 0));
    const ab = root.querySelector("[data-s2c-order-ab]");
    const ba = root.querySelector("[data-s2c-order-ba]");
    const orderOpts = { vector: false, firstLabel: tr("列1", "Col. 1"), secondLabel: tr("列2", "Col. 2") };
    if (ab && ab.offsetParent !== null) drawTransformScene(ab, currentMatrices.get(ab) || MODEL.I, orderOpts);
    if (ba && ba.offsetParent !== null) drawTransformScene(ba, currentMatrices.get(ba) || MODEL.I, orderOpts);
  }

  function bindRedraw(root, signal) {
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (!signal.aborted) redrawVisible(root);
          })
        : null;
    root.querySelectorAll("canvas").forEach((canvas) => observer?.observe(canvas));
    if (!globalResizeBound) {
      globalResizeBound = true;
      window.addEventListener(
        "resize",
        () => {
          activeRoots.forEach((item) => redrawVisible(item));
        },
        { passive: true },
      );
    }
    if (!globalThemeBound) {
      globalThemeBound = true;
      const redrawTheme = () => {
        requestAnimationFrame(() => activeRoots.forEach((item) => redrawVisible(item)));
      };
      document.querySelector("#themeToggle")?.addEventListener("click", redrawTheme);
      // Theme transition owns the toggle click; still redraw when theme commits.
      window.addEventListener("la-themechange", redrawTheme);
    }
    return observer;
  }

  function mountSection2ContinuousLab(interactive) {
    if (!interactive) return;
    const existing = liveLabs.get(interactive);
    if (existing) existing.destroy();
    renderLab(interactive);
    interactive.dataset.sectionTwoContinuous = "true";
  }

  function teardownSection2ContinuousLab() {
    [...activeRoots].forEach((root) => liveLabs.get(root)?.destroy());
    activeRoots.clear();
  }

  window.mountSection2ContinuousLab = mountSection2ContinuousLab;
  window.teardownSection2ContinuousLab = teardownSection2ContinuousLab;
})();
