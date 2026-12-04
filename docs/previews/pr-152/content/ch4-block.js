(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter4Section("block-matrices", {
  englishExtras: { ponders: [{ q: `If ${texInline("A_1,A_2")} are invertible, what is the inverse of ${texInline(String.raw`\operatorname{diag}(A_1,A_2)`)}?`, a: `${texInline(String.raw`\operatorname{diag}(A_1^{-1},A_2^{-1})`)}. The off-diagonal blocks are zero, so invert each diagonal block independently.` }] },
    number: "§5",
    textbookSection: tr("矩阵的分块", "Block Matrices"),
    title: tr("矩阵的分块", "Block Matrices"),
    navTitle: tr("矩阵的分块", "Block Matrices"),
    question: tr("为什么把大矩阵按有意义的行列切开后，计算和结构都会更清楚？", "How can grouping the rows and columns of a large matrix reveal its structure and simplify calculations?"),
    goal: tr("理解分块要来自有意义的行列分组：块的尺寸必须匹配；块乘法仍然是行乘列；块对角结构表示彼此独立的子系统。", "Choose row and column groups that expose the structure of the problem. Check that the block sizes are compatible, multiply block rows by block columns, and recognize independent subsystems in block diagonal form."),
    tags: [tr("分块", "Partitioning"), tr("块乘法", "Block multiplication"), tr("块对角", "Block diagonal")],
    intro: tr(`把矩阵切成块以后，块可以像“较大的元素”一样做乘法。能不能乘只看一件事：${texInline("A")} 的列怎样分，${texInline("B")} 的行就必须怎样分。`, `Treat blocks as larger entries when multiplying matrices. The key is that the column partition of ${texInline("A")} must match the row partition of ${texInline("B")}.`),
    concepts: [
      { label: tr("分块的前提", "Compatible block sizes"), text: tr("行和列必须按一致的尺寸切分；只有尺寸匹配的块才能参与同一种运算。", "Use one row partition and one column partition for the whole matrix. When combining matrices, check that the relevant block dimensions fit the operation.") },
      { label: tr("块乘法", "Block multiplication"), text: tr(`输出块 ${texInline("C_{ij}")} 仍然来自 ${texInline("A")} 的第 ${texInline("i")} 个块行和 ${texInline("B")} 的第 ${texInline("j")} 个块列的配对。`, `To find ${texInline("C_{ij}")}, take the block row of ${texInline("A")} indexed by ${texInline("i")} and pair it with the block column of ${texInline("B")} indexed by ${texInline("j")}.`) },
      { label: tr("块对角", "Block diagonal"), text: tr("非对角块为零时，两个子系统不互相耦合，可以分别计算。", "Zero off-diagonal blocks mean the subsystems do not interact and can be handled separately.") },
      { label: tr("结构优先", "Use the structure"), text: tr("分块的价值是先看见关系，再让计算顺着结构展开。", "Partition the matrix to expose relationships, then use them to organize the computation.") },
    ],
    textbook: { reference: tr("北大版《高等代数》第四章", "Higher Algebra (Peking University edition), Chapter 4"), page: "", items: [tr("矩阵的分块", "Block matrices"), tr("分块加法与数乘", "Block addition and scalar multiplication"), tr("分块乘法", "Block multiplication"), tr("块对角矩阵", "Block diagonal matrices")] },
    interactive: {
      type: "block",
      title: tr("图示：把大矩阵看成小系统", "Explore the Blocks of a Matrix"),
      description: tr("分块让输入、输出和子结构更清楚。", "Partitioning shows which input groups contribute to which output groups."),
      prompts: [tr("把一个大矩阵切成四块，并标出每块的输入输出含义。", "Partition a matrix into four blocks and identify the inputs and outputs of each block."), tr("演示块乘法时，只高亮真正发生配对的块。", "In block multiplication, highlight only the pairs that contribute to the selected output block."), tr("用块对角矩阵展示两个子系统互不干扰的情况。", "Use a block diagonal matrix to show two independent subsystems.")],
    },
    example: {
      title: tr("例题：从块行和块列读出一个输出块", "Worked Example: Find One Block of a Product"),
      question: tr(`设 ${texInline("A=\\begin{pmatrix}A_{11}&A_{12}\\\\A_{21}&A_{22}\\end{pmatrix}")}，${texInline("B=\\begin{pmatrix}B_{11}&B_{12}\\\\B_{21}&B_{22}\\end{pmatrix}")}。写出 ${texInline("AB")} 的右上块，并说明它为什么只用到 ${texInline("A")} 的第一块行和 ${texInline("B")} 的第二块列。`, `Let ${texInline("A=\\begin{pmatrix}A_{11}&A_{12}\\\\A_{21}&A_{22}\\end{pmatrix}")} and ${texInline("B=\\begin{pmatrix}B_{11}&B_{12}\\\\B_{21}&B_{22}\\end{pmatrix}")}, with compatible block sizes. Find the upper-right block of ${texInline("AB")}, and explain why it uses only the first block row of ${texInline("A")} and the second block column of ${texInline("B")}.`),
      choices: [
        { text: tr(`${texInline("(AB)_{12}=A_{11}B_{11}+A_{12}B_{21}")}。`, `${texInline("(AB)_{12}=A_{11}B_{11}+A_{12}B_{21}")}.`) },
        { correct: true, text: tr(`${texInline("(AB)_{12}=A_{11}B_{12}+A_{12}B_{22}")}。`, `${texInline("(AB)_{12}=A_{11}B_{12}+A_{12}B_{22}")}.`) },
        { text: tr(`${texInline("(AB)_{12}=A_{21}B_{12}+A_{22}B_{22}")}。`, `${texInline("(AB)_{12}=A_{21}B_{12}+A_{22}B_{22}")}.`) },
        { text: tr(`${texInline("(AB)_{12}=A_{12}B_{12}")}。`, `${texInline("(AB)_{12}=A_{12}B_{12}")}.`) },
      ],
      steps: [
        tr(`右上块的位置是 ${texInline("(1,2)")}，所以先取 ${texInline("A")} 的第一块行 ${texInline("(A_{11},A_{12})")}。`, `The upper-right block has index ${texInline("(1,2)")}, so start with the first block row of ${texInline("A")}, namely ${texInline("(A_{11},A_{12})")}.`),
        tr(`再取 ${texInline("B")} 的第二块列 ${texInline("(B_{12},B_{22})^T")}。`, `Take the second block column of ${texInline("B")}, namely ${texInline("(B_{12},B_{22})^T")}.`),
        tr(`像普通矩阵的行乘列一样配对，得到 ${texInline("(AB)_{12}=A_{11}B_{12}+A_{12}B_{22}")}。`, `Multiply corresponding blocks, in order, and add them: ${texInline("(AB)_{12}=A_{11}B_{12}+A_{12}B_{22}")}.`),
      ],
    },
    quiz: [
      { question: tr("为什么分块时不能只看图形上切得整不整齐？", "Why is a visually neat partition not enough?"), answer: tr("因为块要参与加法或乘法，行列分组必须和各块的尺寸兼容；否则相应的块乘积没有定义。", "Block operations still require compatible dimensions. For addition, corresponding blocks need the same dimensions. For multiplication, the left matrix's column groups must match the right matrix's row groups.") },
      { question: tr(`在 ${texInline("C=AB")} 的块乘法里，${texInline("C_{21}")} 由哪一行块和哪一列块配对？`, `In the block product ${texInline("C=AB")}, which block row and block column determine ${texInline("C_{21}")}?`), answer: tr(`由 ${texInline("A")} 的第二块行和 ${texInline("B")} 的第一块列配对。`, `Use the second block row of ${texInline("A")} and the first block column of ${texInline("B")}.`) },
      { question: tr("块对角矩阵为什么可以分别处理不同块？", "Why can the diagonal blocks be handled separately?"), answer: tr("因为非对角块为零，一个块的输入不会流向另一个块的输出，子系统之间没有耦合。", "The off-diagonal blocks are zero, so each group of output coordinates depends only on its own group of inputs.") },
    ],
    summary: [tr("分块要先保证尺寸与行列分组匹配。", "Check that the partitions give compatible block sizes."), tr("块乘法没有改变本质：仍然是块行乘块列。", "Block multiplication follows the same row-by-column rule."), tr("块对角结构把互不影响的子系统直接写在矩阵形状里。", "Block diagonal form makes the independent subsystems visible.")],
    exercises: [tr(`设 ${texInline("C=AB")} 是 ${texInline("2\\times2")} 分块乘积，写出 ${texInline("C_{22}")} 的块行列公式。`, `Suppose ${texInline("C=AB")} is a product with a ${texInline("2\\times2")} grid of blocks. Write the block row-by-column formula for ${texInline("C_{22}")}.`)],
  });
})();

(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter4Section("block-elementary-applications", {
  englishExtras: { ponders: [{
    q: `If ${texInline("A,D")} are invertible, what is ${texInline(String.raw`\begin{vmatrix}A&0\\C&D\end{vmatrix}`)}?`,
    a: `It is ${texInline(String.raw`\det A\cdot\det D`)}. Left-multiply the first block row by ${texInline("CA^{-1}")} and subtract the result from the second. This eliminates ${texInline("C")} without changing the determinant and leaves a block diagonal matrix.`,
  }] },
    number: "§7",
    textbookSection: tr("分块乘法的初等变换及应用举例", "Elementary Block Operations and Applications"),
    title: tr("分块乘法的初等变换及应用举例", "Elementary Block Operations and Applications"),
    navTitle: tr("分块初等变换与应用", "Elementary Block Operations"),
    question: tr("怎样把初等行变换推广到“整块行”，并用它更清楚地处理耦合方程组？", "How can elementary row operations be extended to entire block rows to solve a coupled system?"),
    goal: tr("把一次块行变换写成左乘一个分块初等矩阵；通过消去左下块，理解分块消元怎样帮助求解一个耦合系统。", "Express a block row operation as left multiplication by an elementary block matrix. Eliminate the lower-left block to see how block elimination simplifies a coupled system."),
    tags: [tr("分块初等变换", "Elementary block operations"), tr("块消元", "Block elimination"), tr("耦合系统", "Coupled systems")],
    intro: tr("初等行变换让一行加上另一行的倍数；分块初等变换让一整块行加上另一块行左乘某个合适矩阵的结果。规则没有变，只是“倍数”升级成了尺寸匹配的矩阵块。", "An elementary row operation can add a scalar multiple of one row to another. Its block analogue multiplies one block row on the left by a matrix and adds the result to a different block row. The multiplier must have compatible dimensions."),
    concepts: [
      { label: tr("块行操作", "Block row operations"), text: tr(`例如 ${texInline("R_2\\leftarrow R_2-CR_1")}；其中 ${texInline("C")} 的尺寸必须刚好能把第一块行变成第二块行的尺寸。`, `For example, ${texInline("R_2\\leftarrow R_2-CR_1")}. The block ${texInline("C")} must have dimensions that make the product the same size as the second block row.`) },
      { label: tr("块初等矩阵", "Elementary block matrices"), text: tr(`把同样操作施加到分块单位矩阵，就得到对应的分块初等矩阵 ${texInline("P")}。`, `Apply the same operation to the block identity matrix to obtain the elementary block matrix ${texInline("P")}.`) },
      { label: tr("左乘仍改行", "Left multiplication acts on rows"), text: tr(`左乘 ${texInline("P")} 时，${texInline("P")} 的块行会组合原矩阵的块行，因此它实现的仍是行操作。`, `In left multiplication by ${texInline("P")}, the block rows of ${texInline("P")} combine the block rows of the original matrix. This is therefore still a row operation.`) },
      { label: tr("应用", "Application"), text: tr("块消元让耦合系统变成块上三角或块对角结构，从而可以按块回代。", "Block elimination can turn a coupled system into block triangular or block diagonal form. Solve an upper triangular system by block back-substitution; solve a block diagonal system one block at a time.") },
    ],
    textbook: { reference: tr("北大版《高等代数》第四章", "Higher Algebra (Peking University edition), Chapter 4"), page: "", items: [tr("分块乘法中的初等变换", "Elementary operations with block matrices"), tr("块行操作的尺寸条件", "Dimension requirements for block row operations"), tr("块消元", "Block elimination"), tr("应用举例", "Applications")] },
    interactive: { type: "slot", label: tr("块消元逐步演示", "Step-by-step block elimination"), title: tr("实验：把普通行变换升级成块行变换", "Lab: Extend a Row Operation to Block Rows"), description: tr("按步骤看块行操作如何消去耦合项，并把系统改写成更容易求解的结构。", "Use a block row operation to remove the coupling and rewrite the system in a form that is easier to solve.") },
    example: {
      title: tr("例题：用块行操作解一个耦合系统", "Worked Example: Solve a Coupled System by Block Elimination"),
      question: tr(`设 ${texInline("x=f")}，${texInline("Cx+y=g")}。把它写成分块方程组后，用一次块行操作消去左下块，并写出 ${texInline("x")}、${texInline("y")}。`, `Suppose ${texInline("x=f")} and ${texInline("Cx+y=g")}. Write the system in block matrix form, eliminate the lower-left block in one block row operation, and find ${texInline("x")} and ${texInline("y")}.`),
      choices: [
        { correct: true, text: tr(`执行 ${texInline("R_2\\leftarrow R_2-CR_1")} 后得到 ${texInline("x=f")}，${texInline("y=g-Cf")}。`, `Apply ${texInline("R_2\\leftarrow R_2-CR_1")} to obtain ${texInline("x=f")} and ${texInline("y=g-Cf")}.`) },
        { text: tr(`执行 ${texInline("R_2\\leftarrow R_2+CR_1")} 后得到 ${texInline("x=f")}，${texInline("y=g+Cf")}。`, `Apply ${texInline("R_2\\leftarrow R_2+CR_1")} to obtain ${texInline("x=f")} and ${texInline("y=g+Cf")}.`) },
        { text: tr(`消去左下块后得到 ${texInline("x=g")}，${texInline("y=f-Cg")}。`, `Eliminating the lower-left block gives ${texInline("x=g")} and ${texInline("y=f-Cg")}.`) },
        { text: tr(`必须先求 ${texInline("C^{-1}")}；若 ${texInline("C")} 不可逆，就无法进行块消元。`, `First find ${texInline("C^{-1}")}. If ${texInline("C")} is singular, elimination is impossible.`) },
      ],
      steps: [
        tr(`写成 ${texInline("\\begin{pmatrix}E&0\\\\C&E\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}f\\\\g\\end{pmatrix}")}。`, `Write the system as ${texInline("\\begin{pmatrix}E&0\\\\C&E\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}f\\\\g\\end{pmatrix}")}.`),
        tr(`对第二块行执行 ${texInline("R_2\\leftarrow R_2-CR_1")}，左下块 ${texInline("C")} 被消去，右侧变为 ${texInline("g-Cf")}。`, `Apply ${texInline("R_2\\leftarrow R_2-CR_1")} to the second block row. This eliminates ${texInline("C")} from the lower-left position and changes the lower right-hand-side block to ${texInline("g-Cf")}.`),
        tr(`得到 ${texInline("x=f")}，${texInline("y=g-Cf")}。这里没有神秘公式，只是把普通消元的“倍数”替换成了矩阵块 ${texInline("C")}。`, `The result is ${texInline("x=f")} and ${texInline("y=g-Cf")}. The block ${texInline("C")} plays the role of the scalar multiplier in ordinary elimination.`),
      ],
    },
    quiz: [
      { question: tr(`块行操作 ${texInline("R_2\\leftarrow R_2-CR_1")} 里，为什么 ${texInline("C")} 不能随便选尺寸？`, `Why do the dimensions of ${texInline("C")} matter in the operation ${texInline("R_2\\leftarrow R_2-CR_1")}?`), answer: tr(`因为 ${texInline("CR_1")} 必须和 ${texInline("R_2")} 具有相同的列结构，才能相减；尺寸匹配是块操作合法的条件。`, `The product ${texInline("CR_1")} has to be the same size as ${texInline("R_2")} for the subtraction to be defined.`) },
      { question: tr("分块初等矩阵如何构造？", "How do you construct an elementary block matrix?"), answer: tr("和普通初等矩阵完全一样：对分块单位矩阵做同一个块行操作。", "Apply the same block row operation to the block identity matrix, just as with ordinary elementary matrices.") },
      { question: tr("块消元后为什么更容易解系统？", "Why is the system easier to solve after block elimination?"), answer: tr("因为耦合块被消去后，系统变成块上三角或块对角形式，可以先解上面的块，再按块回代。", "The elimination can produce a block upper triangular system or a block diagonal one. For an upper triangular system, solve for the last block of unknowns first and substitute back. For a block diagonal system, solve the blocks independently.") },
    ],
    summary: [tr("分块初等变换是普通行变换在块层面的延伸。", "Elementary block operations extend ordinary row operations to block rows."), tr("左乘分块初等矩阵仍然改变块行。", "Left multiplication by an elementary block matrix performs the corresponding block row operation."), tr("块消元的目的，是把耦合结构改写成可以按块求解的结构。", "Block elimination rewrites a coupled system in a form that can be solved block by block.")],
    exercises: [tr(`验证 ${texInline("\\begin{pmatrix}E&0\\\\-C&E\\end{pmatrix}\\begin{pmatrix}E&0\\\\C&E\\end{pmatrix}=\\begin{pmatrix}E&0\\\\0&E\\end{pmatrix}")}。`, `Verify that ${texInline("\\begin{pmatrix}E&0\\\\-C&E\\end{pmatrix}\\begin{pmatrix}E&0\\\\C&E\\end{pmatrix}=\\begin{pmatrix}E&0\\\\0&E\\end{pmatrix}")}.`)],
  });
})();
