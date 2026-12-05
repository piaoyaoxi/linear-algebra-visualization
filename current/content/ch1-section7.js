(() => {
const t = texInline;
const section = window.LAI18n?.english ? {
    englishExtras: { ponders: [{ q: `Why is ${texInline("f(a)")} exactly the remainder when ${texInline("f")} is divided by ${texInline("x-a")}?`, a: `Division with remainder gives ${texInline("f=(x-a)q+r")}, with constant remainder ${texInline("r")}. Substituting ${texInline("x=a")} gives ${texInline("f(a)=r")}.` }] },
  number: "§7",
  textbookSection: "Polynomial Functions",
  title: "Polynomial Functions",
  navTitle: "Polynomial Functions",
  question: `How do we evaluate a polynomial? Why can a polynomial of degree ${t("n")} have at most ${t("n")} roots?`,
  goal: "Apply the remainder and factor theorems, explain the bound on the number of roots, and construct polynomials by Lagrange interpolation.",
  tags: ["Remainder theorem", "Root bound", "Interpolation"],
  intro: `Divide ${t("f(x)")} by ${t("x-a")}. The remainder is constant, and substituting ${t("x=a")} shows that it equals ${t("f(a)")}. Thus ${t("a")} is a root exactly when ${t("(x-a)\\mid f")}. Each root contributes a linear factor, so a nonzero polynomial of degree ${t("n")} has at most ${t("n")} roots in the field, counted with multiplicity.`,
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 1, §7",
    items: ["Remainder theorem", "Bound on the number of roots", "Equality of polynomial functions"],
  },
  theory: {
    title: "The Remainder Theorem and Roots",
    equation: "f(x)=(x-a)\\,q(x)+f(a)",
    definitions: [
      {
        title: "Synthetic division",
        text: `Start with the leading coefficient. Repeatedly multiply by ${t("a")} and add the next coefficient, including zeros for missing terms. The final value is ${t("f(a)")}; the preceding values are the coefficients of the quotient ${t("q(x)")}, in descending degree.`,
      },
      {
        title: "When equal values imply equal polynomials",
        text: `Suppose ${t("f,g")} have degree at most ${t("n")} and agree at ${t("n+1")} distinct inputs. Then ${t("f=g")}, because otherwise ${t("f-g")} would be a nonzero polynomial with too many roots. Over a field of numbers, which is infinite, equality as functions is therefore equivalent to equality as polynomials.`,
      },
      {
        title: "Lagrange interpolation",
        text: `Given ${t("n+1")} points with distinct ${t("x")}-coordinates, there is exactly one polynomial of degree at most ${t("n")} through them: ${t("L(x)=\\sum_i y_i\\prod_{j\\ne i}\\dfrac{x-x_j}{x_i-x_j}")}.`,
      },
    ],
    pitfalls: [
      `Assuming that a polynomial of degree ${t("n")} must have ${t("n")} roots in the field. For example, ${t("x^2+1")} has no real roots. The theorem gives an upper bound.`,
      "Using the interpolation formula with repeated x-coordinates. That makes a denominator zero.",
    ],
    note: "Up next: factorization over the complex and real numbers.",
  },
  interactive: {
    type: "slot",
    title: "Evaluation, Root Bound, and Interpolation",
    description: "Explore synthetic division, the bound on the number of roots, and Lagrange interpolation.",
    task: `Make a prediction, then drag the number of distinct roots ${t("m")} above the degree ${t("n")}. Can the curve still pass through every marked root? In “Evaluation / synthetic division,” move ${t("a")} to see when ${t("f(a)=0")}. In “Lagrange interpolation,” edit the three nodes.`,
  },
  example: {
    title: "Worked Example: Interpolating at Three Points",
    question: `Find the polynomial of degree at most 2 satisfying ${t("f(0)=1,\\ f(1)=2,\\ f(2)=5")}.`,
    choices: [
      { correct: true, text: `${t("f(x)=x^2+1")}.` },
      { text: `${t("f(x)=x+1")}.` },
      { text: `${t("f(x)=2x^2+1")}.` },
      { text: "There is more than one such polynomial of degree at most 2." },
    ],
    steps: [
      `The Lagrange basis polynomials are ${t("L_0=\\tfrac{(x-1)(x-2)}{2}")}, ${t("L_1=-x(x-2)")}, and ${t("L_2=\\tfrac{x(x-1)}{2}")}.`,
      `Combine them as ${t(String.raw`f= L_0+\nobreak2L_1+\nobreak5L_2`)}. This simplifies to ${t("f=x^2+1")}.`,
      `Check: ${t("f(0)=1,\\ f(1)=2,\\ f(2)=5")}. No other polynomial of degree at most 2 has these values.`,
    ],
  },
  quiz: [
    {
      question: `What is the remainder when ${t("x^4-3x^2+2x+5")} is divided by ${t("x-2")}?`,
      answer: `It is ${t("f(2)=16-12+4+5=13")}.`,
    },
    {
      question: `If ${t("f,g")} have degree at most 3 and agree at 0, 1, 2, and 3, what follows?`,
      answer: `${t("f=g")}. Otherwise ${t("f-g")} would be nonzero with degree at most 3 and four roots, a contradiction.`,
    },
    {
      question: `Is ${t("x^2+1")} the only polynomial through ${t("(0,1),(1,2),(2,5)")}?`,
      answer: `It is the only one of degree at most 2. Without the degree bound, infinitely many fit, for example ${t("x^2+1+c\\,x(x-1)(x-2)")} as ${t("c")} varies.`,
    },
    {
      question: `What are the intermediate values in the synthetic division used to compute ${t("f(a)")}?`,
      answer: `The intermediate values are the coefficients of the quotient ${t("q(x)")}, in descending degree. The last value is the remainder ${t("f(a)")}.`,
    },
  ],
  summary: [
    `The remainder on dividing ${t("f")} by ${t("x-a")} is ${t("f(a)")}; thus ${t("f(a)=0\\iff(x-a)\\mid f")}.`,
    `A nonzero polynomial of degree ${t("n")} has at most ${t("n")} roots. Over a field of numbers, equal polynomial functions come from equal polynomials.`,
    `Exactly one polynomial of degree at most ${t("n")} interpolates ${t("n+1")} points with distinct ${t("x")}-coordinates.`,
  ],
} : {
  number: "§7",
  textbookSection: "多项式函数",
  title: "多项式函数",
  navTitle: "多项式函数",
  question: `把一个数代入多项式会得到什么？为什么 ${texInline("n")} 次多项式最多有 ${texInline("n")} 个根？`,
  goal: "掌握余数定理与因式定理；理解根的个数上界与多项式函数的相等；会用拉格朗日插值公式构造多项式。",
  tags: ["余数定理", "根的个数", "插值"],
  intro: `用 ${texInline("x-a")} 除 ${texInline("f(x)")}，余式是常数；在等式中令 ${texInline("x=a")}，便知这个常数就是 ${texInline("f(a)")}。所以 ${texInline("a")} 是根当且仅当 ${texInline("(x-a)\\mid f")}。每个根贡献一个一次因式，因此 ${texInline("n")} 次多项式在数域中至多有 ${texInline("n")} 个根（重根按重数计）。`,
  textbook: {
    reference: "北大版《高等代数》第一章 §7",
    items: ["余数定理", "根的个数", "多项式函数的相等"],
  },
  theory: {
    title: "余数定理与根",
    equation: "f(x)=(x-a)\\,q(x)+f(a)",
    definitions: [
      {
        title: "综合除法",
        text: `从首项系数开始，反复“乘 ${texInline("a")} 再加下一个系数”，最后得到 ${texInline("f(a)")}；中间依次得到的数正是商 ${texInline("q(x)")} 的系数。`,
      },
      {
        title: "函数相等与多项式相等",
        text: `若 ${texInline("f,g")} 的次数都不超过 ${texInline("n")}，且在 ${texInline("n+1")} 个不同的数处取值相同，则 ${texInline("f=g")}，因为 ${texInline("f-g")} 的根太多。所以数域上两个多项式函数相等，当且仅当两个多项式相等。`,
      },
      {
        title: "拉格朗日插值公式",
        text: `横坐标互异的 ${texInline("n+1")} 个点确定唯一一个次数不超过 ${texInline("n")} 的多项式：${texInline("L(x)=\\sum_i y_i\\prod_{j\\ne i}\\dfrac{x-x_j}{x_i-x_j}")}。`,
      },
    ],
    pitfalls: [
      `以为 ${texInline("n")} 次多项式一定有 ${texInline("n")} 个根：${texInline("x^2+1")} 在 ${texInline("\\mathbb{R}")} 中没有根，上界只说“至多”。`,
      "插值节点的横坐标重复时仍套用拉格朗日插值公式，分母会等于 0。",
    ],
    note: "复系数与实系数多项式的因式分解：把根放到复平面上。",
  },
  interactive: {
    type: "slot",
    title: "代入、根数与插值",
    description: "综合除法、根数上界与拉格朗日插值。",
    task: `先猜一猜，再把不同根的个数 ${texInline("m")} 拖到超过次数 ${texInline("n")}，看曲线还能不能穿过所有根。“求值 / 综合除法”里移动 ${texInline("a")} 看 ${texInline("f(a)")} 何时为 0；“拉格朗日插值”里修改三个节点。`,
  },
  example: {
    title: "例题：三点确定一个二次多项式",
    question: `求次数不超过 2 且满足 ${texInline("f(0)=1,\\ f(1)=2,\\ f(2)=5")} 的多项式。`,
    choices: [
      { correct: true, text: `${texInline("f(x)=x^2+1")}。` },
      { text: `${texInline("f(x)=x+1")}。` },
      { text: `${texInline("f(x)=2x^2+1")}。` },
      { text: "过三个点的这种多项式不唯一。" },
    ],
    steps: [
      `拉格朗日插值基函数：${texInline("L_0=\\tfrac{(x-1)(x-2)}{2}")}，${texInline("L_1=-x(x-2)")}，${texInline("L_2=\\tfrac{x(x-1)}{2}")}。`,
      `${texInline("f=1\\cdot L_0+2L_1+5L_2")}，展开合并得 ${texInline("f=x^2+1")}。`,
      `检验：${texInline("f(0)=1,\\ f(1)=2,\\ f(2)=5")}。次数不超过 2 的这种多项式只有一个。`,
    ],
  },
  quiz: [
    {
      question: `${texInline("x^4-3x^2+2x+5")} 除以 ${texInline("x-2")} 的余式是多少？`,
      answer: `${texInline("f(2)=16-12+4+5=13")}。`,
    },
    {
      question: `${texInline("f,g")} 的次数都不超过 3，且在 0、1、2、3 处取值相同，能推出什么？`,
      answer: `${texInline("f=g")}。${texInline("f-g")} 若非零，次数不超过 3，却有 4 个根，矛盾。`,
    },
    {
      question: `过点 ${texInline("(0,1),(1,2),(2,5)")} 的多项式只有 ${texInline("x^2+1")} 一个吗？`,
      answer: `次数不超过 2 的只有这一个；次数更高的有无穷多个，例如 ${texInline("x^2+1+c\\,x(x-1)(x-2)")}。`,
    },
    {
      question: `用综合除法计算 ${texInline("f(a)")} 时，中间得到的数有什么意义？`,
      answer: `依次是商 ${texInline("q(x)")} 的系数，最后一个数是余数 ${texInline("f(a)")}。`,
    },
  ],
  summary: [
    `${texInline("f")} 除以 ${texInline("x-a")} 的余式是 ${texInline("f(a)")}；${texInline("f(a)=0\\iff(x-a)\\mid f")}。`,
    `${texInline("n")} 次多项式在数域中至多有 ${texInline("n")} 个根，所以多项式函数相等与多项式相等是一回事。`,
    `横坐标互异的 ${texInline("n+1")} 个点唯一确定次数不超过 ${texInline("n")} 的多项式。`,
  ],
};
defineChapter1Section("polynomial-functions", section);
})();
