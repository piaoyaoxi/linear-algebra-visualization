(() => {
const t = texInline;
const section = window.LAI18n?.english ? {
    englishExtras: { ponders: [{
      q: `What is the largest possible degree of an irreducible factor over ${texInline(String.raw`\mathbb R`)}?`,
      a: "Degree 2. The irreducible polynomials of positive degree over the reals are linear polynomials and quadratics with negative discriminant. Every real polynomial of higher degree factors further.",
    }] },
  number: "§8",
  textbookSection: "Factorization over the Complex and Real Numbers",
  title: "Factorization over the Complex and Real Numbers",
  navTitle: "Real and Complex Factorization",
  question: "Why does every complex polynomial of positive degree split into linear factors? Why do nonreal roots of real polynomials come in pairs?",
  goal: "Apply the fundamental theorem of algebra and use conjugate pairs of roots to factor polynomials over the real numbers.",
  tags: ["Fundamental theorem of algebra", "Conjugate roots", "Real quadratic factors"],
  intro: `The fundamental theorem of algebra says that every nonconstant polynomial with complex coefficients has at least one complex root. Removing one linear factor at a time, we can factor it completely into linear factors. When the coefficients are real, ${t("f(\\bar z)=\\overline{f(z)}")}. Thus a nonreal root ${t("\\alpha")} and its conjugate ${t("\\bar\\alpha")} occur together and yield a real quadratic factor.`,
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 1, §8",
    items: ["Fundamental theorem of algebra", "Factorization over the complex numbers", "Factorization over the real numbers"],
  },
  theory: {
    title: "Conjugate Roots and Real Quadratic Factors",
    equation: "\\begin{aligned}&\\bigl(x-(a+bi)\\bigr)\\bigl(x-(a-bi)\\bigr)\\\\ &\\quad=x^2-2ax+a^2+b^2\\end{aligned}",
    definitions: [
      {
        title: "Factorization over the complex numbers",
        text: `A complex polynomial of degree ${t("n\\ge1")} can be written as ${t("f=a_n(x-\\alpha_1)\\cdots(x-\\alpha_n)")}, where the roots ${t("\\alpha_i")} need not be distinct. Only linear polynomials are irreducible over ${t("\\mathbb{C}")}.`,
      },
      {
        title: "Conjugate roots",
        text: `If a real polynomial has a nonreal root ${t("\\alpha")}, then ${t("\\bar\\alpha")} is also a root, with the same multiplicity. In the displayed factorization, if ${t("b\\ne0")}, the quadratic has discriminant ${t("-4b^2<0")}.`,
      },
      {
        title: "Factorization over the real numbers",
        text: "The irreducible real polynomials are the linear polynomials and the quadratic polynomials with negative discriminant. Every nonconstant real polynomial factors into these types.",
      },
    ],
    pitfalls: [
      `Assuming real coefficients imply real roots. For example, ${t("x^2+1")} has roots ${t("\\pm i")}.`,
      `Including just one nonreal root when constructing a real polynomial. If ${t("\\alpha")} is a root, its conjugate ${t("\\bar\\alpha")} must occur with the same multiplicity.`,
    ],
    note: "Up next: rational roots and Eisenstein’s criterion.",
  },
  interactive: {
    type: "slot",
    title: "Conjugate Roots",
    description: "Drag roots in the complex plane and watch the coefficients of the quadratic factor.",
    task: `Make a prediction, then drag ${t("\\beta")}. On the dashed purple horizontal line the sum of the roots is real. On the green line through the origin in the direction of ${t("\\bar\\alpha")}, their product is real. Finally, select “Real coefficients: conjugate lock” and drag ${t("\\alpha")}.`,
  },
  example: {
    title: "Worked Example: From a Nonreal Root to a Real Factor",
    question: `Suppose ${t("1+2i")} is a root of multiplicity 3 of a real polynomial. Which other root must occur? Write the monic real factor of least degree that includes these roots with the required multiplicities.`,
    choices: [
      { correct: true, text: `${t("1-2i")} also has multiplicity 3. The factor is ${t("(x^2-2x+5)^3")}.` },
      { text: `${t("1-2i")} need occur only once. The factor is ${t("x^2-2x+5")}.` },
      { text: `A real polynomial cannot have ${t("1+2i")} as a root.` },
      { text: `${t("(x-1)^3")} is the required real factor.` },
    ],
    steps: [
      `Nonreal roots of a real polynomial occur in conjugate pairs with equal multiplicity, so ${t("1-2i")} also has multiplicity 3.`,
      `Multiply the corresponding linear factors: ${t("(x-(1+2i))(x-(1-2i))=x^2-2x+5")}.`,
      `Each linear factor occurs three times, so the real factor is ${t("(x^2-2x+5)^3")} and has degree 6.`,
    ],
  },
  quiz: [
    {
      question: `Which monic real quadratic has ${t("2+i")} as a root?`,
      answer: `${t("x^2-4x+5")}.`,
    },
    {
      question: "Must a real polynomial of odd degree have a real root?",
      answer: "Yes. Nonreal roots occur in pairs, so their total multiplicity is even. An odd degree gives an odd total number of roots counted with multiplicity, leaving at least one real root.",
    },
    {
      question: `Is ${t("x^4+1")} reducible over the real numbers?`,
      answer: `Yes: ${t("x^4+1=(x^2+1)^2-2x^2=(x^2-\\sqrt2x+1)(x^2+\\sqrt2x+1)")}.`,
    },
    {
      question: "What happens to the quadratic factor when you drag the imaginary part of a conjugate pair to zero?",
      answer: `The two roots coincide at the real point ${t("a")}, and the quadratic becomes ${t("(x-a)^2")}.`,
    },
  ],
  summary: [
    "Every nonconstant complex polynomial factors into linear factors.",
    "Nonreal roots of a real polynomial occur in conjugate pairs with equal multiplicities.",
    "Over the real numbers, the irreducible polynomials are the linear polynomials and quadratics with negative discriminant.",
  ],
} : {
  number: "§8",
  textbookSection: "复系数与实系数多项式的因式分解",
  title: "复系数与实系数多项式的因式分解",
  navTitle: "实复因式分解",
  question: "为什么复系数多项式总能拆成一次因式？实系数多项式的虚根为什么成对出现？",
  goal: "理解代数基本定理与复系数多项式的分解；掌握实系数多项式的共轭根性质与实数域上的分解。",
  tags: ["代数基本定理", "共轭根", "实二次因式"],
  intro: `代数基本定理：每个次数 ${texInline("\\ge1")} 的复系数多项式在 ${texInline("\\mathbb{C}")} 中至少有一个根。反复提出一次因式，复系数多项式就分解为一次因式之积。系数都是实数时，${texInline("f(\\bar z)=\\overline{f(z)}")}，所以虚根 ${texInline("\\alpha")} 与 ${texInline("\\bar\\alpha")} 成对出现，合成一个实系数二次因式。`,
  textbook: {
    reference: "北大版《高等代数》第一章 §8",
    items: ["代数基本定理", "复系数多项式的分解", "实系数多项式的分解"],
  },
  theory: {
    title: "共轭根与实二次因式",
    equation: "\\begin{aligned}&\\bigl(x-(a+bi)\\bigr)\\bigl(x-(a-bi)\\bigr)\\\\ &\\quad=x^2-2ax+a^2+b^2\\end{aligned}",
    definitions: [
      {
        title: "复数域上的分解",
        text: `次数 ${texInline("n\\ge1")} 的复系数多项式可写成 ${texInline("f=a_n(x-\\alpha_1)\\cdots(x-\\alpha_n)")}，${texInline("\\alpha_i")} 可以相同。复数域上的不可约多项式只有一次式。`,
      },
      {
        title: "共轭根",
        text: `实系数多项式若有虚根 ${texInline("\\alpha")}，则 ${texInline("\\bar\\alpha")} 也是根，且重数相同。上式中 ${texInline("b\\ne0")} 时判别式为 ${texInline("-4b^2<0")}。`,
      },
      {
        title: "实数域上的分解",
        text: "实数域上的不可约多项式只有一次式和判别式小于 0 的二次式；每个实系数多项式都能分解成这两类因式之积。",
      },
    ],
    pitfalls: [
      `以为实系数多项式只有实根：${texInline("x^2+1")} 的根是 ${texInline("\\pm i")}。`,
      `构造实系数多项式时只放一个虚根：${texInline("\\alpha")} 是根时 ${texInline("\\bar\\alpha")} 必须同时出现。`,
    ],
    note: "有理系数多项式：有理根与艾森斯坦判别法。",
  },
  interactive: {
    type: "slot",
    title: "共轭根",
    description: "在复平面上拖动根，观察二次因式的系数。",
    task: `先猜一猜，再拖动 ${texInline("\\beta")}：${texInline("\\beta")} 在紫色水平虚线上时根之和是实数，在过原点、方向为 ${texInline("\\bar\\alpha")} 的绿线上时根之积是实数。最后切到“实系数：共轭锁”拖动 ${texInline("\\alpha")}。`,
  },
  example: {
    title: "例题：由虚根写出实因式",
    question: `实系数多项式以 ${texInline("1+2i")} 为 3 重根。它还必须有哪个根？写出由这些根给出的次数最低的实系数首一因式。`,
    choices: [
      { correct: true, text: `${texInline("1-2i")} 也是 3 重根；因式为 ${texInline("(x^2-2x+5)^3")}。` },
      { text: `${texInline("1-2i")} 只需出现一次；因式为 ${texInline("x^2-2x+5")}。` },
      { text: `实系数多项式不能有 ${texInline("1+2i")} 这个根。` },
      { text: `${texInline("(x-1)^3")} 已经是所需实因式。` },
    ],
    steps: [
      `实系数多项式的虚根成对出现，且重数相同，所以 ${texInline("1-2i")} 也是 3 重根。`,
      `${texInline("(x-(1+2i))(x-(1-2i))=x^2-2x+5")}。`,
      `每个一次因式出现 3 次，所以因式为 ${texInline("(x^2-2x+5)^3")}，次数为 6。`,
    ],
  },
  quiz: [
    {
      question: `以 ${texInline("2+i")} 为根的二次首一实系数多项式是什么？`,
      answer: `${texInline("x^2-4x+5")}。`,
    },
    {
      question: "奇数次实系数多项式一定有实根吗？",
      answer: "一定。虚根成对出现，个数（按重数计）是偶数，而根的总数是奇数。",
    },
    {
      question: `${texInline("x^4+1")} 在实数域上可约吗？`,
      answer: `可约：${texInline("x^4+1=(x^2+1)^2-2x^2=(x^2-\\sqrt2x+1)(x^2+\\sqrt2x+1)")}。`,
    },
    {
      question: "把共轭根的虚部拖到 0，二次因式变成什么？",
      answer: `两根重合于实轴上的 ${texInline("a")}，二次因式变成 ${texInline("(x-a)^2")}。`,
    },
  ],
  summary: [
    "复系数多项式能分解为一次因式之积。",
    "实系数多项式的虚根成共轭对出现，重数相同。",
    "实数域上的不可约多项式只有一次式和判别式小于 0 的二次式。",
  ],
};
defineChapter1Section("complex-real-factorization", section);
})();
