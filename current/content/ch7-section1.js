(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("linear-map-definition", {
    number: "§1",
    textbookSection: en ? "Definition of a Linear Transformation" : "线性变换的定义",
    title: en ? "Definition of a Linear Transformation" : "线性变换的定义",
    navTitle: en ? "Definition of a Linear Transformation" : "线性变换的定义",
    question: en ? `What makes a transformation ${texInline(String.raw`\sigma:V\to V`)}preserve linear combinations?` : `什么样的变换 ${texInline(String.raw`\sigma: V\to V`)} 保持线性组合？`,
    goal: en ? "Use the definition to decide whether a transformation is linear, including on spaces of polynomials and matrices. Identify the basic properties of linear transformations." : "会按定义判断一个变换是否线性，包括多项式空间、矩阵空间上的变换；知道线性变换的基本性质。",
    tags: en ? ["linear transformation", "additivity", "homogeneity"] : ["线性变换", "保持加法", "保持数乘"],
    intro:
      en ? `A linear transformation ${texInline(String.raw`\sigma`)}maps a vector space ${texInline(String.raw`V`)}to itself and preserves linear combinations: the coefficients stay the same. Check whether it preserves addition and scalar multiplication. A nonzero translation, absolute value, and the determinant of a 2 × 2 matrix each fail at least one of these tests.` : `线性空间 ${texInline("V")} 到自身的变换 ${texInline(String.raw`\sigma`)}，如果把线性组合送到同样系数的线性组合，就称为线性变换。判断时只看两件事：加法和数乘是否被保持。平移、取绝对值、取行列式都会在某一步失败。`,
    concepts: [
      { label: en ? "Linear transformation" : "线性变换", text: en ? `${texInline(String.raw`\sigma(\alpha+\beta)=\sigma\alpha+\sigma\beta`)}and ${texInline(String.raw`\sigma(k\alpha)=k\,\sigma\alpha`)}for all ${texInline(String.raw`\alpha,\beta\in V`)}and ${texInline(String.raw`k\in P`)}.` : `${texInline(String.raw`\sigma(\alpha+\beta)=\sigma\alpha+\sigma\beta`)}，${texInline(String.raw`\sigma(k\alpha)=k\,\sigma\alpha`)}，对一切 ${texInline(String.raw`\alpha,\beta\in V`)}、${texInline(String.raw`k\in P`)} 成立。` },
      { label: en ? "Linear map" : "线性映射", text: en ? `A map from ${texInline(String.raw`V`)}to another vector space ${texInline(String.raw`W`)}over the same field is linear if it satisfies the same two conditions.` : `${texInline("V")} 到另一个空间 ${texInline("W")} 的映射满足同样两条时，称为线性映射。` },
    ],
    textbook: en ? { reference: "Advanced Algebra (Peking University edition), Chapter 7, §1", items: ["Definition of a linear transformation", "Basic properties of linear transformations"] } : { reference: "北大版《高等代数》第七章 §1", items: ["线性变换的定义", "线性变换的简单性质"] },
    interactive: false,
    theory: {
      blocks: [
        {
          title: en ? "Definition: Preserving addition and scalar multiplication" : "定义：保持加法与数乘",
          tex: String.raw`\sigma(k\alpha+l\beta)=k\,\sigma(\alpha)+l\,\sigma(\beta),\qquad \alpha,\beta\in V,\ k,l\in P`,
          text: en ? `Let ${texInline(String.raw`V`)}be a vector space over the field of numbers ${texInline(String.raw`P`)}, and let ${texInline(String.raw`\sigma`)}map ${texInline(String.raw`V`)}to itself. The equation above must hold for all choices of vectors and scalars. In this chapter, a linear transformation acts from ${texInline(String.raw`V`)}to itself. We call the corresponding operation from ${texInline(String.raw`V`)}to another space ${texInline(String.raw`W`)}a linear map, for instance the coordinate projection from ${texInline(String.raw`\mathbb R^3`)}to ${texInline(String.raw`\mathbb R^2`)}.` : `${texInline("V")} 是数域 ${texInline("P")} 上的线性空间，${texInline(String.raw`\sigma`)} 是 ${texInline("V")} 到自身的变换。上式对一切向量和数成立时，${texInline(String.raw`\sigma`)} 称为线性变换。本章的线性变换都指 ${texInline("V")} 到自身；${texInline("V")} 到另一个空间 ${texInline("W")} 的这类映射称为线性映射（例如 ${texInline(String.raw`\mathbb R^3`)} 到 ${texInline(String.raw`\mathbb R^2`)} 的投影）。`,
        },
        {
          title: en ? "Consequences of linearity" : "由定义直接得到的性质",
          tex: String.raw`\sigma(0)=0,\qquad \sigma(-\alpha)=-\sigma(\alpha),\qquad \sigma\Big(\sum_{i} k_i\alpha_i\Big)=\sum_i k_i\,\sigma(\alpha_i)`,
          text: en ? `Linear transformations preserve every linear relation. If ${texInline(String.raw`\alpha_1,\dots,\alpha_s`)}are linearly dependent, then so are ${texInline(String.raw`\sigma\alpha_1,\dots,\sigma\alpha_s`)}. The converse fails: the zero transformation sends every linearly independent list of vectors to zero vectors.` : `所以线性关系被保持：若 ${texInline(String.raw`\alpha_1,\dots,\alpha_s`)} 线性相关，则 ${texInline(String.raw`\sigma\alpha_1,\dots,\sigma\alpha_s`)} 也线性相关。反过来不成立，零变换把任何线性无关组都送成零向量。`,
        },
        {
          title: en ? "Why a nonzero translation is not linear" : "平移为什么不是线性变换",
          figure: "translation-gap",
          text: en ? `Consider ${texInline(String.raw`\tau(\alpha)=\alpha+\beta_0`)}with ${texInline(String.raw`\beta_0\ne0`)}. Add first and translate to obtain ${texInline(String.raw`\alpha+\beta+\beta_0`)}. Translate both vectors first and then add to obtain ${texInline(String.raw`\alpha+\beta+2\beta_0`)}. The two results differ by ${texInline(String.raw`\beta_0`)}. There is an even shorter test: ${texInline(String.raw`\tau(0)=\beta_0\ne0`)}.` : `${texInline(String.raw`\tau(\alpha)=\alpha+\beta_0`)}（${texInline(String.raw`\beta_0\ne0`)}）：先加后变换得 ${texInline(String.raw`\alpha+\beta+\beta_0`)}，先变换后加得 ${texInline(String.raw`\alpha+\beta+2\beta_0`)}，两条路径始终差一个 ${texInline(String.raw`\beta_0`)}。也可以直接看 ${texInline(String.raw`\tau(0)=\beta_0\ne0`)}。`,
        },
      ],
      pitfalls: [
        en ? `Checking only ${texInline(String.raw`\sigma(0)=0`)}. This condition is necessary. The map ${texInline(String.raw`T_4`)}in the example below satisfies it and still fails to be linear.` : `只验证 ${texInline(String.raw`\sigma(0)=0`)} 就下结论。它只是必要条件，下面例题里的 ${texInline(String.raw`T_4`)} 就是反例。`,
        en ? "Checking only one or two pairs of vectors. The definition applies to every pair of vectors and every pair of scalars. A single counterexample suffices to disprove linearity." : "用一两对具体向量验证后就断定线性。定义要求对一切向量和数成立；否定线性时，一组反例就够。",
        en ? `Mixing up the terms for this chapter. A linear transformation maps ${texInline(String.raw`V`)}to itself; a linear map can go from ${texInline(String.raw`V`)}to a different space ${texInline(String.raw`W`)}.` : `把 ${texInline("V")} 到 ${texInline("W")} 的映射也叫线性变换。本章的线性变换专指 ${texInline("V")} 到自身。`,
      ],
    },
    example: {
      title: en ? "Example: Four transformations on a matrix space" : "例题：矩阵空间上的四个变换",
      question: en ? `Fix a matrix ${texInline(String.raw`A\in M_2(\mathbb R)`)}. On ${texInline(String.raw`M_2(\mathbb R)`)}define ${texInline(String.raw`T_1(X)=AX-XA`)}, ${texInline(String.raw`T_2(X)=X^T`)}, ${texInline(String.raw`T_3(X)=X+E`)}and ${texInline(String.raw`T_4(X)=|X|\,E`)}. Which are linear transformations?` : `在 ${texInline(String.raw`M_2(\mathbb R)`)} 上，取定矩阵 ${texInline("A")}，令 ${texInline(String.raw`T_1(X)=AX-XA`)}，${texInline(String.raw`T_2(X)=X^{T}`)}，${texInline(String.raw`T_3(X)=X+E`)}，${texInline(String.raw`T_4(X)=|X|\,E`)}。哪些是线性变换？`,
      choices: [
        { correct: true, text: en ? `${texInline(String.raw`T_1`)}and ${texInline(String.raw`T_2`)}are linear; ${texInline(String.raw`T_3`)}and ${texInline(String.raw`T_4`)}are not.` : `${texInline("T_1")}、${texInline("T_2")} 是线性变换；${texInline("T_3")}、${texInline("T_4")} 不是。` },
        { text: en ? `Only ${texInline(String.raw`T_2`)}is linear, because ${texInline(String.raw`T_1`)}uses matrix multiplication and matrix multiplication is not commutative.` : `只有 ${texInline("T_2")} 是，因为 ${texInline("T_1")} 含矩阵乘法，而矩阵乘法不可交换。` },
        { text: en ? `${texInline(String.raw`T_1`)}, ${texInline(String.raw`T_2`)}and ${texInline(String.raw`T_4`)}are linear because all three send the zero matrix to itself.` : `${texInline("T_1")}、${texInline("T_2")}、${texInline("T_4")} 是，因为它们都把零矩阵送到零矩阵。` },
        { text: en ? `All four are linear because they map ${texInline(String.raw`M_2(\mathbb R)`)}to itself.` : `四个都是，因为它们都把 ${texInline(String.raw`M_2(\mathbb R)`)} 映到自身。` },
      ],
      steps: [
        en ? `${texInline(String.raw`T_1(kX+lY)=A(kX+lY)-(kX+lY)A=k\,T_1(X)+l\,T_1(Y)`)}. This calculation uses distributivity, so ${texInline(String.raw`T_1`)}is linear without any commutativity assumption.` : `${texInline(String.raw`T_1(kX+lY)=A(kX+lY)-(kX+lY)A=k\,T_1(X)+l\,T_1(Y)`)}，线性。乘法不可交换不影响这一点。`,
        en ? `Transposition is linear: ${texInline(String.raw`(kX+lY)^T=kX^T+lY^T`)}.` : `${texInline(String.raw`(kX+lY)^{T}=kX^{T}+lY^{T}`)}，${texInline("T_2")} 线性。`,
        en ? `${texInline(String.raw`T_3(0)=E\ne0`)}, so ${texInline(String.raw`T_3`)}fails the zero test.` : `${texInline(String.raw`T_3(0)=E\ne0`)}，不是线性变换。`,
        en ? `${texInline(String.raw`T_4(0)=0`)}, but ${texInline(String.raw`T_4(2E)=|2E|\,E=4E`)}and ${texInline(String.raw`2T_4(E)=2E`)}. Scalar multiplication is not preserved.` : `${texInline(String.raw`T_4(0)=0`)}，但 ${texInline(String.raw`T_4(2E)=|2E|\,E=4E`)}，而 ${texInline(String.raw`2T_4(E)=2E`)}，数乘不被保持。`,
      ],
    },
    quiz: [
      {
        question: en ? `On ${texInline(String.raw`P[x]`)}, is ${texInline(String.raw`\sigma(f(x))=f(x+1)`)}a linear transformation? How does this differ from the translation ${texInline(String.raw`\alpha\mapsto\alpha+\beta_0`)}?` : `在 ${texInline(String.raw`P[x]`)} 上，${texInline(String.raw`\sigma(f(x))=f(x+1)`)} 是线性变换吗？它和“平移 ${texInline(String.raw`\alpha\mapsto\alpha+\beta_0`)}”有什么不同？`,
        answer: en ? `Yes. ${texInline(String.raw`(kf+lg)(x+1)=kf(x+1)+lg(x+1)`)}. Substitution shifts the argument ${texInline(String.raw`x`)}of the polynomial ${texInline(String.raw`f`)}, and leaves the zero polynomial unchanged. Adding a fixed nonzero vector ${texInline(String.raw`\beta_0`)}to each input vector instead shifts the zero vector away from zero.` : `是线性变换：${texInline("(kf+lg)(x+1)=kf(x+1)+lg(x+1)")}。它平移的是自变量 ${texInline("x")}，被变换的向量是整个多项式 ${texInline("f")}，零多项式仍变成零多项式；把向量本身加上 ${texInline(String.raw`\beta_0`)} 才破坏线性。`,
      },
      {
        question: en ? `If ${texInline(String.raw`\sigma\alpha_1,\dots,\sigma\alpha_s`)}are linearly independent, must ${texInline(String.raw`\alpha_1,\dots,\alpha_s`)}be linearly independent?` : `若 ${texInline(String.raw`\sigma\alpha_1,\dots,\sigma\alpha_s`)} 线性无关，${texInline(String.raw`\alpha_1,\dots,\alpha_s`)} 一定线性无关吗？`,
        answer: en ? `Yes. If ${texInline(String.raw`\alpha_1,\dots,\alpha_s`)}were linearly dependent, applying the linear transformation would give the same nontrivial relation among ${texInline(String.raw`\sigma\alpha_1,\dots,\sigma\alpha_s`)}, a contradiction.` : `一定。若 ${texInline(String.raw`\alpha_1,\dots,\alpha_s`)} 线性相关，由线性关系被保持，${texInline(String.raw`\sigma\alpha_1,\dots,\sigma\alpha_s`)} 也线性相关，矛盾。`,
      },
      {
        question: en ? "If a transformation sends every line to a line, must it be linear?" : "一个变换把每条直线都映成直线，能推出它是线性变换吗？",
        answer: en ? "No. A nonzero translation sends lines to lines, but it fails to preserve addition and sends the origin away from itself." : "不能。平移把直线映成直线，却不保持加法，也不把 0 送到 0。",
      },
      {
        question: en ? `A linear transformation ${texInline(String.raw`\sigma`)}on ${texInline(String.raw`\mathbb R^2`)}satisfies ${texInline(String.raw`\sigma(1,0)=(2,1)`)}and ${texInline(String.raw`\sigma(0,1)=(-1,3)`)}. Compute ${texInline(String.raw`\sigma(3,-2)`)}. Why do these two images determine the transformation?` : `${texInline(String.raw`\mathbb R^2`)} 上的线性变换 ${texInline(String.raw`\sigma`)} 满足 ${texInline(String.raw`\sigma(1,0)=(2,1)`)}，${texInline(String.raw`\sigma(0,1)=(-1,3)`)}。${texInline(String.raw`\sigma(3,-2)`)} 是多少？为什么两个像就够了？`,
        answer: en ? `${texInline(String.raw`\sigma(3,-2)=3\sigma(1,0)-2\sigma(0,1)=(8,-3)`)}. The two inputs ${texInline(String.raw`(1,0)`)}and ${texInline(String.raw`(0,1)`)}form a basis, and ${texInline(String.raw`\sigma`)}preserves their linear combinations.` : `${texInline(String.raw`\sigma(3,-2)=3\sigma(1,0)-2\sigma(0,1)=(8,-3)`)}。每个向量都是 ${texInline("(1,0)")}、${texInline("(0,1)")} 的线性组合，而 ${texInline(String.raw`\sigma`)} 保持线性组合。`,
      },
    ],
    summary: [
      en ? `A linear transformation maps ${texInline(String.raw`V`)}to itself and preserves addition and scalar multiplication. It sends each linear combination to the linear combination of the images with the same coefficients.` : `线性变换是 ${texInline("V")} 到自身、保持加法和数乘的变换，它把线性组合送到同系数的线性组合。`,
      en ? `${texInline(String.raw`\sigma(0)=0`)}is a necessary condition. One counterexample disproves linearity; to establish it, the defining identity must hold for all choices of vectors and scalars.` : `${texInline(String.raw`\sigma(0)=0`)} 只是必要条件；否定线性只需一个反例，肯定线性要对一切向量与数验证。`,
      en ? "Next, we will add and compose linear transformations to obtain new ones." : "下一节把线性变换本身相加、相乘，得到新的线性变换。",
    ],
  });
})();
