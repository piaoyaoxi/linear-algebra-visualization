defineChapter3Section("matrix-rank", window.LAI18n?.english ? {
  number: "§4",
  textbookSection: "Matrix Rank",
  title: "Matrix Rank",
  navTitle: "Matrix Rank",
  question: "Row operations change the column vectors. Why do they preserve column rank? Why are row rank and column rank always equal?",
  goal: "Relate row rank, column rank, and nonzero minors. Find rank by row reduction and identify a basis for the column space using columns of the original matrix.",
  tags: ["row rank", "column rank", "row space", "column space", "minor", "pivot"],
  intro: `The rows of an ${texInline("m\\times n")} matrix span its row space in ${texInline("P^n")}; the columns span its column space in ${texInline("P^m")}. These spaces generally differ, but they always have the same dimension. That common dimension is the rank of the matrix.`,
  concepts: [
    { label: "Rank", text: "Row rank and column rank agree with the largest order of a nonzero minor. The zero matrix has rank zero." },
    { label: "Elementary row operations", text: "They preserve the row space and all linear relations among the columns." },
  ],
  textbook: { reference: "Peking University edition of Advanced Algebra, Chapter 3 §4", items: ["Row rank and column rank", "Rank and minors", "Computing rank by elementary operations"] },
  interactive: { type: "slot", title: "What row operations preserve" },
  theory: {
    blocks: [
      {
        title: "What row operations preserve",
        text: `The new rows are linear combinations of the old ones, and the inverse operations recover the old rows. Thus the <strong>row space stays the same</strong>. The transformed matrix is ${texInline("PA")} for some invertible ${texInline("P")}, so ${texInline("c_1a_1+\\cdots+c_na_n=0")} holds exactly when ${texInline("c_1(Pa_1)+\\cdots+c_n(Pa_n)=0")}. Thus <strong>the dependence relations among columns stay the same</strong>, including which column sublists are independent.`,
      },
      {
        title: "Row rank and column rank agree in echelon form",
        ponder: {
          q: "Can the row space and column space be the same plane?",
          a: `Yes. For a symmetric square matrix, each row is the transpose of the corresponding column. Identifying rows and columns by their coordinates, the spaces coincide; for instance this gives the same plane when the rank is 2.`,
        },
        tex: String.raw`\begin{aligned}\operatorname{rank} A&=\text{number of nonzero echelon rows}\\&=\text{number of pivot columns}.\end{aligned}`,
        text: `The nonzero echelon rows are independent. The pivot columns also form a basis for the echelon column space: their entries in the nonzero rows form an invertible triangular matrix, and all entries below those rows vanish. Thus both ranks equal the pivot count ${texInline("r")}. To find a basis for the column space of the original matrix, take the columns of <strong>${texInline("A")}</strong> in the pivot positions; row operations preserve the relations that certify this basis.`,
      },
      {
        title: "Rank from minors",
        text: `For ${texInline("r>0")}, ${texInline("\\operatorname{rank}A=r")} exactly when an order-${texInline("r")} minor is nonzero and every order-${texInline("r+1")} minor is zero, if there are any of that order. To find such a nonzero minor, take the ${texInline("r")} pivot columns in the original matrix and then choose ${texInline("r")} independent rows of that rectangular submatrix. Their square intersection has nonzero determinant.`,
      },
    ],
    pitfalls: [
      "Count pivots, not nonzero entries or nonzero rows in an unreduced matrix.",
      "Use the pivot positions to select columns of the original matrix, not columns of its echelon form.",
      "Row operations can change the column space itself. They preserve its dimension.",
    ],
  },
  example: {
    title: "Example: Are the row and column spaces the same plane?",
    question: `Let ${texInline(String.raw`A=\begin{bmatrix}1&2&3\\2&4&6\\0&1&1\end{bmatrix}`)}. Find equations for the row and column spaces. Are they the same plane? What is ${texInline("\\operatorname{rank}A")}?`,
    choices: [
      { correct: true, text: `The row space is ${texInline("z=x+y")} and the column space is ${texInline("y=2x")}. They are different planes, both of dimension 2, so ${texInline("\\operatorname{rank}A=2")}.` },
      { text: `Both spaces are the same plane ${texInline("z=x+y")}, and ${texInline("\\operatorname{rank}A=2")}.` },
      { text: `The second row is twice the first, so ${texInline("\\operatorname{rank}A=1")}.` },
      { text: `${texInline("A")} is ${texInline("3\\times3")}, so ${texInline("\\operatorname{rank}A=3")}.` },
    ],
    steps: [
      `For the rows, ${texInline("r_2=2r_1")}. Rows ${texInline("r_1,r_3")} are independent and both satisfy ${texInline("z=x+y")}, so they span that plane.`,
      `For the columns, ${texInline("c_3=c_1+c_2")}. Columns ${texInline("c_1=(1,2,0)^T")} and ${texInline("c_2=(2,4,1)^T")} are independent and both satisfy ${texInline("y=2x")}, so they span that plane.`,
      `The two planes differ, but both are two-dimensional, so ${texInline("\\operatorname{rank}A=2")}.`,
      `Columns 1 and 2 are pivot columns. With rows 1 and 3 they give the nonzero minor ${texInline(String.raw`\begin{vmatrix}1&2\\0&1\end{vmatrix}=1`)}. Using rows 1 and 2 instead gives ${texInline(String.raw`\begin{vmatrix}1&2\\2&4\end{vmatrix}=0`)}.`,
    ],
  },
  quiz: [
    {
      question: `Apply ${texInline(String.raw`R_2\leftarrow R_2-2R_1`)} to the matrix above. Does the column space change? Does its dimension change? Does ${texInline("c_3=c_1+c_2")} still hold?`,
      answer: `The column space changes from ${texInline("y=2x")} to ${texInline("y=0")}. Its dimension remains 2, and ${texInline("c_3=c_1+c_2")} still holds.`,
    },
    {
      question: `What is the largest possible rank of a ${texInline("3\\times5")} matrix? What is the smallest possible dimension of the solution space of ${texInline("Ax=0")}?`,
      answer: `The largest possible rank is 3. Thus the solution space has dimension at least ${texInline("5-3=2")}.`,
    },
    {
      question: `Let ${texInline("u")} and ${texInline("v")} be nonzero column vectors. Find the rank, row space, and column space of ${texInline("uv^T")}.`,
      answer: `It has rank 1. Its column space is the line spanned by ${texInline("u")}, and its row space is the line spanned by ${texInline("v^T")}.`,
    },
  ],
  summary: [
    "Elementary row operations preserve the row space and the dependence relations among columns.",
    "Row rank and column rank both equal the pivot count. For a nonzero matrix this also equals the largest order of a nonzero minor.",
    `Next: Use rank to decide whether ${texInline("Ax=b")} has a solution.`,
  ],
} : {
  number: "§4",
  textbookSection: "矩阵的秩",
  title: "矩阵的秩",
  navTitle: "矩阵的秩",
  question: "行变换会改变列向量，为什么列秩却不变？行秩与列秩为什么总是相等？",
  goal: "理解矩阵的行秩、列秩与最高阶非零子式；会用初等行变换求秩，并从原矩阵中选出一组线性无关的列。",
  tags: ["行秩", "列秩", "行空间", "列空间", "子式"],
  intro:
    "矩阵的行向量张成输入空间里的行空间，列向量张成输出空间里的列空间。这两个空间一般不是同一个，但维数永远相等，这个共同的维数就是矩阵的秩。",
  concepts: [
    { label: "秩", text: "行秩 = 列秩 = 最高阶非零子式的阶数。" },
    { label: "初等行变换", text: "不改变行空间，也不改变列之间的线性关系。" },
  ],
  textbook: { reference: "北大版《高等代数》第三章 §4", items: ["行秩与列秩", "矩阵的秩与子式", "用初等变换求秩"] },
  interactive: { type: "slot", title: "行变换：行空间不动，列空间在动，维数都不变" },
  theory: {
    blocks: [
      {
        title: "行变换保持两样东西",
        text: `新行都是旧行的组合，逆变换又能倒回去，所以<strong>行空间不变</strong>，行秩不变。另一方面，${texInline("PA")}（${texInline("P")} 可逆）与 ${texInline("A")} 的齐次方程组同解：${texInline("c_1a_1+\\cdots+c_na_n=0")} 成立，当且仅当 ${texInline("c_1(Pa_1)+\\cdots+c_n(Pa_n)=0")} 成立。所以<strong>列之间的线性关系不变</strong>，列秩也不变。`,
      },
      {
        title: "在阶梯形上读出行秩 = 列秩",
        ponder: {
          q: "行空间和列空间可能是同一个平面吗？",
          a: `可能。${texInline("A")} 对称时，第 ${texInline("i")} 行就是第 ${texInline("i")} 列的转置，行空间与列空间在同一个 ${texInline("\\mathbb R^n")} 里重合；一般情况下两者不同，只是维数相同。`,
        },
        tex: String.raw`\operatorname{rank}A=\text{阶梯形中非零行的个数}=\text{主元列的个数}`,
        text: `阶梯形的非零行线性无关，主元列也线性无关，两者个数都等于主元个数 ${texInline("r")}。回到原矩阵：行秩 = 列秩 = ${texInline("r")}。<strong>${texInline("A")} 中</strong>与主元列同位置的列，就是 ${texInline("A")} 的列向量组的一个极大无关组。`,
      },
      {
        title: "用子式刻画秩",
        text: `${texInline("\\operatorname{rank}A=r")}，当且仅当 ${texInline("A")} 有一个 ${texInline("r")} 阶子式不为 0，而所有 ${texInline("r+1")} 阶子式都为 0。找非零 ${texInline("r")} 阶子式时，先在 ${texInline("A")} 的主元列里取 ${texInline("r")} 列，再从这 ${texInline("r")} 列中挑出 ${texInline("r")} 个线性无关的行；它们交叉处的子式不为 0。`,
      },
    ],
    pitfalls: [
      "数矩阵里非零元素的个数，或者在没化简的矩阵里数非零行。",
      "用阶梯形里的列作为原矩阵列空间的基。应该取原矩阵中同位置的列。",
      "以为行变换也不改变列空间。列空间会变，只有它的维数不变。",
    ],
  },
  example: {
    title: "例题：行空间与列空间是不是同一个平面",
    question: `${texInline(String.raw`A=\begin{bmatrix}1&2&3\\2&4&6\\0&1&1\end{bmatrix}`)}。求行空间与列空间的方程，它们是同一个平面吗？${texInline("\\operatorname{rank}A")} 是多少？`,
    choices: [
      { correct: true, text: `行空间是 ${texInline("z=x+y")}，列空间是 ${texInline("y=2x")}，不是同一个平面；两者都是 2 维，${texInline("\\operatorname{rank}A=2")}。` },
      { text: `两者是同一个平面 ${texInline("z=x+y")}，${texInline("\\operatorname{rank}A=2")}。` },
      { text: `第二行是第一行的 2 倍，所以 ${texInline("\\operatorname{rank}A=1")}。` },
      { text: `${texInline("A")} 是 ${texInline("3\\times3")} 矩阵，${texInline("\\operatorname{rank}A=3")}。` },
    ],
    steps: [
      `行：${texInline("r_2=2r_1")}，${texInline("r_1,r_3")} 不共线，都满足 ${texInline("z=x+y")}，所以行空间是平面 ${texInline("z=x+y")}。`,
      `列：${texInline("c_3=c_1+c_2")}，${texInline("c_1=(1,2,0)^T,\\ c_2=(2,4,1)^T")} 不共线，都满足 ${texInline("y=2x")}，所以列空间是平面 ${texInline("y=2x")}。`,
      `两个平面不同，但都是 2 维，所以 ${texInline("\\operatorname{rank}A=2")}。`,
      `非零的 2 阶子式：主元列是第 1、2 列，其中第 1、3 行线性无关，${texInline(String.raw`\begin{vmatrix}1&2\\0&1\end{vmatrix}=1`)}。第 1、2 行不行：${texInline(String.raw`\begin{vmatrix}1&2\\2&4\end{vmatrix}=0`)}。`,
    ],
  },
  quiz: [
    {
      question: `对上面的 ${texInline("A")} 做 ${texInline(String.raw`R_2\leftarrow R_2-2R_1`)}。列空间变了吗？维数呢？${texInline("c_3=c_1+c_2")} 还成立吗？`,
      answer: `列空间从 ${texInline("y=2x")} 变成 ${texInline("y=0")}，变了；维数仍是 2；关系 ${texInline("c_3=c_1+c_2")} 仍然成立。`,
    },
    {
      question: `${texInline("3\\times5")} 矩阵的秩最大是多少？${texInline("Ax=0")} 的解空间维数至少是多少？`,
      answer: `秩最大是 3；解空间维数至少是 ${texInline("5-3=2")}。`,
    },
    {
      question: `${texInline("u")}、${texInline("v")} 是非零列向量，${texInline("uv^T")} 的秩是多少？它的行空间和列空间分别是什么？`,
      answer: `秩为 1；列空间是 ${texInline("u")} 方向的直线，行空间是 ${texInline("v")} 方向的直线。`,
    },
  ],
  summary: [
    "初等行变换不改变行空间，也不改变列之间的线性关系。",
    "所以行秩 = 列秩，它等于阶梯形的主元个数，也等于最高阶非零子式的阶数。",
    `下一节用秩判断方程组 ${texInline("Ax=b")} 是否有解。`,
  ],
});
