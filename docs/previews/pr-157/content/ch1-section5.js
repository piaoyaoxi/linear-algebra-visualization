(() => {
const t = texInline;
const section = window.LAI18n?.english ? {
  englishExtras: { ponders: [{ q: `If ${texInline("p")} is irreducible and ${texInline(String.raw`p\mid fg`)}, then ${texInline(String.raw`p\mid f`)} or ${texInline(String.raw`p\mid g`)}. Does the conclusion still hold without irreducibility?`, a: `No. For example, ${texInline(String.raw`x^2\mid x\cdot x`)} but ${texInline(String.raw`x^2\nmid x`)}. This divisibility property of irreducible polynomials is what gives uniqueness of factorization.` }] },
  number: "§5",
  textbookSection: "Unique Factorization",
  title: "Unique Factorization",
  navTitle: "Unique Factorization",
  question: "Can every nonconstant polynomial be broken into irreducible factors? If you factor it a different way, do you get the same factors?",
  goal: "Recognize irreducible polynomials, explain why factorization is unique, and write the factorization in standard form.",
  tags: ["Irreducibility", "Factorization", "Uniqueness"],
  intro: "A nonconstant polynomial is irreducible over a field if it cannot be written as a product of two nonconstant polynomials over that field. Every nonconstant polynomial is a product of irreducible polynomials; the factors are unique up to order and multiplication by nonzero constants.",
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 1, §5",
    items: ["Irreducible polynomials", "Unique factorization theorem", "Standard form of the factorization"],
  },
  theory: {
    title: "The Unique Factorization Theorem",
    equation: "f(x)=c\\,p_1(x)^{r_1}p_2(x)^{r_2}\\cdots p_s(x)^{r_s}",
    definitions: [
      {
        title: "Irreducible polynomial",
        text: `A nonconstant polynomial ${t("p\\in P[x]")} is irreducible over ${t("P")} if it is not a product of two polynomials in ${t("P[x]")} of smaller degree. Every linear polynomial is irreducible.`,
      },
      {
        title: "An irreducible divisor of a product",
        text: `If ${t("p")} is irreducible and ${t("p\\mid fg")}, then ${t("p\\mid f")} or ${t("p\\mid g")}. Indeed, if ${t("p\\nmid f")}, then ${t("\\gcd(p,f)=1")}, and the relatively prime case from §4 gives ${t("p\\mid g")}. This property is the key to uniqueness.`,
      },
      {
        title: "Factoring in standard form",
        text: `Here ${t("c")} is the leading coefficient of ${t("f")}, the polynomials ${t("p_1,\\ldots,p_s")} are distinct monic irreducibles over ${t("P")}, and each ${t("r_i")} is a positive integer.`,
      },
    ],
    pitfalls: [
      `Forgetting to specify the field. For example, ${t("x^2+1")} is irreducible over ${t("\\mathbb{R}")} but factors as ${t("(x-i)(x+i)")} over ${t("\\mathbb{C}")}.`,
      `Assuming that a polynomial with no roots must be irreducible. The polynomial ${t("x^4+4")} has no real roots, yet it factors as ${t("(x^2-2x+2)(x^2+2x+2)")} over ${t("\\mathbb{R}")}.`,
    ],
    note: `Up next: repeated factors, those with ${t("r_i>1")} in the standard factorization.`,
  },
  interactive: false,
  example: {
    title: "Worked Example: Factoring x⁴ + 4 over Three Fields",
    question: `Find the standard factorization of ${t("x^4+4")} over each of ${t("\\mathbb{Q}")}, ${t("\\mathbb{R}")}, and ${t("\\mathbb{C}")}.`,
    choices: [
      {
        correct: true,
        text: `Over ${t("\\mathbb{Q}")} and ${t("\\mathbb{R}")}: ${t("(x^2-2x+2)(x^2+2x+2)")}. Over ${t("\\mathbb{C}")}: ${t("(x-1-i)(x-1+i)\\allowbreak(x+1-i)(x+1+i)")}.`,
      },
      { text: "The factorization is the same over all three fields." },
      { text: `Since ${t("x^4+4")} has no real roots, it is irreducible over ${t("\\mathbb{R}")}.` },
      { text: `It splits into four linear factors over ${t("\\mathbb{R}")}.` },
    ],
    steps: [
      `Write the polynomial as a difference of squares: ${t("x^4+4=(x^2+2)^2-(2x)^2=(x^2-2x+2)(x^2+2x+2)")}.`,
      `Both quadratics have discriminant ${t("4-8=-4<0")}. Neither has a real root, so both are irreducible over ${t("\\mathbb{R}")} and hence over ${t("\\mathbb{Q}")}.`,
      `Over ${t("\\mathbb{C}")}, the roots of ${t("x^2-2x+2")} are ${t("1\\pm i")}; the roots of ${t("x^2+2x+2")} are ${t("-1\\pm i")}.`,
      "Thus the complex factorization consists of four linear factors.",
    ],
  },
  quiz: [
    {
      question: `Write the standard factorization of ${t("x^4-1")} over ${t("\\mathbb{R}")} and over ${t("\\mathbb{C}")}.`,
      answer: `Over ${t("\\mathbb{R}")}: ${t("(x-1)(x+1)(x^2+1)")}. Over ${t("\\mathbb{C}")}: ${t("(x-1)(x+1)(x-i)(x+i)")}.`,
    },
    {
      question: `When is a polynomial of degree 2 or 3 reducible over ${t("P")}?`,
      answer: `Exactly when it has a root in ${t("P")}. A nontrivial factorization in degree 2 or 3 must include a linear factor, which gives a root. Conversely, a root gives a linear factor and hence a nontrivial factorization.`,
    },
    {
      question: `If ${t("p")} is irreducible and ${t("f")} is any polynomial, what are the possibilities for ${t("\\gcd(p,f)")}?`,
      answer: `Either 1, in which case ${t("p,f")} are relatively prime, or the monic associate of ${t("p")}, in which case ${t("p\\mid f")}.`,
    },
    {
      question: "Why is every linear polynomial irreducible?",
      answer: "A factorization into two polynomials of smaller degree would use two constants, whose product cannot have degree 1.",
    },
  ],
  summary: [
    "Every nonconstant polynomial factors into irreducibles, uniquely up to order and multiplication of the factors by nonzero constants.",
    `The key to uniqueness: if the irreducible polynomial ${t("p")} divides ${t("fg")}, it divides ${t("f")} or ${t("g")}.`,
    "Irreducibility depends on the field. A polynomial of degree at least four can be reducible even if it has no roots in the field.",
  ],
} : {
  number: "§5",
  textbookSection: "因式分解定理",
  title: "因式分解定理",
  navTitle: "因式分解定理",
  question: "多项式能否拆成不能再拆的因式之积？换一种拆法，结果会不会不同？",
  goal: "理解不可约多项式；掌握因式分解及唯一性定理和标准分解式。",
  tags: ["不可约", "因式分解", "唯一性"],
  intro: `次数 ${texInline("\\ge1")} 的多项式如果不能写成两个次数更低的多项式之积，就叫不可约。每个次数 ${texInline("\\ge1")} 的多项式都能分解成不可约多项式之积；除去因式的顺序和非零常数倍，分解是唯一的。`,
  textbook: {
    reference: "北大版《高等代数》第一章 §5",
    items: ["不可约多项式", "因式分解及唯一性定理", "标准分解式"],
  },
  theory: {
    title: "因式分解及唯一性",
    equation: "f(x)=c\\,p_1(x)^{r_1}p_2(x)^{r_2}\\cdots p_s(x)^{r_s}",
    definitions: [
      {
        title: "不可约多项式",
        text: `数域 ${texInline("P")} 上次数 ${texInline("\\ge1")} 的多项式 ${texInline("p")}，若不能写成 ${texInline("P")} 上两个次数都比 ${texInline("p")} 低的多项式之积，就称 ${texInline("p")} 在 ${texInline("P")} 上不可约。一次多项式都不可约。`,
      },
      {
        title: "关键性质",
        text: `若 ${texInline("p")} 不可约且 ${texInline("p\\mid fg")}，则 ${texInline("p\\mid f")} 或 ${texInline("p\\mid g")}。因为 ${texInline("p\\nmid f")} 时 ${texInline("\\gcd(p,f)=1")}，由上一节得 ${texInline("p\\mid g")}。唯一性由这条性质推出。`,
      },
      {
        title: "标准分解式",
        text: `上式中 ${texInline("c")} 是 ${texInline("f")} 的首项系数，${texInline("p_1,\\ldots,p_s")} 是互不相同的首一不可约多项式，${texInline("r_i")} 是正整数。`,
      },
    ],
    pitfalls: [
      `不说数域就判断不可约：${texInline("x^2+1")} 在 ${texInline("\\mathbb{R}")} 上不可约，在 ${texInline("\\mathbb{C}")} 上等于 ${texInline("(x-i)(x+i)")}。`,
      `用“没有根”判断高次多项式不可约：${texInline("x^4+4")} 没有实根，却等于 ${texInline("(x^2-2x+2)(x^2+2x+2)")}。`,
    ],
    note: `重因式：标准分解式中 ${texInline("r_i>1")} 的因式。`,
  },
  interactive: false,
  example: {
    title: "例题：在 Q、R、C 上分解 x⁴+4",
    question: `分别在 ${texInline("\\mathbb{Q}")}、${texInline("\\mathbb{R}")}、${texInline("\\mathbb{C}")} 上写出 ${texInline("x^4+4")} 的标准分解式。`,
    choices: [
      {
        correct: true,
        text: `在 ${texInline("\\mathbb{Q}")}、${texInline("\\mathbb{R}")} 上为 ${texInline("(x^2-2x+2)(x^2+2x+2)")}；在 ${texInline("\\mathbb{C}")} 上为 ${texInline("(x-1-i)(x-1+i)\\allowbreak(x+1-i)(x+1+i)")}。`,
      },
      { text: "三个数域上的分解完全相同。" },
      { text: `${texInline("x^4+4")} 没有实根，所以在 ${texInline("\\mathbb{R}")} 上不可约。` },
      { text: `在 ${texInline("\\mathbb{R}")} 上可以拆成四个一次因式。` },
    ],
    steps: [
      `配方：${texInline("x^4+4=(x^2+2)^2-(2x)^2=(x^2-2x+2)(x^2+2x+2)")}。`,
      `两个二次式的判别式都是 ${texInline("4-8=-4<0")}，没有实根，所以在 ${texInline("\\mathbb{R}")} 上（从而在 ${texInline("\\mathbb{Q}")} 上）不可约。`,
      `在 ${texInline("\\mathbb{C}")} 上，${texInline("x^2-2x+2")} 的根为 ${texInline("1\\pm i")}，${texInline("x^2+2x+2")} 的根为 ${texInline("-1\\pm i")}。`,
      "于是在复数域上得到四个一次因式。",
    ],
  },
  quiz: [
    {
      question: `写出 ${texInline("x^4-1")} 在 ${texInline("\\mathbb{R}")} 与 ${texInline("\\mathbb{C}")} 上的标准分解式。`,
      answer: `${texInline("\\mathbb{R}")}：${texInline("(x-1)(x+1)(x^2+1)")}；${texInline("\\mathbb{C}")}：${texInline("(x-1)(x+1)(x-i)(x+i)")}。`,
    },
    {
      question: `2 次或 3 次多项式在 ${texInline("P")} 上可约，当且仅当什么？`,
      answer: `它在 ${texInline("P")} 中有根。可约时必有一次因式，一次因式给出根；反之有根就有一次因式。`,
    },
    {
      question: `${texInline("p")} 不可约，${texInline("f")} 任意。${texInline("\\gcd(p,f)")} 可能是什么？`,
      answer: `只能是 1 或 ${texInline("p")} 的首一化：前者 ${texInline("p,f")} 互素，后者 ${texInline("p\\mid f")}。`,
    },
    {
      question: "为什么一次多项式总是不可约？",
      answer: "若它等于两个次数都比 1 低的多项式之积，这两个因式都是零次的，乘积也是零次，矛盾。",
    },
  ],
  summary: [
    "次数不小于 1 的多项式都能分解成不可约多项式之积，除顺序和常数倍外唯一。",
    `唯一性的关键：不可约的 ${texInline("p")} 整除 ${texInline("fg")} 时，必整除其中一个。`,
    "不可约与否取决于数域；高次多项式没有根也可能可约。",
  ],
};
defineChapter1Section("factorization-theorem", section);
})();
