const ch2s6 = (zh, en) => window.LAI18n?.english ? en : zh;

defineChapter2Section("cofactor-expansion", {
    englishExtras: { ponders: [{ q: `When expanding along row ${texInline("i")}, does the cofactor ${texInline("A_{ij}")} depend on any entry in that row?`, a: `No. Its minor is formed by deleting row ${texInline("i")}. Within the expansion along this row, changing the row changes only the coefficients ${texInline("a_{ij}")}, not the cofactors.` }] },
  number: "§6",
  textbookSection: ch2s6("行列式按一行（列）展开", "Cofactor Expansion Along a Row or Column"),
  title: ch2s6("行列式按一行（列）展开", "Cofactor Expansion Along a Row or Column"),
  navTitle: ch2s6("按行列展开", "Cofactor Expansion"),
  question: ch2s6("删去一个元素所在的行与列后，为什么剩余的低阶行列式能够重建原行列式？", "How do the smaller determinants obtained by deleting rows and columns add up to the original determinant?"),
  goal: ch2s6("准确区分余子矩阵、余子式与代数余子式；掌握按任意一行或一列展开、交叉恒等式及其来源，并通过非零项数量选择更短路线。", "Distinguish minor submatrices, minors, and cofactors. Expand along any row or column, derive the cross identity, and use zeros to choose a short expansion."),
  tags: [ch2s6("余子式", "Minors"), ch2s6("代数余子式", "Cofactors"), ch2s6("展开定理", "Cofactor expansion theorem")],
  prerequisites: [
    ch2s6("会计算 2 阶行列式，并熟悉代数符号中的行列下标。", "Compute 2×2 determinants and interpret row and column indices."),
    ch2s6("知道一个行列式可以沿不同路线计算而结果不变。", "Recognize that different methods must give the same determinant."),
  ],
  objectives: [
    ch2s6("从 aᵢⱼ 正确构造余子矩阵、余子式 Mᵢⱼ 与代数余子式 Aᵢⱼ。", "Use aᵢⱼ to find the minor submatrix, the minor Mᵢⱼ, and the cofactor Aᵢⱼ."),
    ch2s6("沿任意指定行或列写出完整展开式。", "Write the full expansion along any given row or column."),
    ch2s6("利用零元素比较不同展开路线的计算成本。", "Compare expansion routes by counting how many entries are nonzero."),
    ch2s6("解释同一行展开得到 det(A)，而一行与另一行的代数余子式交叉配对得到 0。", "Explain why pairing a row with its own cofactors gives det(A), while pairing it with the corresponding cofactors of a different row gives zero."),
  ],
  checkpoints: [
    { label: ch2s6("先分清三个对象", "Distinguish the three objects"), text: ch2s6("删行删列得到矩阵；对它取行列式得到 Mᵢⱼ；再乘位置符号得到 Aᵢⱼ。", "Delete a row and column to obtain a submatrix. Take its determinant to get Mᵢⱼ, then apply the checkerboard sign to get Aᵢⱼ.") },
    { label: ch2s6("再看符号棋盘", "Check the sign pattern"), text: ch2s6("位置符号由 (−1)ⁱ⁺ʲ 决定，不能仅凭余子式本身判断正负。", "The positional sign is (−1)ⁱ⁺ʲ. The sign of the cofactor also depends on the value of the minor.") },
    { label: ch2s6("最后选择路线", "Choose an expansion"), text: ch2s6("所有行列都能展开，但零越多，需要计算的低阶行列式越少。", "Any row or column works. More zeros mean fewer smaller determinants to compute.") },
  ],
  intro:
    ch2s6(`选中 ${texInline("a_{ij}")} 后删去第 ${texInline("i")} 行与第 ${texInline("j")} 列，剩余矩阵的行列式记为 ${texInline("M_{ij}")}；再乘位置符号 ${texInline("(-1)^{i+j}")} 得到代数余子式 ${texInline("A_{ij}")}。一行或一列中的元素与对应代数余子式配对求和，就得到原行列式。这里最容易混淆的是三个对象的类型与符号。`, `Choose an entry ${texInline("a_{ij}")}. Delete row ${texInline("i")} and column ${texInline("j")} and take the determinant of the remaining submatrix to get the minor ${texInline("M_{ij}")}. Multiply by the positional sign ${texInline("(-1)^{i+j}")} to get the cofactor ${texInline("A_{ij}")}. Along any row or column, multiply each entry by its cofactor and add the products to recover the determinant. Keep the submatrix, its determinant, and the signed minor distinct.`),
  concepts: [
    { label: ch2s6("余子矩阵", "Minor submatrix"), text: ch2s6("删去第 i 行、第 j 列后得到的 (n−1) 阶矩阵。", "The square submatrix of order n−1 left after deleting row i and column j.") },
    { label: ch2s6("余子式", "Minor"), text: ch2s6(`${texInline("M_{ij}")} 是余子矩阵的行列式，是标量。`, `${texInline("M_{ij}")} is the determinant of the minor submatrix, so it is a scalar.`) },
    { label: ch2s6("代数余子式", "Cofactor"), text: ch2s6(`${texInline("A_{ij}=(-1)^{i+j}M_{ij}")}。`, `${texInline("A_{ij}=(-1)^{i+j}M_{ij}")}.`) },
    { label: ch2s6("按行展开", "Row expansion"), text: ch2s6(`${texInline("\\det(A)=\\sum_{j=1}^{n}a_{ij}A_{ij}")}。`, `${texInline("\\det(A)=\\sum_{j=1}^{n}a_{ij}A_{ij}")}.`) },
    { label: ch2s6("按列展开", "Column expansion"), text: ch2s6(`${texInline("\\det(A)=\\sum_{i=1}^{n}a_{ij}A_{ij}")}。`, `${texInline("\\det(A)=\\sum_{i=1}^{n}a_{ij}A_{ij}")}.`) },
    { label: ch2s6("交叉恒等式", "Cross identity"), text: ch2s6(`当 ${texInline("r\\ne s")} 时，第 r 行元素与第 s 行对应代数余子式的乘积之和为 0。`, `For ${texInline("r\\ne s")}, multiply the entries of row r by the corresponding cofactors of row s and sum the products. The result is zero.`) },
    { label: ch2s6("递归结构", "Recursive structure"), text: ch2s6("n 阶行列式被拆成若干 (n−1) 阶行列式，因此展开可以递归进行。", "The determinant of order n is expressed using determinants of order n−1, so expansion can be applied recursively.") },
  ],
  textbook: {
    reference: ch2s6("北大版《高等代数》第二章 §6", "Advanced Algebra (Peking University edition), Chapter 2 §6"),
    page: "",
    items: [ch2s6("余子矩阵与余子式", "Minor submatrices and minors"), ch2s6("代数余子式", "Cofactors"), ch2s6("按行列展开", "Row and column expansions"), ch2s6("交叉恒等式", "Cross identity")],
  },
  interactive: {
    type: "slot",
    title: ch2s6("实验：余子式展开板", "Lab: Explore cofactor expansion"),
    description: ch2s6("点击元素观察删行删列、符号棋盘与代数余子式；切换展开方向比较非零项数量。", "Select an entry to see the deleted row and column, the checkerboard sign, and the cofactor. Compare the number of terms you need to compute for different expansions."),
    task: ch2s6("找出示例矩阵中展开成本最低的行或列，并完成全部非零项。", "Find a row or column that minimizes the work in the example. Compute each term whose matrix entry is nonzero."),
    prompts: [
      ch2s6("点击任意元素，区分余子矩阵、余子式和代数余子式。", "Select any entry and distinguish its minor submatrix, its minor, and its cofactor."),
      ch2s6("对照棋盘符号，解释 A₂₃ 为什么带负号。", "Use the checkerboard to explain why the positional sign for A₂₃ is negative."),
      ch2s6("切换按行与按列路线，比较需要计算的非零项数量。", "Switch between rows and columns to compare how many terms you need to compute."),
      ch2s6("选择最短路线后核对展开和与直接行列式值。", "Choose a short route and check that your sum agrees with the determinant."),
      ch2s6("观察界面如何省略零项，同时保持展开式的符号清晰。", "Notice how the display marks terms with zero coefficients and keeps the signs of the other terms clear."),
    ],
  },
  example: {
    title: ch2s6("例题：选择零最多的方向展开", "Worked example: Expand where there are the most zeros"),
    question: ch2s6(`计算 ${texInline("\\det\\begin{bmatrix}1&2&0\\\\0&3&0\\\\4&5&6\\end{bmatrix}")}，并说明为什么所选展开方向最省步骤。`, `Compute ${texInline("\\det\\begin{bmatrix}1&2&0\\\\0&3&0\\\\4&5&6\\end{bmatrix}")}. Explain why your choice of row or column minimizes the work.`),
    choices: [
      { correct: true, text: ch2s6(`沿第 2 行或第 3 列都只需一个非零项，结果为 ${texInline("18")}。`, `Expanding along row 2 or column 3 leaves just one nonzero term and gives ${texInline("18")}.`) },
      { text: ch2s6("必须沿第 1 行展开，结果为 0。", "You must expand along row 1 and the determinant is zero.") },
      { text: ch2s6("有零元素的行整体贡献为 0，所以结果为 0。", "A row with a zero entry contributes nothing, so the determinant is zero.") },
      { text: ch2s6("代数余子式始终等于余子式，无需位置符号。", "A cofactor always equals its minor; the positional sign is unnecessary.") },
    ],
    steps: [
      ch2s6(`第 2 行只有 ${texInline("a_{22}=3")} 非零，第 3 列也只有 ${texInline("a_{33}=6")} 非零，两条路线成本相同。`, `Row 2 has only ${texInline("a_{22}=3")} nonzero, and column 3 has only ${texInline("a_{33}=6")} nonzero. Each expansion requires only one minor.`),
      ch2s6(`沿第 2 行：位置符号 ${texInline("(-1)^{2+2}=1")}。`, `Expand along row 2. The positional sign for its surviving term is ${texInline("(-1)^{2+2}=1")}.`),
      ch2s6(`余子式 ${texInline("M_{22}=\\det\\begin{bmatrix}1&0\\\\4&6\\end{bmatrix}=6")}。`, `The minor is ${texInline("M_{22}=\\det\\begin{bmatrix}1&0\\\\4&6\\end{bmatrix}=6")}.`),
      ch2s6(`所以 ${texInline("\\det(A)=3\\cdot6=18")}。`, `Therefore ${texInline("\\det(A)=3\\cdot6=18")}.`),
      ch2s6("其余两个元素为零，对应项可以省略，但并不意味着整行贡献为零。", "The other two entries are zero, so their terms can be skipped. The remaining term still contributes 18."),
    ],
  },
  quiz: [
    { question: ch2s6(`${texInline("A_{23}")} 的位置符号是多少？`, `What is the positional sign for ${texInline("A_{23}")}?`), answer: ch2s6(`${texInline("(-1)^{2+3}=-1")}。`, `${texInline("(-1)^{2+3}=-1")}.`) },
    { question: ch2s6("为什么通常选择零最多的行或列展开？", "Why is it usually best to expand along a row or column with the most zeros?"), answer: ch2s6("零项无需计算对应余子式，子问题数量更少。", "For a zero entry, its product with its cofactor is zero, so you can skip that smaller determinant.") },
    { question: ch2s6("一行中有一个零，能否推出整个行列式为零？", "Does one zero entry in a row force the whole determinant to be zero?"), answer: ch2s6("不能；只会消去该元素对应的一个展开项。", "No. It removes only the corresponding term in that row expansion.") },
    { question: ch2s6("一行元素与另一行对应的代数余子式配对为什么为零？", "Why does pairing entries of one row with the cofactors of a different row sum to zero?"), answer: ch2s6("可把前一行复制到后一行，展开得到一个含两行相同的行列式，因此为零。", "Copy the first row into the second row's place and expand along the replaced row. Its cofactors are unchanged because they delete that row. The new determinant vanishes because two rows are equal.") },
  ],
  summary: [
    ch2s6("删行删列产生余子矩阵，取其行列式得到余子式，再加入位置符号得到代数余子式。", "Delete a row and column to obtain a minor submatrix. Take its determinant for the minor, then multiply by the positional sign for the cofactor."),
    ch2s6("按任意一行或列展开都能恢复原行列式。", "Expansion along any row or column gives the original determinant."),
    ch2s6("展开方向决定计算量，零多的方向通常更短。", "The choice of row or column affects the effort. More zeros usually mean less work."),
    ch2s6("交叉恒等式来自把一行复制到另一行后出现相同行列式。", "The cross identity follows by replacing a row with a copy of another row, making the new determinant zero."),
  ],
  bridge: ch2s6("代数余子式不仅能计算行列式，还能把方程组中的某个未知量单独抽出来。下一节由此进入克拉默法则。", "Cofactors can also isolate one unknown in a system of equations. That is the idea behind Cramer's rule in the next section."),
  exercises: [
    ch2s6("对同一矩阵分别按第 2 行和第 3 列展开，核对两条路线。", "Expand the same determinant along row 2 and column 3. Compare the results."),
    ch2s6("构造一个矩阵，使按某一行展开只需计算一个二阶余子式。", "Construct a 3×3 matrix for which one row expansion requires computing only one 2×2 minor."),
  ],
});