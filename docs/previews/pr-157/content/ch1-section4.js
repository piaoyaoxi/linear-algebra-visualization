(() => {
const t = texInline;
const section = window.LAI18n?.english ? {
  englishExtras: {
 figures: [{ key: "gcd-common-roots", caption: `The only common root is ${texInline("x=1")}, simple in both polynomials. Thus ${texInline(String.raw`\gcd(f,g)=x-1`)}.` }],
 ponders: [{ q: `If ${texInline("f")} and ${texInline("g")} are relatively prime, must ${texInline("f")} and ${texInline("g^2")} also be relatively prime?`, a: `Yes. Squaring ${texInline("uf+vg=1")} gives ${texInline("(u^2f+2uvg)f+v^2g^2=1")}, a Bézout identity for ${texInline("f")} and ${texInline("g^2")}.` }],
},
  number: "§4",
  textbookSection: "Greatest Common Divisors",
  title: "Greatest Common Divisors",
  navTitle: "Greatest Common Divisors",
  question: "How can you find the greatest common divisor of two polynomials without factoring them?",
  goal: `Use the Euclidean algorithm to find the monic greatest common divisor and write it in the form ${t("sf+tg=\\gcd(f,g)")}. Recognize when two polynomials are relatively prime.`,
  tags: ["Greatest common divisor", "Euclidean algorithm", "Relatively prime"],
  intro: `If ${t("f=qg+r")}, then the pairs ${t("f,g")} and ${t("g,r")} have exactly the same common divisors. Apply division with remainder repeatedly: the degrees of the nonzero remainders strictly decrease, and the last nonzero polynomial, normalized to be monic, is the greatest common divisor. This is the Euclidean algorithm.`,
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 1, §4",
    items: ["Greatest common divisors", "Euclidean algorithm", "Relatively prime polynomials"],
  },
  theory: {
    title: "The Euclidean Algorithm",
    equation: "f=qg+r\\ \\Longrightarrow\\ \\gcd(f,g)=\\gcd(g,r)",
    definitions: [
      {
        title: "Greatest common divisor",
        text: `Suppose ${t("f")} and ${t("g")} are not both zero. A greatest common divisor is a common divisor ${t("d")} of ${t("f,g")} that is divisible by every common divisor of ${t("f,g")}. We write ${t("\\gcd(f,g)")} for the unique monic choice.`,
      },
      {
        title: "Bézout identity",
        text: `There are polynomials ${t("s,t\\in P[x]")} such that ${t("sf+tg=\\gcd(f,g)")}. Back-substitute through the divisions in the Euclidean algorithm to find one such pair.`,
      },
      {
        title: "Relatively prime polynomials",
        text: `Polynomials ${t("f,g")} are relatively prime if ${t("\\gcd(f,g)=1")}. Equivalently, there are polynomials ${t("s,t")} such that ${t("sf+tg=1")}. If ${t("f,g")} are relatively prime and ${t("f\\mid gh")}, then ${t("f\\mid h")}.`,
      },
    ],
    pitfalls: [
      "Assuming the polynomial of smaller degree is automatically the greatest common divisor.",
      "Forgetting to normalize the last nonzero polynomial to be monic.",
      `Assuming that the coefficients ${t("s,t")} in ${t("sf+tg=\\gcd(f,g)")} are unique. There are infinitely many choices.`,
    ],
    note: "Up next: irreducible polynomials and unique factorization.",
  },
  interactive: {
    type: "slot",
    title: "Euclidean Algorithm",
    description: `Compute the remainders in order, then read off the greatest common divisor and Bézout coefficients ${t("s")} and ${t("t")}.`,
    task: `Make a prediction, then step through the computation of ${t("\\gcd(x^4-1,x^3-1)")}. When the remainder reaches zero, identify the preceding polynomial in the degree chart. Read off ${t("s")} and ${t("t")} and verify the identity by substitution. Then compare with the “Relatively prime” preset.`,
  },
  example: {
    title: "Worked Example: The GCD and Bézout Coefficients",
    question: `Find ${t("\\gcd(x^4-1,x^3-1)")} and a pair ${t("s,t")} satisfying ${t("s(x^4-1)+t(x^3-1)=\\gcd(x^4-1,x^3-1)")}.`,
    choices: [
      { correct: true, text: `The gcd is ${t("x-1")}; take ${t("s=1,\\ t=-x")}.` },
      { text: `The gcd is ${t("x^3-1")} because it has smaller degree.` },
      { text: "The gcd is 1 because the two polynomials are relatively prime." },
      { text: `The gcd is ${t("x^2-1")} because ${t("x^4-1=(x^2-1)(x^2+1)")}.` },
    ],
    steps: [
      `First divide: ${t("x^4-1=x(x^3-1)+(x-1)")}.`,
      `Then ${t("x^3-1=(x^2+x+1)(x-1)")}, with zero remainder.`,
      `The last nonzero remainder ${t("x-1")} is already monic, so it is the gcd.`,
      `Rearrange the first equation to obtain ${t("x-1=1\\cdot(x^4-1)+(-x)(x^3-1)")}. Thus ${t("s=1,\\ t=-x")}.`,
    ],
  },
  quiz: [
    {
      question: `Find ${t("\\gcd(x^2-1,\\ x^2-3x+2)")}.`,
      answer: `${t("x-1")}. It divides both polynomials, and any common divisor divides their difference ${t("3x-3=3(x-1)")}.`,
    },
    {
      question: `Why does ${t("f=qg+r")} imply ${t("\\gcd(f,g)=\\gcd(g,r)")}?`,
      answer: `Every common divisor of ${t("f,g")} divides ${t("r=f-qg")}; every common divisor of ${t("g,r")} divides ${t("f=qg+r")}. Thus the two pairs have the same common divisors.`,
    },
    {
      question: "Can relatively prime polynomials have a common root?",
      answer: `No. If ${t("f(a)=g(a)=0")}, substitution into ${t("sf+tg=1")} would give ${t("0=1")}.`,
    },
    {
      question: `If ${t("f\\ne0")}, what is ${t("\\gcd(f,0)")}?`,
      answer: `The monic polynomial obtained by dividing ${t("f")} by its leading coefficient.`,
    },
  ],
  summary: [
    "The Euclidean algorithm preserves the common divisors at every step. Normalize the last nonzero polynomial to get the monic greatest common divisor.",
    `Back-substitute to obtain ${t("sf+tg=\\gcd(f,g)")}.`,
    `Polynomials ${t("f,g")} are relatively prime exactly when ${t("sf+tg=1")} for some polynomials ${t("s,t")}.`,
  ],
} : {
  number: "§4",
  textbookSection: "最大公因式",
  title: "最大公因式",
  navTitle: "最大公因式",
  question: "不分解因式，怎样求两个多项式的最大公因式？",
  goal: `掌握用辗转相除法求首一最大公因式，会写出 ${texInline("sf+tg=\\gcd(f,g)")}；理解互素的判定。`,
  tags: ["最大公因式", "辗转相除法", "互素"],
  intro: `若 ${texInline("f=qg+r")}，则 ${texInline("f,g")} 的公因式与 ${texInline("g,r")} 的公因式完全相同。于是反复做带余除法，余式次数不断下降，最后一个非零余式首一化后就是最大公因式。这就是辗转相除法。`,
  textbook: {
    reference: "北大版《高等代数》第一章 §4",
    items: ["最大公因式", "辗转相除法", "互素"],
  },
  theory: {
    title: "辗转相除法",
    equation: "f=qg+r\\ \\Longrightarrow\\ \\gcd(f,g)=\\gcd(g,r)",
    definitions: [
      {
        title: "最大公因式",
        text: `${texInline("d")} 是 ${texInline("f,g")} 的公因式，并且 ${texInline("f,g")} 的每个公因式都整除 ${texInline("d")}。首项系数为 1 的那个记作 ${texInline("\\gcd(f,g)")}。`,
      },
      {
        title: "线性组合表示",
        text: `存在 ${texInline("s,t\\in P[x]")} 使 ${texInline("sf+tg=\\gcd(f,g)")}。把辗转相除的各步倒着代回，就能求出一组 ${texInline("s,t")}。`,
      },
      {
        title: "互素",
        text: `${texInline("\\gcd(f,g)=1")} 时称 ${texInline("f,g")} 互素，这等价于存在 ${texInline("s,t")} 使 ${texInline("sf+tg=1")}。互素时，若 ${texInline("f\\mid gh")}，则 ${texInline("f\\mid h")}。`,
      },
    ],
    pitfalls: [
      "把次数较低的那个多项式直接当作最大公因式。",
      "忘记把最后的非零余式化成首一。",
      `认为 ${texInline("s,t")} 唯一：满足 ${texInline("sf+tg=\\gcd(f,g)")} 的 ${texInline("s,t")} 有无穷多组。`,
    ],
    note: "因式分解定理：不可约多项式与唯一分解。",
  },
  interactive: {
    type: "slot",
    title: "辗转相除法",
    description: `逐步取余，最后读出最大公因式和 ${texInline("s")}、${texInline("t")}。`,
    task: `先猜一猜，再逐步做完 ${texInline("\\gcd(x^4-1,x^3-1)")}：看余式次数阶梯降到 0 多项式时，前一个余式是什么；最后读出 ${texInline("s")}、${texInline("t")} 并代回验证，再换到“互素示例”比较。`,
  },
  example: {
    title: "例题：求最大公因式并写成组合",
    question: `求 ${texInline("\\gcd(x^4-1,x^3-1)")}，并写出一组 ${texInline("s,t")} 使 ${texInline("s(x^4-1)+t(x^3-1)=\\gcd(x^4-1,x^3-1)")}。`,
    choices: [
      { correct: true, text: `${texInline("\\gcd=x-1")}，可取 ${texInline("s=1,\\ t=-x")}。` },
      { text: `${texInline("\\gcd=x^3-1")}，因为它的次数较低。` },
      { text: `${texInline("\\gcd=1")}，两个多项式互素。` },
      { text: `${texInline("\\gcd=x^2-1")}，因为 ${texInline("x^4-1=(x^2-1)(x^2+1)")}。` },
    ],
    steps: [
      `${texInline("x^4-1=x(x^3-1)+(x-1)")}。`,
      `${texInline("x^3-1=(x^2+x+1)(x-1)")}，余式为 0。`,
      `最后的非零余式 ${texInline("x-1")} 已首一，所以 ${texInline("\\gcd=x-1")}。`,
      `由第一步，${texInline(String.raw`x-1=1\cdot(x^4-1)\allowbreak+\nobreak(-x)(x^3-1)`)}，即 ${texInline("s=1,\\ t=-x")}。`,
    ],
  },
  quiz: [
    {
      question: `求 ${texInline("\\gcd(x^2-1,\\ x^2-3x+2)")}。`,
      answer: `${texInline("x-1")}。两式相减得 ${texInline("3x-3")}，而 ${texInline("x-1")} 整除两者。`,
    },
    {
      question: `为什么 ${texInline("f=qg+r")} 时 ${texInline("\\gcd(f,g)=\\gcd(g,r)")}？`,
      answer: `整除 ${texInline("f,g")} 的多项式整除 ${texInline("r=f-qg")}；整除 ${texInline("g,r")} 的多项式整除 ${texInline("f=qg+r")}。两组公因式相同。`,
    },
    {
      question: "两个互素的多项式能有公共根吗？",
      answer: `不能。若 ${texInline("f(a)=g(a)=0")}，代入 ${texInline("sf+tg=1")} 得 ${texInline("0=1")}。`,
    },
    {
      question: `${texInline("f\\ne0")} 时，${texInline("\\gcd(f,0)")} 是什么？`,
      answer: `${texInline("f")} 除以它的首项系数所得的首一多项式。`,
    },
  ],
  summary: [
    "辗转相除：公因式在每一步不变，最后的非零余式首一化就是最大公因式。",
    `倒着代回得到 ${texInline("sf+tg=\\gcd(f,g)")}。`,
    `${texInline("f,g")} 互素当且仅当存在 ${texInline("s,t")} 使 ${texInline("sf+tg=1")}。`,
  ],
};
defineChapter1Section("gcd-polynomials", section);
})();
