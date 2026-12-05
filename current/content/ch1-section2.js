(() => {
  const t = texInline;
  const section = window.LAI18n?.english ? {
    englishExtras: {
      figures: [{ key: "poly-product-table", caption: `${texInline("f=2-x+3x^2")} and ${texInline("g=1+2x+x^2")}. Row ${texInline("i")}, column ${texInline("j")} contains ${texInline("a_ib_j")}. Add the entries on the anti-diagonal ${texInline("i+j=k")} to get the coefficient of ${texInline("x^k")} in ${texInline("fg")}.` }],
      ponders: [{ q: `Why does ${texInline(String.raw`\deg(fg)=\deg f+\deg g`)} hold for nonzero polynomials?`, a: `The leading coefficient of ${texInline("fg")} is the product of the two leading coefficients. A product of nonzero elements of a field is nonzero, so that term cannot vanish.` }],
    },
    number: "§2",
    textbookSection: "Polynomials in One Variable",
    title: "Polynomials in One Variable",
    navTitle: "Polynomials in One Variable",
    question: "Why do the coefficients determine a polynomial? Can you leave out a zero in the middle?",
    goal: `Work with equality, addition, multiplication, and degree in ${t("P[x]")}. Use ${t("i+j=k")} to find a specified coefficient of a product.`,
    tags: ["polynomials in one variable", "coefficients", "degree", "multiplication"],
    intro: `A polynomial in one variable over a field of numbers ${t("P")} has the form ${t("f(x)=a_0+a_1x+\\cdots+a_nx^n")}, with ${t("a_i\\in P")}. Two polynomials are equal exactly when their coefficients agree at every power. Each position corresponds to a particular power: ${t("3x^3-x+2")} has coefficient sequence ${t("(2,-1,0,3)")}, where the zero is the coefficient of ${t("x^2")}.`,
    textbook: {
      reference: "Higher Algebra (Peking University edition), Chapter 1, §2",
      items: ["Polynomials in one variable and equality", "Addition and multiplication", "Degree"],
    },
    theory: {
      title: "Operations and degree",
      equation: "f(x)g(x)=\\sum_{k=0}^{n+m}\\Bigl(\\sum_{i+j=k}a_ib_j\\Bigr)x^k",
      definitions: [
        {
          title: "Addition and multiplication",
          text: `For addition, add coefficients of the same power. In a product, the coefficient of ${t("x^k")} is the sum of all ${t("a_ib_j")} with ${t("i+j=k")}, since ${t("a_ix^i\\cdot b_jx^j=a_ib_jx^{i+j}")}.`,
        },
        {
          title: "Degree",
          text: `The degree ${t("\\deg f")} of a nonzero polynomial is the largest exponent with a nonzero coefficient. In this course, the zero polynomial is left without a degree.`,
        },
        {
          title: "Degree rules",
          text: `For nonzero ${t("f")} and ${t("g")}, ${t("\\deg(fg)=\\deg f+\\deg g")}: their leading coefficients have a nonzero product. If their sum is nonzero, ${t("\\deg(f+g)\\le\\max(\\deg f,\\deg g)")}; leading terms can cancel.`,
        },
      ],
      pitfalls: [
        `Replacing ${t("(2,-1,0,3)")} with ${t("(2,-1,3)")} shifts all coefficients after the zero.`,
        `Multiplying only coefficients of the same power. The coefficient of ${t("x^k")} uses every pair with ${t("i+j=k")}.`,
        "Assuming that the sum of two cubic polynomials always has degree 3.",
      ],
      note: `Divisibility: division with remainder, ${t("f=qg+r")}.`,
    },
    interactive: {
      type: "slot",
      title: "Coefficient workbench",
      description: `Edit the coefficients of ${t("f")} and ${t("g")} to compare multiplication, addition, subtraction, and scalar multiplication.`,
      task: `Predict what happens when you remove the middle zero, then compare the two graphs. Open “More operations” and try multiplication. Move ${t("k")} to see all the pairs with ${t("i+j=k")}. Then choose “Leading terms cancel” and see how the degree of the sum drops.`,
    },
    example: {
      title: "Coefficients, cancellation, and one term of a product",
      question: `Let ${t("f(x)=2-x+3x^3")} and ${t("g(x)=-2+x+x^2-3x^3")}. Write their coefficient sequences and find ${t("f+g")}. What is the coefficient of ${t("x^3")} in ${t("fg")}? What is the degree of the product?`,
      choices: [
        {
          correct: true,
          text: `${t("f\\leftrightarrow(2,-1,0,3)")}, ${t("g\\leftrightarrow(-2,1,1,-3)")}; ${t("f+g=x^2")}; the coefficient of ${t("x^3")} is ${t("-13")}; ${t("\\deg(fg)=6")}.`,
        },
        { text: `${t("f+g")} has degree 3 because both summands have degree 3.` },
        { text: `The coefficient of ${t("x^3")} is ${t("3\\cdot(-3)=-9")}, since only the two cubic coefficients contribute.` },
        { text: `${t("f\\leftrightarrow(2,-1,3)")}, since a zero coefficient in the middle can be dropped.` },
      ],
      steps: [
        `${t("f\\leftrightarrow(2,-1,0,3)")} and ${t("g\\leftrightarrow(-2,1,1,-3)")}. The missing ${t("x^2")} term of ${t("f")} has coefficient 0.`,
        `Adding corresponding entries gives ${t("(0,0,1,0)")}. The cubic terms cancel, leaving ${t("f+g=x^2")}.`,
        `For the coefficient of ${t("x^3")}, pair terms whose degrees add to 3. The four products are ${t("a_0b_3=2(-3)")}, ${t("a_1b_2=(-1)(1)")}, ${t("a_2b_1=0")}, and ${t("a_3b_0=3(-2)")}. They sum to ${t("-13")}.`,
        `The leading coefficients multiply to ${t(String.raw`3\cdot\nobreak(-3)=-9`)}, which is nonzero. The degrees therefore add: ${t(String.raw`\deg(fg)=3+\nobreak3=6`)}.`,
      ],
    },
    quiz: [
      {
        question: `Let ${t("f=1+2x^2")} and ${t("g=x-x^2")}. What is the coefficient of ${t("x^2")} in ${t("fg")}?`,
        answer: `${t("a_0b_2+a_1b_1+a_2b_0=1\\cdot(-1)+0\\cdot1+2\\cdot0=-1")}.`,
      },
      {
        question: `For nonzero ${t("f")}, ${t("g")}, and ${t("f+g")}, when is ${t("\\deg(f+g)")} less than ${t("\\max(\\deg f,\\deg g)")}?`,
        answer: "Exactly when they have the same degree and opposite leading coefficients.",
      },
      {
        question: "Why is the product of two nonzero polynomials always nonzero?",
        answer: "Its leading coefficient is the product of the two leading coefficients, and two nonzero elements of a field have a nonzero product.",
      },
      {
        question: `Do ${t("(2,-1,0,3)")} and ${t("(2,-1,3)")} represent the same polynomial?`,
        answer: `No. The first represents ${t("2-x+3x^3")}; the second represents ${t("2-x+3x^2")}.`,
      },
    ],
    summary: [
      "The coefficient sequence determines the polynomial. Use 0 for the coefficient of a missing power.",
      `Add coefficients of the same power; in a product the coefficient of ${t("x^k")} is ${t("\\sum_{i+j=k}a_ib_j")}.`,
      "Degrees add under multiplication of nonzero polynomials. Under addition, the leading terms may cancel.",
    ],
  } : {
    number: "§2",
    textbookSection: "一元多项式",
    title: "一元多项式",
    navTitle: "一元多项式",
    question: "为什么说一个多项式由它的系数决定？系数中间的 0 能不能省掉？",
    goal: `掌握 ${texInline("P[x]")} 中多项式的相等、加法、乘法与次数；会用 ${texInline("i+j=k")} 求乘积中指定项的系数。`,
    tags: ["一元多项式", "系数", "次数", "乘法"],
    intro: `数域 ${texInline("P")} 上的一元多项式是 ${texInline("f(x)=a_0+a_1x+\\cdots+a_nx^n")}，${texInline("a_i\\in P")}。两个多项式相等，指同次项的系数全部相等。系数的位置就是次数：${texInline("3x^3-x+2")} 的系数依次为 ${texInline("(2,-1,0,3)")}，中间的 0 占着 ${texInline("x^2")} 的位置。`,
    textbook: {
      reference: "北大版《高等代数》第一章 §2",
      items: ["一元多项式及其相等", "加法与乘法", "次数"],
    },
    theory: {
      title: "运算与次数",
      equation: "f(x)g(x)=\\sum_{k=0}^{n+m}\\Bigl(\\sum_{i+j=k}a_ib_j\\Bigr)x^k",
      definitions: [
        {
          title: "加法与乘法",
          text: `加法把同次项系数相加。乘法中 ${texInline("x^k")} 的系数是所有满足 ${texInline("i+j=k")} 的 ${texInline("a_ib_j")} 之和，因为 ${texInline("a_ix^i\\cdot b_jx^j=a_ib_jx^{i+j}")}。`,
        },
        {
          title: "次数",
          text: `非零多项式最高非零系数的下标叫它的次数，记作 ${texInline("\\deg f")}。零多项式不定义次数。`,
        },
        {
          title: "次数公式",
          text: `${texInline("f,g\\ne0")} 时 ${texInline("\\deg(fg)=\\deg f+\\deg g")}，因为首项系数之积不为 0；${texInline("f+g\\ne0")} 时 ${texInline("\\deg(f+g)\\le\\max(\\deg f,\\deg g)")}，首项可能抵消。`,
        },
      ],
      pitfalls: [
        `把 ${texInline("(2,-1,0,3)")} 写成 ${texInline("(2,-1,3)")}，后面的系数全部错位。`,
        `把乘法当成同次系数相乘：${texInline("x^k")} 的系数要收集所有 ${texInline("i+j=k")} 的配对。`,
        "认为两个 3 次多项式之和一定是 3 次。",
      ],
      note: `整除的概念：带余除法 ${texInline("f=qg+r")}。`,
    },
    interactive: {
      type: "slot",
      title: "系数带工作台",
      description: `编辑 ${texInline("f")}、${texInline("g")} 的系数，比较乘法、加减与数乘。`,
      task: `先猜一猜删去中间的 0 会怎样，再动手比较两条曲线。展开“更多运算”可以做加减与乘法：拖动 ${texInline("k")}，读出所有满足 ${texInline("i+j=k")} 的配对；再点“首项抵消”，看和的次数怎样下降。`,
    },
    example: {
      title: "例题：系数、抵消与指定项",
      question: `设 ${texInline("f(x)=2-x+3x^3")}，${texInline("g(x)=-2+x+x^2-3x^3")}。写出系数序列，计算 ${texInline("f+g")}；求 ${texInline("fg")} 中 ${texInline("x^3")} 的系数，并判断 ${texInline("\\deg(fg)")}。`,
      choices: [
        {
          correct: true,
          text: `${texInline("f\\leftrightarrow(2,-1,0,3)")}，${texInline("g\\leftrightarrow(-2,1,1,-3)")}；${texInline("f+g=x^2")}；${texInline("x^3")} 的系数为 ${texInline("-13")}；${texInline("\\deg(fg)=6")}。`,
        },
        { text: `${texInline("f+g")} 仍为三次，因为两个加数都是三次。` },
        { text: `${texInline("x^3")} 的系数为 ${texInline("3\\cdot(-3)=-9")}，只需乘两个三次项系数。` },
        { text: `${texInline("f\\leftrightarrow(2,-1,3)")}，中间的零系数可以直接删除。` },
      ],
      steps: [
        `${texInline("f\\leftrightarrow(2,-1,0,3)")}，${texInline("g\\leftrightarrow(-2,1,1,-3)")}，缺少的 ${texInline("x^2")} 项系数记为 0。`,
        `同次相加得 ${texInline("(0,0,1,0)")}，即 ${texInline("f+g=x^2")}：三次项抵消了。`,
        `${texInline("x^3")} 的系数为 ${texInline("a_0b_3+a_1b_2+a_2b_1+a_3b_0=2(-3)+(-1)(1)+0\\cdot1+3(-2)=-13")}。`,
        `首项系数之积 ${texInline("3\\cdot(-3)=-9\\ne0")}，所以 ${texInline("\\deg(fg)=3+3=6")}。`,
      ],
    },
    quiz: [
      {
        question: `设 ${texInline("f=1+2x^2")}，${texInline("g=x-x^2")}。${texInline("fg")} 中 ${texInline("x^2")} 的系数是多少？`,
        answer: `${texInline("a_0b_2+a_1b_1+a_2b_0=1\\cdot(-1)+0\\cdot1+2\\cdot0=-1")}。`,
      },
      {
        question: `${texInline("\\deg(f+g)")} 什么时候会小于 ${texInline("\\max(\\deg f,\\deg g)")}？`,
        answer: "两者次数相同，并且首项系数互为相反数时。",
      },
      {
        question: "为什么两个非零多项式的乘积一定不是零多项式？",
        answer: "乘积的首项系数是两个首项系数之积，数域中两个非零数的积不为 0。",
      },
      {
        question: `${texInline("(2,-1,0,3)")} 与 ${texInline("(2,-1,3)")} 表示同一个多项式吗？`,
        answer: `不是。前者是 ${texInline("2-x+3x^3")}，后者是 ${texInline("2-x+3x^2")}。`,
      },
    ],
    summary: [
      "多项式由系数序列决定，缺少的项系数记为 0。",
      `加法同次相加；乘积中 ${texInline("x^k")} 的系数是 ${texInline("\\sum_{i+j=k}a_ib_j")}。`,
      "两个非零多项式乘积的次数等于次数之和；和的次数可能因首项抵消而降低。",
    ],
  };
  defineChapter1Section("univariate-polynomials", section);
})();
