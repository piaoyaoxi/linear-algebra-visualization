const ch2s7 = (zh, en) => window.LAI18n?.english ? en : zh;

defineChapter2Section("cramer-rule", {
  englishExtras: { ponders: [{
    q: "Can you use Cramer's rule when there are fewer equations than unknowns?",
    a: "No. The coefficient matrix is not square, so its determinant is not defined.",
  }] },
  number: "§7",
  textbookSection: ch2s7("克拉默（Cramer）法则", "Cramer's Rule"),
  title: ch2s7("克拉默（Cramer）法则", "Cramer's Rule"),
  navTitle: ch2s7("克拉默法则", "Cramer's Rule"),
  question: ch2s7(`为什么把系数矩阵的第 ${texInline("i")} 列换成常数列后，两个行列式的比值恰好给出第 ${texInline("i")} 个未知量？`, `Why does replacing column ${texInline("i")} of the coefficient matrix with the right-hand-side vector yield a determinant ratio equal to unknown ${texInline("i")}?`),
  goal: ch2s7(`在 ${texInline("\\det(A)\\ne0")} 的前提下构造替换矩阵 ${texInline("A_i")}，理解 ${texInline("x_i=\\det(A_i)/\\det(A)")} 的列线性推导与二维有向面积比，并正确区分 ${texInline("\\det(A)=0")} 时的无解与无穷多解。`, `For ${texInline("\\det(A)\\ne0")}, construct the replacement matrix ${texInline("A_i")}. Derive ${texInline("x_i=\\det(A_i)/\\det(A)")} by linearity and interpret it as a signed area ratio. When ${texInline("\\det(A)=0")}, distinguish between an inconsistent real system and one with infinitely many solutions.`),
  tags: [ch2s7("克拉默法则", "Cramer's rule"), ch2s7("替换列", "Column replacement"), ch2s7("唯一解", "Unique solution")],
  prerequisites: [
    ch2s7("会把 Ax=b 写成 b=x₁a₁+⋯+xₙaₙ，其中 aᵢ 是 A 的列。", "Rewrite Ax = b as b = x₁a₁ + ⋯ + xₙaₙ, where aᵢ is column i of A."),
    ch2s7("熟悉行列式对单独一列的线性以及重复列时行列式为零。", "Use linearity in one column and the fact that a determinant with repeated columns is zero."),
  ],
  objectives: [
    ch2s7("正确构造 Aᵢ，并说明为什么替换的是列而不是行。", "Construct Aᵢ and explain why the formula replaces a column rather than a row."),
    ch2s7("由列线性推导 det(Aᵢ)=xᵢdet(A)。", "Use linearity in a column to derive det(Aᵢ) = xᵢ det(A)."),
    ch2s7("用二维有向面积比解释克拉默公式。", "Interpret Cramer's rule as a ratio of signed areas in the plane."),
    ch2s7("在 D=0 时停止使用比值公式，并继续判断无解或无穷多解。", "When D = 0, abandon the ratio formula and determine whether the real system has no solution or infinitely many."),
    ch2s7("说明克拉默法则的理论价值与大规模数值计算局限。", "Explain the theoretical value of Cramer's rule and why elimination is preferable for large numerical systems."),
  ],
  checkpoints: [
    { label: ch2s7("先看列组合", "Read the column combination"), text: ch2s7("Ax=b 的本质是 b 由 A 的列向量线性组合得到，未知量就是这组基下的坐标。", "Ax = b asks for coefficients that combine the columns of A to give b. When the columns form a basis, those coefficients are the coordinates of b in that basis.") },
    { label: ch2s7("再替换一列", "Replace one column"), text: ch2s7("把 b 放进第 i 列，利用该列线性展开；含重复列的项全部消失。", "Put b in column i and use linearity in that column. Every term with a repeated column vanishes.") },
    { label: ch2s7("最后检查分母", "Check the denominator"), text: ch2s7("只有 det(A)≠0 才能相除；D=0 时必须回到列空间或消元判断相容性。", "You can divide only if det(A) ≠ 0. If D = 0, use the column space or elimination to decide whether the system is consistent.") },
  ],
  intro:
    ch2s7(`方程 ${texInline("Ax=b")} 表示常数向量 ${texInline("b")} 是 ${texInline("A")} 的列向量的线性组合。当 ${texInline("\\det(A)\\ne0")} 时，这组列向量构成一组基，坐标唯一。把第 ${texInline("i")} 列替换成 ${texInline("b")} 后，行列式的分别线性会自动留下系数 ${texInline("x_i")}。公式中的分母正是唯一解存在的结构条件。`, `The equation ${texInline("Ax=b")} asks us to express the right-hand-side vector ${texInline("b")} as a linear combination of the columns of ${texInline("A")}. If ${texInline("\\det(A)\\ne0")}, those columns form a basis and the coordinates are unique. Replacing column ${texInline("i")} with ${texInline("b")} and applying linearity in that column isolates the coefficient ${texInline("x_i")}. A nonzero denominator is exactly the condition for a unique solution.`),
  videoPlan: {
    title: ch2s7("克拉默法则为什么是有向体积比", "Why Cramer's rule uses ratios of signed volumes"),
    duration: ch2s7("约 2 分钟", "About 2 minutes"),
    scenes: [
      ch2s7("把 b 写成 A 的列向量线性组合。", "Express b as a linear combination of the columns of A."),
      ch2s7("在第 i 列放入 b，并用该列的线性展开。", "Place b in column i and apply linearity in that column."),
      ch2s7("含重复列的项消失，只留下 xᵢdet(A)。", "Terms with repeated columns vanish, leaving only xᵢ det(A)."),
      ch2s7("在二维画面中比较替换列后的有向面积与原基底面积。", "In the plane, compare the signed areas before and after replacing a column."),
      ch2s7("展示 det(A)=0 时基底塌缩，比例公式失去分母，并分出相容与不相容两种情况。", "When det(A) = 0, the column space has lower dimension and the ratio is undefined. Distinguish consistent from inconsistent systems."),
    ],
  },
  concepts: [
    { label: ch2s7("前提", "Hypotheses"), text: ch2s7(`${texInline("A")} 为 n 阶方阵且 ${texInline("\\det(A)\\ne0")}。`, `${texInline("A")} is square of order n and ${texInline("\\det(A)\\ne0")}.`) },
    { label: ch2s7("列组合", "Column combination"), text: ch2s7(`${texInline("b=x_1a_1+\\cdots+x_na_n")}，其中 ${texInline("a_i")} 是 A 的第 i 列。`, `${texInline("b=x_1a_1+\\cdots+x_na_n")}, where ${texInline("a_i")} is column i of A.`) },
    { label: ch2s7("替换矩阵", "Replacement matrix"), text: ch2s7(`${texInline("A_i")} 由把 ${texInline("A")} 的第 i 列替换成 ${texInline("b")} 得到。`, `Form ${texInline("A_i")} by replacing column i of ${texInline("A")} with ${texInline("b")}.`) },
    { label: ch2s7("核心等式", "Key identity"), text: ch2s7(`${texInline("\\det(A_i)=x_i\\det(A)")}。`, `${texInline("\\det(A_i)=x_i\\det(A)")}.`) },
    { label: ch2s7("公式", "Formula"), text: ch2s7(`${texInline("x_i=\\dfrac{\\det(A_i)}{\\det(A)}")}。`, `${texInline("x_i=\\dfrac{\\det(A_i)}{\\det(A)}")}.`) },
    { label: ch2s7("二维解释", "Geometry in the plane"), text: ch2s7("替换列后的有向面积与原基底面积之比给出对应坐标。", "The ratio of the new signed area to the original signed area gives the corresponding coordinate.") },
    { label: ch2s7("奇异边界", "Singular case"), text: ch2s7(`${texInline("\\det(A)=0")} 时公式不可用；方程组可能无解，也可能有无穷多解。`, `If ${texInline("\\det(A)=0")}, the ratio is undefined. Over the reals, the system has either no solution or infinitely many solutions.`) },
  ],
  textbook: {
    reference: ch2s7("北大版《高等代数》第二章 §7", "Advanced Algebra (Peking University edition), Chapter 2 §7"),
    page: "",
    items: [ch2s7("克拉默法则", "Cramer's rule"), ch2s7("列线性证明", "Proof by linearity in one column"), ch2s7("齐次方程组推论", "Consequence for homogeneous systems"), ch2s7("适用边界与相容性", "Singular and consistent systems")],
  },
  interactive: {
    type: "slot",
    title: ch2s7("实验：替换列与克拉默步进", "Lab: Explore Cramer's rule by replacing columns"),
    description: ch2s7("调节系数列与 b，实时比较 D、D₁、D₂、坐标重构与残差；在 D=0 时判断无解或无穷多解。", "Adjust the columns and b to compare D, D₁, D₂, the reconstructed vector, and the residual. When D = 0, distinguish no solution from infinitely many."),
    task: ch2s7("先求解示例方程组，再把两列拖成共线，分别构造相容与不相容的 b。", "Solve the example. Then drag the two columns until they are collinear and choose b first on, then off, their common line."),
    prompts: [
      ch2s7("确认 D 非零，再读取 D₁/D 与 D₂/D。", "Confirm D is nonzero before reading D₁/D and D₂/D."),
      ch2s7("观察 x₁a₁+x₂a₂ 是否重新得到 b，并检查残差。", "Check that x₁a₁ + x₂a₂ reconstructs b and yields a zero residual."),
      ch2s7("让 D 接近 0，观察比值为什么对小变化变得敏感。", "Bring the columns close to parallel and see how a small change in b can produce a large change in the solution."),
      ch2s7("切换 D=0 且相容的预设，确认出现无穷多解。", "Choose the consistent preset with D = 0. Check that it has infinitely many solutions."),
      ch2s7("切换 D=0 且不相容的预设，确认出现无解。", "Choose the inconsistent preset with D = 0. Check that it has no solution."),
    ],
  },
  example: {
    title: ch2s7("例题：二元克拉默法则与回代验证", "Worked example: Solve a 2×2 system and check by substitution"),
    question: ch2s7(`解方程组 ${texInline("2x+y=5")}，${texInline("x+3y=5")}，并用回代验证结果。`, `Solve ${texInline("2x+y=5")} and ${texInline("x+3y=5")}, then verify the solution by substitution.`),
    choices: [
      { correct: true, text: ch2s7(`${texInline("D=5,D_1=10,D_2=5")}，所以 ${texInline("x=2,y=1")}。`, `${texInline("D=5,D_1=10,D_2=5")}, so ${texInline("x=2,y=1")}.`) },
      { text: ch2s7(`${texInline("x=1,y=2")}。`, `${texInline("x=1,y=2")}.`) },
      { text: ch2s7(`${texInline("D=0")}，克拉默法则不可用。`, `${texInline("D=0")}, so Cramer’s rule does not apply.`) },
      { text: ch2s7("出现行列式就说明方程组无解。", "The presence of determinants means the system has no solution.") },
    ],
    steps: [
      ch2s7(`系数矩阵 ${texInline("A=\\begin{bmatrix}2&1\\\\1&3\\end{bmatrix}")}，${texInline("D=6-1=5\\ne0")}，因此有唯一解。`, `The coefficient matrix is ${texInline("A=\\begin{bmatrix}2&1\\\\1&3\\end{bmatrix}")}. Since ${texInline("D=6-1=5\\ne0")}, the solution is unique.`),
      ch2s7(`替换第 1 列：${texInline("D_1=\\det\\begin{bmatrix}5&1\\\\5&3\\end{bmatrix}=10")}，所以 ${texInline("x=2")}。`, `Replace column 1: ${texInline("D_1=\\det\\begin{bmatrix}5&1\\\\5&3\\end{bmatrix}=10")}, so ${texInline("x=2")}.`),
      ch2s7(`替换第 2 列：${texInline("D_2=\\det\\begin{bmatrix}2&5\\\\1&5\\end{bmatrix}=5")}，所以 ${texInline("y=1")}。`, `Replace column 2: ${texInline("D_2=\\det\\begin{bmatrix}2&5\\\\1&5\\end{bmatrix}=5")}, so ${texInline("y=1")}.`),
      ch2s7(`回代：${texInline("2\\cdot2+1=5")}，${texInline("2+3\\cdot1=5")}，两个方程均成立。`, `Substitute: ${texInline("2\\cdot2+1=5")} and ${texInline("2+3\\cdot1=5")}. Both equations hold.`),
      ch2s7(`几何上，${texInline("b=2a_1+a_2")}；两个行列式之比分别读出这两个坐标。`, `Geometrically, ${texInline("b=2a_1+a_2")}. The two determinant ratios give these coordinates.`),
    ],
  },
  quiz: [
    { question: ch2s7("克拉默法则的必要前提是什么？", "What conditions does Cramer's rule require?"), answer: ch2s7("系数矩阵为方阵且行列式非零。", "The coefficient matrix must be square with nonzero determinant.") },
    { question: ch2s7(`${texInline("A_2")} 怎样构造？`, `How do you construct ${texInline("A_2")}?`), answer: ch2s7(`把 ${texInline("A")} 的第 2 列替换成 ${texInline("b")}，其余列保持不变。`, `Replace column 2 of ${texInline("A")} with ${texInline("b")}, leaving the other columns unchanged.`) },
    { question: ch2s7(`${texInline("D=0")} 是否必然无解？`, `Does ${texInline("D=0")} force the system to have no solution?`), answer: ch2s7("不必然，也可能有无穷多解。", "No. A consistent real system with a singular coefficient matrix has infinitely many solutions.") },
    { question: ch2s7(`齐次方程 ${texInline("Ax=0")} 在 ${texInline("\\det(A)\\ne0")} 时有几个解？`, `How many solutions does the homogeneous system ${texInline("Ax=0")} have if ${texInline("\\det(A)\\ne0")}?`), answer: ch2s7("只有零解。", "Only the zero solution.") },
  ],
  summary: [
    ch2s7(`${texInline("\\det(A)")} 非零时，${texInline("A")} 的列构成基，方程组有唯一坐标。`, `When ${texInline("\\det(A)")} is nonzero, the columns of ${texInline("A")} form a basis, so the solution coordinates are unique.`),
    ch2s7(`替换第 ${texInline("i")} 列并利用列线性可得 ${texInline("\\det(A_i)=x_i\\det(A)")}。`, `Replace column ${texInline("i")} and apply linearity in that column to obtain ${texInline("\\det(A_i)=x_i\\det(A)")}.`),
    ch2s7(`二维中，${texInline("D_i/D")} 是替换列后有向面积与原基底有向面积之比。`, `In the plane, ${texInline("D_i/D")} is the ratio of the signed area after replacing column i to the original signed area.`),
    ch2s7(`${texInline("D=0")} 时应停止使用克拉默公式，回到列空间、秩或消元判断无解与无穷多解。`, `When ${texInline("D=0")}, use the column space, rank, or elimination to decide whether the real system has no solution or infinitely many.`),
  ],
  bridge: ch2s7("最后一节把‘沿一行展开’推广到多个行的子式配对，并证明连续两个线性变换的有向体积倍率相乘。", "The last section extends row expansion to multiple rows and proves that signed volume factors multiply when linear transformations are composed."),
  exercises: [
    ch2s7("对一个 3×3 方程组写出 A₁、A₂、A₃ 的结构。", "Write the replacement matrices A₁, A₂, and A₃ for a 3×3 system."),
    ch2s7("分别构造 D=0 且无解、D=0 且有无穷多解的二元方程组。", "Construct two 2×2 systems with D = 0, one with no solution and one with infinitely many solutions."),
  ],
});