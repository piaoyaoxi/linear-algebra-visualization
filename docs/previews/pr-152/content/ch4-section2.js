(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter4Section("matrix-operations", {
  englishExtras: { ponders: [{
    q: `Does ${texInline("AB=0")} imply that ${texInline("A=0")} or ${texInline("B=0")}?`,
    a: `No. For example, ${texInline(String.raw`\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\0&1\end{pmatrix}=0`)}, although neither factor is the zero matrix.`,
  }] },
    number: "§2",
    textbookSection: tr("矩阵的运算", "Matrix Operations"),
    title: tr("矩阵的运算", "Matrix Operations"),
    navTitle: tr("矩阵的运算", "Matrix Operations"),
    question: tr("矩阵为什么能相加、数乘和相乘？矩阵乘法怎样把两个连续过程合成一个过程？", "How do we add matrices, multiply them by scalars, and multiply them together? How does a product combine two transformations into one?"),
    goal: tr("掌握加法、数乘与转置；再从尺寸、行乘列、看列和过程复合四个入口理解矩阵乘法。", "Learn addition, scalar multiplication, and transposition. Read a matrix product in terms of its dimensions, row–column products, columns, and the composition it represents."),
    tags: ["加法与数乘", tr("转置", "Transpose"), "矩阵乘法", "过程复合"],
    intro: tr("加法与数乘是在相同位置上组合数字；转置改变行列的读取方向；矩阵乘法先检查尺寸，再把右边矩阵的输出交给左边矩阵。", "Addition and scalar multiplication work entry by entry. Transposition exchanges rows and columns. For a matrix product, first check the dimensions: the output of the matrix on the right becomes the input to the matrix on the left."),
    videoPlan: {
      title: tr("矩阵乘法为什么表示复合", "Why Matrix Multiplication Represents Composition"),
      duration: tr("约 2—3 分钟", "About 2–3 minutes"),
      scenes: [
        tr("从向量 x 出发，先经过 B，得到中间向量 Bx。", "Start with x and apply B, giving Bx."),
        tr("保持中间向量的颜色与位置连续，再让 A 作用到 Bx，得到 A(Bx)。", "Keep the intermediate vector’s color and position as A acts on Bx to give A(Bx)."),
        tr("把两次网格变化压缩成一次变化，记作 AB。", "Combine the two grid transformations into one, represented by AB."),
        tr("强调 ABx 从靠近 x 的 B 开始读取。", "Emphasize that in ABx, B acts first, because it is closest to x."),
        tr("切到列视角：AB 的每一列都是 A 作用于 B 的对应列。", "Switch to the column view: each column of AB is A applied to the corresponding column of B."),
        tr("切到行乘列：一个输出位置由 A 的一行与 B 的一列配对得到。", "Switch to the row–column view: one output entry combines a row of A and a column of B."),
        tr("让三种画面使用同一组矩阵和颜色，最后合并为同一个乘积。", "Use the same matrices and colors in all three views and connect them to the same product."),
      ],
      ttsDraft: tr("矩阵乘法记录两个过程的复合。ABx 先读右边的 B，再读左边的 A。复合、看列和行乘列是同一个乘积的三种观察方式。", "Matrix multiplication represents composition. In ABx, apply B first, then A. Composition, columns, and row–column products are three ways to read the same product."),
    },
    concepts: [
      { label: tr("同型相加", "Adding matrices of the same size"), text: (window.LAI18n?.english ? `If ${texInline("A,B")} are both ${texInline("m\\times n")} matrices, then ${texInline("(A+B)_{ij}=a_{ij}+b_{ij}")}.` : `若 ${texInline("A,B")} 都是 ${texInline("m\\times n")} 矩阵，则 ${texInline("(A+B)_{ij}=a_{ij}+b_{ij}")}。`) },
      { label: tr("数乘", "Scalar multiplication"), text: (window.LAI18n?.english ? `${texInline("(\\lambda A)_{ij}=\\lambda a_{ij}")}. The same scalar multiplies every entry.` : `${texInline("(\\lambda A)_{ij}=\\lambda a_{ij}")}；同一个数作用于所有位置。`) },
      { label: tr("转置", "Transpose"), text: (window.LAI18n?.english ? `${texInline("(A^T)_{ij}=a_{ji}")}. Row ${texInline("i")} becomes column ${texInline("i")}.` : `${texInline("(A^T)_{ij}=a_{ji}")}；第 ${texInline("i")} 行变成第 ${texInline("i")} 列。`) },
      { label: tr("转置倒序", "Transposing a product reverses the factors"), text: (window.LAI18n?.english ? `${texInline("(AB)^T=B^TA^T")}. Transposition reverses the order of the factors in a product.` : `${texInline("(AB)^T=B^TA^T")}；转置复合过程时，作用顺序随之反转。`) },
      { label: tr("乘法条件", "When a product is defined"), text: (window.LAI18n?.english ? `If ${texInline("A")} is ${texInline("m\\times n")} and ${texInline("B")} is ${texInline("n\\times p")}, then ${texInline("AB")} is ${texInline("m\\times p")}.` : `若 ${texInline("A")} 为 ${texInline("m\\times n")}，${texInline("B")} 为 ${texInline("n\\times p")}，则 ${texInline("AB")} 为 ${texInline("m\\times p")}。`) },
      { label: tr("行乘列", "Row times column"), text: (window.LAI18n?.english ? `${texInline("(AB)_{ij}=\\sum_{k=1}^{n}a_{ik}b_{kj}")}.` : `${texInline("(AB)_{ij}=\\sum_{k=1}^{n}a_{ik}b_{kj}")}。`) },
      { label: tr("复合顺序", "Order of composition"), text: (window.LAI18n?.english ? `${texInline("ABx=A(Bx)")}. The matrix closest to the input acts first.` : `${texInline("ABx=A(Bx)")}；靠近输入的矩阵先作用。`) },
      { label: tr("单位矩阵", "Identity matrix"), text: (window.LAI18n?.english ? `${texInline("EA=A")} and ${texInline("AE=A")}, using the identity matrix of the appropriate size on each side.` : `${texInline("EA=A")} 且 ${texInline("AE=A")}。`) },
      { label: tr("结合律", "Associativity"), text: (window.LAI18n?.english ? `${texInline("(AB)C=A(BC)")}. Changing the parentheses leaves the order of application unchanged.` : `${texInline("(AB)C=A(BC)")}；打包方式可以改变，实际作用顺序保持不变。`) },
      { label: tr("通常不交换", "Order matters in general"), text: (window.LAI18n?.english ? `${texInline("AB")} and ${texInline("BA")} may differ, though some matrices do commute.` : `${texInline("AB")} 与 ${texInline("BA")} 通常不同，但某些特殊矩阵仍然可以交换。`) },
    ],
    textbook: {
      reference: tr("北大版《高等代数》第四章", "Advanced Algebra, Peking University edition, Chapter 4"),
      page: "",
      items: [
        tr("矩阵的加法、数乘及其运算律", "Matrix addition, scalar multiplication, and their laws"),
        tr("矩阵的转置及转置公式", "The transpose and its identities"),
        tr("矩阵乘法的尺寸条件与行乘列公式", "Dimensions and the row–column formula for multiplication"),
        tr("单位矩阵、结合律和分配律", "Identity matrices, associativity, and distributivity"),
        tr("矩阵乘法通常不满足交换律", "Matrix multiplication is not generally commutative"),
      ],
    },
    interactive: {
      type: "multiply",
      title: tr("同一个乘积，两个视角", "One product, two viewpoints"),
      description: tr("同一组矩阵贯穿复合与顺序比较。", "Use the same matrices to explore composition and compare the two orders."),
      task: (window.LAI18n?.english ? `Play ${texInline("B\\to A")}, then select “Show ${texInline("AB")} directly” and compare the endpoints to verify ${texInline("ABx=A(Bx)")}. In “Reverse the order,” compare ${texInline("AB")} with ${texInline("BA")}.` : `播放 ${texInline("B\\to A")}，再与“直接看 ${texInline("AB")}”对照终点，确认 ${texInline("ABx=A(Bx)")}；在“交换顺序”中比较 ${texInline("AB")} 与 ${texInline("BA")}。`),
      prompts: [],
    },
    example: {
      title: tr("例题：为什么 AB 和 BA 通常不同", "Example: Why AB and BA can differ"),
      question: (window.LAI18n?.english ? `Let ${texInline("A=\\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}")} and ${texInline("B=\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}")}. Compute ${texInline("AB")} and ${texInline("BA")}. Explain why the upper-right entries differ by considering the shear and the stretch in each order.` : `令 ${texInline("A=\\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}")}，${texInline("B=\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}")}。计算 ${texInline("AB")} 与 ${texInline("BA")}；再用“先剪切还是先拉伸”解释右上角元素为何不同。`),
      choices: [
        { correct: true, text: (window.LAI18n?.english ? `${texInline("AB=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")} and ${texInline("BA=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}. Applying the shear first means the stretch also scales the horizontal displacement caused by the shear.` : `${texInline("AB=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")}，${texInline("BA=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}；先剪切再拉伸会把剪切产生的水平偏移一起放大。`) },
        { text: (window.LAI18n?.english ? `${texInline("AB=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")} and ${texInline("BA=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")}. The matrices act from left to right.` : `${texInline("AB=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}，${texInline("BA=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")}；矩阵按从左到右的顺序作用。`) },
        { text: (window.LAI18n?.english ? `${texInline("AB=BA=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")}. The order of the shear and stretch does not affect the result.` : `${texInline("AB=BA=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")}；拉伸与剪切的顺序不影响结果。`) },
        { text: (window.LAI18n?.english ? `${texInline("AB")} is the entrywise product, so ${texInline("AB=\\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}")}.` : `${texInline("AB")} 是对应位置相乘，所以 ${texInline("AB=\\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}")}。`) },
      ],
      steps: [
        (window.LAI18n?.english ? `First check dimensions. Both ${texInline("A")} and ${texInline("B")} are ${texInline("2\\times2")}, so both products are defined.` : `先检查尺寸：${texInline("A")} 与 ${texInline("B")} 都是 ${texInline("2\\times2")} 矩阵，所以两个方向的乘积都有定义。`),
        (window.LAI18n?.english ? `Compute ${texInline("AB")}: ${texInline("\\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")}. Apply the shear ${texInline("B")} first, then the horizontal stretch ${texInline("A")}.` : `计算 ${texInline("AB")}：${texInline("\\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}=\\begin{bmatrix}2&2\\\\0&1\\end{bmatrix}")}。它表示先做 ${texInline("B")} 的剪切，再做 ${texInline("A")} 的横向拉伸。`),
        (window.LAI18n?.english ? `Compute ${texInline("BA")}: ${texInline("\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}\\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}. Apply the horizontal stretch first, then the shear.` : `计算 ${texInline("BA")}：${texInline("\\begin{bmatrix}1&1\\\\0&1\\end{bmatrix}\\begin{bmatrix}2&0\\\\0&1\\end{bmatrix}=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}。它表示先横向拉伸，再剪切。`),
        (window.LAI18n?.english ? `The intermediate figures differ, giving upper-right entries of ${texInline("2")} and ${texInline("1")}, respectively.` : `两种顺序面对的中间图形不同，因此右上角分别得到 ${texInline("2")} 与 ${texInline("1")}。`),
        tr("结论：矩阵乘法记录过程复合，先后顺序会改变最终结果。", "A matrix product represents composition. The order of the transformations can change the result."),
      ],
    },
    quiz: [
      { question: (window.LAI18n?.english ? `If ${texInline("A")} is ${texInline("2\\times3")} and ${texInline("B")} is ${texInline("3\\times4")}, what are the dimensions of ${texInline("AB")}?` : `若 ${texInline("A")} 是 ${texInline("2\\times3")} 矩阵，${texInline("B")} 是 ${texInline("3\\times4")} 矩阵，${texInline("AB")} 的阶是什么？`), answer: (window.LAI18n?.english ? `${texInline("AB")} is ${texInline("2\\times4")}. The inner dimensions match at 3, and the outer dimensions, 2 and 4, give the result.` : `${texInline("AB")} 是 ${texInline("2\\times4")} 矩阵：中间的 3 匹配，结果保留外侧的 2 与 4。`) },
      { question: (window.LAI18n?.english ? `In ${texInline("ABx")}, which matrix acts first?` : `在 ${texInline("ABx")} 中，哪一个矩阵先作用？`), answer: (window.LAI18n?.english ? `${texInline("B")} acts first, giving ${texInline("Bx")}; then ${texInline("A")} acts on that intermediate result.` : `${texInline("B")} 先作用，先得到 ${texInline("Bx")}；随后 ${texInline("A")} 作用于这个中间结果。`) },
      { question: (window.LAI18n?.english ? `Why is column ${texInline("j")} of ${texInline("AB")} equal to ${texInline("A")} times column ${texInline("j")} of ${texInline("B")}?` : `${texInline("AB")} 的第 ${texInline("j")} 列为什么等于 ${texInline("A")} 乘 ${texInline("B")} 的第 ${texInline("j")} 列？`), answer: (window.LAI18n?.english ? `${texInline("ABe_j=A(Be_j)")}, and ${texInline("Be_j")} is exactly column ${texInline("j")} of ${texInline("B")}.` : `${texInline("ABe_j=A(Be_j)")}；而 ${texInline("Be_j")} 正是 ${texInline("B")} 的第 ${texInline("j")} 列。`) },
      { question: (window.LAI18n?.english ? `Does associativity of matrix multiplication imply commutativity?` : `矩阵乘法满足结合律，是否意味着它也满足交换律？`), answer: (window.LAI18n?.english ? `No. ${texInline("(AB)C=A(BC)")} only regroups the factors. ${texInline("AB=BA")} interchanges them and does not hold in general.` : `不意味着。${texInline("(AB)C=A(BC)")} 只改变括号；${texInline("AB=BA")} 则交换了过程顺序，通常不成立。`) },
    ],
    summary: [
      tr("同型矩阵才能逐项相加；数乘作用于每一个位置；转置交换行与列。", "Add matrices of the same size entry by entry. Scalar multiplication rescales each entry, and transposition exchanges rows and columns."),
      tr("矩阵乘法先检查内部尺寸，结果形状由外侧尺寸决定。", "The inner dimensions must match; the outer dimensions give the size of the product."),
      tr("复合、看列和行乘列是同一个乘积的三种主视角。", "Read a product as a composition, a list of transformed columns, or a set of row–column products."),
      tr("单位矩阵保持对象不变；结合律改变打包方式；交换顺序通常会改变结果。", "The identity leaves an object unchanged. Associativity lets us regroup factors, while swapping their order can change the result."),
    ],
    exercises: [
      (window.LAI18n?.english ? `Let ${texInline("A")} be ${texInline("3\\times2")} and ${texInline("B")} be ${texInline("2\\times5")}. Give the dimensions of ${texInline("AB")} and decide whether ${texInline("BA")} is defined.` : `设 ${texInline("A")} 为 ${texInline("3\\times2")} 矩阵，${texInline("B")} 为 ${texInline("2\\times5")} 矩阵。写出 ${texInline("AB")} 的阶，并判断 ${texInline("BA")} 是否有定义。`),
      (window.LAI18n?.english ? `Let ${texInline("C=\\begin{bmatrix}0&1\\\\1&0\\end{bmatrix}")}. For a matrix A with compatible dimensions, explain why ${texInline("AC")} swaps its columns and ${texInline("CA")} swaps its rows.` : `取 ${texInline("C=\\begin{bmatrix}0&1\\\\1&0\\end{bmatrix}")}。分别观察 ${texInline("AC")} 与 ${texInline("CA")} 为什么对应交换列与交换行。`),
    ],
  });
})();
