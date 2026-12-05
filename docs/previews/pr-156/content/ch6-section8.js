(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter6Section("isomorphism", {
    number: "§8",
    textbookSection: copy("线性空间的同构", "Vector-space isomorphisms"),
    title: copy("线性空间的同构", "Vector-Space Isomorphisms"),
    navTitle: copy("同构", "Isomorphisms"),
    question: copy("外表不同的两个线性空间，什么时候具有完全相同的线性结构？", "When do two different-looking vector spaces have the same linear structure?"),
    goal: copy("掌握同构映射的定义与基本性质；理解有限维线性空间同构当且仅当维数相同；会验证一个具体映射是否为同构。", "Define an isomorphism and identify the properties it preserves. Show that finite-dimensional vector spaces over the same field are isomorphic exactly when their dimensions agree. Check whether a particular map is an isomorphism."),
    tags: [copy("同构", "isomorphism"), copy("坐标映射", "coordinate map"), copy("维数", "dimension")],
    intro:
      copy(`同构是保持加法与数乘的双射，它把一个空间里的运算原样搬到另一个空间：${texInline(String.raw`p+q`)} 的像正好是 ${texInline(String.raw`p`)} 的像与 ${texInline(String.raw`q`)} 的像之和。取实数域时，取系数和取函数值，是 ${texInline(String.raw`P[x]_3`)} 到 ${texInline(String.raw`\mathbb R^3`)} 的两个不同同构。`, `An isomorphism is a bijection that preserves addition and scalar multiplication. For example, the image of ${texInline(String.raw`p+q`)} is the sum of the images of ${texInline(String.raw`p`)} and ${texInline(String.raw`q`)}. With real coefficients, recording coefficients and recording evaluations give two different isomorphisms from ${texInline(String.raw`P[x]_3`)} to ${texInline(String.raw`\mathbb R^3`)}.`),
    concepts: [
      { label: copy("同构映射", "Isomorphism"), text: copy("保持加法与数乘的双射。", "A bijection preserving addition and scalar multiplication.") },
      { label: copy("维数定理", "Classification by dimension"), text: copy(`数域 ${texInline("P")} 上有限维空间同构 ${texInline("\\Leftrightarrow")} 维数相同。`, `Finite-dimensional vector spaces over ${texInline("P")} are isomorphic ${texInline("\\Leftrightarrow")} their dimensions agree.`) },
    ],
    textbook: { reference: copy("北大版《高等代数》第六章 §8", "Higher Algebra (Peking University edition), Chapter 6, §8"), items: [copy("同构映射的定义", "Definition of an isomorphism"), copy("坐标映射是同构", "Coordinate maps as isomorphisms"), copy("同构的基本性质", "Properties of isomorphisms"), copy("同构当且仅当维数相同", "Classification by dimension")] },
    interactive: { type: "slot", title: copy("两张“坐标”，同一套运算", "Two coordinate maps, the same linear operations") },
    theory: {
      blocks: [
        {
          title: copy("同构映射", "Isomorphisms"),
          tex: String.raw`\sigma(\alpha+\beta)=\sigma(\alpha)+\sigma(\beta),\qquad \sigma(k\alpha)=k\sigma(\alpha)`,
          text: copy(`数域 ${texInline("P")} 上线性空间 ${texInline("V")} 到 ${texInline("V'")} 的双射 ${texInline("\\sigma")} 满足上式时，称为同构映射，记 ${texInline("V\\cong V'")}。取定 ${texInline("V")} 的一组基，把向量对应到它的坐标，就是 ${texInline("V")} 到 ${texInline("P^n")} 的同构。`, `Let ${texInline("V")} and ${texInline("V'")} be vector spaces over the same field ${texInline("P")}. A bijection ${texInline("\\sigma")} satisfying the identities above is an isomorphism, and we write ${texInline("V\\cong V'")}. If ${texInline("V")} has dimension ${texInline("n")}, taking coordinates in a chosen basis gives an isomorphism from ${texInline("V")} to ${texInline("P^n")}.`),
        },
        {
          title: copy("同构保持什么", "What does an isomorphism preserve?"),
          text: copy(`${texInline("\\sigma(0)=0")}，${texInline("\\sigma(-\\alpha)=-\\sigma(\\alpha)")}，${texInline("\\sigma")} 保持线性组合，因而把线性相关组映成线性相关组、线性无关组映成线性无关组，把子空间映成同维数的子空间。同构的逆映射与两个同构的乘积仍是同构。`, `We have ${texInline("\\sigma(0)=0")} and ${texInline("\\sigma(-\\alpha)=-\\sigma(\\alpha)")}. Since ${texInline("\\sigma")} preserves linear combinations, it maps dependent lists to dependent lists and independent lists to independent lists. It sends subspaces to subspaces of the same dimension. The inverse of an isomorphism is an isomorphism, as is the composition of two isomorphisms.`),
        },
        {
          title: copy("维数决定同构", "Dimension determines the isomorphism class"),
          tex: String.raw`V\cong V'\iff \dim V=\dim V'`,
          text: copy(`对数域 ${texInline("P")} 上的有限维空间成立。所以 ${texInline("P[x]_4")}、${texInline("P^{2\\times2}")} 与 ${texInline("P^4")} 两两同构。`, `This holds for finite-dimensional vector spaces over the same field ${texInline("P")}. The spaces ${texInline("P[x]_4")}, ${texInline("P^{2\\times2}")}, and ${texInline("P^4")}, for example, are pairwise isomorphic.`),
        },
      ],
      pitfalls: [
        copy("同构不意味着元素相同：多项式和数组是不同的对象，只是运算结构一致。", "Isomorphisms preserve operations; they do not make elements identical. A polynomial and its coordinate tuple remain different objects."),
        copy(`同构一般不唯一：在实数域上，取系数和取函数值都给出 ${texInline("P[x]_3\\cong\\mathbb R^3")}。`, `An isomorphism need not be unique. Both coefficients and evaluations give ${texInline("P[x]_3\\cong\\mathbb R^3")} when the field is the real numbers.`),
        copy(`比较维数要在同一个数域上：${texInline("\\mathbb C")} 看成 ${texInline("\\mathbb R")} 上的空间时维数是 2，与 ${texInline("\\mathbb R^2")} 同构。`, `Compare dimensions over the same scalar field: ${texInline("\\mathbb C")} has dimension 2 over ${texInline("\\mathbb R")} and is isomorphic to ${texInline("\\mathbb R^2")} as a real vector space.`),
      ],
    },
    example: {
      title: copy("例题：取值映射是同构吗", "Worked example: Is the evaluation map an isomorphism?"),
      question: copy(`取实数域，${texInline("T:P[x]_3\\to\\mathbb R^3")}，${texInline("T(p)=(p(0),p(1),p(2))")}。${texInline("T")} 是同构吗？若是，求 ${texInline("T^{-1}(1,3,7)")}。`, `Work over the real numbers. Define ${texInline("T:P[x]_3\\to\\mathbb R^3")} by ${texInline("T(p)=(p(0),p(1),p(2))")}. Is ${texInline("T")} an isomorphism? If so, find ${texInline("T^{-1}(1,3,7)")}.`),
      choices: [
        { text: copy(`不是同构，因为 ${texInline("T(p)")} 不是 ${texInline("p")} 的系数。`, `No: ${texInline("T(p)")} is not the coefficient tuple of ${texInline("p")}.`) },
        { correct: true, text: copy(`是同构，${texInline("T^{-1}(1,3,7)=1+x+x^2")}。`, `Yes, and ${texInline("T^{-1}(1,3,7)=1+x+x^2")}.`) },
        { text: copy(`是同构，${texInline("T^{-1}(1,3,7)=1+3x+7x^2")}。`, `Yes, and ${texInline("T^{-1}(1,3,7)=1+3x+7x^2")}.`) },
        { text: copy(`是同构，${texInline("T^{-1}(1,3,7)=1+2x")}。`, `Yes, and ${texInline("T^{-1}(1,3,7)=1+2x")}.`) },
      ],
      steps: [
        copy(`线性：${texInline("(p+q)(k)=p(k)+q(k)")}，${texInline("(cp)(k)=cp(k)")}。`, `Linearity follows from ${texInline("(p+q)(k)=p(k)+q(k)")} and ${texInline("(cp)(k)=cp(k)")}.`),
        copy(`单射：${texInline("T(p)=0")} 说明次数小于 3 的 ${texInline("p")} 有 0、1、2 三个根，只能 ${texInline("p=0")}。`, `Injective: if ${texInline("T(p)=0")}, then ${texInline("p")} has degree less than 3 and vanishes at 0, 1, and 2. Hence ${texInline("p=0")}.`),
        copy(`满射：任给 ${texInline("(y_0,y_1,y_2)")}，插值多项式 ${texInline("y_0+(y_1-y_0)x+\\tfrac{y_2-2y_1+y_0}{2}x(x-1)")} 在 0、1、2 处恰好取这三个值。所以 ${texInline("T")} 是同构。`, `Surjective: given ${texInline("(y_0,y_1,y_2)")}, the interpolation polynomial ${texInline("y_0+(y_1-y_0)x+\\tfrac{y_2-2y_1+y_0}{2}x(x-1)")} takes the prescribed values at 0, 1, and 2. Thus ${texInline("T")} is an isomorphism.`),
        copy(`设 ${texInline("p=a+bx+cx^2")}：${texInline("a=1,\\ a+b+c=3,\\ a+2b+4c=7")}，解得 ${texInline("b=c=1")}。验证 ${texInline("p(2)=1+2+4=7")}；${texInline("1+2x")} 在 2 处的值是 5。`, `For ${texInline("p=a+bx+cx^2")}, the equations are ${texInline("a=1,\\ a+b+c=3,\\ a+2b+4c=7")}, so ${texInline("b=c=1")}. As a check, ${texInline("p(2)=1+2+4=7")}; the distractor ${texInline("1+2x")} takes the value 5 at 2.`),
      ],
    },
    quiz: [
      {
        question: copy(`${texInline("\\mathbb R^{2\\times2}")} 与实系数的 ${texInline("P[x]_4")} 同构吗？`, `Is ${texInline("\\mathbb R^{2\\times2}")} isomorphic to ${texInline("P[x]_4")} when the polynomials have real coefficients?`),
        answer: copy(`同构，二者都是 ${texInline("\\mathbb R")} 上的 4 维空间。例如把 ${texInline("\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}")} 对应到 ${texInline("a+bx+cx^2+dx^3")}。`, `Yes. Both spaces are 4-dimensional over ${texInline("\\mathbb R")}. One isomorphism sends ${texInline("\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}")} to ${texInline("a+bx+cx^2+dx^3")}.`),
      },
      {
        question: copy(`§2 例题中的 ${texInline("(\\mathbb R^+,\\oplus,\\circ)")} 与 ${texInline("\\mathbb R")} 之间有什么同构？`, `Which isomorphism takes ${texInline("(\\mathbb R^+,\\oplus,\\circ)")} from the worked example in §2 to ${texInline("\\mathbb R")}?`),
        answer: copy(`${texInline("\\ln")}：${texInline("\\ln(ab)=\\ln a+\\ln b")}，${texInline("\\ln(a^k)=k\\ln a")}，并且 ${texInline("\\ln")} 是 ${texInline("\\mathbb R^+")} 到 ${texInline("\\mathbb R")} 的双射。`, `Use ${texInline("\\ln")}: ${texInline("\\ln(ab)=\\ln a+\\ln b")} and ${texInline("\\ln(a^k)=k\\ln a")}, and ${texInline("\\ln")} is a bijection from ${texInline("\\mathbb R^+")} to ${texInline("\\mathbb R")}.`),
      },
      {
        question: copy(`求导 ${texInline("D:P[x]_4\\to P[x]_4")} 为什么不是同构？`, `Why is differentiation ${texInline("D:P[x]_4\\to P[x]_4")} not an isomorphism?`),
        answer: copy(`${texInline("D(1)=D(2)=0")}，${texInline("D")} 不是单射；它的像只是 ${texInline("P[x]_3")}，也不是满射。`, `Since ${texInline("D(1)=D(2)=0")}, ${texInline("D")} is not injective. Its image is only ${texInline("P[x]_3")}, so it is not surjective either.`),
      },
      {
        question: copy(`${texInline("\\sigma")} 是同构，${texInline("\\sigma(\\alpha_1),\\sigma(\\alpha_2),\\sigma(\\alpha_3)")} 线性相关。${texInline("\\alpha_1,\\alpha_2,\\alpha_3")} 呢？`, `Let ${texInline("\\sigma")} be an isomorphism and suppose ${texInline("\\sigma(\\alpha_1),\\sigma(\\alpha_2),\\sigma(\\alpha_3)")} is a linearly dependent list. What can you say about ${texInline("\\alpha_1,\\alpha_2,\\alpha_3")}?`),
        answer: copy(`也线性相关：${texInline("\\sigma^{-1}")} 也是同构，把相关组映成相关组。`, `It is also linearly dependent: ${texInline("\\sigma^{-1}")} is an isomorphism, so it preserves dependence.`),
      },
    ],
    summary: [
      copy("同构 = 保持加法与数乘的双射。", "An isomorphism is a linear bijection."),
      copy(`同一数域上的有限维空间同构当且仅当维数相同；坐标映射给出 ${texInline(String.raw`V\cong P^n`)}。`, `Finite-dimensional spaces over the same field are isomorphic exactly when their dimensions are equal. A choice of basis gives ${texInline(String.raw`V\cong P^n`)}.`),
      copy("同构不唯一，它保持一切由加法和数乘描述的性质。", "An isomorphism need not be unique. It transports the linear operations, and hence the properties they determine."),
    ],
  });
})();
