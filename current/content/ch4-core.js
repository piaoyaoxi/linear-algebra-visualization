(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  // §3 and §4 have their own files (ch4-section3.js, ch4-section4.js).
  defineChapter4Section("elementary-matrices", {
    englishExtras: { ponders: [{ q: `What is the inverse of the row-swap matrix ${texInline("P(i,j)")}?`, a: `It is its own inverse. Swapping the same rows again restores the original matrix, so ${texInline("P(i,j)^2=E")}.` }] },
    number: "§6",
    textbookSection: tr("初等矩阵", "Elementary Matrices"),
    title: tr("初等矩阵", "Elementary Matrices"),
    navTitle: tr("初等矩阵", "Elementary Matrices"),
    question: tr("为什么一次行变换等于左乘一个矩阵？又为什么同样的想法会让初等变换可逆？", "Why is a row operation the same as multiplication on the left, and what makes an elementary operation invertible?"),
    goal: tr(`把三类初等行变换与初等矩阵一一对应，理解“对单位矩阵做同样操作”如何构造初等矩阵 ${texInline("P")}，并看懂 ${texInline("PA")} 为什么正是对 ${texInline("A")} 做行变换。`, `Match the three types of elementary row operations with their matrices. Apply a row operation to the identity to construct ${texInline("P")}, then see why ${texInline("PA")} performs that same operation on ${texInline("A")}.`),
    tags: [tr("初等矩阵", "Elementary Matrices"), tr("左乘", "Left multiplication"), tr("行变换", "Row operations")],
    intro: tr("把一次行变换作用到单位矩阵上，就得到对应的初等矩阵；左乘它，就是对任意矩阵做同一次行变换。放到平面上看，三类初等矩阵分别是反射、伸缩和剪切。", "Apply one elementary row operation to the identity to obtain its elementary matrix. Left multiplication by that matrix performs the same row operation on any matrix with the appropriate number of rows. In the plane, the three types act as reflections, nonzero scalings along a coordinate axis, and shears."),
    concepts: [
      { label: tr("换行", "Swap rows"), text: tr("交换两行；对应的初等矩阵来自把单位矩阵的相同两行交换。", "Swap the two rows in the identity matrix to obtain the corresponding elementary matrix.") },
      { label: tr("倍乘", "Scale a row"), text: tr("某一行乘非零常数；反向操作是乘以倒数，所以仍然可逆。", "Multiply a row by a nonzero scalar. Undo the operation by multiplying that row by the reciprocal.") },
      { label: tr("倍加", "Add a multiple of a row"), text: tr("一行加上另一行的倍数；反向操作是加上相反数倍，因此也可逆。", "Add a multiple of one row to a different row. Undo the operation by subtracting the same multiple.") },
      { label: tr("左乘与右乘", "Left and right multiplication"), text: tr("左乘初等矩阵作用于行；右乘初等矩阵作用于列。", "Left multiplication by an elementary matrix acts on rows; right multiplication acts on columns.") },
    ],
    textbook: { reference: tr("北大版《高等代数》第四章", "Higher Algebra (Peking University edition), Chapter 4"), page: "", items: [tr("三类初等行变换", "Three types of elementary row operations"), tr("由单位矩阵构造初等矩阵", "Constructing elementary matrices from the identity"), tr("左乘对应行变换", "Row operations as left multiplication"), tr("初等矩阵的逆", "Inverses of elementary matrices")] },
    interactive: { type: "slot", label: tr("逐步演示", "Step-by-step demonstration"), title: tr("实验：同一行变换如何同时作用于 E 和 A", "Lab: The Same Row Operation on E and on A"), description: tr("按步骤看 R₂ ← R₂ − 3R₁：先作用于单位矩阵得到 P，再左乘到 A。", "Follow R₂ ← R₂ − 3R₁: apply it to the identity to get P, then multiply A on the left by P.") },
    example: {
      title: tr("例题：从一次行变换写出初等矩阵", "Worked Example: Find the Elementary Matrix for a Row Operation"),
      question: tr(`对任意 2 阶矩阵 ${texInline("A")} 执行 ${texInline("R_1\\leftarrow R_1+2R_2")}。写出对应初等矩阵 ${texInline("P")}，并说明为什么变换后的矩阵是 ${texInline("PA")}。`, `Apply ${texInline("R_1\\leftarrow R_1+2R_2")} to any 2-by-2 matrix ${texInline("A")}. Find the corresponding elementary matrix ${texInline("P")}, and explain why the resulting matrix is ${texInline("PA")}.`),
      choices: [
        { correct: true, text: tr(`${texInline("P=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}")}；它的第一行把 ${texInline("A")} 的第一行与第二行的 2 倍组合起来。`, `${texInline("P=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}")}. Its first row adds twice the second row of ${texInline("A")} to the first row.`) },
        { text: tr(`${texInline("P=\\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}")}；左乘时应把 2 放在第一列。`, `${texInline("P=\\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}")}. The coefficient 2 belongs in the first column when multiplying on the left.`) },
        { text: tr(`${texInline("P=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}")}；加法行变换对应负号。`, `${texInline("P=\\begin{pmatrix}1&-2\\\\0&1\\end{pmatrix}")}. An addition operation requires a negative coefficient.`) },
        { text: tr(`${texInline("P=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}")}；所有初等行变换都由换行矩阵完成。`, `${texInline("P=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}")}. All elementary row operations use the row-swap matrix.`) },
      ],
      steps: [
        tr(`先对单位矩阵 ${texInline("E")} 做同样操作，得到 ${texInline("P(1,2(2))=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}")}。`, `Apply the same operation to the identity ${texInline("E")} to get ${texInline("P(1,2(2))=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}")}.`),
        tr(`把 ${texInline("P(1,2(2))")} 左乘到 ${texInline("A")}：它的第一行 ${texInline("(1,2)")} 会把 ${texInline("A")} 的第一行加上 ${texInline("A")} 的第二行的 2 倍。`, `Multiply ${texInline("A")} on the left by ${texInline("P(1,2(2))")}. Its first row ${texInline("(1,2)")} adds the first row of ${texInline("A")} to twice the second row of ${texInline("A")}.`),
        tr(`因此 ${texInline("P(1,2(2))A")} 恰好就是执行 ${texInline("R_1\\leftarrow R_1+2R_2")} 后的矩阵。反向操作 ${texInline("R_1\\leftarrow R_1-2R_2")} 给出 ${texInline("P(1,2(2))^{-1}=P(1,2(-2))")}。`, `Thus ${texInline("P(1,2(2))A")} gives the matrix after ${texInline("R_1\\leftarrow R_1+2R_2")}. The reverse operation ${texInline("R_1\\leftarrow R_1-2R_2")} gives ${texInline("P(1,2(2))^{-1}=P(1,2(-2))")}.`),
      ],
    },
    quiz: [
      { question: tr(`要构造 ${texInline("R_2\\leftarrow R_2-3R_1")} 对应的初等矩阵，最直接的做法是什么？`, `What is the most direct way to construct the elementary matrix for ${texInline("R_2\\leftarrow R_2-3R_1")}?`), answer: tr(`把同一个行变换施加到单位矩阵 ${texInline("E")} 上，得到 ${texInline("\\begin{pmatrix}1&0\\\\-3&1\\end{pmatrix}")}。`, `Apply the same row operation to the identity ${texInline("E")}. The result is ${texInline("\\begin{pmatrix}1&0\\\\-3&1\\end{pmatrix}")}.`) },
      { question: tr("三类初等矩阵的行列式分别是多少？这和第二章的行列式性质有什么关系？", "What is the determinant of each type of elementary matrix? How does it follow from the determinant rules in Chapter 2?"), answer: tr(`换行为 ${texInline("-1")}，倍乘 ${texInline("k")} 为 ${texInline("k")}，倍加为 1。它们正是“交换变号、倍乘乘 ${texInline("k")}、倍加不变”；几何上分别是反射、伸缩和剪切。`, `A swap has determinant ${texInline("-1")}; scaling a row by a nonzero ${texInline("k")} gives determinant ${texInline("k")}; adding a multiple of another row gives determinant 1. These follow from the Chapter 2 rules: a swap changes the sign, scaling multiplies the determinant by ${texInline("k")}, and row addition leaves the determinant unchanged.`) },
      { question: tr("为什么初等矩阵都可逆？", "Why is every elementary matrix invertible?"), answer: tr("每一类初等行变换都有一个反向的初等行变换；对应的反向操作就是逆矩阵。", "Each elementary row operation is undone by another elementary row operation. The matrix for that reverse operation is the inverse.") },
      { question: tr(`左乘 ${texInline("P")} 和右乘 ${texInline("P")} 的主要区别是什么？`, `How does left multiplication by ${texInline("P")} differ from right multiplication by ${texInline("P")}?`), answer: tr("左乘改变行，右乘改变列。原因是矩阵乘法时左侧因子用自己的行组合右侧矩阵的行。", "Left multiplication combines rows of the original matrix using the rows of the elementary matrix. Right multiplication combines columns using the columns of the elementary matrix.") },
    ],
    summary: [tr(`一次初等行变换 = 对单位矩阵做同样操作得到 ${texInline("P")} = 左乘 ${texInline("P")}。`, `Apply an elementary row operation to the identity to obtain ${texInline("P")}; multiplying on the left by ${texInline("P")} applies the same operation to a matrix.`), tr("初等矩阵都可逆；可逆矩阵都是初等矩阵的乘积。", "Every elementary matrix is invertible, and every invertible matrix is a product of elementary matrices."), tr("左乘看行，右乘看列；对分块矩阵的块行、块列也是如此。", "Left multiplication acts on rows and right multiplication acts on columns. With compatible partitions, the same idea applies to block rows and block columns.")],
    exercises: [tr(`写出 ${texInline("R_2\\leftarrow -2R_2")} 对应的 2 阶初等矩阵，并写出它的逆。`, `Find the 2-by-2 elementary matrix for ${texInline("R_2\\leftarrow -2R_2")}, and give its inverse.`)],
  });
})();
