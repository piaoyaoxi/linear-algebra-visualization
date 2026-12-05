defineChapter3Section("solvability", window.LAI18n?.english ? {
  number: "§5",
  textbookSection: "The Consistency Theorem for Linear Systems",
  title: "When Does a Linear System Have a Solution?",
  navTitle: "Consistency",
  question: `How can you tell whether ${texInline("Ax=b")} has a solution without solving it? What does it look like when augmenting the matrix raises its rank by one?`,
  goal: `Show that ${texInline("Ax=b")} is consistent exactly when ${texInline("b")} lies in the column space of ${texInline("A")}, or equivalently when ${texInline("\\operatorname{rank}A=\\operatorname{rank}[A\\mid b]")}. If the system is consistent, use rank to decide whether the solution is unique.`,
  tags: ["column space", "augmented matrix", "consistency", "triangular prism"],
  intro: `As the input varies, ${texInline("Ax")} ranges over all linear combinations of the columns of ${texInline("A")}. These combinations form the column space. The system is consistent exactly when ${texInline("b")} lies in that space. Drag ${texInline("b")} out of it: the augmented column gains a pivot, and the rank rises by one.`,
  concepts: [
    { label: "Consistency", text: `${texInline("Ax=b")} has a solution exactly when ${texInline("\\operatorname{rank}A=\\operatorname{rank}[A\\mid b]")}.` },
    { label: "Uniqueness", text: "If a solution exists, it is unique exactly when the rank equals the number of unknowns." },
  ],
  textbook: { reference: "Higher Algebra (Peking University edition), Chapter 3, §5", items: ["The consistency theorem", "The number of solutions"] },
  interactive: { type: "slot", title: "Move b out of the column space" },
  theory: {
    blocks: [
      {
        title: "The consistency theorem",
        ponder: {
          q: "If there are more equations than unknowns (say, five equations in three unknowns), must the system be inconsistent?",
          a: `No. The system is consistent whenever ${texInline("b")} lies in the column space. For instance, when ${texInline("b=0")}, the zero vector is always a solution.`,
        },
        tex: String.raw`Ax=b\ \text{is consistent}\iff b\in\operatorname{span}\{a_1,\dots,a_n\}\iff\operatorname{rank}A=\operatorname{rank}[A\mid b]`,
        text: `If ${texInline("b")} is in the span of the columns, appending it leaves that span and its dimension unchanged. Otherwise it adds one independent direction. Since the augmented matrix has just one extra column, its rank can rise by at most one.`,
      },
      {
        title: "How many solutions?",
        tex: String.raw`\operatorname{rank}A=\operatorname{rank}[A\mid b]=r`,
        text: `For a consistent system with ${texInline("n")} unknowns over the field of numbers ${texInline("P")}, ${texInline("r=n")} gives a unique solution. If ${texInline("r<n")}, there are infinitely many solutions, with ${texInline("n-r")} free variables.`,
      },
      {
        title: "Where does the offset come from?",
        text: `In the lab, row 3 of ${texInline("A")} is the sum of rows 1 and 2. Consistency requires the same relation on the right-hand side: ${texInline("b_3=b_1+b_2")}. Subtracting the first two rows from the third gives ${texInline(String.raw`[0\ 0\ 0\mid b_3-b_1-b_2]`)}. If the offset is nonzero, this row is a contradiction. What matters is whether the offset is exactly zero, not how far ${texInline("b")} lies from the column space.`,
      },
    ],
    pitfalls: [
      "More equations than unknowns do not force inconsistency, and a square coefficient matrix need not give a consistent system.",
      "An inconsistent system need not contain two parallel planes. Three planes can meet pairwise along three distinct parallel lines without sharing a point.",
      "Check whether a solution exists before asking whether it is unique.",
    ],
  },
  example: {
    title: "Worked example: Check consistency before solving",
    question: `Let ${texInline(String.raw`A=\begin{bmatrix}1&0&1\\0&1&1\\1&1&2\end{bmatrix}`)}. Which systems are consistent for the right-hand sides ${texInline("b=(1,2,3)^T")} and ${texInline("b'=(1,2,4)^T")}, and how many solutions do they have?`,
    choices: [
      { correct: true, text: `There are infinitely many solutions for ${texInline("b")} and none for ${texInline("b'")}. In the latter case, ${texInline(String.raw`\operatorname{rank}[A\mid b']=3>\operatorname{rank}A=2`)}.` },
      { text: `Both systems have unique solutions because ${texInline("A")} is square.` },
      { text: `Neither system has a solution because the determinant of ${texInline("A")} is zero.` },
      { text: `The system for ${texInline("b")} has one solution; the system for ${texInline("b'")} has infinitely many.` },
    ],
    steps: [
      `The first two rows are independent and their sum is the third row, so ${texInline("\\operatorname{rank}A=2")}. Consistency requires ${texInline("b_3=b_1+b_2")}.`,
      `For ${texInline("b=(1,2,3)^T")}, ${texInline("3=1+2")}. Elimination gives ${texInline("x=(1,2,0)^T+t(-1,-1,1)^T")}. The three planes share this line.`,
      `For ${texInline("b'=(1,2,4)^T")}, the final row after elimination is ${texInline(String.raw`[0\ 0\ 0\mid 1]`)}. Thus ${texInline(String.raw`\operatorname{rank}[A\mid b']=3`)} and the system is inconsistent.`,
      `The vector ${texInline("b'")} is outside the column-space plane. In the input space, the three planes meet pairwise along distinct parallel lines, forming the sides of a triangular prism.`,
    ],
  },
  quiz: [
    {
      question: `For this ${texInline("A")}, which right-hand sides give a consistent system?`,
      answer: `The plane through the origin defined by ${texInline("b_3=b_1+b_2")}. This plane is the column space of ${texInline("A")}.`,
    },
    {
      question: `Suppose ${texInline("A")} is a ${texInline("3\\times4")} matrix with ${texInline("\\operatorname{rank}A=3")}. Is ${texInline("Ax=b")} consistent for every ${texInline("b\\in P^3")}? How many solutions are there?`,
      answer: `Yes. The column space is all of ${texInline("P^3")}. There is one free variable, since ${texInline("4-3=1")}, so there are infinitely many solutions.`,
    },
    {
      question: `Can ${texInline(String.raw`\operatorname{rank}[A\mid b]`)} equal ${texInline("\\operatorname{rank}A+2")}?`,
      answer: "No. Appending a single column raises the rank by at most one.",
    },
  ],
  summary: [
    `${texInline("Ax=b")} is consistent exactly when ${texInline("b")} is in the column space, or equivalently when ${texInline(String.raw`\operatorname{rank}A=\operatorname{rank}[A\mid b]`)}.`,
    "For a consistent system, full column rank gives uniqueness. Otherwise there are free variables.",
    "Next: Describe the complete solution set when there are infinitely many solutions.",
  ],
} : {
  number: "§5",
  textbookSection: "线性方程组有解判别定理",
  title: "线性方程组有解判别定理",
  navTitle: "有解判别",
  question: `不解方程，怎样判断 ${texInline("Ax=b")} 有没有解？“增广矩阵的秩多出 1”在几何上是什么样子？`,
  goal: `理解 ${texInline("Ax=b")} 有解当且仅当 ${texInline("b")} 属于 ${texInline("A")} 的列空间，当且仅当 ${texInline("\\operatorname{rank}A=\\operatorname{rank}[A\\mid b]")}；有解时，再用秩判断解是否唯一。`,
  tags: ["列空间", "增广矩阵", "有解判别", "三棱柱"],
  intro:
    `${texInline("Ax")} 取遍 ${texInline("A")} 的各列的全部组合，这些组合构成列空间。方程组有解，就是 ${texInline("b")} 落在列空间里。把 ${texInline("b")} 拖出列空间，增广矩阵多出一个主元，秩加 1。`,
  concepts: [
    { label: "有解判别", text: `${texInline("Ax=b")} 有解 ⇔ ${texInline("\\operatorname{rank}A=\\operatorname{rank}[A\\mid b]")}。` },
    { label: "唯一性", text: "有解时，秩等于未知量个数 ⇔ 解唯一。" },
  ],
  textbook: { reference: "北大版《高等代数》第三章 §5", items: ["有解判别定理", "解的个数"] },
  interactive: { type: "slot", title: "把 b 拖离列空间，三个平面失去公共线" },
  theory: {
    blocks: [
      {
        title: "有解判别定理",
        ponder: {
          q: "方程个数比未知量多（例如 5 个方程、3 个未知量），一定无解吗？",
          a: `不一定。只要 ${texInline("b")} 落在列空间里就有解；例如 ${texInline("b=0")} 时总有零解。`,
        },
        tex: String.raw`Ax=b\ \text{有解}\iff b\in\operatorname{span}\{a_1,\dots,a_n\}\iff\operatorname{rank}A=\operatorname{rank}[A\mid b]`,
        text: `${texInline("b")} 能由各列表出，加入 ${texInline("b")} 就不会增加新的方向，秩不变；${texInline("b")} 不能由各列表出，它就是一个新方向，秩加 1。增广矩阵只比 ${texInline("A")} 多一列，所以秩最多多 1。`,
      },
      {
        title: "解的个数",
        tex: String.raw`\operatorname{rank}A=\operatorname{rank}[A\mid b]=r:\quad r=n\Rightarrow\text{唯一解},\qquad r<n\Rightarrow\text{无穷多解（有 }n-r\text{ 个自由未知量）}`,
      },
      {
        title: "偏离量从哪里来",
        text: `实验中的 ${texInline("A")} 满足“第 3 行 = 第 1 行 + 第 2 行”，所以要有解，${texInline("b")} 也必须满足同样的关系 ${texInline("b_3=b_1+b_2")}。消元到最后一行得到 ${texInline(String.raw`[0\ 0\ 0\mid b_3-b_1-b_2]`)}：偏离量不为 0，这一行就是矛盾行。有没有解由它是否精确为 0 决定，与 ${texInline("b")} 离列空间多远无关。`,
      },
    ],
    pitfalls: [
      "以为方程比未知量多就一定无解，或者方阵一定有解。",
      "以为无解一定是因为有两个平行平面。三个平面可以两两相交成三条平行线，仍然没有公共点。",
      "把“有没有解”和“解是否唯一”混成一步判断。",
    ],
  },
  example: {
    title: "例题：先判断，再求解",
    question: `${texInline(String.raw`A=\begin{bmatrix}1&0&1\\0&1&1\\1&1&2\end{bmatrix}`)}。分别取 ${texInline("b=(1,2,3)^T")} 与 ${texInline("b'=(1,2,4)^T")}，判断 ${texInline("Ax=b")} 是否有解。`,
    choices: [
      { correct: true, text: `${texInline("b")} 有解，并且有无穷多解；${texInline("b'")} 无解，此时 ${texInline(String.raw`\operatorname{rank}[A\mid b']=3>\operatorname{rank}A=2`)}。` },
      { text: `两者都有唯一解，因为 ${texInline("A")} 是方阵。` },
      { text: `两者都无解，因为 ${texInline("A")} 的行列式为 0。` },
      { text: `${texInline("b")} 有唯一解，${texInline("b'")} 有无穷多解。` },
    ],
    steps: [
      `${texInline("A")} 的第三行等于前两行之和，${texInline("\\operatorname{rank}A=2")}。有解必须满足 ${texInline("b_3=b_1+b_2")}。`,
      `${texInline("b=(1,2,3)")}：${texInline("3=1+2")}，有解。消元得 ${texInline("x=(1,2,0)+t(-1,-1,1)")}，三个平面交于一条直线。`,
      `${texInline("b'=(1,2,4)")}：化简后最后一行是 ${texInline(String.raw`[0\ 0\ 0\mid 1]`)}，${texInline(String.raw`\operatorname{rank}[A\mid b']=3`)}，无解。`,
      `几何上，${texInline("b'")} 离开了列空间平面；三个平面两两相交，三条交线互相平行，形成三棱柱。`,
    ],
  },
  quiz: [
    {
      question: `对上面这个 ${texInline("A")}，使方程有解的 ${texInline("b")} 组成什么集合？`,
      answer: `过原点的平面 ${texInline("b_3=b_1+b_2")}，也就是 ${texInline("A")} 的列空间。`,
    },
    {
      question: `${texInline("A")} 是 ${texInline("3\\times4")} 矩阵，${texInline("\\operatorname{rank}A=3")}。${texInline("Ax=b")} 对每个 ${texInline("b")} 都有解吗？解有几个？`,
      answer: `都有解，因为列空间是整个 ${texInline("P^3")}；有 ${texInline("4-3=1")} 个自由未知量，所以有无穷多解。`,
    },
    {
      question: `${texInline(String.raw`\operatorname{rank}[A\mid b]`)} 可能等于 ${texInline("\\operatorname{rank}A+2")} 吗？`,
      answer: "不可能。增广矩阵只多一列，秩最多增加 1。",
    },
  ],
  summary: [
    `${texInline("Ax=b")} 有解 ⇔ ${texInline("b")} 在列空间里 ⇔ ${texInline(String.raw`\operatorname{rank}A=\operatorname{rank}[A\mid b]`)}。`,
    "有解时，秩等于未知量个数则唯一，小于则有自由未知量。",
    "下一节回答：有无穷多解时，全部解长什么样。",
  ],
});
