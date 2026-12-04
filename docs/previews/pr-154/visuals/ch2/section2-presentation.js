(() => {
  const { M, tex, formalShell, module, proofSteps, misconception } = window.Ch2PresentationUtils;

  const pText = (zh, en) => window.LAI18n?.english ? en : zh;
  const pickedPrefix = pText("已选择", "Selected");
  const canceledPrefix = pText("已取消", "Selection canceled");

  function mountPermutationLab(root) {
    const controller = new AbortController();
    const { signal } = controller;
    let permutation = [3, 1, 4, 2];
    let selected = -1;
    let scannerIndex = 0;
    const HINT = pText("先在上方猜一猜，再动手：按“相邻交换一步”，或点两个数字对换。", "Make a prediction first. Then take one adjacent swap step or select two numbers to swap them.");
    let lastAction = HINT;
    // the readouts (τ, parity, sgn, det P, the inversion list) answer the prediction: they
    // appear once a guess has been made and the student has then changed the permutation
    let touched = false;
    const open = () => !gate || (gate.picked && touched);
    const pairOrder = M().allPositionPairs(4);
    const list = root.querySelector("[data-perm-list]");
    // adjacent swaps counted from the last loaded or hand-made permutation
    let startTau = 3;
    let startText = "3142";
    let startPerm = [3, 1, 4, 2];
    let adjSteps = 0;
    let swappedRows = [];
    const gate = window.LAPredictGate?.mount(root.querySelector("[data-perm-gate]"), {
      root: root.querySelector(".ch2-lab"),
      manual: true,
      key: "visuals/ch2/section2-presentation.js#adjacent",
      question: (window.LAI18n?.english ? `Start at ${tex("3142")}, and keep swapping adjacent inverted pairs until you reach ${tex("1234")}. What happens to ${tex("\\det P")} at each step? What is ${tex("\\operatorname{sgn}(3142)")}?` : `从 ${tex("3142")} 出发，每次对换相邻且前大后小的两个数，直到变成 ${tex("1234")}。置换矩阵的 ${tex("\\det P")} 一路怎样变？${tex("\\operatorname{sgn}(3142)")} 是多少？`),
      options: [
        [(window.LAI18n?.english ? `The sign reverses at every swap, and ${tex("\\operatorname{sgn}(3142)=-1")}` : `每换一次翻一次号，${tex("\\operatorname{sgn}(3142)=-1")}`), true, ""],
        [(window.LAI18n?.english ? `The sign reverses at every swap, and ${tex("\\operatorname{sgn}(3142)=(-1)^4")} because the permutation has length 4` : `每换一次翻一次号，${tex("\\operatorname{sgn}(3142)=(-1)^4")}，由排列长度决定`), false, pText("翻号次数等于交换次数 τ，与长度 4 无关：τ 从 3 减到 0，翻了 3 次。", "Count swaps, not entries. The inversion count goes from 3 to 0, so there are three swaps and three sign reversals.")],
        [(window.LAI18n?.english ? `An adjacent swap leaves ${tex("\\det P")} unchanged, so ${tex("\\operatorname{sgn}(3142)=+1")}` : `相邻交换不改变 ${tex("\\det P")}，${tex("\\operatorname{sgn}(3142)=+1")}`), false, pText("每一次相邻交换 τ 恰好减 1，det P 翻一次号。", "Each of these adjacent swaps removes exactly one inversion and reverses the sign of det P.")],
        [(window.LAI18n?.english ? `The number of sign reversals depends on which pair goes first, so ${tex("\\operatorname{sgn}")} is undetermined` : `翻号次数取决于先换哪一对，${tex("\\operatorname{sgn}")} 不确定`), false, pText("无论先换哪一对，每次相邻对换都让 τ 恰好减 1，所以总共翻号 τ 次。", "Whichever adjacent inverted pair you choose, each swap removes one inversion. An initial inversion count of τ means exactly τ sign reversals.")],
      ],
      // a (new) guess waits for the next action before the readouts appear
      onPick: () => {
        touched = false;
        render();
      },
      right: (window.LAI18n?.english ? `✓ Each adjacent swap of an inverted pair changes the order of just that pair. The inversion count ${tex("\\tau")} drops by 1 and ${tex("\\det P")} changes sign. It takes three swaps to go from ${tex("\\tau=3")} to ${tex("\\tau=0")}. At the end ${tex("\\det E=+1")}, so ${tex("\\operatorname{sgn}(3142)=\\det P=(-1)^3=-1")}.` : `✓ 每一次相邻交换只改变一对数的先后，${tex("\\tau")} 恰好减 1，${tex("\\det P")} 翻一次号。从 ${tex("\\tau=3")} 到 ${tex("\\tau=0")} 共 3 步，终点 ${tex("\\det E=+1")}，所以 ${tex("\\operatorname{sgn}(3142)=\\det P=(-1)^3=-1")}。`),
    });

    const tau = () => M().inversionPairs(permutation).length;

    function drawWires() {
      const svg = root.querySelector("[data-wires]");
      const xs = [42, 116, 190, 264];
      const pair = pairOrder[scannerIndex % pairOrder.length];
      // the wiring the count started from stays as a dashed ghost
      const moved = startPerm.some((value, index) => value !== permutation[index]);
      const ghost = moved ? startPerm.map((value, index) => `<path class="is-ghost" d="M ${xs[index]} 28 C ${xs[index]} 70, ${xs[value - 1]} 82, ${xs[value - 1]} 132" />`).join("") : "";
      svg.innerHTML = `
        ${ghost}
        ${xs.map((x, index) => `<text x="${x}" y="18" text-anchor="middle">${index + 1}</text>`).join("")}
        ${xs.map((x, index) => `<text x="${x}" y="146" text-anchor="middle">${index + 1}</text>`).join("")}
        ${permutation.map((value, index) => `<path class="${index === pair.i || index === pair.j ? "is-focus" : ""}" d="M ${xs[index]} 28 C ${xs[index]} 70, ${xs[value - 1]} 82, ${xs[value - 1]} 132" data-wire-index="${index}" />`).join("")}
      `;
    }

    function renderScanner() {
      const pair = pairOrder[scannerIndex % pairOrder.length];
      const inversion = permutation[pair.i] > permutation[pair.j];
      root.querySelector("[data-scan-pair]").textContent = (window.LAI18n?.english ? `Positions ${pair.i + 1} and ${pair.j + 1}: ${permutation[pair.i]}, ${permutation[pair.j]}` : `位置 ${pair.i + 1} 与 ${pair.j + 1}：${permutation[pair.i]}、${permutation[pair.j]}`);
      const result = root.querySelector("[data-scan-result]");
      result.textContent = inversion ? pText("构成逆序", "Inversion") : pText("顺序正常", "In order");
      result.className = inversion ? "is-negative" : "is-positive";
      list.querySelectorAll("[data-index]").forEach((button) => {
        const index = Number(button.dataset.index);
        button.classList.toggle("is-scanning", index === pair.i || index === pair.j);
      });
      drawWires();
    }

    // permutation matrix: row i has its 1 in column σ(i); det P = sgn σ
    function renderMatrix(sign) {
      const box = root.querySelector("[data-perm-matrix]");
      if (!box) return;
      box.innerHTML = `<table class="ch2-perm-matrix" aria-label="${pText("置换矩阵", "Permutation matrix")}">${permutation.map((value, row) => `<tr class="${swappedRows.includes(row) ? "is-swapped" : ""}">${[1, 2, 3, 4].map((col) => `<td class="${col === value ? "is-one" : ""}">${col === value ? 1 : 0}</td>`).join("")}</tr>`).join("")}</table>
        <p class="ch2-perm-det">${tex("\\det P=")} ${!open() ? "<b>?</b>" : `${swappedRows.length ? `<s>${sign > 0 ? "−1" : "+1"}</s> → ` : ""}<b class="${sign > 0 ? "is-plus" : "is-minus"}">${sign > 0 ? "+1" : "−1"}</b>`}</p>`;
      const done = permutation.every((value, index) => value === index + 1);
      const counter = root.querySelector("[data-adj-count]");
      counter.innerHTML = done && adjSteps > 0
        ? (window.LAI18n?.english ? `From ${startText}: <b>${adjSteps}</b> adjacent swaps; ${tex(`\\tau(${startText})=`)} <b>${startTau}</b>` : `从 ${startText} 出发：相邻交换 <b>${adjSteps}</b> 次，${tex(`\\tau(${startText})=`)} <b>${startTau}</b>`)
        : (window.LAI18n?.english ? `From ${startText}: <b>${adjSteps}</b> adjacent swaps` : `从 ${startText} 出发：相邻交换 <b>${adjSteps}</b> 次`);
      counter.classList.toggle("is-positive", done && adjSteps > 0);
      // τ strip: one cell per adjacent swap made so far, det P = (−1)^τ under each
      const strip = root.querySelector("[data-tau-strip]");
      if (strip && !open()) strip.innerHTML = "";
      else if (strip) {
        const cells = [];
        for (let k = 0; k <= adjSteps; k += 1) {
          const t = startTau - k;
          const plus = t % 2 === 0;
          cells.push(`<span class="ch2-tau-cell${k === adjSteps ? " is-current" : ""}"><b>${tex(`\\tau=${t}`)}</b><small class="${plus ? "is-plus" : "is-minus"}">${tex(`\\det P=${plus ? "+1" : "-1"}`)}</small></span>`);
        }
        strip.innerHTML = cells.join('<i aria-hidden="true">→</i>');
      }
    }

    function restart() {
      startTau = tau();
      startText = permutation.join("");
      startPerm = permutation.slice();
      adjSteps = 0;
      swappedRows = [];
    }

    function describeParityChange(beforeTau, afterTau, action) {
      const delta = afterTau - beforeTau;
      const magnitude = Math.abs(delta);
      const parityText = magnitude % 2 === 1 ? pText("奇数", "odd") : pText("偶数", "even");
      lastAction = (window.LAI18n?.english ? `${action}: ${tex("\\tau")} goes from ${beforeTau} to ${afterTau}, a change of ${magnitude} (${parityText}). The sign ${magnitude % 2 === 1 ? "reverses" : "stays the same"}.` : `${action}：${tex("\\tau")} 从 ${beforeTau} 变为 ${afterTau}，改变 ${magnitude}（${parityText}），所以符号${magnitude % 2 === 1 ? pText("翻转", "reverses") : pText("保持", "stays the same")}。`);
    }

    function render({ pulse = false } = {}) {
      list.innerHTML = permutation.map((value, index) => `
        <button type="button" class="ch2-perm-item${pulse ? " is-swap" : ""}${selected === index ? " is-selected" : ""}" draggable="true" data-index="${index}" aria-label="${window.LAI18n?.english ? `Position ${index + 1}: ${value}` : `位置 ${index + 1} 的数 ${value}`}" aria-pressed="${selected === index}">${value}</button>
      `).join("");
      const inversions = M().inversionPairs(permutation);
      const sign = M().signFromPerm(permutation);
      const shown = open();
      root.querySelector("[data-tau]").textContent = shown ? String(inversions.length) : "—";
      root.querySelector("[data-parity]").textContent = !shown ? "—" : inversions.length % 2 === 0 ? pText("偶排列", "Even") : pText("奇排列", "Odd");
      root.querySelector("[data-sgn]").textContent = !shown ? "—" : sign > 0 ? "+1" : "−1";
      root.querySelector("[data-perm-text]").textContent = permutation.join(" ");
      // selecting a number says nothing about τ; every other message does
      const neutral = lastAction === HINT || lastAction.startsWith(pickedPrefix) || lastAction.startsWith(canceledPrefix);
      const wait = gate?.picked ? pText("已记下你的猜测。按“相邻交换一步”，读数随后出现。", "Prediction recorded. Take one adjacent swap step to reveal the readouts.") : pText("先在上方猜一猜，读数随后出现。", "Make a prediction to start revealing the readouts.");
      root.querySelector("[data-action]").innerHTML = shown || (neutral && !gate?.picked) ? lastAction : wait;
      root.querySelector("[data-inv-list]").innerHTML = !shown
        ? pText("猜一猜并动手后显示", "Predict and make a move to reveal the inversions.")
        : inversions.length
          ? inversions.map(({ a, b }) => `<span>${tex(`(${a},${b})`)}</span>`).join("")
          : `<span>${pText("无逆序对", "No inversions")}</span>`;
      drawWires();
      renderMatrix(sign);

      let dragIndex = -1;
      list.querySelectorAll("[data-index]").forEach((button) => {
        button.addEventListener("click", () => {
          const index = Number(button.dataset.index);
          if (selected < 0) {
            selected = index;
            lastAction = (window.LAI18n?.english ? `Selected position ${index + 1}. Select another position to swap the two entries.` : `已选择位置 ${index + 1}；再选一个位置将执行一次对换。`);
            render();
            return;
          }
          if (selected === index) {
            selected = -1;
            lastAction = pText("已取消选择。", canceledPrefix + ".");
            render();
            return;
          }
          const first = selected;
          const beforeTau = tau();
          [permutation[first], permutation[index]] = [permutation[index], permutation[first]];
          const afterTau = tau();
          describeParityChange(beforeTau, afterTau, (window.LAI18n?.english ? `Swapped positions ${first + 1} and ${index + 1}` : `对换位置 ${first + 1} 与 ${index + 1}`));
          touched = !gate || gate.picked;
          restart();
          swappedRows = [first, index];
          selected = -1;
          scannerIndex = 0;
          render({ pulse: true });
        }, { signal });
        button.addEventListener("dragstart", () => { dragIndex = Number(button.dataset.index); }, { signal });
        button.addEventListener("dragover", (event) => event.preventDefault(), { signal });
        button.addEventListener("drop", () => {
          const target = Number(button.dataset.index);
          if (dragIndex < 0 || target === dragIndex) return;
          const beforeTau = tau();
          const distance = Math.abs(target - dragIndex);
          const next = permutation.slice();
          const [moved] = next.splice(dragIndex, 1);
          next.splice(target, 0, moved);
          permutation = next;
          touched = !gate || gate.picked;
          restart();
          const afterTau = tau();
          lastAction = (window.LAI18n?.english ? `Moved ${moved} from position ${dragIndex + 1} to position ${target + 1}, across ${distance} positions. This takes ${distance} adjacent swaps. ${tex("\\tau")}: ${tex(`${beforeTau}\\to${afterTau}`)}. The sign ${distance % 2 ? "reverses" : "stays the same"}.` : `把 ${moved} 从位置 ${dragIndex + 1} 移到位置 ${target + 1}，跨过 ${distance} 个相邻位置；这等价于 ${distance} 次相邻交换。${tex("\\tau")}：${tex(`${beforeTau}\\to${afterTau}`)}，符号${distance % 2 ? pText("翻转", "reverses") : pText("保持", "stays the same")}。`);
          selected = -1;
          scannerIndex = 0;
          render({ pulse: true });
        }, { signal });
      });
      renderScanner();
      M().pulseClass(root.querySelector("[data-tau-card]"));
    }

    root.querySelectorAll("[data-perm-preset]").forEach((button) => {
      button.addEventListener("click", () => {
        const presets = {
          id: [1, 2, 3, 4],
          adjacent: [1, 3, 2, 4],
          reverse: [4, 3, 2, 1],
          cycle: [2, 3, 4, 1],
          example: [3, 1, 4, 2],
        };
        permutation = presets[button.dataset.permPreset].slice();
        touched = !gate || gate.picked;
        restart();
        selected = -1;
        scannerIndex = 0;
        lastAction = (window.LAI18n?.english ? `Loaded ${permutation.join("")}. Predict the inversion count, then check with the scanner.` : `载入排列 ${permutation.join("")}：请先猜一猜逆序数，再用扫描器核对。`);
        render({ pulse: true });
      }, { signal });
    });

    root.querySelector("[data-scan-next]").addEventListener("click", () => {
      scannerIndex = (scannerIndex + 1) % pairOrder.length;
      renderScanner();
    }, { signal });

    root.querySelector("[data-adj-step]").addEventListener("click", () => {
      for (let index = 0; index < permutation.length - 1; index += 1) {
        if (permutation[index] > permutation[index + 1]) {
          const beforeTau = tau();
          [permutation[index], permutation[index + 1]] = [permutation[index + 1], permutation[index]];
          const afterTau = tau();
          lastAction = (window.LAI18n?.english ? `Swapped adjacent positions ${index + 1} and ${index + 2}. The inversion count ${tex("\\tau")} falls from ${beforeTau} to ${afterTau}, so the sign reverses.` : `相邻交换位置 ${index + 1}、${index + 2}：${tex("\\tau")} 从 ${beforeTau} 降到 ${afterTau}，恰好减少 1，符号翻转。`);
          adjSteps += 1;
          touched = !gate || gate.picked;
          swappedRows = [index, index + 1];
          selected = -1;
          scannerIndex = 0;
          render({ pulse: true });
          if (afterTau === 0 && startText === "3142") gate?.acted();
          return;
        }
      }
      lastAction = pText("已经还原为恒等排列 1234，没有逆序。", "The permutation is now the identity, 1234, with no inversions.");
      root.querySelector("[data-action]").innerHTML = lastAction;
      root.querySelector("[data-scan-result]").textContent = pText("已经还原为恒等排列", "Identity reached");
    }, { signal });

    render();
    return () => controller.abort();
  }

  defineLessonRenderer("ch2", "permutations", {
    formal(formal) {
      if (!formal) return;
      formal.innerHTML = formalShell(
        pText("符号来自排列的奇偶性", "Parity determines the sign"),
        pText("行列式的乘积项都采用每行每列各一次的取法。列指标形成排列，而排列中的交叉数量决定正负号。", "Each determinant term uses every row and column once. The selected columns form a permutation. Count its inversions to decide whether the term is positive or negative in the expansion."),
        module("01", pText("逆序数与排列符号", "Inversions and permutation sign"), pText("先逐对比较，再压缩为一个符号。", "Compare each pair, then use the count to find the sign."), `
          <div class="ch2-def-stack">
            <article class="ch2-def"><span class="kicker">${pText("逆序", "Inversion")}</span><strong>${tex("i<j,\\;\\sigma(i)>\\sigma(j)")}</strong><p>${pText("位置靠前的数反而更大时，这一对形成逆序。", "A pair is inverted if the earlier entry is larger.")}</p></article>
            <article class="ch2-def"><span class="kicker">${pText("逆序数", "Inversion count")}</span><strong>${tex("\\tau(\\sigma)")}</strong><p>${pText("全部逆序对的数量。", "The number of inverted pairs.")}</p></article>
            <article class="ch2-def"><span class="kicker">${pText("符号", "Sign")}</span><strong>${tex("\\operatorname{sgn}(\\sigma)=(-1)^{\\tau(\\sigma)}")}</strong><p>${pText("偶排列取 +1，奇排列取 −1。", "Even permutations have sign +1; odd ones have sign −1.")}</p></article>
          </div>
        `) + module("02", pText("相邻交换为什么翻转奇偶性", "Why an adjacent swap reverses parity"), pText("只改变一对相邻元素的相对顺序。", "Only the order of the swapped pair changes."), proofSteps([
          pText("相邻元素之外的每个数，与这两个元素形成的逆序总数保持不变。", "For any third entry, its total number of inversions with the swapped pair stays the same."),
          pText("被交换的两个相邻元素彼此之间的顺序恰好翻转一次。", "The two swapped entries reverse their order relative to each other."),
          pText("因此逆序数恰好改变 1，排列奇偶性翻转。", "So the inversion count changes by exactly 1 and the parity reverses."),
          pText("任意对换可以分解为奇数次相邻交换，所以任意对换也翻转奇偶性。", "Every transposition can be written as an odd number of adjacent swaps, so it also reverses parity."),
        ]) + misconception([
          pText("逆序数统计所有位置对，不等于最大元素或元素之和。", "Count every inverted pair. Neither the largest entry nor the sum of the entries gives that count."),
          pText("一次对换一定翻转符号，但逆序数不一定只改变 1。", "A transposition always reverses the sign, even if the inversion count changes by more than 1."),
          (window.LAI18n?.english ? `Moving one entry across ${tex("d")} positions is equivalent to ${tex("d")} adjacent swaps. Only the moved entry and the entries it crosses change positions.` : `把一个数移过 ${tex("d")} 个位置，等价于 ${tex("d")} 次相邻交换，与一次对换不同。`),
        ])),
      );
    },
    interactive(root) {
      if (!root) return;
      root.innerHTML = `
        <h2>${pText("交互实验", "Interactive experiment")}</h2>
        <div class="ch2-lab">
          <div class="ch2-lab-head"><h3>${pText("排列与逆序 · 逐对扫描", "Permutations and inversions: scan each pair")}</h3></div>
          <div data-perm-gate></div>
          <p class="ch2-lab-hint">${pText("点击两个数字完成一次对换，或拖动一个数字改变位置。扫描器逐对检查，连线图把逆序显示为交叉。", "Select two numbers to swap them, or drag one number to move it. Scan the pairs one at a time; in the wiring diagram, crossed wires mark inversions.")}</p>
          <div class="ch2-lab-grid ch2-permutation-layout">
            <div class="ch2-side ch2-permutation-scene">
              <div class="ch2-note">${pText("当前排列：", "Current order: ")}<strong data-perm-text></strong></div>
              <div class="ch2-perm-row" data-perm-list></div>
              <div class="ch2-wire-pair">
                <svg class="ch2-wires" data-wires viewBox="0 0 306 160" role="img" aria-label="${pText("排列连线图，交叉表示逆序", "Permutation wiring diagram: crossings represent inversions")}"></svg>
                <figure class="ch2-perm-matrix-box" data-perm-matrix></figure>
              </div>
              <div class="ch2-note" data-adj-count aria-live="polite"></div>
              <div class="ch2-tau-strip" data-tau-strip aria-label="${pText("每次相邻交换后的逆序数与 det P", "Inversion count and det P after each adjacent swap")}"></div>
            </div>
            <div class="ch2-side">
              <div class="ch2-meter">
                <div class="ch2-meter-card" data-tau-card><strong>${tex("\\tau(\\sigma)")}</strong><span data-tau></span></div>
                <div class="ch2-meter-card"><strong>${pText("奇偶", "Parity")}</strong><span data-parity></span></div>
                <div class="ch2-meter-card"><strong>${tex("\\operatorname{sgn}")}</strong><span data-sgn></span></div>
              </div>
              <div class="ch2-note" data-action aria-live="polite"></div>
              <div class="ch2-note"><strong>${pText("全部逆序对", "All inversions")}</strong><div class="ch2-inversion-list" data-inv-list></div></div>
              <div class="ch2-note"><strong data-scan-pair></strong><br /><span data-scan-result></span></div>
              <div class="ch2-toolbar">
                <button type="button" data-scan-next>${pText("扫描下一对", "Scan next pair")}</button>
                <button type="button" class="is-primary" data-adj-step>${pText("相邻交换一步", "One adjacent swap")}</button>
              </div>
            </div>
          </div>
          <div class="ch2-presets ch2-wide-controls">
            <button type="button" data-perm-preset="id">${pText("恒等 1234", "Identity 1234")}</button>
            <button type="button" data-perm-preset="adjacent">${pText("一次相邻交换", "One inversion")}</button>
            <button type="button" data-perm-preset="reverse">${pText("完全逆序", "Reverse order")}</button>
            <button type="button" data-perm-preset="cycle">${pText("循环 2341", "Cycle 2341")}</button>
            <button type="button" data-perm-preset="example">${pText("例题 3142", "Example 3142")}</button>
          </div>
        </div>`;
      return mountPermutationLab(root);
    },
  });
})();
