defineChapter6Section("direct-sum", window.LAI18n?.english ? {
  number: "§7", textbookSection: "Direct Sums of Subspaces", title: "Direct Sums of Subspaces", navTitle: "Direct Sums",
  question: "What guarantees that a vector can be decomposed, and that the decomposition is unique?",
  goal: "Recognize direct sums and apply equivalent tests, including for several subspaces. Understand why the decomposition follows the subspace directions and does not require orthogonality.",
  tags: ["direct sum", "complementary subspace", "unique decomposition"],
  intro: `${texInline("V=U\\oplus W")} means each vector in ${texInline("V")} can be written uniquely as ${texInline("u+w")}, with ${texInline("u\\in U")} and ${texInline("w\\in W")}. To test uniqueness it suffices to check zero; existence requires ${texInline("U+W=V")}. In ${texInline("\\mathbb R^3")}, a plane through the origin and a line through the origin not contained in it give this decomposition, with projection along the line.`,
  concepts: [
    { label: "Direct sum", text: `If each vector in a sum has a unique decomposition, write it as ${texInline("V_1\\oplus V_2")}.` },
    { label: "Complement", text: `A subspace ${texInline("W")} is a complement of ${texInline("U")} in ${texInline("V")} if ${texInline("V=U\\oplus W")}.` },
  ],
  textbook: { reference: "Higher Algebra (Peking University edition), Chapter 6, §7", items: ["Definition and equivalent tests", "Complementary subspaces", "Direct sums of several subspaces"] },
  interactive: { type: "slot", title: "When is the decomposition unique?" },
  theory: {
    figure: "even-odd", figureLast: true,
    blocks: [
      {
        title: "Equivalent tests for a direct sum",
        tex: String.raw`V_1+V_2\ \text{is direct}\iff V_1\cap V_2=\{0\}\iff\dim(V_1+V_2)=\dim V_1+\dim V_2`,
        text: `The sum ${texInline("V_1+V_2")} is direct if each vector in it has a unique expression ${texInline("\\alpha=\\alpha_1+\\alpha_2")}, with ${texInline("\\alpha_i\\in V_i")}. It suffices that zero have only the decomposition ${texInline("0=0+0")}: subtracting two decompositions of the same vector gives a decomposition of zero. The dimension test applies to finite-dimensional subspaces.`,
      },
      {
        title: "Complementary subspaces",
        text: `Every subspace ${texInline("U")} of a finite-dimensional space ${texInline("V")} has a complement ${texInline("W")} with ${texInline("V=U\\oplus W")}. Extend a basis of ${texInline("U")} to a basis of ${texInline("V")}; the added vectors span one choice of ${texInline("W")}. Complements need not be unique. In ${texInline("\\mathbb R^3")}, any line through the origin not contained in the horizontal plane is a complement of that plane.`,
      },
      {
        title: "Direct sums of several subspaces",
        tex: String.raw`W_i\cap\sum_{j\ne i}W_j=\{0\}\ (i=1,\dots,s)\iff\dim\sum_i W_i=\sum_i\dim W_i`,
        text: `For finitely many finite-dimensional subspaces, either test characterizes a direct sum. Pairwise zero intersections do not suffice: three distinct lines through the origin in one plane meet pairwise only at zero, but their dimensions add to ${texInline("1+1+1")}, more than the plane's dimension 2.`,
      },
    ],
    pitfalls: [
      "A direct sum does not require perpendicular subspaces. Its defining condition is uniqueness of decomposition.",
      `${texInline("U\\cap W=\\{0\\}")} gives uniqueness on the sum, not existence on the whole space. Two distinct lines through the origin in ${texInline("\\mathbb R^3")} span just a plane.`,
      "For three or more subspaces, pairwise zero intersections do not give the same test as for two.",
    ],
  },
  example: {
    title: "Worked example: Symmetric and skew-symmetric parts",
    question: `Show that ${texInline("\\mathbb R^{n\\times n}")} is the direct sum of the symmetric and skew-symmetric matrix subspaces. Then decompose ${texInline("A=\\begin{pmatrix}1&2\\\\0&3\\end{pmatrix}")}.`,
    choices: [
      { text: `${texInline("A=\\begin{pmatrix}1&0\\\\0&3\\end{pmatrix}+\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}")}` },
      { text: `${texInline("A=\\begin{pmatrix}1&2\\\\2&3\\end{pmatrix}+\\begin{pmatrix}0&0\\\\-2&0\\end{pmatrix}")}` },
      { correct: true, text: `${texInline("A=\\begin{pmatrix}1&1\\\\1&3\\end{pmatrix}+\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}")}` },
      { text: "The decomposition is not unique; the diagonal entries can be assigned to either part." },
    ],
    steps: [
      `Existence: ${texInline("A=\\frac{A+A^T}2+\\frac{A-A^T}2")}. The first summand is symmetric and the second is skew-symmetric.`,
      `Uniqueness: If ${texInline("B")} is both symmetric and skew-symmetric, then ${texInline("B=B^T=-B")} over the reals, so ${texInline("B=O")}. The two subspaces intersect only at zero.`,
      `Dimension check: ${texInline("\\frac{n(n+1)}2+\\frac{n(n-1)}2=n^2")}.`,
      `Substitution gives ${texInline("\\frac{A+A^T}2=\\begin{pmatrix}1&1\\\\1&3\\end{pmatrix}")} and ${texInline("\\frac{A-A^T}2=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}")}. In the first two choices, the second summand is not skew-symmetric.`,
    ],
  },
  quiz: [
    { question: `Does the ${texInline("x")}-axis have a unique complement in ${texInline("\\mathbb R^2")}?`, answer: `No. Any line through the origin other than the ${texInline("x")}-axis is a complement.` },
    { question: "If three subspaces intersect pairwise only at zero, must their sum be direct?", answer: `No. In the lab's second mode, the three coplanar lines have generators with ${texInline("w_1+w_2-w_3=0")}, so zero has a nontrivial decomposition.` },
    { question: `Does ${texInline("U\\cap W=\\{0\\}")} imply ${texInline("U+W=V")}?`, answer: `No. It only says ${texInline("U+W")} is direct. Two distinct lines through the origin in ${texInline("\\mathbb R^3")} span just a plane.` },
    { question: `If ${texInline("V=U\\oplus W")}, ${texInline("\\dim V=5")}, and ${texInline("\\dim U=2")}, what is ${texInline("\\dim W")}?`, answer: "Three, since the dimensions of the summands add to the dimension of their direct sum." },
  ],
  summary: [
    "For two subspaces, a direct sum is equivalent to a unique decomposition of zero, zero intersection, and (in finite dimensions) additivity of dimension.",
    "The subspace directions determine the decomposition; orthogonality is not required. Complements need not be unique.",
    "With several subspaces, check the intersection of each subspace with the sum of the others.",
  ],
} : {
  number: "§7",
  textbookSection: "子空间的直和",
  title: "子空间的直和",
  navTitle: "直和",
  question: "什么条件保证每个向量的分解既存在又唯一？",
  goal: "掌握直和的定义与等价条件；会判断多个子空间的和是否为直和；理解直和分解沿子空间的方向进行，与是否垂直无关。",
  tags: ["直和", "补子空间", "分解唯一"],
  intro:
    `${texInline(String.raw`V=U\oplus W`)} 表示每个向量都能唯一地写成 ${texInline(String.raw`u+w`)}。唯一性只需检查零向量，存在性要求 ${texInline(String.raw`U+W`)} 铺满 ${texInline(String.raw`V`)}。在 ${texInline(String.raw`\mathbb R^3`)} 中，一条斜线和一个平面就给出这样的分解，分解的方向沿着那条直线。`,
  concepts: [
    { label: "直和", text: `和中每个向量的分解式唯一，记作 ${texInline("V_1\\oplus V_2")}。` },
    { label: "补子空间", text: `满足 ${texInline("V=U\\oplus W")} 的子空间 ${texInline("W")}。` },
  ],
  textbook: { reference: "北大版《高等代数》第六章 §7", items: ["直和的定义", "直和的等价条件", "补子空间", "多个子空间的直和"] },
  interactive: { type: "slot", title: "分解什么时候唯一" },
  theory: {
    figure: "even-odd",
    figureLast: true,
    blocks: [
      {
        title: "直和与它的等价条件",
        tex: String.raw`V_1+V_2\ \text{是直和}\iff V_1\cap V_2=\{0\}\iff\dim(V_1+V_2)=\dim V_1+\dim V_2`,
        text: `和 ${texInline("V_1+V_2")} 中每个向量的分解式 ${texInline("\\alpha=\\alpha_1+\\alpha_2")} 都唯一时，称为直和，记作 ${texInline("V_1\\oplus V_2")}。只要零向量的分解唯一（${texInline("0=0+0")}），所有向量的分解就都唯一。`,
      },
      {
        title: "补子空间",
        text: `有限维空间 ${texInline("V")} 的每个子空间 ${texInline("U")} 都有补子空间 ${texInline("W")}，使 ${texInline("V=U\\oplus W")}：把 ${texInline("U")} 的基扩充为 ${texInline("V")} 的基，新添的向量生成 ${texInline("W")}。补子空间不唯一，${texInline("\\mathbb R^3")} 中水平面的补可以是任何一条不在平面里的过原点直线。`,
      },
      {
        title: "多个子空间的直和",
        tex: String.raw`W_i\cap\sum_{j\ne i}W_j=\{0\}\ (i=1,\dots,s)\iff\dim\sum_i W_i=\sum_i\dim W_i`,
        text: `两两交为零不够：同一平面内三条过原点的直线两两只交于原点，但 ${texInline("1+1+1")} 大于平面的维数 2，它们的和不是直和。`,
      },
    ],
    pitfalls: [
      "以为直和的两部分必须互相垂直。直和只涉及加法和维数。",
      `${texInline("U\\cap W=\\{0\\}")} 只保证分解唯一，不保证每个向量都能分解：${texInline("\\mathbb R^3")} 中两条直线交为零，和只是一个平面。`,
      "把两个子空间的判别法“交为零”直接搬到多个子空间。",
    ],
  },
  example: {
    title: "例题：对称部分与反对称部分",
    question: `证明 ${texInline("\\mathbb R^{n\\times n}")} 是对称矩阵子空间与反对称矩阵子空间的直和，并分解 ${texInline("A=\\begin{pmatrix}1&2\\\\0&3\\end{pmatrix}")}。`,
    choices: [
      { text: `${texInline("A=\\begin{pmatrix}1&0\\\\0&3\\end{pmatrix}+\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}")}` },
      { text: `${texInline("A=\\begin{pmatrix}1&2\\\\2&3\\end{pmatrix}+\\begin{pmatrix}0&0\\\\-2&0\\end{pmatrix}")}` },
      { correct: true, text: `${texInline("A=\\begin{pmatrix}1&1\\\\1&3\\end{pmatrix}+\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}")}` },
      { text: "分解不唯一，对角线上的数可以任意分给两部分" },
    ],
    steps: [
      `存在：${texInline("A=\\frac{A+A^T}2+\\frac{A-A^T}2")}，前者对称，后者反对称。`,
      `唯一：若 ${texInline("B")} 既对称又反对称，则 ${texInline("B=B^T=-B")}，${texInline("B=O")}，两个子空间的交为零。`,
      `维数核对：${texInline("\\frac{n(n+1)}2+\\frac{n(n-1)}2=n^2")}。`,
      `代入：${texInline("\\frac{A+A^T}2=\\begin{pmatrix}1&1\\\\1&3\\end{pmatrix}")}，${texInline("\\frac{A-A^T}2=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}")}。另外两种拆法的第二项 ${texInline("\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}")}、${texInline("\\begin{pmatrix}0&0\\\\-2&0\\end{pmatrix}")} 都不是反对称矩阵。`,
    ],
  },
  quiz: [
    {
      question: `${texInline("\\mathbb R^2")} 中 ${texInline("x")} 轴的补子空间唯一吗？`,
      answer: `不唯一，任何一条过原点、不同于 ${texInline("x")} 轴的直线都是。`,
    },
    {
      question: "三个子空间两两交为零，能推出它们的和是直和吗？",
      answer: `不能。实验的第二种模式里，同一平面内的三条直线满足 ${texInline("w_1+w_2-w_3=0")}，零向量有非零的分解。`,
    },
    {
      question: `${texInline("U\\cap W=\\{0\\}")} 能推出 ${texInline("U+W=V")} 吗？`,
      answer: `不能，只能推出 ${texInline("U+W")} 是直和。${texInline("\\mathbb R^3")} 中两条不同直线的和只是一个平面。`,
    },
    {
      question: `${texInline("V=U\\oplus W")}，${texInline("\\dim V=5")}，${texInline("\\dim U=2")}。${texInline("W")} 的维数是多少？`,
      answer: "3：直和的维数等于各部分维数之和。",
    },
  ],
  summary: [
    `直和 ${texInline("\\Leftrightarrow")} 零向量分解唯一 ${texInline("\\Leftrightarrow")} 交为零 ${texInline("\\Leftrightarrow")} 维数相加。`,
    "直和分解沿子空间的方向进行，与垂直无关；补子空间不唯一。",
    "多个子空间要检查每一个与其余之和的交。",
  ],
});
