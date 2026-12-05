(() => {
  const t = texInline;
  const section = window.LAI18n?.english ? {
    englishExtras: { ponders: [
      { q: `Is the intersection of two fields of numbers a field of numbers? What about their union?`,
        a: `Yes for the intersection: both fields contain 0 and 1, and any allowed operation on elements common to both has its result in both. A union need not be a field: ${texInline(String.raw`\sqrt2`)} and ${texInline(String.raw`\sqrt3`)} lie in ${texInline(String.raw`\mathbb Q(\sqrt2)\cup\mathbb Q(\sqrt3)`)}, but their sum belongs to neither of the two fields.` },
    ] },
    number: "§1",
    textbookSection: "Fields of Numbers",
    title: "Fields of Numbers",
    navTitle: "Fields of Numbers",
    question: "Why specify a field of coefficients before studying polynomials?",
    goal: "Define a field of numbers, test familiar sets against the definition, and see why factorization depends on the coefficient field.",
    tags: ["fields of numbers", "closure", "coefficient field"],
    intro: `A field of numbers is a set of complex numbers that contains 0 and 1 and is closed under addition, subtraction, multiplication, and division by nonzero elements. The field determines which coefficients are allowed in a polynomial and in its factors. For example, ${t("x^2-2")} is irreducible over ${t("\\mathbb{Q}")}, but over ${t("\\mathbb{R}")} it factors as ${t("(x-\\sqrt2)(x+\\sqrt2)")}.`,
    textbook: {
      reference: "Higher Algebra (Peking University edition), Chapter 1, §1",
      items: ["Definition of a field of numbers", "Examples and non-examples"],
    },
    theory: {
      title: "Definition of a field of numbers",
      equation: "\\mathbb{Q}\\subseteq P\\subseteq\\mathbb{C}",
      definitions: [
        {
          title: "Field of numbers",
          text: `Let ${t("P")} be a set of complex numbers containing 0 and 1. It is a field of numbers if the sum, difference, and product of any two elements lie in ${t("P")}, and the quotient lies in ${t("P")} whenever the divisor is nonzero.`,
        },
        {
          title: `Every field of numbers contains ${t("\\mathbb{Q}")}`,
          text: `Starting from 1, addition and subtraction give all integers. Dividing integers by nonzero integers then gives all rational numbers. So ${t("\\mathbb{Q}")} is the smallest field of numbers.`,
        },
        {
          title: `${t("\\mathbb{Q}(\\sqrt2)")} is a field of numbers`,
          text: `The set ${t("\\{a+b\\sqrt2:a,b\\in\\mathbb{Q}\\}")} contains 0 and 1 and is closed under addition, subtraction, and multiplication. The reciprocal of a nonzero element is ${t("\\dfrac{a-b\\sqrt2}{a^2-2b^2}")}, which lies in the same set. Its denominator is nonzero because ${t("\\sqrt2")} is irrational.`,
        },
      ],
      pitfalls: [
        `Checking only addition and multiplication. The integers ${t("\\mathbb{Z}")} are closed under addition, subtraction, and multiplication, but ${t("1\\div2\\notin\\mathbb{Z}")}.`,
        `Discussing reducibility without specifying a field. The polynomial ${t("x^2+1")} is irreducible over ${t("\\mathbb{R}")}, but factors as ${t("(x-i)(x+i)")} over ${t("\\mathbb{C}")}.`,
      ],
      note: "Polynomials in one variable: coefficient sequences, operations, and degree.",
    },
    interactive: false,
    example: {
      title: "Which sets are fields of numbers?",
      question: `Determine which of these sets are fields of numbers: ${t("\\mathbb{Z}")}, ${t("\\mathbb{Q}")}, ${t("\\{a+b\\sqrt2:a,b\\in\\mathbb{Q}\\}")}, and the positive real numbers.`,
      choices: [
        {
          correct: true,
          text: `${t("\\mathbb{Q}")} and ${t("\\mathbb{Q}(\\sqrt2)")} are fields of numbers. The integers fail closure under division, and the positive reals do not contain 0.`,
        },
        { text: "All four are fields of numbers, since multiplication and division are defined for their nonzero elements." },
        { text: `${t("\\mathbb{Q}")} fails to be a field of numbers because it does not contain ${t("\\sqrt2")}.` },
        { text: "The positive real numbers form a field because the quotient of two positive numbers is positive." },
      ],
      steps: [
        `The positive real numbers do not contain 0 and are not closed under subtraction: ${t("1-2=-1")}.`,
        `The integers ${t("\\mathbb{Z}")} are closed under addition, subtraction, and multiplication, but ${t("1/2\\notin\\mathbb{Z}")}.`,
        `The rationals ${t("\\mathbb{Q}")} contain 0 and 1 and are closed under all four operations whenever division is by a nonzero number.`,
        `For ${t("\\mathbb{Q}(\\sqrt2)")}, addition and subtraction preserve the form ${t("a+b\\sqrt2")}. Multiplication gives ${t("(a+b\\sqrt2)(c+d\\sqrt2)=(ac+2bd)+(ad+bc)\\sqrt2")}. A nonzero element has reciprocal ${t("\\dfrac{a-b\\sqrt2}{a^2-2b^2}")} in the set. It also contains 0 and 1, so it is a field of numbers.`,
      ],
    },
    quiz: [
      {
        question: `Is ${t("\\{a+bi:a,b\\in\\mathbb{Q}\\}")} a field of numbers?`,
        answer: `Yes. It contains 0 and 1. Sums, differences, and products have the same form, as does the reciprocal ${t("\\dfrac{a-bi}{a^2+b^2}")} of any nonzero element.`,
      },
      {
        question: `Why does every field of numbers ${t("P")} contain ${t("\\mathbb{Q}")}?`,
        answer: `Since ${t("1\\in P")}, repeated addition and subtraction give all integers. Dividing by nonzero integers then yields every rational number.`,
      },
      {
        question: `Is ${t("x^2-\\sqrt2")} a polynomial over ${t("\\mathbb{Q}")}? What about ${t("\\mathbb{Q}(\\sqrt2)")}?`,
        answer: `It is a polynomial over ${t("\\mathbb{Q}(\\sqrt2)")} but not over ${t("\\mathbb{Q}")}, since its constant coefficient ${t("-\\sqrt2")} is irrational.`,
      },
      {
        question: "The odd integers are closed under multiplication. Do they form a field of numbers?",
        answer: `No. They do not contain 0 and are not closed under addition: ${t("1+1=2")} is even.`,
      },
    ],
    summary: [
      "A field of numbers contains 0 and 1, is closed under the four operations (with division only by nonzero elements), and contains all rational numbers.",
      "To disprove closure, give one allowed operation whose result falls outside the set.",
      "Specify the coefficient field when discussing polynomials, their factors, and whether they are reducible.",
    ],
  } : {
    number: "§1",
    textbookSection: "数域",
    title: "数域",
    navTitle: "数域",
    question: "研究多项式之前，为什么要先说明系数取自哪个数域？",
    goal: `掌握数域的定义；会判断常见数集是否为数域；理解同一个多项式能否分解要看数域。`,
    tags: ["数域", "封闭性", "系数域"],
    intro: `数域是含 0 和 1、对加、减、乘、除（除数不为 0）都封闭的复数集合。多项式的系数、它的因式，以及“能不能再分解”，都要在指定的数域里讨论：${texInline("x^2-2")} 在 ${texInline("\\mathbb{Q}")} 上不能分解，在 ${texInline("\\mathbb{R}")} 上等于 ${texInline("(x-\\sqrt2)(x+\\sqrt2)")}。`,
    textbook: {
      reference: "北大版《高等代数》第一章 §1",
      items: ["数域的定义", "常见数域与反例"],
    },
    theory: {
      title: "数域的定义",
      equation: "\\mathbb{Q}\\subseteq P\\subseteq\\mathbb{C}\\qquad(P\\ \\text{为任意数域})",
      definitions: [
        {
          title: "数域",
          text: `设 ${texInline("P")} 是含 0 与 1 的复数集合。若 ${texInline("P")} 中任意两数的和、差、积、商（除数不为 0）仍属于 ${texInline("P")}，就称 ${texInline("P")} 为数域。`,
        },
        {
          title: `任何数域都含 ${texInline("\\mathbb{Q}")}`,
          text: `从 1 出发反复做加减，得到全体整数；再做除法，得到全体有理数。所以 ${texInline("\\mathbb{Q}")} 是最小的数域。`,
        },
        {
          title: `${texInline("\\mathbb{Q}(\\sqrt2)")} 是数域`,
          text: `${texInline("\\{a+b\\sqrt2:a,b\\in\\mathbb{Q}\\}")} 对加、减、乘显然封闭；非零元素的倒数 ${texInline("\\dfrac{a-b\\sqrt2}{a^2-2b^2}")} 仍是这种形式（${texInline("\\sqrt2")} 是无理数，故 ${texInline("a^2-2b^2\\ne0")}）。`,
        },
      ],
      pitfalls: [
        `只检查加法和乘法：${texInline("\\mathbb{Z}")} 对加、减、乘封闭，但 ${texInline("1\\div2\\notin\\mathbb{Z}")}。`,
        `不说数域就判断能否分解：${texInline("x^2+1")} 在 ${texInline("\\mathbb{R}")} 上不能分解，在 ${texInline("\\mathbb{C}")} 上等于 ${texInline("(x-i)(x+i)")}。`,
      ],
      note: "一元多项式：系数序列、运算与次数。",
    },
    interactive: false,
    example: {
      title: "例题：判断集合是否为数域",
      question: `判断下列集合是否为数域：${texInline("\\mathbb{Z}")}；${texInline("\\mathbb{Q}")}；${texInline("\\{a+b\\sqrt2:a,b\\in\\mathbb{Q}\\}")}；正实数集。`,
      choices: [
        {
          correct: true,
          text: `${texInline("\\mathbb{Z}")} 不是（除法不封闭）；${texInline("\\mathbb{Q}")} 是；${texInline("\\mathbb{Q}(\\sqrt2)")} 是；正实数集不是（不含 0）。`,
        },
        { text: "四个集合都是数域，因为都可以进行乘法和除法。" },
        { text: `${texInline("\\mathbb{Q}")} 不是数域，因为它不含 ${texInline("\\sqrt2")}。` },
        { text: "正实数集是数域，因为正数相除仍为正数。" },
      ],
      steps: [
        `正实数集不含 0，也不对减法封闭（${texInline("1-2=-1")}），不是数域。`,
        `${texInline("\\mathbb{Z}")} 对加、减、乘封闭，但 ${texInline("1/2\\notin\\mathbb{Z}")}，不是数域。`,
        `${texInline("\\mathbb{Q}")} 中两数的和、差、积、商（除数非零）仍是有理数，是数域。`,
        `${texInline("(a+b\\sqrt2)(c+d\\sqrt2)=(ac+2bd)+(ad+bc)\\sqrt2")}；非零元素的倒数为 ${texInline("\\dfrac{a-b\\sqrt2}{a^2-2b^2}")}，仍在集合中，所以 ${texInline("\\mathbb{Q}(\\sqrt2)")} 是数域。`,
      ],
    },
    quiz: [
      {
        question: `${texInline("\\{a+bi:a,b\\in\\mathbb{Q}\\}")} 是数域吗？`,
        answer: `是。和、差、积仍是这种形式；非零元素的倒数 ${texInline("\\dfrac{a-bi}{a^2+b^2}")} 也在其中。`,
      },
      {
        question: `为什么任何数域 ${texInline("P")} 都包含 ${texInline("\\mathbb{Q}")}？`,
        answer: `${texInline("1\\in P")}，反复加减得到全体整数，再作除法得到全体有理数。`,
      },
      {
        question: `${texInline("x^2-\\sqrt2")} 是 ${texInline("\\mathbb{Q}")} 上的多项式吗？是 ${texInline("\\mathbb{Q}(\\sqrt2)")} 上的多项式吗？`,
        answer: `不是 ${texInline("\\mathbb{Q}")} 上的多项式（系数 ${texInline("-\\sqrt2")} 不是有理数）；是 ${texInline("\\mathbb{Q}(\\sqrt2)")} 上的多项式。`,
      },
      {
        question: `奇数集对乘法封闭，它是数域吗？`,
        answer: `不是：它不含 0，而且 ${texInline("1+1=2")} 不是奇数。`,
      },
    ],
    summary: [
      "数域含 0 和 1，对加、减、乘、除（除数非零）封闭；任何数域都包含有理数域。",
      "要说明一个集合不是数域，找出一个不封闭的运算实例即可。",
      "多项式的系数、因式和能否分解，都要相对于指定的数域来说。",
    ],
  };
  defineChapter1Section("number-fields", section);
})();
