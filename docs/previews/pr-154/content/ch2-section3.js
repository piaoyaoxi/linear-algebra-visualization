const ch2s3 = (zh, en) => window.LAI18n?.english ? en : zh;

defineChapter2Section("n-order-determinant", {
    englishExtras: {
 figures: [{ key: "det3-rooks", caption: "The six terms of a 3×3 determinant. Each row and column contains exactly one dot. Read the column numbers to get the permutation: the top three are even (+), and the bottom three are odd (−)." }],
 ponders: [{
  q: `In the expansion of a determinant of order ${texInline("n")}, where ${texInline(String.raw`n\ge2`)}, how many terms contain ${texInline("a_{11}a_{22}")}?`,
  a: `${texInline("(n-2)!")} terms. The first two rows already use the first two columns, so the remaining ${texInline("n-2")} rows can use the remaining columns in any order.`,
 }],
},
  number: "§3",
  textbookSection: ch2s3("n 阶行列式", "Determinants of Order n"),
  title: ch2s3("n 阶行列式", "Determinants of Order n"),
  navTitle: ch2s3("n 阶行列式", "Determinants of Order n"),
  question: ch2s3(`怎样把二阶公式推广到 ${texInline("n")} 阶，同时保证每个乘积项恰好使用每一行和每一列一次？`, `How can we extend the 2×2 formula to order ${texInline("n")} while taking exactly one entry from each row and each column in every product?`),
  goal: ch2s3(`从取项网格建立 Leibniz 定义，解释 ${texInline("n!")} 个合法项的来源、排列符号的作用，并从一般定义还原二阶、三阶与三角行列式。`, `Use the selection grid to build the Leibniz definition. Explain where the ${texInline("n!")} admissible terms come from and how permutation signs enter, then derive the formulas for 2×2, 3×3, and triangular determinants.`),
  tags: [ch2s3("Leibniz 公式", "Leibniz formula"), ch2s3("合法取项", "Admissible selections"), ch2s3("排列求和", "Sum over permutations")],
  prerequisites: [
    ch2s3("会判断一个排列的奇偶性，并能写出其符号。", "Determine the parity of a permutation and give its sign."),
    ch2s3("理解‘每行每列各取一个元素’是两个同时满足的条件。", "Recognize that selecting one entry per row and selecting one per column are separate requirements."),
  ],
  objectives: [
    ch2s3("从一个排列写出唯一对应的乘积项与符号。", "Write the unique product and its sign for a given permutation."),
    ch2s3("判断给定乘积是否属于行列式定义中的合法项，并指出违反了哪一条条件。", "Decide whether a product is admissible in the determinant expansion and identify any condition it violates."),
    ch2s3("用 Leibniz 公式还原二阶与三阶展开。", "Use the Leibniz formula to derive the 2×2 and 3×3 expansions."),
    ch2s3("证明上三角行列式只剩恒等排列项。", "Prove that only the identity-permutation term can be nonzero in an upper triangular determinant."),
  ],
  checkpoints: [
    { label: ch2s3("先生成路径", "Build a path"), text: ch2s3("逐行选元素，并锁定已经使用的列；完整路径恰好对应一个排列。", "Choose one entry per row, locking each column once it is used. A complete path corresponds to exactly one permutation.") },
    { label: ch2s3("再附加符号", "Assign a sign"), text: ch2s3("由列指标排列的奇偶性决定该乘积项取正号还是负号。", "The parity of the column permutation determines whether the product has a plus or minus sign.") },
    { label: ch2s3("最后利用结构", "Use the matrix structure"), text: ch2s3("矩阵中的零会让许多合法项消失；三角结构因此把 n! 项压缩成一项。", "Zeros can make many admissible terms vanish. In a triangular matrix, only one of the n! terms can survive.") },
  ],
  intro:
    ch2s3(`${texInline("n")} 阶行列式把所有合法取项放在一起求和。合法意味着每一行恰取一个元素、每一列也恰取一个元素；列指标因此形成排列，上一节的奇偶性为每一项提供符号。定义允许某个合法项因选中零元素而贡献 0，但不允许重复行或重复列。`, `The determinant of order ${texInline("n")} is a signed sum over all admissible selections. Each selection picks exactly one entry from each row and each column. The column indices therefore form a permutation, and its parity, as in the previous section, gives the sign. An admissible term can contribute zero if it contains a zero entry, but it can never reuse a row or column.`),
  videoPlan: {
    title: ch2s3("从取项路径到 n 阶定义", "From selection paths to the general definition"),
    duration: ch2s3("约 2 分钟", "About 2 minutes"),
    scenes: [
      ch2s3("在 3×3 网格中逐行选择元素，同时锁定已用列。", "Choose entries row by row in a 3×3 grid, locking the columns already used."),
      ch2s3("把选择路径读成排列，计算逆序数与符号。", "Read the path as a permutation and find its inversion count and sign."),
      ch2s3("汇总六条路径，得到三阶六项。", "Collect the six paths to obtain the six terms of the 3×3 determinant."),
      ch2s3("切换上三角矩阵，让五条合法路径因零元素消失。", "Switch to an upper triangular matrix and watch five admissible terms vanish because of zero entries."),
      ch2s3("把图像压缩成一般 n 阶求和公式。", "Express the picture as a single summation formula for order n."),
    ],
  },
  concepts: [
    { label: ch2s3("Leibniz 定义", "Leibniz definition"), text: ch2s3(`${texInline("\\det(A)=\\sum_{\\sigma\\in S_n}\\operatorname{sgn}(\\sigma)\\prod_{i=1}^{n}a_{i,\\sigma(i)}")}。`, `${texInline("\\det(A)=\\sum_{\\sigma\\in S_n}\\operatorname{sgn}(\\sigma)\\prod_{i=1}^{n}a_{i,\\sigma(i)}")}.`) },
    { label: ch2s3("求和范围", "Index set"), text: ch2s3(`${texInline("S_n")} 是 ${texInline("1,\\ldots,n")} 的全部排列组成的集合。`, `${texInline("S_n")} is the set of all permutations of ${texInline("1,\\ldots,n")}.`) },
    { label: ch2s3("合法取项", "Admissible selections"), text: ch2s3("每项从每一行、每一列各取一个元素；只满足其中一条仍然不合法。", "Each term picks one entry from every row and every column. Satisfying just one condition is insufficient.") },
    { label: ch2s3("项数", "Number of terms"), text: ch2s3(`列指标共有 ${texInline("n!")} 个排列，所以形式上有 ${texInline("n!")} 个带符号乘积项。`, `There are ${texInline("n!")} permutations of the column indices, giving ${texInline("n!")} signed products in the formal expansion.`) },
    { label: ch2s3("零贡献", "Zero contributions"), text: ch2s3("合法项可以含零元素而贡献 0；‘合法’描述下标结构，不保证数值非零。", "An admissible term that contains a zero entry contributes zero. Admissibility concerns the indices, not the value of the product.") },
    { label: ch2s3("三角结构", "Triangular structure"), text: ch2s3("上三角矩阵中只有恒等排列项可能非零，因此行列式等于主对角线乘积。", "For an upper triangular matrix, only the identity-permutation term can be nonzero, so the determinant is the product of the main diagonal entries.") },
  ],
  textbook: {
    reference: ch2s3("北大版《高等代数》第二章 §3", "Advanced Algebra (Peking University edition), Chapter 2 §3"),
    page: "",
    items: [ch2s3("n 阶定义", "Definition for order n"), ch2s3("二阶与三阶特例", "The 2×2 and 3×3 cases"), ch2s3("三角行列式", "Triangular determinants"), ch2s3("n 维有向体积定位", "Connection to signed n-dimensional volume")],
  },
  interactive: {
    type: "slot",
    title: ch2s3("实验：取项网格与排列项生成器", "Lab: Build a determinant term"),
    description: ch2s3("逐行选择矩阵元素，系统同步生成排列、逆序数、符号与乘积项。", "Choose matrix entries row by row to see the resulting permutation, its sign, and the corresponding product."),
    task: ch2s3("构造排列 231 对应的项，再故意尝试重复使用一列，解释为什么该路径不合法。", "Build the term for permutation 231. Then try to reuse a column and explain why the resulting selection would be inadmissible."),
    prompts: [
      ch2s3("每一行选择一个元素，已使用的列会锁定。", "Choose one entry per row. A column locks once you use it."),
      ch2s3("完成路径后核对排列、逆序数和符号。", "Complete the path, count the inversions, then check the displayed sign."),
      ch2s3("点击六项列表，比较三正三负的结构。", "Select terms in the list and compare the three with plus signs and the three with minus signs."),
      ch2s3("切换三角矩阵预设，观察哪些合法路径因零元素而消失。", "Switch to the upper triangular matrix and see which admissible terms vanish."),
      ch2s3("比较‘路径不合法’与‘路径合法但贡献为零’这两种情况。", "Compare an inadmissible selection with an admissible term that contributes zero."),
    ],
  },
  example: {
    title: ch2s3("例题：合法项需要同时满足行条件与列条件", "Worked example: Check both rows and columns"),
    question: ch2s3(`对一般 3 阶矩阵，写出排列 ${texInline("231")} 对应的项与符号；说明 ${texInline("a_{11}a_{12}a_{23}")} 为什么不属于定义中的合法项。`, `For a general 3×3 matrix, give the product and its sign for permutation ${texInline("231")}. Explain why ${texInline("a_{11}a_{12}a_{23}")} is not an admissible term.`),
    choices: [
      { correct: true, text: ch2s3(`对应 ${texInline("+a_{12}a_{23}a_{31}")}；后一乘积在第 1 行取了两个元素，并且完全没有从第 3 行取元素。`, `The term is ${texInline("+a_{12}a_{23}a_{31}")}. The other product picks two entries from row 1 and none from row 3.`) },
      { text: ch2s3(`对应 ${texInline("-a_{12}a_{23}a_{31}")}，因为 ${texInline("231")} 是奇排列。`, `The term is ${texInline("-a_{12}a_{23}a_{31}")} because ${texInline("231")} is odd.`) },
      { text: ch2s3(`对应 ${texInline("+a_{11}a_{22}a_{33}")}。`, `The term is ${texInline("+a_{11}a_{22}a_{33}")}.`) },
      { text: ch2s3(`${texInline("a_{11}a_{12}a_{23}")} 使用了三列，所以自动是合法项。`, `${texInline("a_{11}a_{12}a_{23}")} uses three columns, so it must be admissible.`) },
    ],
    steps: [
      ch2s3(`${texInline("231")} 表示第 1 行取第 2 列、第 2 行取第 3 列、第 3 行取第 1 列。`, `${texInline("231")} selects column 2 in row 1, column 3 in row 2, and column 1 in row 3.`),
      ch2s3(`因此乘积为 ${texInline("a_{12}a_{23}a_{31}")}。`, `The product is therefore ${texInline("a_{12}a_{23}a_{31}")}.`),
      ch2s3(`${texInline("231")} 有两个逆序，属于偶排列，所以符号为正。`, `${texInline("231")} has two inversions, so it is even and has a plus sign.`),
      ch2s3(`${texInline("a_{11}a_{12}a_{23}")} 虽然使用了第 1、2、3 列各一次，却在第 1 行取了两个元素并遗漏第 3 行；列条件满足而行条件失败，仍然不合法。`, `${texInline("a_{11}a_{12}a_{23}")} uses each of columns 1, 2, and 3 once, but takes two entries from row 1 and skips row 3. It satisfies the column condition but fails the row condition, so it is inadmissible.`),
    ],
  },
  quiz: [
    { question: ch2s3(`${texInline("n")} 阶定义中为什么出现 ${texInline("n!")} 个项？`, `Why does the expansion of a determinant of order ${texInline("n")} contain ${texInline("n!")} terms?`), answer: ch2s3(`因为合法取项与 ${texInline("n")} 个列指标的排列一一对应。`, `Admissible selections correspond one-to-one to permutations of the ${texInline("n")} column indices.`) },
    { question: ch2s3("对角线法则可以直接推广到四阶吗？", "Can you apply the diagonal rule directly to a 4×4 determinant?"), answer: ch2s3("不能，它只适用于二阶与三阶。", "No. The familiar diagonal rules apply only to the 2×2 and 3×3 cases.") },
    { question: ch2s3("一个合法项含有零元素时，它会怎样？", "What happens when an admissible term contains a zero entry?"), answer: ch2s3("它仍是定义中的合法项，但数值贡献为 0。", "It is still admissible, but its contribution is zero.") },
    { question: ch2s3("上三角矩阵为什么只剩主对角项？", "Why does only the main-diagonal term survive in an upper triangular matrix?"), answer: ch2s3(`任何非恒等排列都存在某个 ${texInline("i")} 使 ${texInline("\\sigma(i)<i")}，从而选到主对角线下方的零。`, `For every nonidentity permutation, there is an ${texInline("i")} with ${texInline("\\sigma(i)<i")}, so the term selects a zero below the main diagonal.`) },
  ],
  summary: [
    ch2s3(`${texInline("n")} 阶行列式是带符号的排列求和。`, `A determinant of order ${texInline("n")} is a signed sum over permutations.`),
    ch2s3("合法项与排列一一对应：每行每列各取一次。", "Admissible selections correspond one-to-one to permutations: choose one entry per row and per column."),
    ch2s3("合法性只描述下标结构，合法项仍可能因零元素而贡献 0。", "The indices determine admissibility. Even an admissible term can contribute zero."),
    ch2s3("二阶、三阶与三角公式都从同一个定义得到。", "The 2×2, 3×3, and triangular formulas all follow from the same definition."),
  ],
  bridge: ch2s3(`定义告诉我们行列式是什么，但直接处理 ${texInline("n!")} 项并不适合计算。下一节从定义中提炼分别线性与交替性，把它们变成可操作的规则。`, `The definition tells us what a determinant is, but summing all ${texInline("n!")} terms is impractical. In the next section, we derive linearity in each row separately and the alternating property, then turn them into rules for computation.`),
  exercises: [
    ch2s3("用一般定义完整还原二阶公式。", "Derive the full 2×2 formula from the general definition."),
    ch2s3("证明上三角矩阵的非恒等排列项必定含有主对角线下方的零。", "Prove that, for an upper triangular matrix, every nonidentity permutation term contains a zero below the main diagonal."),
  ],
});
