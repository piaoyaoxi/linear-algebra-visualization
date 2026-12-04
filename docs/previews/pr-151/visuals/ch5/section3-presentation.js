(() => {
  const s3Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const inline = (source) => (window.texInline ? window.texInline(source) : source);
  const display = (source) => (window.texDisplay ? window.texDisplay(source) : source);

  function module(index, title, subtitle, body) {
    return `<section class="ch5-module"><div class="ch5-module-heading"><span>${index}</span><div><h3>${title}</h3><p>${subtitle}</p></div></div>${body}</section>`;
  }

  function renderFormal(formal) {
    if (!formal) return;
    formal.innerHTML = `
      <h2>${s3Text("标准形不唯一，符号骨架唯一", "The coefficients can change; inertia cannot")}</h2>
      <div class="ch5-foundation ch5s3-foundation">
        <p class="ch5-lead">${s3Text("同一个二次型可以化成系数不同的标准形，但正平方项、负平方项和零项的个数不随非退化变量替换改变。", "A quadratic form may have several standard forms with different coefficients. Every invertible change of variables preserves the numbers of positive, negative, and zero coefficients.")}</p>

        ${module(
          "01",
          s3Text("先看一个明显的反差", "Compare two standard forms"),
          s3Text("数字不同，正负结构相同", "Different magnitudes, same signs"),
          `<div class="ch5s3-form-pair">
            <article class="ch5-card">${display("2y_1^2-3y_2^2")}<div><span class="is-positive">${s3Text("1 个正项", "1 positive")}</span><span class="is-negative">${s3Text("1 个负项", "1 negative")}</span></div></article>
            <b>${s3Text("同一个二次型还可以写成", "The same form can be written as")}</b>
            <article class="ch5-card">${display("8z_1^2-\\frac34z_2^2")}<div><span class="is-positive">${s3Text("1 个正项", "1 positive")}</span><span class="is-negative">${s3Text("1 个负项", "1 negative")}</span></div></article>
          </div>
          <p class="ch5-muted">${s3Text("系数大小可以通过变量缩放改变；“一正一负”却没有改变。", "Rescaling changes the magnitudes. Both forms still have one positive and one negative coefficient.")}</p>`,
        )}

        ${module(
          "02",
          s3Text("从标准形到实规范形", "From standard form to real canonical form"),
          (window.LAI18n?.english ? `Rescale the coefficients to ${inline("+1")}, ${inline("-1")}, or 0` : `把大小归一，只留下 ${inline("+1")}、${inline("-1")} 和 0`),
          `<div class="ch5-equation">${display("f=z_1^2+\\cdots+z_p^2-z_{p+1}^2-\\cdots-z_{p+q}^2")}</div>
          <div class="ch5-mini-grid">
            <div class="ch5-card"><h4>${window.LAI18n?.english ? `${inline("p")}: positive index of inertia` : `${inline("p")}：正惯性指数`}</h4><p>${s3Text("二次型能够在一个子空间上恒正的最大维数。", "The maximum dimension of a subspace on which the form is positive on every nonzero vector.")}</p></div>
            <div class="ch5-card"><h4>${window.LAI18n?.english ? `${inline("q")}: negative index of inertia` : `${inline("q")}：负惯性指数`}</h4><p>${s3Text("二次型能够在一个子空间上恒负的最大维数。", "The maximum dimension of a subspace on which the form is negative on every nonzero vector.")}</p></div>
          </div>
          <p class="ch5-muted">${window.LAI18n?.english ? `The number of zero coefficients is ${inline("n-p-q")}. The rank is ${inline("p+q")} and the signature difference is ${inline("p-q")}.` : `零项数量为 ${inline("n-p-q")}；秩为 ${inline("p+q")}；符号差为 ${inline("p-q")}。`}</p>`,
        )}

        ${module(
          "03",
          s3Text("惯性定理", "Sylvester’s law of inertia"),
          s3Text("可逆变量替换保持正、负方向的维数", "An invertible substitution preserves the indices of inertia"),
          `<div class="ch5-card ch5s3-theorem"><strong>${s3Text("定理", "Theorem")}</strong><p>${window.LAI18n?.english ? `Every invertible real change of variables to standard form gives the same number ${inline("p")} of positive coefficients and the same number ${inline("q")} of negative coefficients.` : `实二次型经过任意非退化实线性替换化为标准形后，正系数项的个数 ${inline("p")} 与负系数项的个数 ${inline("q")} 唯一确定。`}</p></div>
          <div class="ch5-next-note"><span>${s3Text("直觉", "Why it works")}</span><p>${s3Text("可逆映射不会改变子空间的维数，因此不能凭空消灭一个正方向，也不能把正方向改造成负方向。只有替换变得不可逆、方向信息真正丢失时，计数才可能下降。", "An invertible substitution maps positive subspaces to positive subspaces of the same dimension, and likewise for negative ones. A singular substitution can lower the positive or negative index.")}</p></div>`,
        )}

        ${module(
          "04",
          s3Text("合同分类只比较惯性", "Classifying real symmetric matrices by inertia"),
          s3Text("同秩不一定合同", "Equal rank alone does not imply congruence"),
          `<div class="ch5s3-classification">
            <article class="ch5-card"><div>${display("\\operatorname{diag}(1,1)")}</div><p>${window.LAI18n?.english ? `Rank 2 and inertia ${inline("(2,0,0)")}: a positive definite bowl.` : `秩 2，惯性 ${inline("(2,0,0)")}：正定碗面。`}</p></article>
            <article class="ch5-card"><div>${display("\\operatorname{diag}(1,-1)")}</div><p>${window.LAI18n?.english ? `Rank 2 and inertia ${inline("(1,1,0)")}: an indefinite saddle.` : `秩 2，惯性 ${inline("(1,1,0)")}：不定马鞍。`}</p></article>
          </div>
          <p class="ch5-muted">${window.LAI18n?.english ? `The ranks agree, but the inertias differ, so the matrices are not congruent. Two real symmetric matrices of the same size are congruent exactly when ${inline("p")}, ${inline("q")}, and the number of zero coefficients agree.` : `二者秩相同但惯性不同，所以不合同。两个同阶实对称矩阵合同，当且仅当它们的 ${inline("p")}、${inline("q")} 和零项数量完全相同。`}</p>`,
        )}
      </div>`;
  }

  defineLessonRenderer("ch5", "quadratic-uniqueness", { formal: renderFormal });
})();
