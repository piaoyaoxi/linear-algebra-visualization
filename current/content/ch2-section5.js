const ch2s5 = (zh, en) => window.LAI18n?.english ? en : zh;

defineChapter2Section("determinant-computation", {
  englishExtras: { ponders: [{ q: `By what factor does reversing the order of the rows change a determinant of order ${texInline("n")}?`, a: `The factor is ${texInline("(-1)^{n(n-1)/2}")}: the reverse permutation has ${texInline("n(n-1)/2")} inversions.` }] },
  number: "§5",
  textbookSection: ch2s5("行列式的计算", "Computing Determinants"),
  title: ch2s5("行列式的计算", "Computing Determinants"),
  navTitle: ch2s5("行列式计算", "Determinant Computation"),
  question: ch2s5(`面对高阶行列式，怎样识别结构、制造零并正确记账，使计算从 ${texInline("n!")} 项缩短为少量步骤？`, `How can you use the structure of a large matrix, create zeros, and track determinant factors to avoid computing all ${texInline("n!")} terms?`),
  goal: ch2s5("掌握先读结构、再选择终点的计算流程；用造零、三角化、因子提取和零多方向展开缩短计算，并用倍率账本保证每一步可追溯。", "Learn to inspect the matrix and choose a target form. Use row replacement, triangular reduction, common factors, or expansion along a sparse row or column. Record the factors so every step can be checked."),
  tags: [ch2s5("结构识别", "Inspect the structure"), ch2s5("造零", "Create zeros"), ch2s5("倍率账本", "Factor log")],
  prerequisites: [
    ch2s5("熟悉交换、倍乘、倍加对行列式的影响。", "Know how swaps, scaling, and replacement affect the determinant."),
    ch2s5("知道三角行列式等于主对角线乘积，并理解按零多行列展开的基本想法。", "Know why a triangular determinant is the product of its main diagonal entries, and how zeros simplify cofactor expansion."),
  ],
  objectives: [
    ch2s5("在计算前识别零、公共因子、比例关系、三角结构与块结构。", "Recognize zeros, common factors, proportional rows or columns, triangular form, and block structure before computing."),
    ch2s5("根据目标选择三角化或按行列展开，而不是机械消元。", "Choose between triangular reduction and cofactor expansion based on the matrix."),
    ch2s5("维护当前行列式与原行列式之间的倍率关系。", "Track the factor relating the current determinant to the original one."),
    ch2s5("用另一条路线或结构判断检查答案。", "Check your result using another method or a structural observation."),
  ],
  checkpoints: [
    { label: ch2s5("先读结构", "Inspect the matrix"), text: ch2s5("不要立刻展开；先寻找已经存在的零、因子、相似行列和三角趋势。", "Before expanding, look for zeros, factors, rows or columns that differ in only a few entries, and nearly triangular form.") },
    { label: ch2s5("选择终点", "Choose a target form"), text: ch2s5("能够快速三角化就读对角线；某行或列零很多时就准备展开。", "If triangular reduction is quick, use the diagonal. If a row or column has many zeros, prepare to expand along it.") },
    { label: ch2s5("每步记账", "Record each factor"), text: ch2s5("交换记 −1，倍乘记 λ，倍加记 1；终点值要按账本还原为原值。", "A swap contributes −1, scaling by λ contributes λ, and replacement contributes 1. Use the cumulative factor to recover the original determinant at the end.") },
  ],
  intro:
    ch2s5(`按定义直接展开需要处理 ${texInline("n!")} 个乘积项。手算的核心是先读结构，再选择操作：提取公共因子、用倍加制造零、必要时交换并记号，最终化为三角形或零很多的展开形式。好的路线不只是算对，还应当让每一步的目的清楚。`, `The definition gives ${texInline("n!")} product terms. When calculating by hand, inspect the matrix first: extract common factors, create zeros by replacement, and record the sign of any swap. Aim for triangular form or for an easy expansion along a row or column with many zeros. Choose each operation with that goal in mind.`),
  concepts: [
    { label: ch2s5("结构扫描", "Look for structure"), text: ch2s5("优先寻找零、公共因子、成比例或接近相同的行列，以及三角或块结构。", "Look for zeros, common factors, proportional or nearly equal rows or columns, and triangular or block structure.") },
    { label: ch2s5("造零", "Create zeros"), text: ch2s5("行倍加不改变行列式，最适合消去元素并制造展开入口。", "Row replacement leaves the determinant unchanged. Use it to eliminate entries and simplify an expansion.") },
    { label: ch2s5("倍率账本", "Factor log"), text: ch2s5("交换记 −1，倍乘记 λ，倍加记 1；当前值等于原值乘累计倍率。", "A swap contributes −1, scaling by λ contributes λ, and replacement contributes 1. The current determinant is the original determinant times the cumulative factor.") },
    { label: ch2s5("三角化", "Triangular reduction"), text: ch2s5("化为上、下三角后读取主对角线乘积，再按账本恢复原值。", "Reduce to upper or lower triangular form, multiply the diagonal entries, and use the cumulative factor to recover the original determinant.") },
    { label: ch2s5("展开选择", "Choose where to expand"), text: ch2s5("若某行或列零很多，按该方向展开可能比完整消元更短。", "If a row or column has many zeros, expanding along it can be shorter than full elimination.") },
    { label: ch2s5("路线比较", "Compare methods"), text: ch2s5("计算成本取决于非零项数量、分数复杂度和记账负担，不只取决于步骤数。", "Weigh the number of nonzero terms, the complexity of the fractions, and the factors to track, not just the number of steps.") },
    { label: ch2s5("验证", "Check the result"), text: ch2s5("用另一条路线、数值计算或结构判断核对结果。", "Verify the result with a different route, a numerical computation, or an observation about the matrix structure.") },
  ],
  textbook: {
    reference: ch2s5("北大版《高等代数》第二章 §5", "Advanced Algebra (Peking University edition), Chapter 2 §5"),
    page: "",
    items: [ch2s5("计算策略", "Computation strategies"), ch2s5("行列变换", "Row and column operations"), ch2s5("三角化", "Triangular reduction"), ch2s5("特殊结构与路线比较", "Special structures and ways to compare methods")],
  },
  interactive: {
    type: "slot",
    title: ch2s5("实验：行列式策略台", "Lab: A strategy for computing determinants"),
    description: ch2s5("执行行变换、撤销并查看累计倍率；界面实时判断是否已形成三角结构。", "Perform row operations, undo steps, and track the cumulative factor. The lab tells you when the matrix is upper triangular."),
    task: ch2s5("只用两次倍加把示例矩阵化为上三角，并用对角线乘积求出原行列式。", "Use just two row replacements to make the example upper triangular. Then find the original determinant from the diagonal product."),
    prompts: [
      ch2s5("先估计直接展开的项数，再观察矩阵已有的两个零。", "Estimate the number of terms in a full expansion. Then note the two zero entries already in the matrix."),
      ch2s5("用 R₂ 消去第一列，再用 R₃ 消去第二列。", "Use row 1 to eliminate the entry in row 2, column 1. Then use the new row 2 to eliminate the entry in row 3, column 2."),
      ch2s5("确认两次倍加的累计倍率始终为 1。", "Check that the cumulative factor stays at 1 after both replacements."),
      ch2s5("尝试一次交换或倍乘后撤销，检查账本是否完整恢复。", "Try a swap or scaling, then undo it and check that the operation log is restored."),
      ch2s5("思考：若第二步出现复杂分数，是否存在更合适的交换或展开路线。", "If the second step introduces unwieldy fractions, would a swap or a cofactor expansion give an easier route?"),
    ],
  },
  example: {
    title: ch2s5("例题：用倍加化为上三角", "Worked example: Use row replacement to reach upper triangular form"),
    question: ch2s5(`计算 ${texInline("\\det\\begin{bmatrix}2&1&0\\\\1&3&1\\\\0&2&1\\end{bmatrix}")}。要求用行倍加化为上三角，并说明每一步对行列式的影响。`, `Compute ${texInline("\\det\\begin{bmatrix}2&1&0\\\\1&3&1\\\\0&2&1\\end{bmatrix}")}. Use row replacements to make the matrix upper triangular and explain the effect of each step on the determinant.`),
    choices: [
      { correct: true, text: ch2s5(`结果为 ${texInline("1")}；两次倍加均不改变行列式，三角矩阵对角线乘积为 ${texInline("2\\cdot\\frac52\\cdot\\frac15=1")}。`, `The determinant is ${texInline("1")}. Neither replacement changes it, and the diagonal product of the triangular matrix is ${texInline("2\\cdot\\frac52\\cdot\\frac15=1")}.`) },
      { text: ch2s5("结果为 6，直接把原矩阵主对角线相乘。", "The answer is 6: multiply the diagonal entries of the original matrix.") },
      { text: ch2s5("结果为 0，因为矩阵中已经出现两个零。", "The answer is zero because the original matrix already has two zeros.") },
      { text: ch2s5("结果为 −1，因为消元必然包含一次交换。", "The answer is −1 because elimination always requires a row swap.") },
    ],
    steps: [
      ch2s5(`做 ${texInline("R_2\\leftarrow R_2-\\frac12R_1")}，行列式不变，第二行变为 ${texInline("(0,\\frac52,1)")}。`, `Apply ${texInline("R_2\\leftarrow R_2-\\frac12R_1")}. The determinant is unchanged, and row 2 becomes ${texInline("(0,\\frac52,1)")}.`),
      ch2s5(`再做 ${texInline("R_3\\leftarrow R_3-\\frac45R_2")}，行列式仍不变，第三行变为 ${texInline("(0,0,\\frac15)")}。`, `Apply ${texInline("R_3\\leftarrow R_3-\\frac45R_2")}. The determinant is still unchanged, and row 3 becomes ${texInline("(0,0,\\frac15)")}.`),
      ch2s5("所得矩阵为上三角，行列式等于对角线乘积。", "The resulting matrix is upper triangular, so its determinant is the product of its diagonal entries."),
      ch2s5(`因此原行列式为 ${texInline("2\\cdot\\frac52\\cdot\\frac15=1")}。`, `The original determinant is therefore ${texInline("2\\cdot\\frac52\\cdot\\frac15=1")}.`),
      ch2s5("两步的累计倍率为 1，所以无需额外恢复。", "The cumulative factor is 1, so no correction is needed."),
    ],
  },
  quiz: [
    { question: ch2s5("何时可以直接把主对角线相乘？", "When does multiplying the main diagonal entries give the determinant directly?"), answer: ch2s5("矩阵已经是上三角或下三角时。", "When the matrix is upper or lower triangular.") },
    { question: ch2s5("交换两行后忘记变号会造成什么错误？", "What goes wrong if you forget to change the sign after a row swap?"), answer: ch2s5("最终答案相差一个负号。", "Your final determinant is the negative of the correct value.") },
    { question: ch2s5("某一列只有一个非零元素时，哪条策略常常最短？", "Which method is often shortest when a column contains just one nonzero entry?"), answer: ch2s5("沿该列展开。", "Expand along that column.") },
    { question: ch2s5("当前行列式为 12，累计倍率为 −3，原行列式是多少？", "The current determinant is 12 and the cumulative factor is −3. What was the original determinant?"), answer: ch2s5("−4，因为当前值=原值×(−3)。", "−4, because the current determinant is the original determinant times −3.") },
  ],
  summary: [
    ch2s5("计算的关键是结构选择、合法操作和倍率账本。", "Choose a strategy based on the matrix, use valid operations, and record their factors."),
    ch2s5("造零与三角化构成最稳定的手算路线。", "Creating zeros and reducing to triangular form is a reliable method for hand calculations."),
    ch2s5("零多时展开更短，分数复杂度和记账负担也应纳入路线选择。", "Expansion can be shorter when there are many zeros. Also weigh the fractions and the factors you need to track."),
    ch2s5("多条路线可以互相验证，但每条路线都必须保留完整倍率关系。", "Different methods can check one another, provided each accounts for all determinant factors."),
  ],
  bridge: ch2s5("造出零以后，沿零多的一行或一列展开最省事。下一节用余子式与代数余子式把这种展开写成公式。", "Once you have a row or column with many zeros, expansion along it can save work. The next section derives the formula using minors and cofactors."),
  exercises: [
    ch2s5("对同一 3 阶行列式分别用三角化和按零多列展开。", "Compute the same 3×3 determinant twice: first by triangular reduction, then by expanding along a column with many zeros."),
    ch2s5("设计一个包含交换、倍乘、倍加的操作序列，并完整记录倍率。", "Design a sequence with a swap, a scaling, and a replacement. Track all the determinant factors."),
  ],
});