(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter4Section("matrix-inverse", {
    englishExtras: { ponders: [{ q: `Can a square matrix with ${texInline("A^2=0")} be invertible?`, a: `No. If it were invertible, then ${texInline("A=A^{-1}A^2=0")}, but the zero matrix is singular. Alternatively, ${texInline(String.raw`(\det A)^2=\det(A^2)=0`)}.` }] },
    number: "§4",
    textbookSection: tr("矩阵的逆", "Inverse Matrices"),
    title: tr("矩阵的逆", "Inverse Matrices"),
    navTitle: tr("矩阵的逆", "Inverse Matrices"),
    question: tr("怎样用一个确定的矩阵完整撤销原来的作用，并把输出准确还原成输入？", "How can a single matrix undo a transformation and recover the original input from its output?"),
    goal: tr("把逆矩阵理解为可逆方阵唯一的撤销运算；掌握逆矩阵的定义与唯一性、复合过程的逆序法则、矩阵方程的消元方式，以及二阶公式和伴随矩阵求逆路线。", "Understand an inverse as the unique map that undoes an invertible square matrix. Learn the definition and uniqueness of the inverse, why inverses reverse the order in a product, how to solve matrix equations, and how to compute an inverse using the 2-by-2 formula or the adjugate."),
    tags: [tr("逆矩阵", "Inverse matrix"), tr("撤销运算", "Undoing a transformation"), tr("逆序法则", "Reversing the order"), tr("伴随矩阵", "Adjugate")],
    intro:
      tr("可逆矩阵的作用可以被完整撤销：缩放取倒数，旋转反向，剪切系数变号，镜像再做一次。复合过程要倒序撤销；逆矩阵可以用二阶公式或伴随矩阵求出，再用来解方程。", "You can undo any invertible matrix transformation. Use the reciprocal factor for a nonzero scaling, turn the other way for a rotation, negate the coefficient for a shear, and repeat a reflection. Undo successive transformations in reverse order. To solve equations, compute the inverse using the 2-by-2 formula or, more generally, the adjugate."),
    videoPlan: {
      title: tr("把一次矩阵作用倒着走回来", "Undo a Matrix Transformation"),
      duration: tr("约 1.5—2 分钟", "About 1.5–2 minutes"),
      scenes: [
        tr("同一个方格先经过 A 变形，再经过 A^{-1} 回到原状；输入点、基向量和网格始终保持对象连续。", "Follow the same point, basis vectors, and grid as A transforms them and its inverse restores them."),
        tr("依次闪过缩放、旋转、剪切和镜像：缩放取倒数，旋转转向相反，剪切系数变号，镜像再做一次回到原处。", "Show scaling, rotation, shear, and reflection in turn. Use the reciprocal scale factor, reverse the rotation, negate the shear coefficient, and repeat the reflection."),
        tr("短暂对照投影：两个不同输入落到同一输出，只保留一句结论——信息一旦合并，反向过程便不再唯一。", "Contrast with a projection: two distinct inputs land on the same output. Once that happens, the output no longer determines the input."),
        tr("展示 x 先经过 B、再经过 A；错误地先撤销 B 时无法复原，改为先 A^{-1}、再 B^{-1} 后回到 x。", "Apply B to x and then A. Show that undoing B first can fail, then undo A first and B second to recover x."),
        tr("画面收束到 AA^{-1}=A^{-1}A=E 与 (AB)^{-1}=B^{-1}A^{-1}。", "Finish with AA⁻¹ = A⁻¹A = E and (AB)⁻¹ = B⁻¹A⁻¹."),
      ],
      ttsDraft:
        tr("逆矩阵把已经发生的矩阵作用完整撤销。单个过程按相反方式执行；多个过程组成复合后，撤销必须从最后一步开始。因此 AB 的逆按相反顺序书写：B 的逆乘 A 的逆。", "An inverse exactly undoes a matrix transformation. To undo a composition, begin with the step that was applied last. That is why the factors in the inverse of AB appear in reverse order: the inverse of B times the inverse of A."),
    },
    concepts: [
      {
        label: tr("逆矩阵的定义", "Definition of the inverse"),
        text: tr(`${texInline("A^{-1}A=AA^{-1}=E")}。先做 ${texInline("A")}，再做 ${texInline("A^{-1}")}，会回到原来的输入。`, `${texInline("A^{-1}A=AA^{-1}=E")}. Apply ${texInline("A")} and then ${texInline("A^{-1}")} to recover the original input.`),
      },
      {
        label: tr("方阵限制", "Why the matrix must be square"),
        text: tr("只有方阵才可能有双侧逆矩阵，因为输入与输出的维数必须一致。", "Only a square matrix can have a two-sided inverse: a linear isomorphism requires equal input and output dimensions."),
      },
      {
        label: tr("二维判定", "Invertibility in two dimensions"),
        text: tr(`对 2 阶矩阵，${texInline("\\det(A)\\ne0")} 时可逆；${texInline("\\det(A)=0")} 时发生坍缩。`, `A 2-by-2 matrix is invertible if ${texInline("\\det(A)\\ne0")}. If ${texInline("\\det(A)=0")}, the image of the plane is a line or a point.`),
      },
      {
        label: tr("核心等价", "Equivalent conditions"),
        text: tr(`对 ${texInline("n")} 阶矩阵：可逆、行列式非零、秩为 ${texInline("n")}、列向量线性无关、方程 ${texInline("Ax=b")} 对每个 ${texInline("b")} 有唯一解，是同一件结构事实的不同说法。`, `For an ${texInline("n")}-by-${texInline("n")} matrix, the following are equivalent: the matrix is invertible; its determinant is nonzero; its rank is ${texInline("n")}; its columns are linearly independent; and ${texInline("Ax=b")} has a unique solution for every ${texInline("b")} in the output space.`),
      },
    ],
    textbook: {
      reference: tr("北大版《高等代数》第四章", "Higher Algebra (Peking University edition), Chapter 4"),
      page: "",
      items: [
        tr("逆矩阵的定义、存在条件与唯一性", "Definition, existence, and uniqueness of a matrix inverse"),
        tr("逆矩阵的运算性质与乘积逆序法则", "Inverse identities and reversal of the order of factors"),
        tr("利用逆矩阵解向量方程和矩阵方程", "Solving vector and matrix equations with an inverse"),
        tr("二阶矩阵求逆公式", "The 2-by-2 inverse formula"),
        tr("余子式、代数余子式与伴随矩阵求逆", "Minors, cofactors, and the adjugate formula"),
      ],
    },
    interactive: {
      type: "inverse",
      task: tr("点击任意矩阵，观察单位正方形在输出端是否仍占据二维面积。满秩时应用逆矩阵恢复；降秩时比较两个不同输入为什么会落到同一个输出。", "Choose a matrix and see whether the unit square still encloses positive area after the transformation. If the matrix has full rank, apply its inverse. Otherwise, compare two distinct inputs that land on the same output."),
      prompts: [
        tr("比较满秩矩阵与四个降秩矩阵：输出是平行四边形，还是已经塌成线段？", "Compare an invertible matrix with a rank-deficient one. Does the square become a parallelogram or collapse to a line segment?"),
        tr(`同时读取 ${texInline("\\operatorname{rank}(A)")}、${texInline("\\det(A)")} 与面积倍率，建立满秩、行列式非零和可逆之间的联系。`, `Read ${texInline("\\operatorname{rank}(A)")}, ${texInline("\\det(A)")}, and the area scale factor together. Connect full rank, a nonzero determinant, and invertibility.`),
        tr(`在降秩例子中观察 ${texInline("x_1")} 不等于 ${texInline("x_2")} 但 ${texInline("Ax_1=Ax_2")}，说明信息丢失后为什么不能唯一恢复。`, `For the rank-deficient case, observe that ${texInline("x_1")} and ${texInline("x_2")} are distinct but ${texInline("Ax_1=Ax_2")}. This shows why the output no longer determines the input.`),
      ],
    },
    example: {
      title: tr("例题：求逆、解方程并完成验证", "Worked Example: Find the Inverse, Solve, and Check"),
      question: tr(`设 ${texInline("A=\\begin{bmatrix}3&1\\\\1&1\\end{bmatrix}")}，${texInline("b=\\begin{bmatrix}7\\\\3\\end{bmatrix}")}。求 ${texInline("A^{-1}")}，并解 ${texInline("Ax=b")}。`, `Let ${texInline("A=\\begin{bmatrix}3&1\\\\1&1\\end{bmatrix}")} and ${texInline("b=\\begin{bmatrix}7\\\\3\\end{bmatrix}")}. Find ${texInline("A^{-1}")} and solve ${texInline("Ax=b")}.`),
      choices: [
        {
          correct: true,
          text: tr(`${texInline("A^{-1}=\\frac12\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}，${texInline("x=\\begin{bmatrix}2\\\\1\\end{bmatrix}")}。`, `${texInline("A^{-1}=\\frac12\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}, ${texInline("x=\\begin{bmatrix}2\\\\1\\end{bmatrix}")}.`),
        },
        {
          text: tr(`${texInline("A^{-1}=\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}，${texInline("x=\\begin{bmatrix}4\\\\2\\end{bmatrix}")}。`, `${texInline("A^{-1}=\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}, ${texInline("x=\\begin{bmatrix}4\\\\2\\end{bmatrix}")}.`),
        },
        {
          text: tr(`${texInline("A^{-1}=\\frac14\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}，${texInline("x=\\begin{bmatrix}1\\\\1/2\\end{bmatrix}")}。`, `${texInline("A^{-1}=\\frac14\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}, ${texInline("x=\\begin{bmatrix}1\\\\1/2\\end{bmatrix}")}.`),
        },
        {
          text: tr(`${texInline("A^{-1}=\\frac12\\begin{bmatrix}3&-1\\\\-1&1\\end{bmatrix}")}，${texInline("x=\\begin{bmatrix}9\\\\-2\\end{bmatrix}")}。`, `${texInline("A^{-1}=\\frac12\\begin{bmatrix}3&-1\\\\-1&1\\end{bmatrix}")}, ${texInline("x=\\begin{bmatrix}9\\\\-2\\end{bmatrix}")}.`),
        },
      ],
      steps: [
        tr(`先检查二阶公式的分母：${texInline("\\det(A)=3\\cdot1-1\\cdot1=2\\ne0")}，因此逆矩阵存在。`, `First check the denominator in the 2-by-2 inverse formula: ${texInline("\\det(A)=3\\cdot1-1\\cdot1=2\\ne0")}, so the inverse exists.`),
        tr(`交换主对角元素并改变副对角元素符号，得到 ${texInline("\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}。`, `Swap the two diagonal entries and negate the two off-diagonal entries to get ${texInline("\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}.`),
        tr(`除以行列式 2：${texInline("A^{-1}=\\frac12\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}。`, `Divide by the determinant, 2, to obtain ${texInline("A^{-1}=\\frac12\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}")}.`),
        tr(`在 ${texInline("Ax=b")} 左侧乘 ${texInline("A^{-1}")}，得到 ${texInline("x=A^{-1}b=\\frac12\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}\\begin{bmatrix}7\\\\3\\end{bmatrix}=\\begin{bmatrix}2\\\\1\\end{bmatrix}")}。`, `In ${texInline("Ax=b")}, multiply both sides on the left by ${texInline("A^{-1}")} to get ${texInline("x=A^{-1}b=\\frac12\\begin{bmatrix}1&-1\\\\-1&3\\end{bmatrix}\\begin{bmatrix}7\\\\3\\end{bmatrix}=\\begin{bmatrix}2\\\\1\\end{bmatrix}")}.`),
        tr(`最后代回：${texInline("A\\begin{bmatrix}2\\\\1\\end{bmatrix}=\\begin{bmatrix}7\\\\3\\end{bmatrix}")}；同时可检查 ${texInline("AA^{-1}=E")}。`, `Substitute the solution to check that ${texInline("A\\begin{bmatrix}2\\\\1\\end{bmatrix}=\\begin{bmatrix}7\\\\3\\end{bmatrix}")}. Also check that ${texInline("AA^{-1}=E")}.`),
      ],
    },
    quiz: [
      {
        question: tr("为什么同一个方阵不可能有两个不同的逆矩阵？", "Why can a square matrix have at most one inverse?"),
        answer: tr(`若 ${texInline("B")}、${texInline("C")} 都是 ${texInline("A")} 的逆，则 ${texInline("B=B(AC)=(BA)C=C")}，所以逆矩阵唯一。`, `If ${texInline("B")} and ${texInline("C")} are both inverses of ${texInline("A")}, then ${texInline("B=B(AC)=(BA)C=C")}, so the inverse is unique.`),
      },
      {
        question: tr(`若 ${texInline("A,B")} 都可逆，${texInline("(AB)^{-1}")} 是什么？`, `If ${texInline("A,B")} are invertible, what is ${texInline("(AB)^{-1}")}?`),
        answer: tr(`${texInline("(AB)^{-1}=B^{-1}A^{-1}")}。撤销复合过程要从最后发生的作用开始。`, `${texInline("(AB)^{-1}=B^{-1}A^{-1}")}. Undo the last transformation first.`),
      },
      {
        question: tr(`方程 ${texInline("XA=C")} 应怎样消去右侧的 ${texInline("A")}？`, `In ${texInline("XA=C")}, how do you eliminate the factor ${texInline("A")} on the right, assuming it is invertible?`),
        answer: tr(`在等式两边右乘 ${texInline("A^{-1}")}，得到 ${texInline("X=CA^{-1}")}。`, `Multiply both sides on the right by ${texInline("A^{-1}")} to obtain ${texInline("X=CA^{-1}")}.`),
      },
      {
        question: tr("用伴随矩阵求逆时，代数余子式矩阵为什么还要转置？", "Why do you transpose the cofactor matrix in the adjugate formula?"),
        answer: tr(`伴随矩阵 ${texInline("A^{*}")} 按定义是代数余子式矩阵的转置；只有完成转置后才满足 ${texInline("AA^{*}=A^{*}A=\\det(A)E")}。`, `By definition the adjugate ${texInline("A^{*}")} is the transpose of the cofactor matrix. Transposing places the cofactors in the positions required by the identity ${texInline("AA^{*}=A^{*}A=\\det(A)E")}.`),
      },
    ],
    summary: [
      tr("逆矩阵是可逆方阵唯一的双侧撤销运算；左右相乘都回到单位矩阵。", "An invertible matrix has a unique two-sided inverse. Multiplying in either order gives the identity matrix."),
      tr("矩阵方程中，逆矩阵必须乘在与原矩阵相同的一侧。", "To cancel a matrix factor from an equation, multiply both sides by its inverse on the side where that factor occurs."),
      tr("复合过程按相反顺序撤销，所以乘积的逆会倒序。", "To undo a composition, reverse the order. The inverse of a product reverses its factors as well as inverting them."),
      tr(`二阶公式提供直接计算；一般情形可用伴随矩阵：${texInline("A^{-1}=\\frac{1}{\\det(A)}A^{*}")}。`, `Use the direct formula for an invertible 2-by-2 matrix. More generally, for any invertible square matrix, use the adjugate formula: ${texInline("A^{-1}=\\frac{1}{\\det(A)}A^{*}")}.`),
    ],
    exercises: [
      tr(`证明：若 ${texInline("AB=BA=E")} 且 ${texInline("AC=CA=E")}，则 ${texInline("B=C")}。`, `Prove that if ${texInline("AB=BA=E")} and ${texInline("AC=CA=E")}, then ${texInline("B=C")}.`),
      tr(`设 ${texInline("A,B")} 可逆，分别验证 ${texInline("B^{-1}A^{-1}")} 是 ${texInline("AB")} 的左逆和右逆。`, `Let ${texInline("A,B")} be invertible. Verify separately that ${texInline("B^{-1}A^{-1}")} is a left inverse and a right inverse of ${texInline("AB")}.`),
      tr(`对 ${texInline("A=\\begin{bmatrix}1&2&0\\\\0&1&1\\\\1&0&1\\end{bmatrix}")} 写出元素 ${texInline("a_{12}")} 的余子矩阵、余子式与代数余子式。`, `For ${texInline("A=\\begin{bmatrix}1&2&0\\\\0&1&1\\\\1&0&1\\end{bmatrix}")}, write down the submatrix obtained by deleting the row and column of ${texInline("a_{12}")}, then compute the corresponding minor and cofactor.`),
    ],
  });
})();
