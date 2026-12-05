defineChapter6Section("intersection-sum", window.LAI18n?.english ? {
  number: "§6",
  textbookSection: "Intersections and Sums of Subspaces",
  title: "Intersections and Sums of Subspaces",
  navTitle: "Intersections and Sums",
  question: "How large a space do two subspaces span together? How do you avoid counting their common directions twice?",
  goal: "Work with intersections and sums of subspaces. Use the dimension formula to find either dimension and explain why the intersection is nonzero when the two dimensions add up to more than the ambient dimension.",
  tags: ["intersection", "sum", "dimension formula"],
  intro: `${texInline("U+W")} consists of the sums of a vector in ${texInline("U")} and a vector in ${texInline("W")}. It is the smallest subspace containing both. The shared directions contribute to both ${texInline("\\dim U")} and ${texInline("\\dim W")}, so subtract their dimension once. In the lab, move two planes in ${texInline("\\mathbb R^3")} and see whether they can meet only at the origin.`,
  concepts: [
    { label: "Sum", text: `${texInline("V_1+V_2=\\{\\alpha_1+\\alpha_2:\\alpha_1\\in V_1,\\ \\alpha_2\\in V_2\\}")}.` },
    { label: "Dimension formula", text: `${texInline(String.raw`\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)`)}.` },
  ],
  textbook: { reference: "Higher Algebra (Peking University edition), Chapter 6, §6", items: ["Intersections and sums", "Sums of spans", "The dimension formula", `Nonzero intersection when the dimensions add to more than ${texInline("n")}`] },
  interactive: { type: "slot", title: "How large is the sum of two subspaces?" },
  theory: {
    figure: "intersection-curves",
    figureLast: true,
    blocks: [
      {
        title: "Intersections and sums",
        tex: String.raw`V_1+V_2=\{\alpha_1+\alpha_2:\alpha_1\in V_1,\ \alpha_2\in V_2\}`,
        text: `Both ${texInline("V_1\\cap V_2")} and ${texInline("V_1+V_2")} are subspaces. A union need not be a subspace. To find the sum of two spans, combine their generators: ${texInline("L(\\alpha_1,\\dots,\\alpha_s)+L(\\beta_1,\\dots,\\beta_t)=L(\\alpha_1,\\dots,\\alpha_s,\\beta_1,\\dots,\\beta_t)")}. A maximal independent sublist is a basis of the sum.`,
      },
      {
        title: "The dimension formula",
        tex: String.raw`\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)`,
        text: `For finite-dimensional subspaces, take a basis of ${texInline("V_1\\cap V_2")} and extend it separately to bases of ${texInline("V_1")} and ${texInline("V_2")}. Keep the common basis once and combine the vectors added by the two extensions. The resulting list spans the sum and is independent: in any relation, the linear combination of the vectors added on one side would lie in the intersection, forcing its coefficients to vanish. Counting the common basis only once gives the formula.`,
      },
      {
        title: `Corollary: If the dimensions add to more than ${texInline("n")}, the intersection is nonzero`,
        text: `In an ${texInline("n")}-dimensional space, if ${texInline("\\dim V_1+\\dim V_2>n")}, then ${texInline("V_1\\cap V_2")} contains a nonzero vector. In ${texInline("\\mathbb R^3")}, two planes through the origin share at least a line because ${texInline("2+2>3")}. The figure below shows the same principle in ${texInline("P[x]_4")}.`,
      },
    ],
    pitfalls: [
      `Do not confuse ${texInline("U+W")} with ${texInline("U\\cup W")}. The sum contains all vectors of the form ${texInline("u+w")}.`,
      `Concatenating two bases can give a dependent list. To get a basis of ${texInline("U+W")}, discard ${texInline("\\dim(U\\cap W)")} redundant vectors.`,
      "Two lists can span subspaces with a nonzero intersection even if the lists share no vectors.",
    ],
  },
  example: {
    title: "Worked example: Intersection and sum in a polynomial space",
    question: `In ${texInline("P[x]_4")}, the space of polynomials of degree less than four together with zero, let ${texInline("U=\\{p:p(1)=0\\}")} and ${texInline("W=\\{p:p(-1)=0\\}")}. Find ${texInline("U\\cap W")} and its dimension, then determine ${texInline("U+W")}.`,
    choices: [
      { text: `${texInline("U\\cap W=\\{0\\}")}; ${texInline("\\dim(U+W)=6")}.` },
      { text: `${texInline("U\\cap W=\\{c(x^2-1)\\}")} has dimension 1; ${texInline("\\dim(U+W)=5")}.` },
      { correct: true, text: `${texInline("U\\cap W=\\{(x^2-1)(a+bx)\\}")} has dimension 2; ${texInline("U+W=P[x]_4")}.` },
      { text: `${texInline("U\\cap W=\\{(x^2-1)(a+bx)\\}")} has dimension 2; ${texInline("U+W=U\\cup W")}.` },
    ],
    steps: [
      `${texInline("\\dim U=\\dim W=3")}. For example, ${texInline("U")} has basis ${texInline("x-1,(x-1)^2,(x-1)^3")}.`,
      `By the factor theorem, ${texInline("p")} vanishes at both ${texInline("1")} and ${texInline("-1")} exactly when ${texInline("x^2-1")} divides it. The degree bound gives ${texInline("p=(x^2-1)(a+bx)")}, so ${texInline("\\dim(U\\cap W)=2")}.`,
      `The dimension formula gives ${texInline("\\dim(U+W)=3+3-2=4=\\dim P[x]_4")}, hence ${texInline("U+W=P[x]_4")}.`,
      `Even before finding a basis, ${texInline("3+3>4")} guarantees a nonzero intersection. For example, ${texInline("x^2-1")} lies in ${texInline("U\\cap W")}.`,
    ],
  },
  quiz: [
    { question: `What is the dimension of the intersection of two distinct two-dimensional subspaces of ${texInline("\\mathbb R^3")}?`, answer: `Exactly one. The sum strictly contains either plane and so is ${texInline("\\mathbb R^3")}. The intersection has dimension ${texInline("2+2-3=1")}.` },
    { question: `Can two two-dimensional subspaces of ${texInline("\\mathbb R^4")} intersect only in the zero vector?`, answer: `Yes. For example, take ${texInline("L(\\varepsilon_1,\\varepsilon_2)")} and ${texInline("L(\\varepsilon_3,\\varepsilon_4)")} for a basis ${texInline("\\varepsilon_1,\\dots,\\varepsilon_4")}. Their dimensions add to four, not more than four.` },
    { question: `When does ${texInline("\\dim(U+W)=\\dim U+\\dim W")} hold for finite-dimensional subspaces?`, answer: `Exactly when ${texInline("U\\cap W=\\{0\\}")}. This is the condition for a direct sum.` },
    { question: `Let ${texInline("U=L(\\alpha_1,\\alpha_2)")} and ${texInline("W=L(\\beta_1,\\beta_2)")}. Each pair is independent, but the four vectors together have rank 3. What is ${texInline("\\dim(U\\cap W)")}?`, answer: `Since ${texInline("\\dim(U+W)=3")}, the intersection has dimension ${texInline("2+2-3=1")}.` },
  ],
  summary: [
    "The intersection and sum are subspaces. The sum is the smallest subspace containing both.",
    `${texInline(String.raw`\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)`)}.`,
    "If the dimensions add to more than the ambient dimension, the intersection is nonzero.",
  ],
} : {
  number: "§6",
  textbookSection: "子空间的交与和",
  title: "子空间的交与和",
  navTitle: "交与和",
  question: "两个子空间合起来能张成多大的空间？公共的方向怎样扣除？",
  goal: "掌握子空间的交与和；会用维数公式计算交或和的维数；理解维数之和超过空间维数时交一定非零。",
  tags: ["交", "和", "维数公式"],
  intro:
    `${texInline(String.raw`U+W`)} 由 ${texInline(String.raw`U`)} 中向量与 ${texInline(String.raw`W`)} 中向量的和组成，是包含二者的最小子空间。公共方向在 ${texInline(String.raw`\dim U`)} 和 ${texInline(String.raw`\dim W`)} 里各数了一次，所以要扣掉一次。在 ${texInline(String.raw`\mathbb R^3`)} 里拖动两个平面，看它们的交能不能只剩原点。`,
  concepts: [
    { label: "和", text: `${texInline("V_1+V_2=\\{\\alpha_1+\\alpha_2:\\alpha_1\\in V_1,\\ \\alpha_2\\in V_2\\}")}。` },
    { label: "维数公式", text: `${texInline(String.raw`\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)`)}。` },
  ],
  textbook: { reference: "北大版《高等代数》第六章 §6", items: ["子空间的交与和", "生成子空间的和", "维数公式", `维数之和大于 ${texInline("n")} 时交非零`] },
  interactive: { type: "slot", title: "两个子空间合起来有多大" },
  theory: {
    figure: "intersection-curves",
    figureLast: true,
    blocks: [
      {
        title: "交与和",
        tex: String.raw`V_1+V_2=\{\alpha_1+\alpha_2:\alpha_1\in V_1,\ \alpha_2\in V_2\}`,
        text: `${texInline("V_1\\cap V_2")} 与 ${texInline("V_1+V_2")} 都是子空间，并集一般不是。生成元可以直接合并：${texInline("L(\\alpha_1,\\dots,\\alpha_s)+L(\\beta_1,\\dots,\\beta_t)=L(\\alpha_1,\\dots,\\alpha_s,\\beta_1,\\dots,\\beta_t)")}，再从中取极大无关组作为和的基。`,
      },
      {
        title: "维数公式",
        tex: String.raw`\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)`,
        text: `证明思路：取 ${texInline("V_1\\cap V_2")} 的一组基，分别扩充成 ${texInline("V_1")}、${texInline("V_2")} 的基，合在一起恰好是 ${texInline("V_1+V_2")} 的基。公共部分在左边数了两次，右边只数一次。`,
      },
      {
        title: `推论：维数之和超过 ${texInline("n")}，交必非零`,
        text: `在 ${texInline("n")} 维空间中，若 ${texInline("\\dim V_1+\\dim V_2>n")}，则 ${texInline("V_1\\cap V_2")} 含非零向量。${texInline("\\mathbb R^3")} 中两个平面 ${texInline("2+2>3")}，一定交出一条直线；下图是 ${texInline("P[x]_4")} 中同样的现象。`,
      },
    ],
    pitfalls: [
      `把 ${texInline("U+W")} 当成 ${texInline("U\\cup W")}；和空间包含一切形如 ${texInline("u+w")} 的向量。`,
      `两组基直接合并不一定是 ${texInline("U+W")} 的基，要去掉 ${texInline("\\dim(U\\cap W)")} 个多余的向量。`,
      "两组生成元各不相同，推不出交为零。",
    ],
  },
  example: {
    title: "例题：多项式空间中的交与和",
    question: `在 ${texInline("P[x]_4")}（次数小于 4 的多项式）中，${texInline("U=\\{p:p(1)=0\\}")}，${texInline("W=\\{p:p(-1)=0\\}")}。求 ${texInline("U\\cap W")} 及其维数，并判断 ${texInline("U+W")} 是什么。`,
    choices: [
      { text: `${texInline("U\\cap W=\\{0\\}")}，${texInline("\\dim(U+W)=6")}` },
      { text: `${texInline("U\\cap W=\\{c(x^2-1)\\}")}，维数 1；${texInline("\\dim(U+W)=5")}` },
      { correct: true, text: `${texInline("U\\cap W=\\{(x^2-1)(a+bx)\\}")}，维数 2；${texInline("U+W=P[x]_4")}` },
      { text: `${texInline("U\\cap W=\\{(x^2-1)(a+bx)\\}")}，维数 2；${texInline("U+W=U\\cup W")}` },
    ],
    steps: [
      `${texInline("\\dim U=\\dim W=3")}，例如 ${texInline("U")} 有基 ${texInline("x-1,(x-1)^2,(x-1)^3")}。`,
      `${texInline("p")} 同时以 ${texInline("1")} 和 ${texInline("-1")} 为根，当且仅当 ${texInline("x^2-1")} 整除 ${texInline("p")}。${texInline("p")} 的次数不超过 3，所以 ${texInline("p=(x^2-1)(a+bx)")}，${texInline("\\dim(U\\cap W)=2")}。`,
      `维数公式：${texInline("\\dim(U+W)=3+3-2=4=\\dim P[x]_4")}，所以 ${texInline("U+W=P[x]_4")}。`,
      `${texInline("3+3>4")} 本身就说明交非零：例如 ${texInline("x^2-1")} 同时以 ${texInline("1")} 和 ${texInline("-1")} 为根，属于 ${texInline("U\\cap W")}。`,
    ],
  },
  quiz: [
    {
      question: `${texInline("\\mathbb R^3")} 中两个不同的二维子空间，交的维数是多少？`,
      answer: `恰为 1。两个平面不同，和比平面大，只能是 ${texInline("\\mathbb R^3")}，于是交的维数是 ${texInline("2+2-3=1")}。`,
    },
    {
      question: `${texInline("\\mathbb R^4")} 中两个二维子空间的交能只有零向量吗？`,
      answer: `能，例如 ${texInline("L(\\varepsilon_1,\\varepsilon_2)")} 与 ${texInline("L(\\varepsilon_3,\\varepsilon_4)")}；${texInline("2+2")} 没有超过 4。`,
    },
    {
      question: `${texInline("\\dim(U+W)=\\dim U+\\dim W")} 在什么条件下成立？`,
      answer: `当且仅当 ${texInline("U\\cap W=\\{0\\}")}。这正是直和的条件。`,
    },
    {
      question: `${texInline("U=L(\\alpha_1,\\alpha_2)")}，${texInline("W=L(\\beta_1,\\beta_2)")}，两组各自线性无关，四个向量的秩为 3。${texInline("U\\cap W")} 的维数是多少？`,
      answer: `${texInline("\\dim(U+W)=3")}，所以 ${texInline("\\dim(U\\cap W)=2+2-3=1")}。`,
    },
  ],
  summary: [
    "交与和都是子空间，和是包含二者的最小子空间。",
    `${texInline(String.raw`\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)`)}。`,
    "维数之和超过空间维数时，交一定非零。",
  ],
});
