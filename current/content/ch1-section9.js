(() => {
const t = texInline;
const section = window.LAI18n?.english ? {
    englishExtras: { ponders: [{
      q: `Is ${texInline("2x+4")} primitive?`,
      a: `No. Its coefficients have common divisor 2. In ${texInline("2x+4=2(x+2)")}, the polynomial ${texInline("x+2")} is primitive.`,
    }] },
  number: "§9",
  textbookSection: "Polynomials with Rational Coefficients",
  title: "Polynomials with Rational Coefficients",
  navTitle: "Rational Coefficients",
  question: "How do you find the rational roots of a polynomial, or prove that it is irreducible over the rationals?",
  goal: "Recognize primitive polynomials, use Gauss’s lemma, and apply the rational root theorem and Eisenstein’s criterion.",
  tags: ["Primitive polynomials", "Rational roots", "Eisenstein’s criterion"],
  intro: "Clear denominators to replace a rational polynomial by an integer polynomial without changing its reducibility over the rationals. An integer polynomial is primitive if the greatest common divisor of its coefficients is 1. By Gauss’s lemma, if an integer polynomial factors into two polynomials of smaller degree over the rationals, it also factors into two polynomials of smaller degree with integer coefficients.",
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 1, §9",
    items: ["Primitive polynomials and Gauss’s lemma", "Rational roots", "Eisenstein’s criterion"],
  },
  theory: {
    title: "Rational Roots and Tests for Irreducibility",
    equation: "\\begin{gathered}\\tfrac rs\\ \\text{is a root of}\\ a_nx^n+\\cdots+a_0,\\quad\\gcd(r,s)=1\\\\ \\Longrightarrow\\quad s\\mid a_n,\\quad r\\mid a_0\\end{gathered}",
    definitions: [
      {
        title: "Gauss’s lemma",
        text: "The product of two primitive polynomials is primitive.",
      },
      {
        title: "The rational root theorem",
        text: `A rational root ${t("r/s")} in lowest terms of a polynomial with integer coefficients satisfies these divisibility conditions. If the constant term is nonzero, there are only finitely many candidates; test each by substitution. If the constant term is zero, first factor out the powers of ${t("x")}.`,
      },
      {
        title: "Eisenstein’s criterion",
        text: `Let ${t("f=a_nx^n+\\cdots+a_0")} have integer coefficients and positive degree. If a prime ${t("p")} satisfies ${t("p\\nmid a_n")}, divides every coefficient ${t("a_{n-1},\\ldots,a_0")}, and satisfies ${t("p^2\\nmid a_0")}, then ${t("f")} is irreducible over ${t("\\mathbb{Q}")}. If the test fails, it gives no verdict.`,
      },
    ],
    pitfalls: [
      `Assuming no rational roots means irreducible. For degrees 2 and 3, the absence of a rational root does prove irreducibility, but ${t("x^4+4")} has no rational roots and is reducible over ${t("\\mathbb{Q}")}.`,
      "Leaving the negative candidates off the list.",
    ],
    note: "Up next: monomials, degrees, and homogeneous components in several variables.",
  },
  interactive: false,
  example: {
    title: "Worked Example: Eisenstein’s Criterion and Rational Roots",
    question: `(1) Prove ${t("x^5+10x+5")} irreducible over ${t("\\mathbb{Q}")}. (2) List every rational-root candidate for ${t("2x^3+x^2-x-1")} and decide whether it is reducible over ${t("\\mathbb{Q}")}.`,
    choices: [
      {
        correct: true,
        text: `(1) Eisenstein’s criterion applies with ${t("p=5")}. (2) None of the candidates ${t("\\pm1,\\pm\\frac12")} is a root. The polynomial is cubic, so it is irreducible over ${t("\\mathbb{Q}")}.`,
      },
      { text: `(1) No integer roots, so it is irreducible. (2) The only candidates are ${t("\\pm1")}.` },
      { text: `(1) Take ${t("p=2")}. (2) The candidates are ${t("\\pm2")}.` },
      { text: "(2) The candidates depend only on the constant term, not on the leading coefficient." },
    ],
    steps: [
      `(1) We have ${t("5\\nmid1")} and ${t("25\\nmid5")}, while 5 divides the remaining coefficients 0, 0, 0, 10, and 5. Eisenstein’s criterion proves irreducibility.`,
      `(2) A root ${t("r/s")} in lowest terms satisfies ${t("r\\mid-1")} and ${t("s\\mid2")}, giving candidates ${t("\\pm1,\\pm\\frac12")}.`,
      `Test them: ${t("f(1)=1")}, ${t("f(-1)=-1")}, ${t("f(\\tfrac12)=-1")}, and ${t("f(-\\tfrac12)=-\\tfrac12")}. None is zero.`,
      "A reducible cubic must have a linear factor, hence a rational root. Since there is no rational root, the cubic is irreducible over the rationals.",
    ],
  },
  quiz: [
    {
      question: `Is ${t("x^3-2")} reducible over ${t("\\mathbb{Q}")}?`,
      answer: `No. Eisenstein’s criterion applies with ${t("p=2")}. You can also check that the cubic has no rational root.`,
    },
    {
      question: `Find the rational roots of ${t("2x^3-3x^2+1")}.`,
      answer: `The candidates are ${t("\\pm1,\\pm\\frac12")}. Substitution gives roots 1 and ${t("-\\frac12")}. The factorization ${t("2x^3-3x^2+1=(x-1)^2(2x+1)")} shows that 1 is a double root.`,
    },
    {
      question: "Why is a cubic with rational coefficients and no rational root irreducible over the rationals?",
      answer: "A factorization into two polynomials of smaller degree would have a linear factor, giving a rational root.",
    },
    {
      question: `Can you apply Eisenstein’s criterion directly to ${t("x^4+1")}?`,
      answer: `No, but substituting ${t("x=y+1")} gives ${t("y^4+4y^3+6y^2+4y+2")}, to which Eisenstein’s criterion applies with ${t("p=2")}. This shift preserves reducibility over ${t("\\mathbb{Q}")}, so the original polynomial is irreducible.`,
    },
  ],
  summary: [
    "Clear denominators to work with integer coefficients. Gauss’s lemma lets you test for factors of smaller degree using integer polynomials.",
    `For a rational root ${t("r/s")} in lowest terms, ${t("s\\mid a_n")} and ${t("r\\mid a_0")}. Test the candidates by substitution.`,
    "Eisenstein’s criterion proves irreducibility when its conditions hold. A failed test gives no conclusion.",
  ],
} : {
  number: "§9",
  textbookSection: "有理系数多项式",
  title: "有理系数多项式",
  navTitle: "有理系数",
  question: "怎样找出有理系数多项式的有理根？怎样证明它在有理数域上不可约？",
  goal: "理解本原多项式与高斯引理；掌握有理根的求法和艾森斯坦判别法。",
  tags: ["本原多项式", "有理根", "艾森斯坦判别法"],
  intro: `有理系数多项式乘上适当的整数就成为整系数多项式，可约性不变。系数互素的整系数多项式叫本原多项式。由高斯引理，整系数多项式若能分解成两个次数更低的有理系数多项式之积，也能分解成两个次数更低的整系数多项式之积。`,
  textbook: {
    reference: "北大版《高等代数》第一章 §9",
    items: ["本原多项式与高斯引理", "有理根", "艾森斯坦判别法"],
  },
  theory: {
    title: "有理根与不可约判别",
    equation: "\\begin{gathered}\\tfrac rs\\ \\text{是}\\ a_nx^n+\\cdots+a_0\\ \\text{的根},\\quad\\gcd(r,s)=1\\\\ \\Longrightarrow\\quad s\\mid a_n,\\quad r\\mid a_0\\end{gathered}",
    definitions: [
      {
        title: "高斯引理",
        text: "两个本原多项式的乘积仍是本原多项式。",
      },
      {
        title: "有理根",
        text: `整系数多项式的有理根 ${texInline("r/s")}（既约）满足上式，所以候选只有有限个，逐个代入检验即可。`,
      },
      {
        title: "艾森斯坦判别法",
        text: `整系数 ${texInline("f=a_nx^n+\\cdots+a_0")}，若有素数 ${texInline("p")} 使 ${texInline("p\\nmid a_n")}，${texInline("p")} 整除 ${texInline("a_{n-1},\\ldots,a_0")}，且 ${texInline("p^2\\nmid a_0")}，则 ${texInline("f")} 在有理数域上不可约。条件不满足时，不能由此断定可约。`,
      },
    ],
    pitfalls: [
      `没有有理根就断言不可约：这只对 2、3 次成立；${texInline("x^4+4")} 没有有理根，却可约。`,
      "列有理根候选时漏掉负数。",
    ],
    note: "多元多项式：多个变量的单项式、次数与齐次成分。",
  },
  interactive: false,
  example: {
    title: "例题：艾森斯坦判别法与有理根",
    question: `(1) 证明 ${texInline("x^5+10x+5")} 在 ${texInline("\\mathbb{Q}")} 上不可约。(2) 列出 ${texInline("2x^3+x^2-x-1")} 的全部有理根候选，并判断它在 ${texInline("\\mathbb{Q}")} 上是否可约。`,
    choices: [
      {
        correct: true,
        text: `(1) 取 ${texInline("p=5")} 用艾森斯坦判别法；(2) 候选为 ${texInline("\\pm1,\\pm\\frac12")}，都不是根，它是三次的，所以在 ${texInline("\\mathbb{Q}")} 上不可约。`,
      },
      { text: `(1) 没有整数根，所以不可约；(2) 候选只有 ${texInline("\\pm1")}。` },
      { text: `(1) 应取 ${texInline("p=2")}；(2) 候选为 ${texInline("\\pm2")}。` },
      { text: "(2) 有理根候选只由常数项决定，与首项系数无关。" },
    ],
    steps: [
      `(1) ${texInline("5\\nmid1")}；5 整除 0、0、0、10、5；${texInline("25\\nmid5")}。艾森斯坦判别法的条件成立，不可约。`,
      `(2) 既约根 ${texInline("r/s")} 满足 ${texInline("r\\mid-1")}、${texInline("s\\mid2")}，候选为 ${texInline("\\pm1,\\pm\\frac12")}。`,
      `代入：${texInline("f(1)=1,\\ f(-1)=-1,\\ f(\\tfrac12)=-1,\\ f(-\\tfrac12)=-\\tfrac12")}，都不为 0。`,
      "三次多项式若可约必有一次因式，从而有有理根；这里没有，所以不可约。",
    ],
  },
  quiz: [
    {
      question: `${texInline("x^3-2")} 在 ${texInline("\\mathbb{Q}")} 上可约吗？`,
      answer: `不可约。取 ${texInline("p=2")} 满足艾森斯坦判别法的条件（也可以验证它没有有理根）。`,
    },
    {
      question: `求 ${texInline("2x^3-3x^2+1")} 的有理根。`,
      answer: `候选为 ${texInline("\\pm1,\\pm\\frac12")}；代入得根 ${texInline("1")}（二重）和 ${texInline("-\\frac12")}，即 ${texInline("2x^3-3x^2+1=(x-1)^2(2x+1)")}。`,
    },
    {
      question: "为什么没有有理根的三次有理系数多项式在有理数域上不可约？",
      answer: "若可约，两个因式中必有一个是一次的，它给出一个有理根。",
    },
    {
      question: `${texInline("x^4+1")} 能直接用艾森斯坦判别法吗？`,
      answer: `不能直接用。令 ${texInline("x=y+1")}，得 ${texInline("y^4+4y^3+6y^2+4y+2")}，对 ${texInline("p=2")} 满足条件，所以 ${texInline("x^4+1")} 在 ${texInline("\\mathbb{Q}")} 上不可约。`,
    },
  ],
  summary: [
    "有理系数的分解问题可以化为整系数问题，高斯引理保证可约性不变。",
    `有理根 ${texInline("r/s")} 满足 ${texInline("s\\mid a_n")}、${texInline("r\\mid a_0")}，候选要逐个检验。`,
    "艾森斯坦判别法给出不可约的充分条件；条件不满足时不能断定可约。",
  ],
};
defineChapter1Section("rational-polynomials", section);
})();
