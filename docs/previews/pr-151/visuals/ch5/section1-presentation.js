(() => {
  const s1Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const inline = (source) => (window.texInline ? window.texInline(source) : source);
  const display = (source) => (window.texDisplay ? window.texDisplay(source) : source);

  function module(index, title, subtitle, body) {
    return `<section class="ch5-module"><div class="ch5-module-heading"><span>${index}</span><div><h3>${title}</h3><p>${subtitle}</p></div></div>${body}</section>`;
  }

  function matrixButtons() {
    return `<div class="ch5s1-matrix-map" role="group" aria-label="${s1Text("二次型对应的二阶对称矩阵", "Symmetric 2 × 2 matrix of the quadratic form")}">
      <button type="button" data-map-cell="a">2</button>
      <button type="button" data-map-cell="b">3</button>
      <button type="button" data-map-cell="b">3</button>
      <button type="button" data-map-cell="c">5</button>
    </div>`;
  }

  function renderFormal(formal) {
    if (!formal) return;
    formal.innerHTML = `
      <h2>${s1Text("从二次多项式到对称矩阵", "From a quadratic polynomial to a symmetric matrix")}</h2>
      <div class="ch5-foundation ch5s1-foundation">
        <p class="ch5-lead">${window.LAI18n?.english ? `Put square-term coefficients on the diagonal. Split each cross-term coefficient equally between the two matching entries. After substituting ${inline("x=Cy")}, the matrix becomes ${inline("C^TAC")}.` : `二次型的系数按固定规则填进一个对称矩阵：平方项进对角，交叉项的系数平分到两个对称位置。作变量替换 ${inline("x=Cy")} 以后，矩阵变为 ${inline("C^TAC")}。`}</p>

        ${module(
          "01",
          s1Text("先确认它真的是二次型", "Identify a quadratic form"),
          s1Text("每一项的总次数都必须等于 2", "Every nonzero term must have total degree 2"),
          `<div class="ch5-mini-grid">
            <article class="ch5-card ch5s1-example is-yes"><span>${s1Text("二次型", "Quadratic form")}</span>${display("2x_1^2-3x_1x_2+x_2^2")}<p>${s1Text("平方项和交叉项的总次数都为 2。", "Each square term and cross term has total degree 2.")}</p></article>
            <article class="ch5-card ch5s1-example is-no"><span>${s1Text("不是二次型", "Not a quadratic form")}</span>${display("x_1^2+x_2+1")}<p>${s1Text("它含有一次项和常数项，不是二次齐次多项式。", "The linear and constant terms prevent this polynomial from being homogeneous of degree 2.")}</p></article>
          </div>`,
        )}

        ${module(
          "02",
          s1Text("交叉项为什么要除以 2", "Why divide the cross-term coefficient by 2?"),
          s1Text("点击一项，看它落到矩阵的哪个位置", "Select a term to find its entries in the matrix"),
          `<div class="ch5s1-map-demo" data-s1-map>
            <div class="ch5s1-term-list" role="group" aria-label="${s1Text("选择多项式中的一项", "Choose a term in the polynomial")}">
              <button type="button" class="is-active" data-map-term="a">${inline("2x_1^2")}</button>
              <button type="button" data-map-term="b">${inline("6x_1x_2")}</button>
              <button type="button" data-map-term="c">${inline("5x_2^2")}</button>
            </div>
            <span class="ch5s1-map-arrow" aria-hidden="true">→</span>
            <div>${matrixButtons()}<p class="ch5s1-map-copy" data-map-copy></p></div>
          </div>`,
        )}

        ${module(
          "03",
          s1Text("为什么只需要对称矩阵", "Why the symmetric matrix is enough"),
          s1Text("斜对称部分在二次型中自动消失", "The skew-symmetric part contributes zero"),
          `<div class="ch5-pair">
            <div class="ch5-equation">${display("B=\\frac{B+B^T}{2}+\\frac{B-B^T}{2}=S+K")}</div>
            <div class="ch5-card"><p>${window.LAI18n?.english ? `The product ${inline("x^TKx")} is a scalar, so it equals its transpose. Since the transpose is ${inline("-x^TKx")}, this scalar is zero. Hence ${inline("x^TBx=x^TSx")}: only the symmetric part contributes.` : `${inline("x^TKx")} 是标量；转置以后又等于 ${inline("-x^TKx")}，所以只能为 0。因此 ${inline("x^TBx=x^TSx")}。二次型真正看见的只有对称部分。`}</p></div>
          </div>`,
        )}

        ${module(
          "04",
          s1Text("变量替换为什么产生合同", "Why an invertible substitution gives congruence"),
          (window.LAI18n?.english ? `Where do the two factors involving ${inline("C")} come from?` : `左右两个 ${inline("C")} 分别来自哪里`),
          `<div class="ch5s1-derivation">
            <div>${inline("x=Cy")}</div><span>${s1Text("代入", "Substitute")}</span>
            <div>${inline("x^TAx=(Cy)^TA(Cy)")}</div><span>${s1Text("转置", "Transpose")}</span>
            <div>${inline("(Cy)^T=y^TC^T")}</div><span>${s1Text("合并", "Combine")}</span>
            <div>${inline("x^TAx=y^T(C^TAC)y")}</div>
          </div>
          <div class="ch5-next-note"><span>${s1Text("注意", "Note")}</span><p>${window.LAI18n?.english ? `The identity holds for every compatible ${inline("C")}. When ${inline("\\det C\\ne0")}, the substitution can be reversed, so ${inline("A")} and ${inline("C^TAC")} are congruent.` : `这个恒等式对任意矩阵 ${inline("C")} 都成立；只有当 ${inline("\\det C\\ne0")}、新旧变量可以互相恢复时，才称为非退化变量替换，并说 ${inline("A")} 与 ${inline("C^TAC")} 合同。`}</p></div>`,
        )}
      </div>`;

    const controller = new AbortController();
    const signal = controller.signal;
    const map = formal.querySelector("[data-s1-map]");
    const copy = formal.querySelector("[data-map-copy]");
    const messages = {
      a: (window.LAI18n?.english ? `This square term contributes only to the diagonal entry ${inline("a_{11}")}.` : `平方项只进入主对角位置 ${inline("a_{11}")}。`),
      b: (window.LAI18n?.english ? `Both ${inline("a_{12}x_1x_2")} and ${inline("a_{21}x_2x_1")} contribute to ${inline("6x_1x_2")}, so put 3 in each entry.` : `${inline("6x_1x_2")} 在展开中由 ${inline("a_{12}x_1x_2")} 与 ${inline("a_{21}x_2x_1")} 共同产生，所以两个位置各填 3。`),
      c: (window.LAI18n?.english ? `This square term contributes only to the diagonal entry ${inline("a_{22}")}.` : `平方项只进入主对角位置 ${inline("a_{22}")}。`),
    };

    function select(kind) {
      map.querySelectorAll("[data-map-term]").forEach((button) => button.classList.toggle("is-active", button.dataset.mapTerm === kind));
      map.querySelectorAll("[data-map-cell]").forEach((cell) => cell.classList.toggle("is-active", cell.dataset.mapCell === kind));
      copy.innerHTML = messages[kind];
    }

    map.querySelectorAll("[data-map-term], [data-map-cell]").forEach((button) => {
      button.addEventListener("click", () => select(button.dataset.mapTerm || button.dataset.mapCell), { signal });
    });
    select("a");
    return () => controller.abort();
  }

  defineLessonRenderer("ch5", "quadratic-matrix", { formal: renderFormal });
})();
