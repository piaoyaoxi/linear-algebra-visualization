const ch2s4 = (zh, en) => window.LAI18n?.english ? en : zh;

defineChapter2Section("determinant-properties", {
  englishExtras: { ponders: [{
 q: `If ${texInline(String.raw`\det A=0`)}, must ${texInline("A")} have a zero row?`,
 a: "No. The determinant also vanishes when two rows agree, when one row is a scalar multiple of another, or when one row is a linear combination of the others.",
}] },
  number: "§4",
  textbookSection: ch2s4("n 阶行列式的性质", "Properties of Determinants of Order n"),
  title: ch2s4("n 阶行列式的性质", "Properties of Determinants of Order n"),
  navTitle: ch2s4("行列式性质", "Determinant Properties"),
  question: ch2s4(`交换、倍乘与倍加为什么分别让行列式乘以 −1、乘以 ${texInline("\\lambda")}、保持不变？`, `Why does a swap negate the determinant, scaling one row by ${texInline("\\lambda")} multiply it by that same factor, and row replacement leave it unchanged?`),
  goal: ch2s4("以分别线性与交替性为主轴，理解三类初等行列变换对行列式的影响，并分清基本性质、派生结论和计算技巧之间的依赖关系。", "Use multilinearity and alternation to explain how the three elementary row and column operations affect a determinant. Trace how computational rules follow from the defining properties."),
  tags: [ch2s4("分别线性", "Multilinearity"), ch2s4("交替性", "Alternation"), ch2s4("初等变换", "Elementary operations")],
  prerequisites: [
    ch2s4("理解 n 阶行列式是带符号的排列求和。", "Understand the determinant of order n as a signed sum over permutations."),
    ch2s4("能区分对某一行或列线性与对整个矩阵线性。", "Distinguish linearity in one row or column from linearity in the entire matrix."),
  ],
  objectives: [
    ch2s4("用分别线性与交替性推出相同行为零和倍加不变。", "Use multilinearity and alternation to show why equal rows give zero and why row replacement preserves the determinant."),
    ch2s4("准确追踪交换、倍乘、倍加对行列式的倍率。", "Track the factor by which each swap, scaling, and replacement changes the determinant."),
    ch2s4("由 det(Aᵀ)=det(A) 在行性质与列性质之间切换。", "Use det(Aᵀ) = det(A) to transfer properties between rows and columns."),
    ch2s4("解释 det(λA)=λⁿdet(A) 中为什么出现 n 次 λ。", "Explain why det(λA) = λⁿ det(A) contains n factors of λ."),
  ],
  checkpoints: [
    { label: ch2s4("抓住母性质", "Start with the basic properties"), text: ch2s4("先理解分别线性和交换变号，不把所有结论当作互不相关的口诀。", "Understand linearity in each row and the sign change under a swap before learning the computational rules.") },
    { label: ch2s4("推出三类操作", "Derive the three rules"), text: ch2s4("交换对应 −1，单行倍乘对应 λ，倍加对应 1。", "A swap contributes a factor of −1, scaling one row by λ gives λ, and row replacement gives 1.") },
    { label: ch2s4("建立依赖图", "Connect the consequences"), text: ch2s4("相同行为零、比例行为零、三角公式和整体数乘都能回到母性质。", "The basic properties also explain the zero determinant for equal or proportional rows, the triangular formula, and the effect of scaling the whole matrix.") },
  ],
  intro:
    ch2s4("行列式对每一行或每一列分别线性，并在交换两行或两列时变号。这两条结构性质能够推出计算中最常用的规则。", "The determinant is linear in each row or column separately. It changes sign when two rows or two columns are interchanged. These structural properties lead to the most useful computational rules."),
  concepts: [
    { label: ch2s4("分别线性", "Multilinearity"), text: ch2s4("固定其余行后，行列式关于某一行满足加法与数乘的线性规律。", "With every other row fixed, the determinant is additive and homogeneous in the selected row.") },
    { label: ch2s4("交替性", "Alternation"), text: ch2s4("交换两行或两列，行列式乘以 −1。", "Swapping two rows or two columns multiplies the determinant by −1. The determinant also vanishes when two rows or two columns coincide.") },
    { label: ch2s4("相同行", "Equal rows"), text: ch2s4("两行相同，则交换后矩阵不变但行列式应变号，因此行列式为 0。", "If two rows are equal, the swap leaves the matrix unchanged but negates its determinant. Over the reals this forces the determinant to be zero. The Leibniz terms paired by this swap also cancel directly.") },
    { label: ch2s4("比例行", "Proportional rows"), text: ch2s4("两行成比例时，可先提出比例因子，再化为相同行，因此行列式为 0。", "If one row is a scalar multiple of another, factor out that scalar. The remaining determinant has two equal rows, so it is zero.") },
    { label: ch2s4("倍加不变", "Replacement preserves the determinant"), text: ch2s4("一行加上另一行的倍数，新增项含两行相同而为 0。", "Add a multiple of one row to a different row. Linearity gives an extra determinant with two equal rows, which vanishes.") },
    { label: ch2s4("转置", "Transpose"), text: ch2s4(`${texInline("\\det(A^T)=\\det(A)")}，所以行性质与列性质完全平行。`, `${texInline("\\det(A^T)=\\det(A)")}, so every row rule has a matching column rule.`) },
    { label: ch2s4("三角矩阵", "Triangular matrices"), text: ch2s4("上三角或下三角行列式等于主对角线元素乘积。", "For an upper or lower triangular matrix, the determinant is the product of the main diagonal entries.") },
    { label: ch2s4("整体数乘", "Scaling the entire matrix"), text: ch2s4(`${texInline("\\det(\\lambda A)=\\lambda^n\\det(A)")}，因为 n 行各自提出一个 λ。`, `${texInline("\\det(\\lambda A)=\\lambda^n\\det(A)")} because each of the n rows contributes one factor of λ.`) },
  ],
  textbook: {
    reference: ch2s4("北大版《高等代数》第二章 §4", "Advanced Algebra (Peking University edition), Chapter 2 §4"),
    page: "",
    items: [ch2s4("基本性质", "Basic properties"), ch2s4("派生结论", "Consequences"), ch2s4("初等行列变换", "Elementary row and column operations"), ch2s4("转置、三角与整体数乘", "Transpose, triangular matrices, and scaling")],
  },
  interactive: {
    type: "slot",
    title: ch2s4("实验：列操作观测台", "Lab: Compare column operations"),
    description: ch2s4("直接操作平行四边形的两条生成边，观察交换、倍乘与倍加对应的几何变化；行操作由转置性质得到同样规则。", "Change the spanning vectors of a parallelogram to see the geometry of a swap, scaling, and replacement. Transposition gives the same rules for row operations."),
    task: ch2s4("依次执行一次交换、一次倍乘和一次倍加，用账本预测每一步的行列式。", "Swap, scale, and replace a column in that order. Use the operation log to predict the determinant after each step."),
    prompts: [
      ch2s4("交换两列前先猜一猜符号，再观察定向翻转。", "Predict the sign before swapping the columns, then watch the orientation reverse."),
      ch2s4("把第一列乘 1.5，确认面积倍率同步乘 1.5。", "Double the first column and verify that the area doubles."),
      ch2s4("把第二列加上第一列，观察形状剪切而面积不变。", "Add the first column to the second. Watch the shape shear while its area stays the same."),
      ch2s4("撤销操作并尝试另一条序列，核对累计倍率与当前 det。", "Undo an operation and try another sequence. Check the cumulative factor against the current determinant."),
    ],
  },
  example: {
    title: ch2s4("例题：连续操作必须逐步记账", "Worked example: Track a sequence of row operations"),
    question: ch2s4(`已知 ${texInline("\\det(A)=-2")}。先交换第 1、2 行，再把新的第 1 行乘 5，最后把第 3 行加上第 1 行的 4 倍。所得行列式是多少？`, `Suppose ${texInline("\\det(A)=-2")}. Swap rows 1 and 2, multiply the new row 1 by 5, then add four times row 1 to row 3. What is the resulting determinant?`),
    choices: [
      { correct: true, text: ch2s4("先乘 −1 得 2，再乘 5 得 10；最后的倍加不改变行列式，所以结果为 10。", "Multiply by −1 to get 2, then by 5 to get 10. The final row replacement leaves the determinant at 10.") },
      { text: ch2s4("只需乘 5，结果为 −10。", "Only the factor of 5 matters, so the result is −10.") },
      { text: ch2s4("三次行变换都会保持行列式，因此仍为 −2。", "All three operations preserve the determinant, so it is still −2.") },
      { text: ch2s4("做过三次操作后必为 0。", "The determinant must be zero after all three operations.") },
    ],
    steps: [
      ch2s4("交换两行使行列式乘以 −1：−2 变为 2。", "Swapping two rows multiplies the determinant by −1: −2 becomes 2."),
      ch2s4("把一行乘 5，使行列式再乘 5：2 变为 10。", "Multiplying a row by 5 gives the determinant another factor of 5: 2 becomes 10."),
      ch2s4("把一行加上另一行的倍数属于倍加，行列式保持 10。", "The last operation adds a multiple of another row. Row replacement preserves the determinant, so it stays at 10."),
      ch2s4(`累计倍率为 ${texInline("(-1)\\cdot5\\cdot1=-5")}，与原值 −2 相乘得到 10。`, `The cumulative factor is ${texInline("(-1)\\cdot5\\cdot1=-5")}; applying it to −2 gives 10.`),
    ],
  },
  quiz: [
    { question: ch2s4(`${texInline("\\det(A+B)=\\det(A)+\\det(B)")} 一般成立吗？`, `Does ${texInline("\\det(A+B)=\\det(A)+\\det(B)")} hold in general?`), answer: ch2s4("不成立。分别线性针对单独一行或一列，而不是整个矩阵。", "No. Linearity holds in a single row or column, with the others fixed.") },
    { question: ch2s4("两行相同时为什么行列式为零？", "Why do two equal rows give a zero determinant?"), answer: ch2s4(`交换这两行后矩阵不变，但交替性要求行列式变号，因此 ${texInline("D=-D")}，只能有 ${texInline("D=0")}。`, `Swapping equal rows leaves the matrix unchanged but negates its determinant: ${texInline("D=-D")}. Over the reals, this forces ${texInline("D=0")}.`) },
    { question: ch2s4(`${texInline("\\det(\\lambda A)")} 在 ${texInline("n")} 阶时等于什么？`, `What is ${texInline("\\det(\\lambda A)")} for a square matrix of order ${texInline("n")}?`), answer: ch2s4(`${texInline("\\lambda^n\\det(A)")}。`, `${texInline("\\lambda^n\\det(A)")}.`) },
    { question: ch2s4("列倍加规则能否直接用于行？", "Does the column replacement rule also hold for rows?"), answer: ch2s4(`可以。由 ${texInline("\\det(A^T)=\\det(A)")}，行与列的规则完全对应。`, `Yes. Since ${texInline("\\det(A^T)=\\det(A)")}, the row and column rules correspond exactly.`) },
  ],
  summary: [
    ch2s4("分别线性与交替性是行列式的两条基本性质。", "Multilinearity and alternation are two basic properties of the determinant."),
    ch2s4(`交换、倍乘、倍加对应倍率 −1、${texInline("\\lambda")}、1。`, `The factors for a swap, a scaling, and a replacement are −1, ${texInline("\\lambda")}, and 1, respectively.`),
    ch2s4("相同行为零、比例行为零和倍加不变都是派生结论。", "Equal or proportional rows give zero, and row replacement preserves the determinant."),
    ch2s4("转置把所有行性质转换为列性质。", "Transposition transfers the row rules to columns."),
  ],
  bridge: ch2s4("下一节把这些性质组织成计算路线：先看结构，再造零，最后化成三角形，或沿零多的行（列）展开。", "Next we turn these properties into a calculation strategy: look for structure, create zeros, then reduce to triangular form or expand along a row or column with many zeros."),
  exercises: [
    ch2s4("由交换变号证明两行相同的行列式为零。", "Over the reals, use the sign change under a swap to prove that two equal rows give a zero determinant."),
    ch2s4("由分别线性与相同行为零证明倍加不变。", "Use multilinearity and vanishing for equal rows to prove that row replacement preserves the determinant."),
  ],
});