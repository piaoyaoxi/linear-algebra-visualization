(() => {
  const s4Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const inline = (source) => (window.texInline ? window.texInline(source) : source);
  const display = (source) => (window.texDisplay ? window.texDisplay(source) : source);

  function module(index, title, subtitle, body) {
    return `<section class="ch5-module"><div class="ch5-module-heading"><span>${index}</span><div><h3>${title}</h3><p>${subtitle}</p></div></div>${body}</section>`;
  }

  function renderFormal(formal) {
    if (!formal) return;
    formal.innerHTML = `
      <h2>${s4Text("怎样证明所有方向都为正", "How to prove positive definiteness")}</h2>
      <div class="ch5-foundation ch5s4-foundation">
        <p class="ch5-lead">${window.LAI18n?.english ? `Positive definiteness means ${inline("x^TAx>0")} for every nonzero vector ${inline("x")}. Instead of checking infinitely many directions, use the signs in standard form or a finite list of leading principal minors.` : `正定要求对每一个非零向量 ${inline("x")} 都有 ${inline("x^TAx>0")}。非零向量有无穷多个，无法逐个检验；标准形与顺序主子式把它化成有限次计算。`}</p>

        ${module(
          "01",
          s4Text("有限抽样为什么不够", "Why sampling directions is not enough"),
          s4Text("没测到负方向，不等于不存在负方向", "Tests can miss directions in which the form is negative"),
          `<div class="ch5s4-sample-story">
            <div class="ch5-card"><strong>${s4Text("已测试", "Tested directions")}</strong><span>${inline("q(1,0)>0")}</span><span>${inline("q(0,1)>0")}</span><span>${inline("q(1,1)>0")}</span></div>
            <b>${s4Text("但是", "But")}</b>
            <div class="ch5-card"><strong>${s4Text("仍有无穷多个方向", "Infinitely many directions remain")}</strong><p>${s4Text("只有结构性判据才能覆盖所有非零向量。", "Use a criterion that covers all nonzero vectors.")}</p></div>
          </div>`,
        )}

        ${module(
          "02",
          s4Text("五种符号类型", "Five sign patterns"),
          s4Text("区别在于所有非零方向上能取到哪些符号", "Look at the signs attained on nonzero vectors"),
          `<div class="ch5s4-type-grid">
            <article><strong>${s4Text("正定", "Positive definite")}</strong><span>${inline("q(x)>0")}</span><p>${s4Text("所有非零方向严格为正。", "Positive on every nonzero vector.")}</p></article>
            <article><strong>${s4Text("半正定", "Positive semidefinite")}</strong><span>${inline("q(x)\\ge0")}</span><p>${s4Text("在所有向量上非负；奇异时存在非零向量使二次型为零。", "Never negative; zero on at least one nonzero vector in the singular case.")}</p></article>
            <article><strong>${s4Text("负定", "Negative definite")}</strong><span>${inline("q(x)<0")}</span><p>${s4Text("所有非零方向严格为负。", "Negative on every nonzero vector.")}</p></article>
            <article><strong>${s4Text("半负定", "Negative semidefinite")}</strong><span>${inline("q(x)\\le0")}</span><p>${s4Text("在所有向量上非正；奇异时存在非零向量使二次型为零。", "Never positive; zero on at least one nonzero vector in the singular case.")}</p></article>
            <article><strong>${s4Text("不定", "Indefinite")}</strong><span>${s4Text("正、负都能取到", "Both positive and negative values")}</span><p>${s4Text("曲面具有马鞍方向。", "A saddle in two variables.")}</p></article>
          </div>`,
        )}

        ${module(
          "03",
          s4Text("标准形把定义变成符号检查", "Testing signs in standard form"),
          (window.LAI18n?.english ? `The form is positive definite exactly when the positive index of inertia equals ${inline("n")}` : `正惯性指数等于 ${inline("n")}，才是正定`),
          `<div class="ch5-equation">${display("f=d_1y_1^2+\\cdots+d_ny_n^2")}</div>
          <ul class="ch5-check-list"><li>${window.LAI18n?.english ? ` All coefficients satisfy ${inline("d_i>0")}: positive definite.` : `全部 ${inline("d_i>0")}：正定。`}</li><li>${window.LAI18n?.english ? ` All coefficients satisfy ${inline("d_i\\ge0")}: positive semidefinite (but not positive definite if at least one is zero).` : `全部 ${inline("d_i\\ge0")} ：半正定（若至少一个为 0，则不正定）。`}</li><li>${window.LAI18n?.english ? `There are both positive and negative coefficients: indefinite.` : `既有正系数又有负系数：不定。`}</li></ul>`,
        )}

        ${module(
          "04",
          s4Text("顺序主子式判别", "Sylvester’s criterion"),
          s4Text("正定只需检查左上角逐级扩大的子矩阵", "Use the determinants of the successive upper-left square submatrices"),
          `<div class="ch5s4-minor-chain"><div>${inline("A_1")}</div><span>${inline("\\subset")}</span><div>${inline("A_2")}</div><span>${inline("\\subset")}</span><div>${inline("\\cdots")}</div><span>${inline("\\subset")}</span><div>${inline("A_n=A")}</div></div>
          <div class="ch5-equation">${display("A>0\\quad\\Longleftrightarrow\\quad \\Delta_1>0,\\ldots,\\Delta_n>0")}</div>
          <div class="ch5-next-note"><span>${s4Text("边界", "Semidefinite boundary")}</span><p>${window.LAI18n?.english ? `For positive semidefiniteness, nonnegative leading principal minors are not enough: ${inline("\\operatorname{diag}(0,-1)")} has ${inline("\\Delta_1=\\Delta_2=0")} but ${inline("q(0,1)=-1")}. All principal minors must be nonnegative. In the 2 × 2 case, check ${inline("a\\ge0")}, ${inline("c\\ge0")}, and ${inline("ac-b^2\\ge0")}.` : `半正定不能把“全正”改成“顺序主子式全非负”：${inline("\\operatorname{diag}(0,-1)")} 的 ${inline("\\Delta_1=\\Delta_2=0")}，但 ${inline("q(0,1)=-1")}。一般需要检查所有主子式非负。二阶矩阵要同时检查 ${inline("a\\ge0")}、${inline("c\\ge0")} 和 ${inline("ac-b^2\\ge0")}。`}</p></div>`,
        )}

        ${module(
          "05",
          s4Text("长度平方是正定结构的另一种写法", "Expressing a form as a squared norm"),
          (window.LAI18n?.english ? `Positive definite matrices are congruent to ${inline("E")}` : `正定矩阵与 ${inline("E")} 合同`),
          `<div class="ch5-pair"><div class="ch5-card">${display("x^T(B^TB)x=\\|Bx\\|^2\\ge0")}<p>${window.LAI18n?.english ? `For a real matrix B, ${inline("B^TB")} is positive semidefinite, and it is positive definite exactly when ${inline("B")} has full column rank.` : `所以 ${inline("B^TB")} 总是半正定；${inline("B")} 列满秩时正定。`}</p></div><div class="ch5-card">${display("A=C^TC")}<p>${window.LAI18n?.english ? `If ${inline("A")} is positive definite, it is congruent to ${inline("E")}. Hence ${inline("A=C^TC")} for an invertible real matrix ${inline("C")}. Conversely, this factorization gives ${inline("x^TAx=\\|Cx\\|^2>0")} for every ${inline("x\\ne0")}.` : `${inline("A")} 正定时与 ${inline("E")} 合同，故有可逆矩阵 ${inline("C")} 使 ${inline("A=C^TC")}；此时 ${inline("x^TAx=\\|Cx\\|^2>0")}（${inline("x\\ne0")}）。`}</p></div></div>`,
        )}
      </div>`;
  }

  // The lab itself is built by geometry-upgrade.js (surface with level curves on its floor,
  // direction wheel, Sylvester readouts); this file only renders the formal block.
  defineLessonRenderer("ch5", "positive-definite", { formal: renderFormal });
})();
