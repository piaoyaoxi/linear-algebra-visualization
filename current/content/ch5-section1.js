(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter5Section("quadratic-matrix", {
  englishExtras: { ponders: [
    { q: `What is the symmetric matrix representing ${texInline("x_1x_2")}?`,
      a: `${texInline(String.raw`\begin{pmatrix}0&\tfrac12\\\tfrac12&0\end{pmatrix}`)}. Split the cross-term coefficient equally between the two symmetric entries.` },
  ] },
    number: "§1",
    textbookSection: copy("二次型及其矩阵表示", "Quadratic Forms and Their Matrix Representations"),
    title: copy("二次型及其矩阵表示", "Quadratic Forms and Their Matrix Representations"),
    navTitle: copy("矩阵表示", "Matrix representations"),
    question: copy(`一个含有许多平方项和交叉项的二次齐次多项式，怎样被一个对称矩阵完整记录？变量替换以后矩阵为什么变成 ${texInline("C^TAC")}？`, `How can a symmetric matrix encode all the square terms and cross terms of a homogeneous quadratic polynomial? Why does a change of variables give ${texInline("C^TAC")}?`),
    goal: copy(`识别 ${texInline("n")} 元二次型；在多项式与实对称矩阵之间双向转换；理解交叉项系数的平分规则；掌握非退化替换 ${texInline("x=Cy")} 对应合同 ${texInline("C^TAC")}。`, `Recognize a quadratic form in ${texInline("n")} variables. Convert between the polynomial and its real symmetric matrix, explain why each cross-term coefficient is halved, and use ${texInline("x=Cy")} to obtain the congruent matrix ${texInline("C^TAC")}.`),
    tags: [copy("二次型", "quadratic form"), copy("对称矩阵", "symmetric matrix"), copy("合同", "congruence"), texInline("x^TAx")],
    intro:
      copy(`二次型把“二次齐次多项式”与“实对称矩阵”绑成同一个对象。交叉项在矩阵乘法里会出现两次，所以非对角元要平分系数；变量替换 ${texInline("x=Cy")} 会在左右两侧各留下一个 ${texInline("C")}，从而得到合同矩阵 ${texInline("C^TAC")}。`, `A real quadratic form has a unique symmetric matrix representation. Each cross term appears twice in the matrix product, so split its coefficient equally between the two matching entries. The substitution ${texInline("x=Cy")} yields ${texInline("C^TAC")}; when ${texInline("C")} is invertible, this is a congruence.`),
    videoPlan: {
      title: copy("交叉项放进哪一格", "Where does the cross term go?"),
      duration: copy("约 30 秒自动动画", "About 30 seconds"),
      scenes: [
        copy("展示 f=2x₁²+6x₁x₂+5x₂² 与空 2×2 矩阵。", "Show f = 2x₁² + 6x₁x₂ + 5x₂² and an empty 2 × 2 matrix."),
        copy("交叉项 6 被平分到 a₁₂ 与 a₂₁。", "Split the cross-term coefficient 6 equally between a₁₂ and a₂₁."),
        copy("展开 xᵀAx 验证。", "Expand xᵀAx to check the result."),
      ],
    },
    concepts: [
      {
        label: copy("二次型", "Quadratic form"),
        text: copy(`${texInline("n")} 元二次型是二次齐次多项式：${texInline("f(x)=\\sum_i a_{ii}x_i^2+2\\sum_{i<j}a_{ij}x_ix_j")}。`, `A quadratic form in ${texInline("n")} variables is a homogeneous polynomial of degree 2: ${texInline("f(x)=\\sum_i a_{ii}x_i^2+2\\sum_{i<j}a_{ij}x_ix_j")}.`),
      },
      {
        label: copy("矩阵表示", "Matrix representation"),
        text: copy(`取实对称矩阵 ${texInline("A")}，则 ${texInline("f(x)=x^TAx")}。对角元对应平方项，非对角元各放交叉项系数的一半。`, `Write ${texInline("f(x)=x^TAx")} with ${texInline("A")} real and symmetric. Diagonal entries give the coefficients of square terms. Each pair of symmetric off-diagonal entries holds half the coefficient of its cross term.`),
      },
      {
        label: copy("对称化", "Symmetric part"),
        text: copy(`任意方阵 ${texInline("B")} 可分解为对称部分与斜对称部分；斜对称部分对 ${texInline("x^TBx")} 的贡献恒为 0。`, `Every real square matrix ${texInline("B")} is the sum of a symmetric part and a skew-symmetric part. The skew-symmetric part contributes zero to ${texInline("x^TBx")}.`),
      },
      {
        label: copy("二次型的秩", "Rank of a quadratic form"),
        text: copy("二次型的秩定义为对应对称矩阵的秩。", "The rank of a quadratic form is the rank of its symmetric matrix."),
      },
      {
        label: copy("合同", "Congruence"),
        text: copy(`若存在可逆矩阵 ${texInline("C")} 使 ${texInline("B=C^TAC")}，则称 ${texInline("A")} 与 ${texInline("B")} 合同；它对应非退化变量替换 ${texInline("x=Cy")}。`, `Matrices ${texInline("A")} and ${texInline("B")} are congruent if ${texInline("B=C^TAC")} for some invertible matrix ${texInline("C")}. This is the matrix relation arising from the invertible substitution ${texInline("x=Cy")}.`),
      },
    ],
    textbook: {
      reference: copy("北大版《高等代数》第五章", "Peking University edition of Advanced Algebra, Chapter 5"),
      page: "",
      items: [
        copy("二次型的定义与矩阵表示", "Definition and matrix representation of a quadratic form"),
        copy("交叉项系数与对称位置", "Cross-term coefficients and symmetric entries"),
        copy("非退化线性替换与合同矩阵", "Invertible linear substitutions and congruent matrices"),
        copy("合同保持对称性与秩", "Congruence preserves symmetry and rank"),
      ],
    },
    interactive: {
      type: "slot",
      title: copy("实验：多项式—矩阵同步与合同桥", "Experiment: From coefficients to congruence"),
      description: copy(`调节平方项与交叉项，观察对称矩阵同步变化；再选择可逆替换，查看 ${texInline("C^TAC")}。`, `Adjust the square and cross terms to see the symmetric matrix change with them. Then choose an invertible substitution and inspect ${texInline("C^TAC")}.`),
      task: copy("先让交叉项非零，确认两个对称位置同步；再切换到不可逆 C，观察合同状态被关闭。", "Make a cross term nonzero and check the two symmetric entries. Then try a singular substitution and see why it cannot certify congruence."),
      prompts: [
        copy("从对角二次型开始，再打开交叉项。", "Start with a diagonal form, then introduce a cross term."),
        copy("点击多项式项或矩阵格，核对对应关系。", "Select a term or a matrix entry to see how they correspond."),
        copy(`用可逆替换做合同，再用 ${texInline("\\det C=0")} 的反例对比。`, `Compare an invertible substitution with a case where ${texInline("\\det C=0")}.`),
      ],
    },
    example: {
      title: copy("例题：从多项式写对称矩阵", "Worked example: Find the symmetric matrix"),
      question: copy(`设 ${texInline("f=3x_1^2-4x_1x_2+5x_2^2+2x_1x_3+6x_3^2")}。写出对应的实对称矩阵，并用 ${texInline("x^TAx")} 展开验证交叉项位置。`, `Let ${texInline("f=3x_1^2-4x_1x_2+5x_2^2+2x_1x_3+6x_3^2")}. Find its real symmetric matrix and expand ${texInline("x^TAx")} to check the cross terms.`),
      choices: [
        {
          correct: true,
          text: copy(`${texInline("A=\\begin{bmatrix}3&-2&1\\\\-2&5&0\\\\1&0&6\\end{bmatrix}")}：平方项进对角，交叉项系数各取一半放入对称位置。`, `${texInline("A=\\begin{bmatrix}3&-2&1\\\\-2&5&0\\\\1&0&6\\end{bmatrix}")}. Put the square-term coefficients on the diagonal and split each cross-term coefficient between the symmetric entries.`),
        },
        {
          text: copy(`${texInline("A=\\begin{bmatrix}3&-4&2\\\\0&5&0\\\\0&0&6\\end{bmatrix}")}：交叉项全部放在上三角。`, `${texInline("A=\\begin{bmatrix}3&-4&2\\\\0&5&0\\\\0&0&6\\end{bmatrix}")}. Put all the cross-term coefficients above the diagonal.`),
        },
        {
          text: copy(`${texInline("A=\\begin{bmatrix}3&-4&2\\\\-4&5&0\\\\2&0&6\\end{bmatrix}")}：交叉项系数不除以 2，直接放入两边。`, `${texInline("A=\\begin{bmatrix}3&-4&2\\\\-4&5&0\\\\2&0&6\\end{bmatrix}")}. Copy each cross-term coefficient into both symmetric entries without halving it.`),
        },
        { text: copy("同一个二次型可以对应多个不同的实对称矩阵，任选一个即可。", "Several different real symmetric matrices can represent the same quadratic form, so any one will do.") },
      ],
      steps: [
        copy(`平方项系数直接进入对角：${texInline("a_{11}=3")}，${texInline("a_{22}=5")}，${texInline("a_{33}=6")}。`, `Read the diagonal entries directly from the square terms: ${texInline("a_{11}=3")}, ${texInline("a_{22}=5")}, and ${texInline("a_{33}=6")}.`),
        copy(`交叉项 ${texInline("-4x_1x_2")} 对应 ${texInline("2a_{12}")}，故 ${texInline("a_{12}=a_{21}=-2")}。`, `The cross term ${texInline("-4x_1x_2")} has coefficient ${texInline("2a_{12}")}, so ${texInline("a_{12}=a_{21}=-2")}.`),
        copy(`交叉项 ${texInline("2x_1x_3")} 对应 ${texInline("2a_{13}")}，故 ${texInline("a_{13}=a_{31}=1")}。`, `The cross term ${texInline("2x_1x_3")} has coefficient ${texInline("2a_{13}")}, so ${texInline("a_{13}=a_{31}=1")}.`),
        copy(`没有 ${texInline("x_2x_3")} 项，故 ${texInline("a_{23}=a_{32}=0")}。`, `There is no ${texInline("x_2x_3")} term, so ${texInline("a_{23}=a_{32}=0")}.`),
        copy(`矩阵对称；用 ${texInline("x^TAx")} 展开可还原原多项式。`, `The matrix is symmetric. Expanding ${texInline("x^TAx")} recovers the original polynomial.`),
      ],
    },
    quiz: [
      {
        question: copy("二次型为什么要求对应矩阵取实对称矩阵？", "Why choose a real symmetric matrix to represent a quadratic form?"),
        answer: copy(`因为任意矩阵的斜对称部分对 ${texInline("x^TBx")} 无贡献；取对称矩阵可唯一记录二次型。`, `The skew-symmetric part of a matrix contributes nothing to ${texInline("x^TBx")}. Choosing the symmetric representative gives a unique matrix.`),
      },
      {
        question: copy(`多项式中 ${texInline("6x_1x_2")} 在对称矩阵的 ${texInline("a_{12}")}、${texInline("a_{21}")} 处应填多少？`, `What entries ${texInline("a_{12}")} and ${texInline("a_{21}")} give the term ${texInline("6x_1x_2")}?`),
        answer: copy("各填 3，因为展开时两个位置各贡献一次。", "Both are 3, because each entry contributes once when the product is expanded."),
      },
      {
        question: copy(`变量替换 ${texInline("x=Cy")} 后，新矩阵是什么？`, `What is the new matrix after the substitution ${texInline("x=Cy")}?`),
        answer: copy(`由 ${texInline("(Cy)^TA(Cy)=y^T(C^TAC)y")} 可得新矩阵 ${texInline("C^TAC")}。`, `The identity ${texInline("(Cy)^TA(Cy)=y^T(C^TAC)y")} gives the new matrix ${texInline("C^TAC")}.`),
      },
      {
        question: copy(`当 ${texInline("\\det C=0")} 时，等式 ${texInline("B=C^TAC")} 能否证明 ${texInline("A")} 与 ${texInline("B")} 合同？`, `If ${texInline("\\det C=0")}, does the identity ${texInline("B=C^TAC")} establish that ${texInline("A")} and ${texInline("B")} are congruent?`),
        answer: copy(`不能。该替换不可逆；要证明合同，须另找可逆的替换矩阵，或用合同的判别条件。`, "No. The substitution is singular. To establish congruence, find an invertible substitution or apply a criterion for congruence."),
      },
    ],
    summary: [
      copy(`二次型是二次齐次多项式，可用唯一的实对称矩阵写成 ${texInline("x^TAx")}。`, `A quadratic form is a homogeneous quadratic polynomial. It has a unique real symmetric matrix representation ${texInline("x^TAx")}.`),
      copy("交叉项系数平分到两个对称位置；斜对称部分对二次型无贡献。", "Split each cross-term coefficient equally between the corresponding symmetric entries. The skew-symmetric part contributes zero."),
      copy(`非退化替换 ${texInline("x=Cy")} 把矩阵变为 ${texInline("C^TAC")}，这称为合同。`, `An invertible substitution ${texInline("x=Cy")} gives the congruent matrix ${texInline("C^TAC")}.`),
      copy("合同保持对称性与秩。", "Congruence preserves symmetry and rank."),
    ],
    exercises: [
      copy(`任取一个非对称矩阵 ${texInline("B")}，计算其对称部分 ${texInline("S")}，并随机取几个 ${texInline("x")} 验证 ${texInline("x^TBx=x^TSx")}。`, `Choose any nonsymmetric matrix ${texInline("B")} and compute its symmetric part ${texInline("S")}. Test ${texInline("x^TBx=x^TSx")} on several vectors ${texInline("x")}.`),
      copy(`给定可逆 ${texInline("C")} 与对称 ${texInline("A")}，手算 ${texInline("B=C^TAC")}，并检查 ${texInline("B")} 仍对称。`, `Given an invertible ${texInline("C")} and a symmetric ${texInline("A")}, compute ${texInline("B=C^TAC")} and verify that ${texInline("B")} is symmetric.`),
    ],
  });
})();
