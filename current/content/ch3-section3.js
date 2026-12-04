defineChapter3Section("linear-dependence", window.LAI18n?.english ? {
  number: "§3",
  textbookSection: "Linear Dependence",
  title: "Linear Dependence",
  navTitle: "Linear Dependence",
  question: "Which vectors add a new direction to the span? Why must a longer list be dependent if a shorter list spans it?",
  goal: "Connect linear dependence, linear independence, and span. Find explicit dependence relations, and use maximal linearly independent sublists to find rank.",
  tags: ["linear dependence", "linear independence", "span", "maximal linearly independent sublist", "rank"],
  intro: "A vector adds a direction exactly when it lies outside the span of the preceding vectors. Here the first two vectors span a plane. When the third vector enters that plane, the parallelepiped flattens and its volume vanishes.",
  concepts: [
    { label: "Linear dependence", text: `There are scalars ${texInline("k_1,\\dots,k_s")}, not all zero, such that ${texInline("k_1\\alpha_1+\\cdots+k_s\\alpha_s=0")}.` },
    { label: "Maximal linearly independent sublist", text: "A linearly independent sublist to which no further vector from the list can be added while preserving independence. Equivalently, it is independent and spans every vector in the original list." },
  ],
  textbook: { reference: "Peking University edition of Advanced Algebra, Chapter 3 §3", items: ["Linear dependence and independence", "Expressing vectors as linear combinations", "Maximal linearly independent sublists and rank"] },
  interactive: { type: "slot", title: "Does the third vector add a direction?" },
  theory: {
    blocks: [
      {
        title: "Dependence occurs when some vector lies in the preceding span",
        tex: String.raw`\begin{gathered}k_1\alpha_1+\cdots+k_s\alpha_s=0\\ \text{for some }(k_1,\ldots,k_s)\ne 0\\ \Updownarrow\\ \alpha_j\in\operatorname{span}\{\alpha_1,\ldots,\alpha_{j-1}\}\ \text{for some }j\end{gathered}`,
        text: `Given a nontrivial relation, take the largest index with a nonzero coefficient and solve for that vector. Conversely, move a spanning expression to one side to get a relation with coefficient 1 on that vector. For ${texInline("j=1")} the preceding span is ${texInline("\\{0\\}")}. In a dependent list, only some vectors need to lie in the span of the others: if ${texInline("w")} lies outside the span of ${texInline("u")}, the list ${texInline("\\{u,2u,w\\}")} is dependent even though ${texInline("w")} cannot be obtained from the first two.`,
      },
      {
        title: "A longer list spanned by a shorter list is dependent",
        ponder: {
          q: `Are any four vectors in ${texInline("\\mathbb R^3")} linearly dependent?`,
          a: `Yes. All four are in the span of ${texInline("e_1,e_2,e_3")}, and ${texInline("4>3")}.`,
        },
        text: `Suppose every vector ${texInline("\\alpha_1,\\dots,\\alpha_r")} lies in the span of ${texInline("\\beta_1,\\dots,\\beta_s")}, with ${texInline("r>s")}. Then the ${texInline("\\alpha")} list is linearly dependent (textbook §3, Theorem 2). Write the ${texInline("r")} coefficient columns in an ${texInline("s\\times r")} matrix. Its homogeneous system has a free variable because there are more columns than rows. A nonzero solution supplies a dependence relation among the ${texInline("\\alpha")} vectors. In particular, any ${texInline("n+1")} vectors in ${texInline("P^n")} are dependent.`,
      },
      {
        title: "Maximal independent sublists and rank",
        text: "Any two maximal linearly independent sublists span the original list, hence span each other. The previous theorem therefore forces them to have the same length. This common length is the rank of the original list. Different choices of sublist are possible.",
      },
    ],
    pitfalls: [
      "Three vectors can be dependent even if no two are collinear: they may all lie in the same plane.",
      "A small nonzero volume still means the three vectors are independent. Use exact arithmetic whenever possible.",
      "A maximal independent sublist need not be unique.",
    ],
  },
  example: {
    title: "Example: Find the rank and all maximal independent sublists",
    question: `Let ${texInline("v_1=(1,0,1)")}, ${texInline("v_2=(0,1,1)")}, ${texInline("v_3=(1,1,2)")}, and ${texInline("v_4=(1,-1,0)")}. What is the rank of this list? Which sublists are maximal and linearly independent?`,
    choices: [
      { correct: true, text: `The rank is 2. All four vectors lie in the plane ${texInline("x+y=z")}. Every pair is a maximal independent sublist, so there are six.` },
      { text: `The rank is 3, and ${texInline("\\{v_1,v_2,v_4\\}")} is the only maximal independent sublist.` },
      { text: `The rank is 2, and only ${texInline("\\{v_1,v_2\\}")} is a maximal independent sublist.` },
      { text: "The rank is 4, since no two vectors are collinear." },
    ],
    steps: [
      `Since ${texInline("v_3=v_1+v_2")} and ${texInline("v_4=v_1-v_2")}, the first two vectors span the entire list.`,
      `The vectors ${texInline("v_1,v_2")} are not collinear, so they are independent and the rank is 2.`,
      `All four vectors satisfy ${texInline("x+y=z")}, so they lie in the same plane through the origin.`,
      "No two vectors are collinear. Any pair therefore spans this plane, so all six two-vector sublists are maximal and linearly independent.",
    ],
  },
  quiz: [
    {
      question: `Let ${texInline("v_1,v_2,v_3")} be linearly independent over ${texInline("P")}. Is the list ${texInline("v_1+v_2,\\ v_2+v_3,\\ v_3+v_1")} independent? What about ${texInline("v_1-v_2,\\ v_2-v_3,\\ v_3-v_1")}?`,
      answer: `The first list is independent since its coefficient matrix has determinant ${texInline("2\\ne0")}. The second list is dependent since its three vectors sum to zero.`,
    },
    {
      question: `Each of ${texInline("\\alpha_1,\\dots,\\alpha_4")} lies in the span of ${texInline("\\beta_1,\\beta_2,\\beta_3")}. Must the ${texInline("\\alpha")} list be dependent?`,
      answer: "Yes. Its four vectors lie in a space spanned by three vectors.",
    },
    {
      question: `In the experiment, drag ${texInline("v_3")} to ${texInline("(1,1,\\tfrac32)")}. The signed volume is ${texInline("-\\tfrac12")}. Are the three vectors dependent?`,
      answer: `They are independent. The signed volume is nonzero, so ${texInline("v_3")} lies outside the plane of the first two vectors.`,
    },
  ],
  summary: [
    "A list is dependent exactly when it has a nontrivial relation summing to zero, or equivalently when some vector lies in the span of the preceding vectors.",
    "A longer list spanned by a shorter one is dependent. Consequently, all maximal independent sublists have the same length, which is the rank.",
    "Next: Why do the rows and columns of a matrix have the same rank?",
  ],
} : {
  number: "§3",
  textbookSection: "线性相关性",
  title: "线性相关性",
  navTitle: "线性相关性",
  question: "一组向量里，哪些向量真正带来了新方向？为什么多的向量由少的向量线性表出，就一定相关？",
  goal: "理解线性相关、线性无关与张成的关系；会写出具体的线性关系；理解“多的由少的线性表出必相关”，掌握极大无关组与向量组的秩。",
  tags: ["线性相关", "线性无关", "张成", "极大无关组", "向量组的秩"],
  intro:
    "一个向量带来新方向，当且仅当它不能由前面的向量组合出来。在三维空间里，这件事看得见：新向量一旦落进前两个向量张成的平面，平行六面体就被压扁，体积变成 0。",
  concepts: [
    { label: "线性相关", text: `存在不全为零的 ${texInline("k_1,\\dots,k_s")}，使 ${texInline("k_1\\alpha_1+\\cdots+k_s\\alpha_s=0")}。` },
    { label: "极大无关组", text: "向量组中一个线性无关、并且能表出全部向量的部分组。" },
  ],
  textbook: { reference: "北大版《高等代数》第三章 §3", items: ["线性相关与线性无关", "向量组的线性表出", "极大线性无关组与向量组的秩"] },
  interactive: { type: "slot", title: "第三个向量有没有带来新方向" },
  theory: {
    blocks: [
      {
        title: "相关 ⇔ 某个向量可由前面的向量表出",
        tex: String.raw`k_1\alpha_1+\cdots+k_s\alpha_s=0\ \text{有非零解}\iff \text{存在 }j,\ \alpha_j\in\operatorname{span}\{\alpha_1,\dots,\alpha_{j-1}\}`,
        text: `注意：相关组里并不是每个向量都能由其余向量表出。例如 ${texInline("\\{u,2u,w\\}")} 相关，但 ${texInline("w")} 不在 ${texInline("\\operatorname{span}\\{u,2u\\}")} 里。`,
      },
      {
        title: "多的由少的线性表出，必然相关",
        ponder: {
          q: `${texInline("\\mathbb R^3")} 中任意四个向量一定线性相关吗？`,
          a: `一定。它们都能由 ${texInline("e_1,e_2,e_3")} 线性表出，而 ${texInline("4>3")}。`,
        },
        text: `若 ${texInline("\\alpha_1,\\dots,\\alpha_r")} 都能由 ${texInline("\\beta_1,\\dots,\\beta_s")} 线性表出，并且 ${texInline("r>s")}，那么 ${texInline("\\alpha_1,\\dots,\\alpha_r")} 线性相关（教材 §3 定理 2）。直观地说，${texInline("s")} 个向量最多提供 ${texInline("s")} 个方向，多出来的向量不可能都是新方向。特别地，${texInline("P^n")} 中任意 ${texInline("n+1")} 个向量都相关。`,
      },
      {
        title: "极大无关组与秩",
        text: "由这个定理，同一向量组的任意两个极大无关组所含向量个数相同。这个共同的个数叫作向量组的秩。极大无关组本身一般不唯一。",
      },
    ],
    pitfalls: [
      "以为相关就是有两个向量共线。三个向量可以两两不共线，却落在同一个平面里。",
      "用看图或近似数值判断相关：体积很小但不为 0，仍然线性无关。",
      "以为极大无关组是唯一的。",
    ],
  },
  example: {
    title: "例题：求秩与全部极大无关组",
    question: `${texInline("v_1=(1,0,1)")}，${texInline("v_2=(0,1,1)")}，${texInline("v_3=(1,1,2)")}，${texInline("v_4=(1,-1,0)")}。这组向量的秩是多少？哪些部分组是极大无关组？`,
    choices: [
      { correct: true, text: `秩为 2；四个向量都在平面 ${texInline("x+y=z")} 上，任取两个都构成极大无关组，共 6 组。` },
      { text: `秩为 3；${texInline("\\{v_1,v_2,v_4\\}")} 是唯一的极大无关组。` },
      { text: `秩为 2；只有 ${texInline("\\{v_1,v_2\\}")} 是极大无关组。` },
      { text: "秩为 4，因为任意两个向量都不共线。" },
    ],
    steps: [
      `${texInline("v_3=v_1+v_2")}，${texInline("v_4=v_1-v_2")}，所以全部向量都能由 ${texInline("v_1,v_2")} 表出。`,
      `${texInline("v_1,v_2")} 不共线，线性无关，因此秩为 2。`,
      `四个向量的坐标都满足 ${texInline("x+y=z")}，它们在同一个过原点的平面上。`,
      "任意两个向量都不共线，在这个平面里任取两个就能张成整个平面，所以 6 个两元部分组都是极大无关组。",
    ],
  },
  quiz: [
    {
      question: `${texInline("v_1,v_2,v_3")} 线性无关。${texInline("v_1+v_2,\\ v_2+v_3,\\ v_3+v_1")} 呢？${texInline("v_1-v_2,\\ v_2-v_3,\\ v_3-v_1")} 呢？`,
      answer: `第一组线性无关（系数矩阵的行列式为 ${texInline("2\\ne0")}）；第二组相关，三者之和为 0。`,
    },
    {
      question: `${texInline("\\alpha_1,\\dots,\\alpha_4")} 都能由 ${texInline("\\beta_1,\\beta_2,\\beta_3")} 线性表出。${texInline("\\alpha")} 组一定相关吗？`,
      answer: "一定相关：4 个向量由 3 个向量线性表出。",
    },
    {
      question: `实验里把 ${texInline("v_3")} 拖到 ${texInline("(1,1,\\tfrac32)")}，体积为 ${texInline("-\\tfrac12")}。这三个向量线性相关吗？`,
      answer: `线性无关。体积不为 0，${texInline("v_3")} 不在平面里；看起来“几乎共面”不等于共面。`,
    },
  ],
  summary: [
    "线性相关 ⇔ 存在非零组合等于 0 ⇔ 某个向量可由前面的向量表出。",
    "多的由少的线性表出，必然相关；因此极大无关组所含向量个数确定，这就是秩。",
    "下一节把秩搬到矩阵上：行向量组和列向量组的秩为什么相等。",
  ],
});
