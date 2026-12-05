(() => {
const t = texInline;
const section = window.LAI18n?.english ? {
    englishExtras: { ponders: [{
 q: `If ${texInline(String.raw`g\mid f`)} and ${texInline(String.raw`f\mid g`)}, how are ${texInline("f")} and ${texInline("g")} related?`,
 a: `If either is zero, both are zero. Otherwise the two divisibilities give equal degrees, so the quotient ${texInline("q")} in ${texInline("f=qg")} is a nonzero constant.`,
}] },
  number: "§3",
  textbookSection: "Polynomial Divisibility",
  title: "Polynomial Divisibility",
  navTitle: "Polynomial Divisibility",
  question: `How does polynomial long division produce the quotient and remainder? When does ${t("g")} divide ${t("f")}?`,
  goal: "Use division with remainder, prove the uniqueness of the quotient and remainder, and apply the basic properties of divisibility.",
  tags: ["Division with remainder", "Divisibility", "Quotient and remainder"],
  intro: `To divide ${t("f(x)")} by a nonzero polynomial ${t("g(x)")}, divide the leading term of the current remainder by the leading term of ${t("g")}. This gives the next term of the quotient. Multiply that term by ${t("g")} and subtract: the leading term cancels. Stop when ${t("r=0")} or ${t("\\deg r<\\deg g")}.`,
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 1, §3",
    items: ["Division with remainder", "Definition and properties of divisibility"],
  },
  theory: {
    title: "Division with Remainder and Divisibility",
    equation: "\\begin{gathered}f(x)=q(x)g(x)+r(x)\\\\ r(x)=0\\ \\ \\text{or}\\ \\ \\deg r<\\deg g\\end{gathered}",
    definitions: [
      {
        title: "Divisibility",
        text: `If there is a polynomial ${t("h(x)")} such that ${t("f=gh")}, we say that ${t("g")} divides ${t("f")} and write ${t("g\\mid f")}. If ${t("g\\ne0")}, this holds exactly when division of ${t("f")} by ${t("g")} leaves zero remainder.`,
      },
      {
        title: "Uniqueness of the quotient and remainder",
        text: `Suppose ${t("f=q_1g+r_1=q_2g+r_2")} are two divisions with remainder. Then ${t("(q_1-q_2)g=r_2-r_1")}. If ${t("q_1\\ne q_2")}, the left side has degree at least ${t("\\deg g")}, whereas the right side is zero or has degree less than ${t("\\deg g")}. This is impossible. Thus the quotients agree, and so do the remainders.`,
      },
      {
        title: "Basic properties",
        text: `Divisibility is transitive. If ${t("h\\mid f")} and ${t("h\\mid g")}, then ${t("h\\mid uf+vg")} for all polynomials ${t("u,v")}. If ${t("f\\mid g")} and ${t("g\\mid f")}, then ${t("f=cg")} for some nonzero constant ${t("c")}.`,
      },
    ],
    pitfalls: [
      "Leaving out zero coefficients and subtracting terms of different degrees.",
      "Continuing after the remainder is zero or has degree less than the divisor.",
    ],
    note: "Up next: use repeated division to find a greatest common divisor.",
  },
  interactive: {
    type: "slot",
    title: "Polynomial Long Division",
    description: "Divide the leading terms, multiply by the divisor, and subtract. Follow one step at a time.",
    task: `Make a prediction, then click “Next” to divide ${t("x^4-1")} by ${t("x^2+x+1")}. Watch how the remainder's degree drops at each step and when it falls below ${t("\\deg g")}. Then switch to “Exact division” and compare the final remainders.`,
  },
  example: {
    title: "Worked Example: Division with Remainder",
    question: `Find the quotient and remainder when ${t("x^4-1")} is divided by ${t("x^2+x+1")}. Does the divisor divide the dividend exactly?`,
    choices: [
      { correct: true, text: `The quotient is ${t("x^2-x")} and the remainder is ${t("x-1")}. The division is not exact.` },
      { text: `The quotient is ${t("x^2+1")} and the remainder is 0.` },
      { text: `The quotient is ${t("x^2-x")} and the remainder is 0.` },
      { text: "The quotient and remainder are not unique; another pair also works." },
    ],
    steps: [
      `Divide the leading terms: ${t("x^4\\div x^2=x^2")}. Subtract ${t("x^2(x^2+x+1)=x^4+x^3+x^2")} to obtain ${t("-x^3-x^2-1")}.`,
      `Next, ${t("-x^3\\div x^2=-x")}. Subtract ${t("-x(x^2+x+1)=-x^3-x^2-x")} to obtain ${t("x-1")}.`,
      `Since ${t("\\deg(x-1)=1<2")}, stop.`,
      `Thus ${t("x^4-1=(x^2-x)(x^2+x+1)+(x-1)")}. The remainder is nonzero, so the division is not exact.`,
    ],
  },
  quiz: [
    {
      question: `Find the quotient and remainder when ${t("x^3+x^2+x+1")} is divided by ${t("x^2+1")}.`,
      answer: `The quotient is ${t("x+1")} and the remainder is 0, so ${t("x^2+1\\mid x^3+x^2+x+1")}.`,
    },
    {
      question: "Why must long division terminate after finitely many steps?",
      answer: "At every step the remainder either becomes zero or has strictly smaller degree. The degrees of nonzero remainders are nonnegative integers, so they cannot decrease indefinitely.",
    },
    {
      question: `Which polynomials does a nonzero constant ${t("c")} divide?`,
      answer: `Every polynomial: ${t("f=c\\cdot(c^{-1}f)")}.`,
    },
    {
      question: `If ${t("h\\mid f")} and ${t("h\\mid g")}, does ${t("h")} divide ${t("f-qg")}?`,
      answer: `Yes. This is a polynomial combination of ${t("f")} and ${t("g")}. The Euclidean algorithm in the next section relies on this property.`,
    },
  ],
  summary: [
    `For ${t("g\\ne0")}, there are unique polynomials ${t("q,r")} with ${t("f=qg+r")} and either ${t("r=0")} or ${t("\\deg r<\\deg g")}.`,
    `For ${t("g\\ne0")}, ${t("g\\mid f")} if and only if the remainder is zero.`,
    "A nonzero constant divides every polynomial. If two polynomials divide each other, one is a nonzero constant multiple of the other.",
  ],
} : {
  number: "§3",
  textbookSection: "整除的概念",
  title: "整除的概念",
  navTitle: "整除的概念",
  question: `多项式的带余除法怎样一步步算出商和余式？什么时候说 ${texInline("g")} 整除 ${texInline("f")}？`,
  goal: "掌握带余除法以及商、余式的唯一性；理解整除的定义与基本性质。",
  tags: ["带余除法", "整除", "商与余式"],
  intro: `对 ${texInline("f(x)")} 和非零的 ${texInline("g(x)")} 做长除法：每一步用当前余式的首项除以 ${texInline("g")} 的首项，得到商的下一项；乘回 ${texInline("g")} 再相减，余式次数就下降。做到 ${texInline("r=0")} 或 ${texInline("\\deg r<\\deg g")} 为止。`,
  textbook: {
    reference: "北大版《高等代数》第一章 §3",
    items: ["带余除法", "整除的定义与性质"],
  },
  theory: {
    title: "带余除法与整除",
    equation: "\\begin{gathered}f(x)=q(x)g(x)+r(x)\\\\ r(x)=0\\ \\ \\text{或}\\ \\ \\deg r<\\deg g\\end{gathered}",
    definitions: [
      {
        title: "整除",
        text: `若有 ${texInline("h(x)")} 使 ${texInline("f=gh")}，就说 ${texInline("g")} 整除 ${texInline("f")}，记作 ${texInline("g\\mid f")}。${texInline("g\\ne0")} 时，${texInline("g\\mid f")} 当且仅当 ${texInline("g")} 除 ${texInline("f")} 的余式为 0。`,
      },
      {
        title: "商和余式唯一",
        text: `若 ${texInline("f=q_1g+r_1=q_2g+r_2")}，则 ${texInline("(q_1-q_2)g=r_2-r_1")}。若 ${texInline("q_1\\ne q_2")}，左边次数至少为 ${texInline("\\deg g")}，右边次数却小于 ${texInline("\\deg g")}，矛盾。`,
      },
      {
        title: "基本性质",
        text: `整除有传递性；若 ${texInline("h\\mid f")}、${texInline("h\\mid g")}，则对任意 ${texInline("u,v")} 有 ${texInline("h\\mid uf+vg")}；若 ${texInline("f\\mid g")} 且 ${texInline("g\\mid f")}，则 ${texInline("f=cg")}，${texInline("c")} 为非零常数。`,
      },
    ],
    pitfalls: [
      "缺项不补 0，相减时同次项没有对齐。",
      "余式次数已经低于除式次数，还继续往下除。",
    ],
    note: "最大公因式：反复做带余除法。",
  },
  interactive: {
    type: "slot",
    title: "长除法",
    description: "逐步做首项相除、乘回、相减。",
    task: `先猜一猜，再点“下一步”做完 ${texInline("x^4-1")} 除以 ${texInline("x^2+x+1")}：看余式次数阶梯每步下降多少、在哪里落到 ${texInline("\\deg g")} 以下；再换到“整除”示例比较结束时的余式。`,
  },
  example: {
    title: "例题：完成一次带余除法",
    question: `用带余除法求 ${texInline("x^4-1")} 除以 ${texInline("x^2+x+1")} 的商与余式，并判断是否整除。`,
    choices: [
      { correct: true, text: `商为 ${texInline("x^2-x")}，余式为 ${texInline("x-1")}，不整除。` },
      { text: `商为 ${texInline("x^2+1")}，余式为 0。` },
      { text: `商为 ${texInline("x^2-x")}，余式为 0。` },
      { text: "商和余式不唯一，可以换一组继续相等。" },
    ],
    steps: [
      `${texInline("x^4\\div x^2=x^2")}，减去 ${texInline("x^2(x^2+x+1)=x^4+x^3+x^2")}，余下 ${texInline("-x^3-x^2-1")}。`,
      `${texInline("-x^3\\div x^2=-x")}，减去 ${texInline("-x(x^2+x+1)=-x^3-x^2-x")}，余下 ${texInline("x-1")}。`,
      `${texInline("\\deg(x-1)=1<2")}，停止。`,
      `所以 ${texInline("x^4-1=(x^2-x)(x^2+x+1)+(x-1)")}；余式不为 0，不整除。`,
    ],
  },
  quiz: [
    {
      question: `用 ${texInline("x^2+1")} 除 ${texInline("x^3+x^2+x+1")}，商和余式是什么？`,
      answer: `商 ${texInline("x+1")}，余式 0，所以 ${texInline("x^2+1\\mid x^3+x^2+x+1")}。`,
    },
    {
      question: "为什么长除法一定在有限步内结束？",
      answer: "每一步余式的次数都严格下降，而次数是非负整数。",
    },
    {
      question: `非零常数 ${texInline("c")} 整除哪些多项式？`,
      answer: `整除所有多项式，因为 ${texInline("f=c\\cdot(c^{-1}f)")}。`,
    },
    {
      question: `若 ${texInline("h\\mid f")} 且 ${texInline("h\\mid g")}，${texInline("h")} 是否整除 ${texInline("f-qg")}？`,
      answer: `是，${texInline("f-qg")} 是 ${texInline("f,g")} 的组合。这正是下一节辗转相除法的依据。`,
    },
  ],
  summary: [
    `${texInline("g\\ne0")} 时，存在唯一的 ${texInline("q,r")} 使 ${texInline("f=qg+r")}，其中 ${texInline("r=0")} 或 ${texInline("\\deg r<\\deg g")}。`,
    `${texInline("g\\mid f")} 当且仅当余式为 0。`,
    "非零常数整除一切多项式；互相整除的两个多项式只差一个非零常数因子。",
  ],
};
defineChapter1Section("polynomial-divisibility", section);
})();
