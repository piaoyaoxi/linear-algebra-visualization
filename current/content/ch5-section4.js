(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter5Section("positive-definite", {
    englishExtras: { ponders: [{
      q: "Must every diagonal entry of a positive definite matrix be positive?",
      a: `Yes: ${texInline("a_{ii}=e_i^TAe_i>0")}. The converse fails: ${texInline(String.raw`\begin{pmatrix}1&2\\2&1\end{pmatrix}`)} has positive diagonal entries but is indefinite.`,
    }] },
    number: "§4",
    textbookSection: copy("正定二次型", "Positive definite quadratic forms"),
    title: copy("正定二次型", "Positive Definite Quadratic Forms"),
    navTitle: copy("正定二次型", "Positive Definiteness"),
    question: copy(`怎样不用遍历所有非零向量，就严格判断 ${texInline("x^TAx")} 是否始终大于 0？临界状态从正定到半正定再到不定时，究竟发生了什么？`, `How can we prove that ${texInline("x^TAx")} is positive without testing every nonzero vector? What changes when a positive definite form becomes semidefinite and then indefinite?`),
    goal: copy(`定义五种符号类型；用标准形/惯性判断正定；掌握顺序主子式判别法；识别错误判据；理解正定矩阵可写成 ${texInline("C^TC")}。`, `Identify the five sign patterns, use standard form and inertia to test positive definiteness, and apply Sylvester’s criterion. Recognize common errors and explain the factorization ${texInline("C^TC")}.`),
    tags: [copy("正定", "positive definite"), copy("顺序主子式", "leading principal minors"), copy("半正定边界", "semidefinite boundary"), texInline("C^TC")],
    intro:
      copy(`正定意味着每个非零方向上二次型值都严格为正。有限个向量抽样永远不够；需要结构性判据：标准形全正、正惯性指数等于 ${texInline("n")}，或实对称矩阵的顺序主子式全为正。半正定不能简单把“全正”改成“全非负顺序主子式”。`, `A positive definite form is strictly positive on every nonzero vector. Testing finitely many directions does not certify this. Instead, check whether every coefficient in standard form is positive, whether the positive index of inertia equals ${texInline("n")}, or whether every leading principal minor of the real symmetric matrix is positive. Nonnegative leading principal minors alone do not certify positive semidefiniteness.`),
    videoPlan: {
      title: copy("方向值何时永远在零上方", "When is the quadratic form always positive?"),
      duration: copy("约 2 分钟", "About 2 minutes"),
      scenes: [
        copy("单位圆扫描 q(θ)。", "Evaluate q(θ) around the unit circle."),
        copy("Δ₁、Δ₂ 仪表与临界边界。", "Use Δ₁ and Δ₂ to locate the boundary."),
        copy("BᵀB：‖Bx‖²≥0。", "Interpret BᵀB through ‖Bx‖² ≥ 0."),
      ],
    },
    concepts: [
      {
        label: copy("正定", "Positive definite"),
        text: copy(`实对称 ${texInline("A")} 正定：对一切 ${texInline("x\\neq0")} 有 ${texInline("x^TAx>0")}；此时也称二次型正定。`, `A real symmetric matrix ${texInline("A")} is positive definite if ${texInline("x^TAx>0")} for every ${texInline("x\\neq0")}. Its quadratic form is then called positive definite as well.`),
      },
      {
        label: copy("五种类型", "Five sign patterns"),
        text: copy("正定、半正定、负定、半负定、不定，按非零方向上取值的符号结构划分。", "The signs attained on nonzero vectors distinguish positive definite, positive semidefinite, negative definite, negative semidefinite, and indefinite forms."),
      },
      {
        label: copy("标准形判据", "Standard-form criterion"),
        text: copy(`正定 ${texInline("\\Leftrightarrow")} 标准形全部系数为正 ${texInline("\\Leftrightarrow")} 正惯性指数 ${texInline("p=n")}。`, `Positive definite ${texInline("\\Leftrightarrow")} all standard-form coefficients are positive ${texInline("\\Leftrightarrow")} positive index of inertia ${texInline("p=n")}.`),
      },
      {
        label: copy("顺序主子式", "Leading principal minors"),
        text: copy(`顺序主子式判别：正定 ⇔ 顺序主子式 ${texInline("\\Delta_1,\\ldots,\\Delta_n")} 全大于 0。`, `Sylvester’s criterion: A real symmetric matrix is positive definite exactly when all its leading principal minors ${texInline("\\Delta_1,\\ldots,\\Delta_n")} are positive.`),
      },
      {
        label: copy("二阶情形", "The 2 × 2 case"),
        text: copy(`${texInline("A=\\begin{bmatrix}a&b\\\\b&c\\end{bmatrix}")} 正定 ⇔ ${texInline("a>0")} 且 ${texInline("ac-b^2>0")}。`, `The matrix ${texInline("A=\\begin{bmatrix}a&b\\\\b&c\\end{bmatrix}")} is positive definite exactly when ${texInline("a>0")} and ${texInline("ac-b^2>0")}.`),
      },
      {
        label: texInline("C^TC"),
        text: copy(`${texInline("B^TB")} 半正定，${texInline("B")} 列满秩时正定；${texInline("A")} 正定当且仅当存在可逆矩阵 ${texInline("C")} 使 ${texInline("A=C^TC")}。`, `For a real matrix B, ${texInline("B^TB")} is positive semidefinite and is positive definite exactly when ${texInline("B")} has full column rank. A real symmetric matrix ${texInline("A")} is positive definite exactly when some invertible real matrix ${texInline("C")} satisfies ${texInline("A=C^TC")}.`),
      },
    ],
    textbook: {
      reference: copy("北大版《高等代数》第五章", "Higher Algebra (Peking University edition), Chapter 5"),
      page: "",
      items: [copy("正定二次型与正定矩阵", "Positive definite forms and matrices"), copy("用标准形判断正定", "Positive definiteness in standard form"), copy("顺序主子式判别法", "Sylvester’s criterion"), copy("正定矩阵的性质", "Properties of positive definite matrices")],
    },
    interactive: {
      type: "slot",
      title: copy("实验：正定性实验室", "Experiment: Positive definiteness"),
      description: copy(`调节 ${texInline("t")}，同步查看曲面/等高线、单位圆方向值、顺序主子式与分类；预设覆盖临界状态。`, `Vary ${texInline("t")} and compare the surface and its level curves, the values around the unit circle, and the leading principal minors. The presets include the semidefinite boundary.`),
      task: copy(`把非对角元 ${texInline("t")} 逐渐增大，观察 ${texInline("\\Delta_2")} 何时变为零、再变负；对比半正定山谷和不定马鞍。`, `Increase the off-diagonal entry ${texInline("t")} and watch ${texInline("\\Delta_2")} reach zero and then turn negative. Compare the flat-bottomed valley with the indefinite saddle.`),
      prompts: [
        copy("t = 0 时为单位矩阵，是正定矩阵。", "At t = 0, the identity matrix is positive definite."),
        copy(`增大 ${texInline("|t|")} 直到 ${texInline("1-t^2=0")}。`, `Increase ${texInline("|t|")} until ${texInline("1-t^2=0")}.`),
        copy(`切换半正定与不定预设，读 ${texInline("q(\\theta)")} 曲线。`, `Compare the direction-wheel values ${texInline("q(\\theta)")} at the semidefinite and indefinite presets.`),
      ],
    },
    example: {
      title: copy("例题：参数范围与顺序主子式", "Worked example: Find the parameter range"),
      question: copy(`设 ${texInline("f=x_1^2+2\\lambda x_1x_2+4x_2^2")}。求使 ${texInline("f")} 正定的实参数 ${texInline("\\lambda")} 的范围。`, `Let ${texInline("f=x_1^2+2\\lambda x_1x_2+4x_2^2")}. For which real values of ${texInline("\\lambda")} is ${texInline("f")} positive definite?`),
      choices: [
        {
          correct: true,
          text: copy(`${texInline("|\\lambda|<2")}，因为 ${texInline("\\Delta_1=1>0")} 且 ${texInline("\\Delta_2=4-\\lambda^2>0")}。`, `${texInline("|\\lambda|<2")}, since ${texInline("\\Delta_1=1>0")} and ${texInline("\\Delta_2=4-\\lambda^2>0")}.`),
        },
        {
          text: copy(`${texInline("|\\lambda|\\le 2")}，端点也算正定。`, `${texInline("|\\lambda|\\le 2")}, including the endpoints.`),
        },
        {
          text: copy(`只要对角元 1 与 4 都为正即可，${texInline("\\lambda")} 任意。`, `Any ${texInline("\\lambda")} works because the diagonal entries 1 and 4 are positive.`),
        },
        {
          text: copy(`只要行列式 ${texInline("4-\\lambda^2")} 非负即可。`, `It is enough that the determinant ${texInline("4-\\lambda^2")} be nonnegative.`),
        },
      ],
      steps: [
        copy(`对称矩阵为 ${texInline("\\begin{bmatrix}1&\\lambda\\\\\\lambda&4\\end{bmatrix}")}。`, `The symmetric matrix is ${texInline("\\begin{bmatrix}1&\\lambda\\\\\\lambda&4\\end{bmatrix}")}.`),
        copy(`${texInline("\\Delta_1=1>0")} 恒成立。`, `The first leading principal minor always satisfies ${texInline("\\Delta_1=1>0")}.`),
        copy(`${texInline("\\Delta_2=4-\\lambda^2>0\\Rightarrow|\\lambda|<2")}。`, `The second must be positive: ${texInline("\\Delta_2=4-\\lambda^2>0\\Rightarrow|\\lambda|<2")}.`),
        copy(`端点 ${texInline("|\\lambda|=2")} 时 ${texInline("\\Delta_2=0")}，退化为半正定而非正定。`, `At ${texInline("|\\lambda|=2")}, we have ${texInline("\\Delta_2=0")}. The form is positive semidefinite but not positive definite.`),
        copy(`也可用配方法：${texInline("f=(x_1+\\lambda x_2)^2+(4-\\lambda^2)x_2^2")}，需 ${texInline("4-\\lambda^2>0")}。`, `Alternatively, complete the square: ${texInline("f=(x_1+\\lambda x_2)^2+(4-\\lambda^2)x_2^2")}. Positive definiteness requires ${texInline("4-\\lambda^2>0")}.`),
      ],
    },
    quiz: [
      {
        question: copy("有限个测试向量全为正，能否断定正定？", "Can positive values on finitely many test vectors establish positive definiteness?"),
        answer: copy("不能。非零方向有无穷多个，需要结构性判据。", "No. The form must be positive in infinitely many directions; use a criterion that covers all nonzero vectors."),
      },
      {
        question: copy("顺序主子式全非负是否保证半正定？", "Do nonnegative leading principal minors guarantee positive semidefiniteness?"),
        answer: copy(`不保证。例如 ${texInline("\\operatorname{diag}(0,-1)")}：${texInline("\\Delta_1=0")}，${texInline("\\Delta_2=0")}，都非负，但 ${texInline("x=(0,1)")} 给出 ${texInline("x^TAx=-1<0")}。半正定要检查一切主子式非负。`, `No. For ${texInline("\\operatorname{diag}(0,-1)")}, the leading principal minors are ${texInline("\\Delta_1=0")} and ${texInline("\\Delta_2=0")}, but ${texInline("x=(0,1)")} gives ${texInline("x^TAx=-1<0")}. Positive semidefiniteness is equivalent to nonnegativity of all principal minors of a real symmetric matrix.`),
      },
      {
        question: copy("对角元都为正是否保证正定？", "Are positive diagonal entries enough for positive definiteness?"),
        answer: copy(`不保证。例如 ${texInline("A=\\begin{bmatrix}1&2\\\\2&1\\end{bmatrix}")} 的 ${texInline("\\Delta_2=-3<0")}，沿 ${texInline("x=(1,-1)")} 有 ${texInline("x^TAx=-2")}。`, `No. For ${texInline("A=\\begin{bmatrix}1&2\\\\2&1\\end{bmatrix}")}, ${texInline("\\Delta_2=-3<0")}. For example, ${texInline("x=(1,-1)")} gives ${texInline("x^TAx=-2")}.`),
      },
      {
        question: copy(`为什么 ${texInline("B^TB")} 半正定？`, `Why is ${texInline("B^TB")} positive semidefinite?`),
        answer: copy(`因为 ${texInline("x^T(B^TB)x=\\|Bx\\|^2\\ge0")}。`, `Because ${texInline("x^T(B^TB)x=\\|Bx\\|^2\\ge0")} for every ${texInline("x")}.`),
      },
    ],
    summary: [
      copy("正定要求一切非零方向上二次型严格为正。", "A positive definite form is positive on every nonzero vector."),
      copy(`可用标准形、惯性 ${texInline("p=n")} 或顺序主子式全正来判定。`, `Test positive definiteness using the signs in standard form, the positive index ${texInline("p=n")}, or Sylvester’s criterion.`),
      copy("常见误区：只看对角元、只看行列式、误用半正定的顺序主子式口诀。", "Do not rely on the diagonal entries or determinant alone, or use only the leading principal minors to test positive semidefiniteness."),
      copy(`${texInline("A")} 正定当且仅当 ${texInline("A")} 与 ${texInline("E")} 合同，即 ${texInline("A=C^TC")}（${texInline("C")} 可逆）；${texInline("B^TB")} 总是半正定。`, `A real symmetric matrix ${texInline("A")} is positive definite exactly when it is congruent to ${texInline("E")}, or equivalently, when ${texInline("A=C^TC")} for an invertible real matrix ${texInline("C")}. For any real B, ${texInline("B^TB")} is positive semidefinite.`),
    ],
    exercises: [
      copy("用顺序主子式判断一个 3 阶实对称矩阵是否正定。", "Use Sylvester’s criterion to decide whether a 3 × 3 real symmetric matrix is positive definite."),
      copy("给出“元素全正但不定”的 2 阶例子。", "Find a 2 × 2 indefinite symmetric matrix whose entries are all positive."),
    ],
  });
})();
