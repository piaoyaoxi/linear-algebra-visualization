(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter5Section("quadratic-standard-form", {
    englishExtras: { ponders: [{
 q: `${texInline("x_1x_2")} has no square terms. How can you start completing the square?`,
 a: `Set ${texInline(String.raw`x_1=y_1+y_2,\quad x_2=y_1-y_2`)}. This gives ${texInline("y_1^2-y_2^2")}, already in standard form.`,
}] },
    number: "§2",
    textbookSection: copy("标准形", "Standard Form"),
    title: copy("标准形", "Standard Form"),
    navTitle: copy("标准形", "Standard Form"),
    question: copy("为什么交叉项可以通过非退化变量替换消去？怎样在保留二次型结构的同时，把它化成平方项之和？", "How does an invertible change of variables eliminate cross terms? How can we rewrite a quadratic form using only squares?"),
    goal: copy("理解标准形是无交叉项的对角形式；会用配方法与成对初等变换化标准形；记录可逆变量替换；区分“存在”与“唯一”。", "Recognize diagonal standard form, complete the square, and use paired elementary operations. Keep track of the invertible substitution and distinguish existence from uniqueness."),
    tags: [copy("标准形", "standard form"), copy("配方法", "completing the square"), copy("合同消元", "congruence transformations"), copy("秩", "rank")],
    intro:
      copy("标准形把二次型写成只含平方项的对角形式。主要方法是配方法，以及与之等价的合同初等变换：对对称矩阵做一次行操作时，必须同步做对应的列操作，才能保持对称并对应合法变量替换。", "A quadratic form in standard form contains only square terms. Complete the square, or use the equivalent matrix method: pair each row operation with the matching column operation. This preserves symmetry and implements an invertible change of variables."),
    videoPlan: {
      title: copy("交叉项如何消失", "How to eliminate cross terms"),
      duration: copy("约 2—3 分钟", "About 2–3 minutes"),
      scenes: [
        copy("含交叉项的等高线倾斜。", "Show the tilted level curves produced by a cross term."),
        copy("配方逐步完成平方并定义新变量。", "Complete the square step by step and define the new variables."),
        copy("累积替换矩阵 C，CᵀAC 变为对角。", "Accumulate the substitution matrix C until CᵀAC is diagonal."),
      ],
    },
    concepts: [
      {
        label: copy("标准形", "Standard form"),
        text: copy(`经非退化替换后化为 ${texInline("f=d_1y_1^2+\\cdots+d_ry_r^2")}（${texInline("d_i\\neq0")}）。非零项个数 ${texInline("r")} 等于二次型的秩。`, `An invertible substitution puts the form into ${texInline("f=d_1y_1^2+\\cdots+d_ry_r^2")}, where ${texInline("d_i\\neq0")}. The number ${texInline("r")} of nonzero square terms equals the rank of the form.`),
      },
      {
        label: copy("配方法", "Completing the square"),
        text: copy("选取非零平方项为主项，收集含该变量的全部项，完成平方并引入新变量；对剩余二次型继续。", "Choose a square term with nonzero coefficient. Gather all terms involving that variable, complete the square, and introduce a new variable. Repeat for the remaining quadratic form."),
      },
      {
        label: copy("无平方项起步", "When there are no square terms"),
        text: copy(`若先出现 ${texInline("2ax_ix_j")} 而无平方项，可先用和差替换 ${texInline("y_i=x_i+x_j")}、${texInline("y_j=x_i-x_j")} 再配方。`, `If there are no square terms and a cross term ${texInline("2ax_ix_j")} is present, begin with ${texInline("y_i=x_i+x_j")} and ${texInline("y_j=x_i-x_j")} to produce square terms. Then continue completing the square.`),
      },
      {
        label: copy("合同初等变换", "Paired elementary transformations"),
        text: copy("交换、倍乘、倍加都必须行、列成对进行，对应可逆替换的逐步累积。", "For each swap, nonzero scaling, or addition of a multiple on the rows, perform the matching operation on the columns. The paired operations track the successive invertible substitutions."),
      },
      {
        label: copy("不唯一", "Nonuniqueness"),
        text: copy(`标准形的具体系数一般不唯一：令 ${texInline("y_i=kz_i")}（${texInline("k\\neq0")}），系数 ${texInline("d_i")} 变为 ${texInline("k^2d_i")}。`, `The coefficients in standard form need not be unique. For example, substituting ${texInline("y_i=kz_i")} with ${texInline("k\\neq0")} changes the coefficient from ${texInline("d_i")} to ${texInline("k^2d_i")}.`),
      },
    ],
    textbook: {
      reference: copy("北大版《高等代数》第五章", "Peking University edition of Advanced Algebra, Chapter 5"),
      page: "",
      items: [copy("二次型的标准形", "Standard form of a quadratic form"), copy("配方法", "Completing the square"), copy("矩阵形式的合同变换", "Congruence transformations in matrix form"), copy("标准形与秩", "Standard form and rank")],
    },
    interactive: {
      type: "slot",
      title: copy("实验：配方步进与对称消元", "Experiment: Completing the square"),
      description: copy("逐步完成配方，同步更新多项式、替换矩阵与当前对称矩阵；也可用成对初等变换消去交叉项。", "Step through a change of variables and watch the polynomial, substitution matrix, and current symmetric matrix update together. Relate each substitution to paired row and column operations."),
      task: copy(`走完一个含交叉项的二元例子，确认累积 ${texInline("C")} 可逆且最终交叉项为 0。`, `Work through a two-variable example with a cross term. Check that ${texInline("C")} is invertible and that the final cross-term coefficient is zero.`),
      prompts: [
        copy(`先观察 ${texInline("b\\neq0")} 时等高线倾斜。`, `In the example with ${texInline("b\\neq0")}, begin by noticing the tilted level curves.`),
        copy("按步进器完成平方并记录新变量。", "Step through completing the square and identify the new variables."),
        copy("切换到对称消元，看行列同步操作。", "Compare the change of variables with the matching row and column operations."),
      ],
    },
    example: {
      title: copy("例题：配方法", "Worked example: Completing the square"),
      question: copy(`用配方法化 ${texInline("f=x_1^2+4x_1x_2+5x_2^2")} 为标准形，并写出可逆变量替换。`, `Complete the square to put ${texInline("f=x_1^2+4x_1x_2+5x_2^2")} in standard form. Give an invertible change of variables.`),
      choices: [
        {
          correct: true,
          text: copy(`${texInline("f=y_1^2+y_2^2")}，其中 ${texInline("y_1=x_1+2x_2")}，${texInline("y_2=x_2")}（或等价的可逆替换）。`, `${texInline("f=y_1^2+y_2^2")} with ${texInline("y_1=x_1+2x_2")} and ${texInline("y_2=x_2")}, or an equivalent invertible substitution.`),
        },
        {
          text: copy(`${texInline("f=y_1^2+y_2^2")}，但不必检查替换是否可逆。`, `${texInline("f=y_1^2+y_2^2")}; the substitution does not need to be checked for invertibility.`),
        },
        {
          text: copy("只能通过正交旋转化标准形，配方法对本题不适用。", "Only an orthogonal rotation will put this form in standard form. Completing the square does not work here."),
        },
        {
          text: copy("标准形系数唯一，因此只有一种写法。", "The coefficients in standard form are unique, so there is only one possible result."),
        },
      ],
      steps: [
        copy(`以 ${texInline("x_1^2")} 为主项：${texInline("f=(x_1+2x_2)^2+x_2^2")}。`, `Starting with ${texInline("x_1^2")}, complete the square: ${texInline("f=(x_1+2x_2)^2+x_2^2")}.`),
        copy(`令 ${texInline("y_1=x_1+2x_2")}，${texInline("y_2=x_2")}，则 ${texInline("f=y_1^2+y_2^2")}。`, `Set ${texInline("y_1=x_1+2x_2")} and ${texInline("y_2=x_2")}. Then ${texInline("f=y_1^2+y_2^2")}.`),
        copy(`反解 ${texInline("x_1=y_1-2y_2")}，${texInline("x_2=y_2")}，替换矩阵可逆。`, `The inverse is ${texInline("x_1=y_1-2y_2")} and ${texInline("x_2=y_2")}, so the change of variables is invertible.`),
        copy(`对应合同后矩阵为 ${texInline("\\operatorname{diag}(1,1)")}，交叉项消失。`, `The congruent matrix is ${texInline("\\operatorname{diag}(1,1)")}. The cross term has disappeared.`),
        copy(`系数还可经缩放改变：令 ${texInline("y_2=2z_2")}，得 ${texInline("f=y_1^2+4z_2^2")}，仍是标准形。`, `Rescaling may change the coefficients. Set ${texInline("y_2=2z_2")} to obtain ${texInline("f=y_1^2+4z_2^2")}, which is still in standard form.`),
      ],
    },
    quiz: [
      {
        question: copy("标准形中非零平方项的个数等于什么？", "What does the number of nonzero square terms in standard form count?"),
        answer: copy("等于二次型的秩。", "The rank of the quadratic form."),
      },
      {
        question: copy("合同初等变换为什么要行列成对操作？", "Why must elementary operations for congruence be applied in row–column pairs?"),
        answer: copy("才能保持对称，并对应两侧同时出现的变量替换因子。", "A change of variables multiplies the matrix on both sides, by a factor on the right and its transpose on the left. Pairing the operations keeps the matrix symmetric."),
      },
      {
        question: copy("标准形的系数是否唯一？", "Are the coefficients in standard form unique?"),
        answer: copy(`一般不唯一。例如 ${texInline("y_1^2+y_2^2")} 中令 ${texInline("y_2=2z_2")}，得 ${texInline("y_1^2+4z_2^2")}；不变的是正、负平方项的个数。`, `Not in general. Starting from ${texInline("y_1^2+y_2^2")}, substitute ${texInline("y_2=2z_2")} to obtain ${texInline("y_1^2+4z_2^2")}. The numbers of positive and negative square terms remain the same.`),
      },
      {
        question: copy("没有平方项只有交叉项时，常见第一步是什么？", "How can you start if the form has cross terms but no square terms?"),
        answer: copy("先做和差型替换，使平方项出现，再配方。", "Use the sum and difference of two variables to introduce square terms, then complete the square."),
      },
    ],
    summary: [
      copy("标准形是无交叉项的对角二次型；非零项个数等于秩。", "Standard form is diagonal, with no cross terms. The number of nonzero square terms is the rank."),
      copy("配方法与成对合同初等变换是同一过程的两种语言。", "Completing the square and paired elementary operations describe the same process in polynomial and matrix notation."),
      copy(`变量替换必须可逆；要记录累积矩阵 ${texInline("C")}。`, `Use invertible substitutions and keep track of the accumulated substitution matrix ${texInline("C")}.`),
      copy("标准形存在，但系数一般不唯一。", "A standard form always exists for a real quadratic form, but its coefficients need not be unique."),
    ],
    exercises: [
      copy(`对 ${texInline("f=2x_1x_2")} 先做和差替换再化标准形。`, `For ${texInline("f=2x_1x_2")}, use a sum-and-difference substitution to obtain standard form.`),
      copy(`用成对初等变换把一个 ${texInline("2\\times2")} 对称矩阵化到对角。`, `Use paired elementary operations to diagonalize a symmetric ${texInline("2\\times2")} matrix.`),
    ],
  });
})();
