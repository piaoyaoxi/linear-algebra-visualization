(() => {
  const detIntroText = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter2Section("determinant-intro", {
  englishExtras: { ponders: [
    { q: `If you double every entry of a 2 × 2 matrix, by what factor does its determinant change?`,
      a: `By a factor of 4. The two columns both double, so the signed area is multiplied by ${texInline(String.raw`2\times2`)}.` },
  ] },
    number: "§1",
    textbookSection: detIntroText("引言", "Introduction"),
    title: detIntroText("引言", "Introduction"),
    navTitle: detIntroText("引言", "Introduction"),
    question: detIntroText("一个方阵怎样用一个数同时记录空间的倍率、定向与是否发生维度塌缩？", "How can a single number tell us how a square matrix scales area, whether it reverses orientation, and whether it collapses the plane?"),
    goal: detIntroText("从二维有向面积建立行列式的第一幅图像：绝对值给出面积倍率，符号记录定向，零值对应低维塌缩；再把这幅图像连接到列向量、可逆性与方程组的唯一性。", "Interpret the determinant as signed area in two dimensions. Its absolute value gives the area scale factor, its sign describes orientation, and zero means the image lies in a lower-dimensional subspace. Connect this picture to the columns of the matrix, invertibility, and unique solutions."),
    tags: [detIntroText("有向面积", "Signed area"), detIntroText("定向", "Orientation"), detIntroText("维度塌缩", "Dimension collapse")],
    prerequisites: [
      detIntroText("会把 2 阶矩阵看成两个列向量，并能计算平行四边形的面积。", "Read a 2 × 2 matrix as a pair of column vectors and find the area of a parallelogram."),
      detIntroText("知道两向量共线意味着它们线性相关。", "Know that collinear vectors are linearly dependent."),
    ],
    objectives: [
      detIntroText("从矩阵的两列直接读出变换后的平行四边形。", "Read the transformed parallelogram from the two columns of the matrix."),
      detIntroText("区分 det(A)、|det(A)| 与普通几何面积所表达的信息。", "Distinguish what det(A), its absolute value, and ordinary geometric area tell you."),
      detIntroText("用 det(A)=0 解释维度塌缩、不可逆与唯一解失效。", "Explain how det(A) = 0 signals dimension collapse, noninvertibility, and the loss of unique solvability."),
      detIntroText("说明 det(A)=1 为什么不等于 A=E。", "Explain how a matrix can have determinant 1 without being the identity."),
    ],
    checkpoints: [
      { label: detIntroText("先看图形", "Start with the diagram"), text: detIntroText("固定单位正方形，观察两列向量怎样决定变换后的平行四边形。", "Start with the unit square and see how the two columns determine its image.") },
      { label: detIntroText("再读三个状态", "Compare the three cases"), text: detIntroText("分别比较 det>0、det<0 与 det=0 时，面积、定向和维度发生了什么。", "Compare the area, orientation, and dimension for positive, negative, and zero determinants.") },
      { label: detIntroText("最后连接代数", "Connect the geometry to algebra"), text: detIntroText("把零行列式与列相关、不可逆以及方程组不再保证唯一解连成一条链。", "Link a zero determinant to dependent columns, noninvertibility, and loss of unique solvability.") },
    ],
    intro:
      detIntroText("把单位正方形的两条边看成矩阵的两列。矩阵改变这两条边，也就改变它们张成的平行四边形。行列式把这次变化压缩成一个标量：大小告诉我们面积放大多少，正负告诉我们有序方向是否翻转，零告诉我们完整的二维信息已经被压进更低维空间。", "A matrix sends the two standard basis vectors to its two columns. The unit square therefore maps to the parallelogram spanned by those columns. The determinant captures three features of this transformation: its magnitude gives the area scale factor, its sign tells us whether orientation is preserved or reversed, and zero signals that the plane has collapsed to a line or a point."),
    videoPlan: {
      title: detIntroText("一个正方形的三种命运", "Three ways to transform a square"),
      duration: detIntroText("约 60—90 秒", "About 60–90 seconds"),
      scenes: [
        detIntroText("单位正方形连续变成平行四边形，面积读数与 ad−bc 同步变化。", "Morph the unit square into a parallelogram while tracking its signed area, ad − bc."),
        detIntroText("经过镜像后普通面积保持为正，有向面积符号翻转。", "Reflect the parallelogram. Its ordinary area stays the same, but the sign of its signed area reverses."),
        detIntroText("两列逐渐共线，平行四边形压成线段，det 连续经过 0。", "Move one column across the line through the other. The parallelogram flattens to a segment and the determinant passes through zero."),
        detIntroText("用同一画面连接 det 非零、可逆与唯一恢复。", "Use the same picture to connect a nonzero determinant to invertibility and unique recovery."),
      ],
    },
    concepts: [
      { label: detIntroText("定义对象", "Scope"), text: detIntroText("行列式定义在方阵上，结果是一个标量；非方阵没有本章意义下的行列式。", "A determinant is a scalar associated with a square matrix. This definition does not apply to rectangular matrices.") },
      { label: detIntroText("二阶公式", "The 2 × 2 formula"), text: `${texInline("\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=ad-bc")}` },
      { label: detIntroText("绝对值", "Absolute value"), text: detIntroText(`${texInline("|\\det(A)|")} 是单位正方形经线性变换后的面积倍率。`, `${texInline("|\\det(A)|")} gives the area of the image of the unit square, and hence the area scale factor.`) },
      { label: detIntroText("符号", "Sign"), text: detIntroText("正号表示定向保持，负号表示定向翻转；普通几何面积始终取绝对值。", "A positive determinant preserves orientation; a negative determinant reverses it. Ordinary area is nonnegative.") },
      { label: detIntroText("零值", "Zero determinant"), text: detIntroText(`${texInline("\\det(A)=0")} 表示列向量线性相关，平面被压到直线或点。`, `${texInline("\\det(A)=0")} means that the columns are dependent and that the plane maps to a line or a point.`) },
      { label: detIntroText("可逆性", "Invertibility"), text: detIntroText(`${texInline("\\det(A)\\ne0")} 时二维变换保留完整维度，可以唯一撤回。`, `${texInline("\\det(A)\\ne0")} means the transformation is invertible: every output has exactly one preimage.`) },
    ],
    textbook: {
      reference: detIntroText("北大版《高等代数》第二章 §1", "Peking University edition of Advanced Algebra, Chapter 2 §1"),
      page: "",
      items: [detIntroText("二阶行列式", "2 × 2 determinants"), detIntroText("有向面积", "Signed area"), detIntroText("符号与零值", "Sign and zero determinant"), detIntroText("与可逆性及方程组的连接", "Invertibility and linear systems")],
    },
    interactive: {
      type: "slot",
      title: detIntroText("实验：行列式仪表", "Explore the determinant"),
      description: detIntroText("拖动两列向量或调节矩阵元素，同步观察图形、公式、倍率与状态。", "Drag the column vectors or adjust the matrix entries. Watch the diagram, calculation, and area factor change together."),
      task: detIntroText("先构造一个明显变形但 det=1 的矩阵，再让 det 穿过 0，最后进入负值区域。", "First make a matrix that changes the shape while keeping det = 1. Then move through det = 0 to a negative determinant."),
      prompts: [
        detIntroText("用剪切预设确认：形状改变时面积倍率仍可保持 1。", "Use the shear preset to see how the shape can change without changing its area."),
        detIntroText("拖动任一列，使两列逐渐共线，观察 det 连续趋近 0。", "Drag either column toward the line of the other and watch det approach zero."),
        detIntroText("继续越过共线位置，比较普通面积与有向面积符号。", "Continue past the collinear position and compare ordinary area with the sign of the signed area."),
        detIntroText("尝试构造 det=2 与 det=−2，比较倍率相同而定向不同的两个状态。", "Construct examples with det = 2 and det = −2. Compare their area scale factors and orientations."),
      ],
    },
    example: {
      title: detIntroText("例题：det=1 为什么不代表没有变换", "How a shear preserves area"),
      question: detIntroText(`设 ${texInline("A=\\begin{bmatrix}1&2\\\\0&1\\end{bmatrix}")}。计算 ${texInline("\\det(A)")}，说明单位正方形的面积、定向和形状怎样变化，并判断 ${texInline("A")} 是否等于单位矩阵。`, `Let ${texInline("A=\\begin{bmatrix}1&2\\\\0&1\\end{bmatrix}")}. Find ${texInline("\\det(A)")} and describe how the image of the unit square compares with the original in area, orientation, and shape. Is ${texInline("A")} the identity?`),
      choices: [
        { correct: true, text: detIntroText(`${texInline("\\det(A)=1")}；面积不变、定向保持，但图形发生剪切，所以 ${texInline("A\\ne E")}。`, `${texInline("\\det(A)=1")}. Area and orientation are preserved, but the shape is sheared, so ${texInline("A\\ne E")}.`) },
        { text: detIntroText(`${texInline("\\det(A)=1")}，因此所有向量都保持不变。`, `${texInline("\\det(A)=1")}, so every vector is fixed.`) },
        { text: detIntroText(`${texInline("\\det(A)=0")}；非零的非对角元会造成塌缩。`, `${texInline("\\det(A)=0")} because a nonzero off-diagonal entry causes collapse.`) },
        { text: detIntroText(`${texInline("\\det(A)=-1")}；剪切必然翻转定向。`, `${texInline("\\det(A)=-1")} because a shear always reverses orientation.`) },
      ],
      steps: [
        detIntroText(`按二阶公式：${texInline("\\det(A)=1\\cdot1-2\\cdot0=1")}。`, `Apply the 2 × 2 formula: ${texInline("\\det(A)=1\\cdot1-2\\cdot0=1")}.`),
        detIntroText("绝对值为 1，所以单位面积仍变为单位面积。", "The absolute value is 1, so the transformed square still has area 1."),
        detIntroText("结果为正，所以有序方向保持；结果非零，所以平面没有塌缩。", "The determinant is positive, so orientation is preserved. It is nonzero, so the image still spans the plane."),
        detIntroText(`第二列由 ${texInline("e_2")} 变为 ${texInline("2e_1+e_2")}，网格发生剪切，因此 ${texInline("A\\ne E")}。`, `The transformation sends ${texInline("e_2")} to ${texInline("2e_1+e_2")}. The grid is sheared, so ${texInline("A\\ne E")}.`),
      ],
    },
    quiz: [
      { question: detIntroText(`${texInline("\\det(A)=2")} 与 ${texInline("\\det(A)=-2")} 的共同点和差别是什么？`, `What are the similarities and differences between ${texInline("\\det(A)=2")} and ${texInline("\\det(A)=-2")}?`), answer: detIntroText("面积倍率都为 2；前者保持定向，后者翻转定向。", "Both double the area. The first preserves orientation; the second reverses it.") },
      { question: detIntroText(`${texInline("\\det(A)=1")} 是否推出 ${texInline("A=E")}？`, `Does ${texInline("\\det(A)=1")} imply ${texInline("A=E")}?`), answer: detIntroText("不能。剪切、旋转等许多非单位矩阵也有行列式 1。", "No. Nontrivial shears and rotations are examples of matrices with determinant 1.") },
      { question: detIntroText("两列共线时为什么得到零行列式？", "Why is the determinant zero when the columns are collinear?"), answer: detIntroText("它们张成的平行四边形高度为零，二维面积消失。", "The parallelogram they span has height zero, so its area is zero.") },
      { question: detIntroText(`二维中 ${texInline("\\det")} 非零与可逆有什么关系？`, `How are a nonzero ${texInline("\\det")} and invertibility related in two dimensions?`), answer: detIntroText(`${texInline("\\det")} 非零表示没有丢失维度，线性变换可逆。`, `A nonzero ${texInline("\\det")} means the columns span the plane, so the transformation is invertible.`) },
    ],
    summary: [
      detIntroText("行列式把倍率、定向和维度是否塌缩压缩进一个标量。", "The determinant records area scaling, orientation, and whether the plane collapses."),
      detIntroText(`二维中 ${texInline("|\\det|")} 是面积倍率，${texInline("\\det")} 的符号记录定向。`, `In two dimensions, ${texInline("|\\det|")} gives the area scale factor, and the sign of ${texInline("\\det")} describes the orientation.`),
      detIntroText(`${texInline("\\det=0")} 对应列向量线性相关，也预告了不可逆与方程组失去唯一解。`, `If ${texInline("\\det=0")}, the columns are linearly dependent. The matrix is not invertible, and the associated system cannot have exactly one solution.`),
      detIntroText(`${texInline("\\det=1")} 只说明有向面积倍率为 1，不说明矩阵等于单位矩阵。`, `The condition ${texInline("\\det=1")} means area and orientation are preserved. A shear is one example with this property.`),
    ],
    bridge: detIntroText("高阶行列式会出现许多乘积项。下一节先解决这些项前面的正负号从哪里来：答案隐藏在排列的奇偶性中。", "Higher-order determinants involve many products. In the next section, use the parity of a permutation to decide which sign each product takes."),
    exercises: [
      detIntroText("构造两个不同的 2 阶矩阵，使它们的行列式都等于 1。", "Construct two different 2 × 2 matrices with determinant 1."),
      detIntroText("画出一个 det<0 的变换，并用箭头标出定向翻转。", "Draw a transformation with det < 0 and use arrows to show the reversed orientation."),
    ],
  });
})();
