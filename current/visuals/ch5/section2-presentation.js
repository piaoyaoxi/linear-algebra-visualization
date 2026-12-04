(() => {
  const s2Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const inline = (source) => (window.texInline ? window.texInline(source) : source);
  const display = (source) => (window.texDisplay ? window.texDisplay(source) : source);

  function module(index, title, subtitle, body) {
    return `<section class="ch5-module"><div class="ch5-module-heading"><span>${index}</span><div><h3>${title}</h3><p>${subtitle}</p></div></div>${body}</section>`;
  }

  function renderFormal(formal) {
    if (!formal) return;
    formal.innerHTML = `
      <h2>${s2Text("把交叉项一步一步消掉", "Eliminating cross terms one step at a time")}</h2>
      <div class="ch5-foundation ch5s2-foundation">
        <p class="ch5-lead">${s2Text("化标准形，就是找一个可逆变量替换，把二次型改写成平方项之和。主要方法是配方法；在矩阵上，它对应成对进行的合同初等变换。", "To obtain standard form, find an invertible change of variables that leaves only square terms. Completing the square is equivalent to applying paired elementary operations to the matrix.")}</p>

        ${module(
          "01",
          s2Text("交叉项让等高线在当前坐标里倾斜", "A cross term tilts the level curves in the original coordinates"),
          s2Text("同一个二次型，换坐标后可以写得更简单", "New coordinates can simplify the same quadratic form"),
          `<div class="ch5-pair">
            <div class="ch5-card ch5s2-axis-card"><div class="ch5s2-tilted-axes"><span></span><i></i><b></b></div><h4>${s2Text("原坐标", "Original coordinates")}</h4><p>${window.LAI18n?.english ? `${inline("x_1^2+4x_1x_2+5x_2^2")} has a cross term.` : `${inline("x_1^2+4x_1x_2+5x_2^2")} 含交叉项。`}</p></div>
            <div class="ch5-card ch5s2-axis-card"><div class="ch5s2-straight-axes"><span></span><i></i><b></b></div><h4>${s2Text("新坐标", "New coordinates")}</h4><p>${window.LAI18n?.english ? `${inline("y_1^2+y_2^2")} has only square terms.` : `${inline("y_1^2+y_2^2")} 只剩平方项。`}</p></div>
          </div>`,
        )}

        ${module(
          "02",
          s2Text("什么叫标准形", "What is standard form?"),
          s2Text("没有交叉项的对角二次型", "A diagonal quadratic form with no cross terms"),
          `<div class="ch5-equation">${display("f=d_1y_1^2+\\cdots+d_ry_r^2,\\qquad d_i\\ne0")}</div>
          <ul class="ch5-check-list"><li>${window.LAI18n?.english ? `There are no ${inline("y_iy_j")} cross terms.` : `没有任何 ${inline("y_iy_j")} 交叉项。`}</li><li>${window.LAI18n?.english ? `The number of nonzero square terms ${inline("r")} is the rank of the form.` : `非零平方项的个数 ${inline("r")} 等于二次型的秩。`}</li><li>${window.LAI18n?.english ? `The coefficients may vary. Substituting ${inline("y_i=kz_i")} with ${inline("k\\ne0")} changes ${inline("d_i")} to ${inline("k^2d_i")}.` : `具体系数通常不唯一：令 ${inline("y_i=kz_i")}（${inline("k\\ne0")}），系数 ${inline("d_i")} 变为 ${inline("k^2d_i")}。`}</li></ul>`,
        )}

        ${module(
          "03",
          s2Text("配方的一步到底做了什么", "What happens in one step of completing the square?"),
          s2Text("先收集，再完成平方，再定义新变量", "Collect terms, complete the square, and define the new variable"),
          `<div class="ch5s2-square-identity">
            <div>${inline("ax_1^2+2bx_1x_2+cx_2^2")}</div><span>=</span>
            <div>${inline("a\\left(x_1+\\frac ba x_2\\right)^2+\\left(c-\\frac{b^2}{a}\\right)x_2^2")}</div>
          </div>
          <p class="ch5-muted">${window.LAI18n?.english ? `Assume ${inline("a\\ne0")}. If square terms are absent but a cross term is present, use the sum and difference of two variables to produce a difference of squares, then continue.` : `这里假设 ${inline("a\\ne0")}。若没有平方项却有交叉项，先作和差替换，把乘积变成平方差，再继续。`}</p>`,
        )}

        ${module(
          "04",
          s2Text("矩阵中必须行列成对", "Pair each row operation with a column operation"),
          s2Text("普通行消元不是合同变换", "Congruence requires operations on both sides"),
          `<div class="ch5s2-paired-operation"><div><strong>${s2Text("做一次行操作", "Apply a row operation")}</strong><span>${window.LAI18n?.english ? `Subtract ${inline("k")} times row 1 from row 2.` : `第 2 行减去 ${inline("k")} 倍第 1 行`}</span></div><b>+</b><div><strong>${s2Text("同步做同名列操作", "Apply the matching column operation")}</strong><span>${window.LAI18n?.english ? `Subtract ${inline("k")} times column 1 from column 2.` : `第 2 列减去 ${inline("k")} 倍第 1 列`}</span></div><b>→</b><div><strong>${window.LAI18n?.english ? `The resulting matrix is ${inline("C^TAC")}` : `仍是 ${inline("C^TAC")}`}</strong><span>${s2Text("矩阵保持对称，换元可追踪", "Keeps the matrix symmetric and tracks the substitution")}</span></div></div>`,
        )}
      </div>`;
  }

  defineLessonRenderer("ch5", "quadratic-standard-form", { formal: renderFormal });
})();
