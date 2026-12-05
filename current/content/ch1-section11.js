(() => {
const t = texInline;
const section = window.LAI18n?.english ? {
    englishExtras: { ponders: [{
      q: `Is ${texInline("x^2y+y^2z+z^2x")} symmetric?`,
      a: `No. Swapping ${texInline("x")} and ${texInline("y")} gives ${texInline("y^2x+x^2z+z^2y")}, a different polynomial. Invariance under the cycle ${texInline(String.raw`x\to y\to z\to x`)} alone is insufficient.`,
    }] },
  number: "§11",
  textbookSection: "Symmetric Polynomials",
  title: "Symmetric Polynomials",
  navTitle: "Symmetric Polynomials",
  question: "What structure does a polynomial have if swapping any two variables leaves it unchanged?",
  goal: "Recognize symmetric polynomials and use the fundamental theorem of symmetric polynomials to express them in terms of the elementary symmetric polynomials.",
  tags: ["Symmetric polynomials", "Elementary symmetric polynomials", "Roots and coefficients"],
  intro: `A polynomial ${t("f(x_1,\\ldots,x_n)")} is symmetric if it is unchanged by swapping any two variables ${t("x_i,x_j")}. The basic examples are the elementary symmetric polynomials ${t("\\sigma_1,\\ldots,\\sigma_n")}. The fundamental theorem says that every symmetric polynomial has a unique expression as a polynomial in ${t("\\sigma_1,\\ldots,\\sigma_n")}.`,
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 1, §11",
    items: ["Symmetric polynomials", "Elementary symmetric polynomials", "Fundamental theorem of symmetric polynomials"],
  },
  theory: {
    title: "Elementary Symmetric Polynomials",
    equation: "\\sigma_k=\\sum_{1\\le i_1<\\cdots<i_k\\le n}x_{i_1}x_{i_2}\\cdots x_{i_k}",
    definitions: [
      {
        title: "Testing symmetry",
        text: `A symmetric polynomial is invariant under every transposition. For example, ${t("x^2y+y^2z+z^2x")} is invariant under the cycle ${t("x\\to y\\to z\\to x")}. Swapping ${t("x,y")} gives ${t("y^2x+x^2z+z^2y")}, a different polynomial, so it is not symmetric.`,
      },
      {
        title: "The leading-term argument",
        text: `The lexicographic leading term ${t("a\\,x_1^{l_1}\\cdots x_n^{l_n}")} of a nonzero symmetric polynomial has ${t("l_1\\ge\\cdots\\ge l_n")}: otherwise a transposition would produce a larger term. Subtract ${t("a\\,\\sigma_1^{l_1-l_2}\\sigma_2^{l_2-l_3}\\cdots\\sigma_n^{l_n}")} to cancel that leading term. Repeating reaches zero. Different monomials in the ${t("\\sigma_k")} have different lexicographic leading monomials in the ${t("x_i")}, so the resulting expression is unique.`,
      },
      {
        title: "Roots and coefficients",
        text: `If the monic polynomial ${t("x^n+a_1x^{n-1}+\\cdots+a_n")} has roots ${t("\\alpha_1,\\ldots,\\alpha_n")} counted with multiplicity, then ${t("a_k=(-1)^k\\sigma_k(\\alpha_1,\\ldots,\\alpha_n)")}. Thus any symmetric polynomial in the roots can be expressed in terms of the coefficients.`,
      },
    ],
    pitfalls: [
      "Checking only a cycle and taking invariance under that cycle as proof of symmetry.",
      `Dropping the sign ${t("(-1)^k")} in the relation between roots and coefficients.`,
    ],
    noteLabel: "Next chapter",
    note: "Determinants.",
  },
  interactive: false,
  example: {
    title: "Worked Example: Rewriting in Elementary Symmetric Polynomials",
    question: `For three variables, express ${t("x^2+y^2+z^2")} and ${t("x^2y+x^2z+y^2x+y^2z+z^2x+z^2y")} in terms of ${t("\\sigma_1,\\sigma_2,\\sigma_3")}.`,
    choices: [
      {
        correct: true,
        text: `The first is ${t("\\sigma_1^2-2\\sigma_2")}; the six-term sum is ${t("\\sigma_1\\sigma_2-3\\sigma_3")}.`,
      },
      { text: `The expressions are ${t("\\sigma_1^2")} and ${t("\\sigma_1\\sigma_2")}, respectively.` },
      { text: `The first is ${t("\\sigma_2")} and the second is ${t("\\sigma_3")}.` },
      { text: "A symmetric polynomial cannot be written using finitely many elementary symmetric polynomials." },
    ],
    steps: [
      `Expand the square and collect its cross terms: ${texDisplay(String.raw`\begin{aligned}\sigma_1^2&=(x+y+z)^2\\&=x^2+y^2+z^2+2\sigma_2\end{aligned}`)} Subtract ${t("2\\sigma_2")}: ${texDisplay(String.raw`x^2+y^2+z^2=\sigma_1^2-2\sigma_2`)}`,
      `Expand the product: ${texDisplay(String.raw`\sigma_1\sigma_2=(x+y+z)(xy+xz+yz)`)} Each of the six terms of the form ${t("x^2y")} occurs once.`,
      `The term ${t("xyz")} occurs three times, from ${t("x\\cdot yz,\\ y\\cdot xz,\\ z\\cdot xy")}. Subtract ${t("3\\sigma_3")} to obtain the six-term sum ${t("\\sigma_1\\sigma_2-3\\sigma_3")}.`,
    ],
  },
  quiz: [
    {
      question: `Express ${t("x^3+y^3+z^3")} in terms of ${t("\\sigma_1,\\sigma_2,\\sigma_3")}.`,
      answer: `${t("\\sigma_1^3-3\\sigma_1\\sigma_2+3\\sigma_3")}.`,
    },
    {
      question: `Let ${t("\\alpha,\\beta,\\gamma")} be the roots of ${t("x^3-2x+5")}, counted with multiplicity. Find ${t("\\alpha^2+\\beta^2+\\gamma^2")}.`,
      answer: `Here ${t("\\sigma_1=0,\\ \\sigma_2=-2")}, so ${t("\\sigma_1^2-2\\sigma_2=4")}.`,
    },
    {
      question: "Why must leading-term elimination in the proof terminate?",
      answer: `Each step strictly decreases the leading monomial in lexicographic order. The leading exponents remain weakly decreasing, so all entries are bounded by the original leading exponent of ${t("x_1")}. There are only finitely many such exponent vectors.`,
    },
    {
      question: `How many terms are in ${t("\\sigma_2")} when there are four variables?`,
      answer: `${t("\\binom42=6")} terms, one per unordered pair of variables.`,
    },
  ],
  summary: [
    "A symmetric polynomial is unchanged by every transposition. Invariance under a single cycle does not suffice.",
    "Every symmetric polynomial has a unique expression as a polynomial in the elementary symmetric polynomials.",
    `Roots and coefficients of a monic polynomial satisfy ${t("a_k=(-1)^k\\sigma_k(\\alpha_1,\\ldots,\\alpha_n)")}.`,
  ],
} : {
  number: "§11",
  textbookSection: "对称多项式",
  title: "对称多项式",
  navTitle: "对称多项式",
  question: "交换任意两个变量后保持不变的多项式有什么结构？",
  goal: "理解对称多项式与初等对称多项式；掌握对称多项式基本定理，会用初等对称多项式表示简单的对称多项式。",
  tags: ["对称多项式", "初等对称多项式", "根与系数"],
  intro: `若交换任意两个变量 ${texInline("x_i,x_j")}，${texInline("f(x_1,\\ldots,x_n)")} 都不变，就称 ${texInline("f")} 为对称多项式。最基本的是初等对称多项式 ${texInline("\\sigma_1,\\ldots,\\sigma_n")}。基本定理：每个对称多项式都能唯一地表示成 ${texInline("\\sigma_1,\\ldots,\\sigma_n")} 的多项式。`,
  textbook: {
    reference: "北大版《高等代数》第一章 §11",
    items: ["对称多项式", "初等对称多项式", "对称多项式基本定理"],
  },
  theory: {
    title: "初等对称多项式",
    equation: "\\sigma_k=\\sum_{1\\le i_1<\\cdots<i_k\\le n}x_{i_1}x_{i_2}\\cdots x_{i_k}",
    definitions: [
      {
        title: "判断对称",
        text: `要对所有交换都不变。${texInline("x^2y+y^2z+z^2x")} 在轮换 ${texInline("x\\to y\\to z\\to x")} 下不变，但交换 ${texInline("x,y")} 后变为 ${texInline("y^2x+x^2z+z^2y")}，所以它不是对称多项式。`,
      },
      {
        title: "基本定理的证法",
        text: `取 ${texInline("f")} 按字典序的首项 ${texInline("a\\,x_1^{l_1}\\cdots x_n^{l_n}")}，必有 ${texInline("l_1\\ge\\cdots\\ge l_n")}。减去 ${texInline("a\\,\\sigma_1^{l_1-l_2}\\sigma_2^{l_2-l_3}\\cdots\\sigma_n^{l_n}")}，首项变小；有限步后得到 0。`,
      },
      {
        title: "根与系数",
        text: `若 ${texInline("x^n+a_1x^{n-1}+\\cdots+a_n")} 的根为 ${texInline("\\alpha_1,\\ldots,\\alpha_n")}，则 ${texInline("a_k=(-1)^k\\sigma_k(\\alpha_1,\\ldots,\\alpha_n)")}。于是根的任何对称多项式都能用系数表示。`,
      },
    ],
    pitfalls: [
      "只检查轮换就断定对称，如上面的例子。",
      `用根与系数的关系时漏掉符号 ${texInline("(-1)^k")}。`,
    ],
    noteLabel: "下一章",
    note: "行列式。",
  },
  interactive: false,
  example: {
    title: "例题：用初等对称多项式表示",
    question: `三个变量时，用 ${texInline("\\sigma_1,\\sigma_2,\\sigma_3")} 表示 ${texInline("x^2+y^2+z^2")} 与 ${texInline("x^2y+x^2z+y^2x+y^2z+z^2x+z^2y")}。`,
    choices: [
      {
        correct: true,
        text: `${texInline("x^2+y^2+z^2=\\sigma_1^2-2\\sigma_2")}；六项之和为 ${texInline("\\sigma_1\\sigma_2-3\\sigma_3")}。`,
      },
      { text: `两式分别等于 ${texInline("\\sigma_1^2")} 与 ${texInline("\\sigma_1\\sigma_2")}。` },
      { text: `第一式等于 ${texInline("\\sigma_2")}，第二式等于 ${texInline("\\sigma_3")}。` },
      { text: "对称多项式不能用有限个初等对称多项式表示。" },
    ],
    steps: [
      `${texInline("\\sigma_1^2=(x+y+z)^2=x^2+y^2+z^2+2\\sigma_2")}，所以 ${texInline("x^2+y^2+z^2=\\sigma_1^2-2\\sigma_2")}。`,
      `展开 ${texInline("\\sigma_1\\sigma_2=(x+y+z)(xy+xz+yz)")}：六个 ${texInline("x^2y")} 型的项各出现一次。`,
      `${texInline("xyz")} 由 ${texInline("x\\cdot yz,\\ y\\cdot xz,\\ z\\cdot xy")} 出现 3 次，所以六项之和为 ${texInline("\\sigma_1\\sigma_2-3\\sigma_3")}。`,
    ],
  },
  quiz: [
    {
      question: `用 ${texInline("\\sigma_1,\\sigma_2,\\sigma_3")} 表示 ${texInline("x^3+y^3+z^3")}。`,
      answer: `${texInline("\\sigma_1^3-3\\sigma_1\\sigma_2+3\\sigma_3")}。`,
    },
    {
      question: `${texInline("\\alpha,\\beta,\\gamma")} 是 ${texInline("x^3-2x+5")} 的根，求 ${texInline("\\alpha^2+\\beta^2+\\gamma^2")}。`,
      answer: `${texInline("\\sigma_1=0,\\ \\sigma_2=-2")}，所以 ${texInline("\\sigma_1^2-2\\sigma_2=4")}。`,
    },
    {
      question: "基本定理证明中的消去过程为什么一定会结束？",
      answer: `每一步首项按字典序严格变小；而满足 ${texInline("l_1\\ge\\cdots\\ge l_n")} 且不超过原首项的指数组只有有限个。`,
    },
    {
      question: `四个变量时 ${texInline("\\sigma_2")} 有几项？`,
      answer: `${texInline("\\binom42=6")} 项。`,
    },
  ],
  summary: [
    "对称多项式在交换任意两个变量后不变；只在轮换下不变还不够。",
    "每个对称多项式都能唯一表示成初等对称多项式的多项式。",
    `根与系数的关系：${texInline("a_k=(-1)^k\\sigma_k(\\alpha_1,\\ldots,\\alpha_n)")}。`,
  ],
};
defineChapter1Section("symmetric-polynomials", section);
})();
