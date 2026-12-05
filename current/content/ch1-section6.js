(() => {
const t = texInline;
const section = window.LAI18n?.english ? {
    englishExtras: { ponders: [{ q: `If ${texInline("f")} has no repeated factors over ${texInline(String.raw`\mathbb Q`)}, can it acquire repeated roots over ${texInline(String.raw`\mathbb C`)}?`, a: `No. Extending the field does not change the monic gcd: the Euclidean algorithm for ${texInline(String.raw`\gcd(f,f^{\prime})`)} uses the same divisions over either field and still gives 1. Thus ${texInline("f")} has no repeated complex root.` }] },
  number: "§6",
  textbookSection: "Repeated Factors",
  title: "Repeated Factors",
  navTitle: "Repeated Factors",
  question: "How can you tell whether a polynomial has a repeated factor? What happens when two roots merge?",
  goal: `Interpret the multiplicities of factors and roots, and use ${t("\\gcd(f,f')")} to test for repeated factors.`,
  tags: ["Repeated factors", "Multiple roots", "Derivative"],
  intro: `Let ${t("f")} be a nonzero polynomial over a field of numbers ${t("P")}. An irreducible factor ${t("p")} has multiplicity ${t("m")} in ${t("f")} if ${t("p^m\\mid f")} but ${t("p^{m+1}\\nmid f")}. It is repeated if ${t("m\\ge2")}. When ${t("p=x-a")}, we say that ${t("a")} is a root of multiplicity ${t("m")}. Differentiation reduces each factor's multiplicity by one, so ${t("f")} has no repeated factor if and only if ${t("\\gcd(f,f')=1")}.`,
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 1, §6",
    items: ["Repeated factors and multiplicity", "Testing for repeated factors"],
  },
  theory: {
    title: "The Derivative and Repeated Factors",
    equation: "\\begin{gathered}f=(x-a)^m h,\\quad h(a)\\ne0\\\\ f'=(x-a)^{m-1}\\bigl[m\\,h+(x-a)h'\\bigr]\\end{gathered}",
    definitions: [
      {
        title: "Why multiplicity drops by one",
        text: `At ${t("x=a")}, the bracket evaluates to ${t("m\\,h(a)\\ne0")}. Thus ${t("x-a")} occurs exactly ${t("m-1")} times in ${t("f'")}; it does not divide ${t("f'")} if ${t("m=1")}.`,
      },
      {
        title: "The repeated-factor test",
        text: `The polynomial ${t("f")} has no repeated factor exactly when ${t("\\gcd(f,f')=1")}. The quotient ${t("f/\\gcd(f,f')")} has the same irreducible factors as ${t("f")}, each with multiplicity 1.`,
      },
      {
        title: "The graph at a real root",
        text: `At a real root of multiplicity ${t("m\\ge2")}, the tangent line is the ${t("x")}-axis. The graph crosses the axis if ${t("m")} is odd and stays on the same side locally if ${t("m")} is even. Two distinct simple roots are two crossings, however close they are.`,
      },
    ],
    pitfalls: [
      `Judging multiplicity from the graph alone. Two nearby simple roots may look like one tangent point, even when ${t("\\gcd(f,f')=1")}.`,
      `Expecting the gcd to preserve multiplicities. A factor of multiplicity ${t("m")} in ${t("f")} has multiplicity ${t("m-1")} in ${t("\\gcd(f,f')")}.`,
    ],
    note: "Up next: polynomial evaluation, the remainder theorem, and the number of roots.",
  },
  interactive: {
    type: "slot",
    title: "Merging Roots and Multiplicity",
    description: "Merge two simple roots, then compare graphs for different multiplicities.",
    task: `Make a prediction. Drag ${t("u")} and ${t("v")} toward each other or click “Merge roots” to set ${t("v=u")}. The lower graph shows ${t("f'")} on the same horizontal scale. Watch when its zero coincides with a root of ${t("f")}. Then switch to “Multiplicity” and compare ${t("m=1,2,3,4")}.`,
  },
  example: {
    title: "Worked Example: Finding and Checking Multiplicities",
    question: `For ${t("f(x)=x^5-2x^4+x^3")}, find each root's multiplicity and ${t("\\gcd(f,f')")}. Does the graph cross the ${t("x")}-axis at each root?`,
    choices: [
      { correct: true, text: `${t("f=x^3(x-1)^2")}: 0 has multiplicity 3 and 1 has multiplicity 2; ${t("\\gcd(f,f')=x^2(x-1)")}.` },
      { text: `Both 0 and 1 are simple roots, and ${t("\\gcd(f,f')=1")}.` },
      { text: `${t("\\gcd(f,f')=f")} because ${t("f")} and ${t("f'")} share roots.` },
      { text: "0 has multiplicity 2, and 1 has multiplicity 3." },
    ],
    steps: [
      `Factor to get ${t("f=x^3(x^2-2x+1)=x^3(x-1)^2")}, so 0 and 1 have multiplicities 3 and 2, respectively.`,
      `Differentiate: ${t("f'=5x^4-8x^3+3x^2=x^2(x-1)(5x-3)")}.`,
      `The monic gcd is ${t("x^2(x-1)")}; each original multiplicity drops by one.`,
      `At 0, the multiplicity is odd: the graph has a horizontal tangent and crosses the axis. At 1, the multiplicity is even: the graph touches the axis and turns back.`,
    ],
  },
  quiz: [
    {
      question: `What is the multiplicity of ${t("x=1")} as a root of ${t("f=x^3-3x+2")}?`,
      answer: `It is a double root: ${t("f(1)=0")}, ${t("f'(1)=3-3=0")}, but ${t("f''(1)=6\\ne0")}. Indeed, ${t("f=(x-1)^2(x+2)")}.`,
    },
    {
      question: `If ${t("\\gcd(f,f')=1")}, could ${t("f")} have a repeated complex root?`,
      answer: "No. Extending the coefficient field to the complex numbers does not change the monic gcd; the same divisions in the Euclidean algorithm give 1.",
    },
    {
      question: `If ${t("u\\ne v")} but the two numbers are very close, does ${t("(x-u)(x-v)")} have a repeated root?`,
      answer: `No: ${t("\\gcd(f,f')=1")}. There is a double root only when ${t("u=v")}.`,
    },
    {
      question: `If ${t("a")} is a root of multiplicity ${t("m")} of ${t("f")}, what are the values of its derivatives at ${t("a")}?`,
      answer: `The first ${t("m")} values vanish: ${t("f(a)=f'(a)=\\cdots=f^{(m-1)}(a)=0")}. The derivative of order ${t("m")} satisfies ${t("f^{(m)}(a)\\ne0")}.`,
    },
  ],
  summary: [
    `An irreducible factor of multiplicity ${t("m")} in ${t("f")} has multiplicity ${t("m-1")} in ${t("f'")}.`,
    `A nonzero polynomial ${t("f")} has no repeated factors exactly when ${t("\\gcd(f,f')=1")}.`,
    `Distinct roots do not become a repeated root until they coincide. At a real root of multiplicity at least 2, the tangent line is the ${t("x")}-axis.`,
  ],
} : {
  number: "§6",
  textbookSection: "重因式",
  title: "重因式",
  navTitle: "重因式",
  question: "怎样判断一个多项式有没有重因式？两个根靠在一起时会发生什么？",
  goal: `理解 ${texInline("m")} 重因式与重根；会用 ${texInline("\\gcd(f,f')")} 判断有无重因式。`,
  tags: ["重因式", "重根", "导数"],
  intro: `若不可约多项式 ${texInline("p")} 满足 ${texInline("p^m\\mid f")}、${texInline("p^{m+1}\\nmid f")}，就称 ${texInline("p")} 是 ${texInline("f")} 的 ${texInline("m")} 重因式，${texInline("m\\ge2")} 时叫重因式；${texInline("p=x-a")} 时说 ${texInline("a")} 是 ${texInline("m")} 重根。${texInline("m")} 重因式是 ${texInline("f'")} 的 ${texInline("m-1")} 重因式，所以 ${texInline("f")} 没有重因式当且仅当 ${texInline("\\gcd(f,f')=1")}。`,
  textbook: {
    reference: "北大版《高等代数》第一章 §6",
    items: ["重因式与重数", "重因式的判别"],
  },
  theory: {
    title: "导数与重因式",
    equation: "\\begin{gathered}f=(x-a)^m h,\\quad h(a)\\ne0\\\\ f'=(x-a)^{m-1}\\bigl[m\\,h+(x-a)h'\\bigr]\\end{gathered}",
    definitions: [
      {
        title: "为什么降一重",
        text: `上式方括号在 ${texInline("x=a")} 处等于 ${texInline("m\\,h(a)\\ne0")}，所以 ${texInline("a")} 恰好是 ${texInline("f'")} 的 ${texInline("m-1")} 重根。`,
      },
      {
        title: "判别法",
        text: `${texInline("f")} 没有重因式 ${texInline("\\iff\\gcd(f,f')=1")}。${texInline("f/\\gcd(f,f')")} 与 ${texInline("f")} 有相同的不可约因式，但每个只出现一次。`,
      },
      {
        title: "实根处的图像",
        text: `${texInline("m\\ge2")} 时曲线在该点与 ${texInline("x")} 轴相切；${texInline("m")} 为奇数时穿过 ${texInline("x")} 轴，为偶数时不穿过。两个单根靠得再近，曲线也穿过两次，只有重合时才相切。`,
      },
    ],
    pitfalls: [
      `看图估重数：两个很近的单根在图上像相切，但 ${texInline("\\gcd(f,f')=1")}。`,
      `把 ${texInline("\\gcd(f,f')")} 当成重因式的全部：${texInline("m")} 重因式在其中只出现 ${texInline("m-1")} 次。`,
    ],
    note: "多项式函数：代入、余数定理与根的个数。",
  },
  interactive: {
    type: "slot",
    title: "两根合并与重数",
    description: "让两个单根合并，再比较不同重数的图像。",
    task: `先猜一猜，再拖动 ${texInline("u")}、${texInline("v")} 让两根靠近，或点“令 ${texInline("v=u")}，两根合并”。下方画的是同一横轴上的 ${texInline("f'")}，看它的零点和 ${texInline("f")} 的根什么时候重合；再切到“单根重数”比较 ${texInline("m=1,2,3,4")}。`,
  },
  example: {
    title: "例题：求重根并用导数验证",
    question: `设 ${texInline("f(x)=x^5-2x^4+x^3")}。求各根的重数与 ${texInline("\\gcd(f,f')")}，并说明实图像在各根附近是否穿过 ${texInline("x")} 轴。`,
    choices: [
      {
        correct: true,
        text: `${texInline("f=x^3(x-1)^2")}：0 是 3 重根，1 是 2 重根；${texInline("\\gcd(f,f')=x^2(x-1)")}。`,
      },
      { text: `0 与 1 都是单根，${texInline("\\gcd(f,f')=1")}。` },
      { text: `${texInline("\\gcd(f,f')=f")}，因为 ${texInline("f")} 与 ${texInline("f'")} 有公共根。` },
      { text: "0 是 2 重根，1 是 3 重根。" },
    ],
    steps: [
      `${texInline("f=x^3(x^2-2x+1)=x^3(x-1)^2")}，所以 0 是 3 重根，1 是 2 重根。`,
      `${texInline("f'=5x^4-8x^3+3x^2=x^2(x-1)(5x-3)")}。`,
      `公共部分为 ${texInline("x^2(x-1)")}，与“每个重数减 1”一致。`,
      `0 的重数为奇数，曲线相切并穿过 ${texInline("x")} 轴；1 的重数为偶数，曲线相切后折回。`,
    ],
  },
  quiz: [
    {
      question: `${texInline("x=1")} 是 ${texInline("f=x^3-3x+2")} 的几重根？`,
      answer: `2 重：${texInline("f(1)=0")}，${texInline("f'(1)=3-3=0")}，${texInline("f''(1)=6\\ne0")}；实际上 ${texInline("f=(x-1)^2(x+2)")}。`,
    },
    {
      question: `${texInline("\\gcd(f,f')=1")} 时，${texInline("f")} 在复数域中会有重根吗？`,
      answer: "不会。最大公因式由辗转相除求得，不随数域扩大而改变，所以在复数域中也没有重因式。",
    },
    {
      question: `${texInline("u\\ne v")} 但两者非常接近时，${texInline("(x-u)(x-v)")} 有重根吗？`,
      answer: `没有，${texInline("\\gcd(f,f')=1")}；只有 ${texInline("u=v")} 时才是二重根。`,
    },
    {
      question: `${texInline("a")} 是 ${texInline("f")} 的 ${texInline("m")} 重根时，各阶导数在 ${texInline("a")} 处的值有什么规律？`,
      answer: `${texInline("f(a)=f'(a)=\\cdots=f^{(m-1)}(a)=0")}，而 ${texInline("f^{(m)}(a)\\ne0")}。`,
    },
  ],
  summary: [
    `${texInline("m")} 重因式是 ${texInline("f'")} 的 ${texInline("m-1")} 重因式。`,
    `${texInline("f")} 没有重因式当且仅当 ${texInline("\\gcd(f,f')=1")}。`,
    `两个根只有精确重合才成为重根；实根处重数不小于 2 时曲线与 ${texInline("x")} 轴相切。`,
  ],
};
defineChapter1Section("multiple-factors", section);
})();
