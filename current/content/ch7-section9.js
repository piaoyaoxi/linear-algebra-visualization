(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("minimal-polynomial", {
    number: "§9",
    textbookSection: (en ? "Minimal Polynomial" : "最小多项式"),
    title: (en ? "Minimal Polynomial" : "最小多项式"),
    navTitle: (en ? "Minimal Polynomial" : "最小多项式"),
    question: (en ? `What is the lowest-degree monic polynomial that annihilates ${texInline("A")}, and how does it tell us whether ${texInline("A")} is diagonalizable?` : `使 ${texInline("A")} 变成零矩阵、次数最低的多项式是什么？它怎样判断 ${texInline("A")} 能否对角化？`),
    goal: (en ? `Define the minimal polynomial and its divisibility property. Find it from the first linear dependence among ${texInline(String.raw`E,A,A^2,\dots`)}, and use its factorization to test for diagonalizability.` : `理解最小多项式的定义与整除性质，会用 ${texInline(String.raw`E,A,A^2,\dots`)} 第一次线性相关的位置求最小多项式，掌握“最小多项式是互素一次因式之积”的对角化判据。`),
    tags: [(en ? "minimal polynomial" : "最小多项式"), (en ? "annihilating polynomial" : "零化多项式"), (en ? "diagonalizability criterion" : "对角化判据")],
    intro:
      (en ? `By Cayley–Hamilton, the characteristic polynomial ${texInline("f")} satisfies ${texInline("f(A)=O")}, but it need not have the lowest possible degree. The monic annihilating polynomial of least degree is the minimal polynomial ${texInline(String.raw`m(\lambda)`)}. A matrix ${texInline("A")} is diagonalizable over its field exactly when this polynomial is a product of distinct linear factors over that field.` : `由哈密顿–凯莱定理，特征多项式 ${texInline("f")} 满足 ${texInline("f(A)=O")}，但它的次数未必最低。次数最低的首一零化多项式称为最小多项式 ${texInline(String.raw`m(\lambda)`)}。它恰好是互素的一次因式之积时，${texInline("A")} 能对角化。`),
    concepts: [
      { label: (en ? "Minimal polynomial" : "最小多项式"), text: (en ? `Among all monic polynomials satisfying ${texInline("m(A)=O")}, the polynomial ${texInline(String.raw`m(\lambda)`)} has least degree.` : `首项系数为 1、使 ${texInline("m(A)=O")} 且次数最低的多项式 ${texInline(String.raw`m(\lambda)`)}。`) },
      { label: (en ? "Divisibility" : "整除"), text: (en ? `${texInline(String.raw`g(A)=O\iff m(\lambda)\mid g(\lambda)`)}. In particular, ${texInline(String.raw`m\mid f`)}.` : `${texInline(String.raw`g(A)=O\iff m(\lambda)\mid g(\lambda)`)}，特别地 ${texInline(String.raw`m\mid f`)}。`) },
    ],
    textbook: { reference: (en ? "Higher Algebra (Peking University edition), Chapter 7, §9" : "北大版《高等代数》第七章 §9"), items: [(en ? "Definition and uniqueness of the minimal polynomial" : "最小多项式的定义与唯一性"), (en ? "The minimal polynomial divides every annihilating polynomial" : "最小多项式整除零化多项式"), (en ? "Diagonalizability criterion" : "可对角化的最小多项式判据")] },
    interactive: { type: "slot", title: (en ? "When does the next Krylov vector lie in the earlier span?" : "v, Av, A²v, … 第几步落回") },
    theory: {
      blocks: [
        {
          title: (en ? "Definition and divisibility" : "定义与整除性"),
          tex: en ? String.raw`\begin{gathered}g(A)=O\iff m(\lambda)\mid g(\lambda)\\m(\lambda)\mid f(\lambda)=|\lambda E-A|\end{gathered}` : String.raw`g(A)=O\iff m(\lambda)\mid g(\lambda),\qquad m(\lambda)\mid f(\lambda)=|\lambda E-A|`,
          text: (en ? `Divide ${texInline("g")} by ${texInline("m")}. If the dividend annihilates the matrix, then the remainder ${texInline("r")} both has degree below ${texInline("m")} and satisfies ${texInline("r(A)=O")}, so ${texInline("r=0")}. Two monic annihilators of the least degree must therefore be equal. The polynomials ${texInline("m")} and ${texInline("f")} have the same roots in the scalar field, namely the eigenvalues of ${texInline("A")}, though their multiplicities can differ. Similar matrices have the same minimal polynomial.` : `用 ${texInline("m")} 去除 ${texInline("g")}，余式 ${texInline("r")} 的次数低于 ${texInline("m")} 且 ${texInline("r(A)=O")}，只能 ${texInline("r=0")}；由此最小多项式唯一。${texInline("m")} 与 ${texInline("f")} 的根相同，都是 ${texInline("A")} 的全部特征值，只是重数可能变小。相似矩阵的最小多项式相同。`),
        },
        {
          title: (en ? "Find the first linear dependence" : "怎样求：看第一次线性相关"),
          tex: en ? String.raw`\begin{gathered}A^k=c_0E+c_1A+\cdots+c_{k-1}A^{k-1}\\\Longrightarrow m(\lambda)=\lambda^k-c_{k-1}\lambda^{k-1}-\cdots-c_0\end{gathered}` : String.raw`A^k=c_0E+c_1A+\cdots+c_{k-1}A^{k-1}\ \Longrightarrow\ m(\lambda)=\lambda^k-c_{k-1}\lambda^{k-1}-\cdots-c_0`,
          text: (en ? `Check the powers ${texInline(String.raw`E,A,A^2,\dots`)} in order. The first ${texInline("A^k")} in the span of the preceding powers determines ${texInline("m")}. For a single vector ${texInline("v")}, the first dependence in ${texInline(String.raw`v,Av,A^2v,\dots`)} similarly determines ${texInline("m_v")}, which divides ${texInline("m")}. The minimal polynomial ${texInline("m")} of the matrix is the monic least common multiple of the local minimal polynomials for any basis ${texInline(String.raw`\varepsilon_i`)}. For a block diagonal matrix ${texInline(String.raw`\operatorname{diag}(A_1,A_2)`)}, its minimal polynomial is the least common multiple of the block polynomials ${texInline("m_1")} and ${texInline("m_2")}. The minimal polynomial of the Jordan block ${texInline("J(a,k)")} is ${texInline(String.raw`(\lambda-a)^k`)}.` : `依次检查 ${texInline(String.raw`E,A,A^2,\dots`)}，第一个能由前面线性表出的 ${texInline("A^k")} 给出 ${texInline("m")}。对单个向量 ${texInline("v")} 做同样的事，${texInline(String.raw`v,Av,A^2v,\dots`)} 第一次线性相关得到 ${texInline("m_v")}，它整除 ${texInline("m")}；${texInline("m")} 是各基向量 ${texInline(String.raw`\varepsilon_i`)} 的最小多项式的最小公倍式。准对角矩阵 ${texInline(String.raw`\operatorname{diag}(A_1,A_2)`)} 的最小多项式是 ${texInline("m_1")} 与 ${texInline("m_2")} 的最小公倍式，若尔当块 ${texInline("J(a,k)")} 的最小多项式是 ${texInline(String.raw`(\lambda-a)^k`)}。`),
        },
        {
          title: (en ? "Diagonalizability criterion" : "对角化判据"),
          tex: en ? String.raw`\begin{gathered}A\text{ diagonalizable over }P\\\iff m(\lambda)=(\lambda-\lambda_1)\cdots(\lambda-\lambda_s),\\ \lambda_1,\dots,\lambda_s\in P\text{ pairwise distinct}\end{gathered}` : String.raw`A\ \text{在}\ P\ \text{上可对角化}\iff m(\lambda)=(\lambda-\lambda_1)\cdots(\lambda-\lambda_s),\ \ \lambda_1,\dots,\lambda_s\in P\ \text{互不相同}`,
          text: (en ? `Over the complex numbers, ${texInline("m")} must have no repeated roots. For a diagonal matrix ${texInline(String.raw`\operatorname{diag}(\lambda_1,\dots,\lambda_n)`)}, its minimal polynomial is the product of the distinct linear factors associated with its diagonal entries. Conversely, if ${texInline("m")} is such a product, ${texInline("V")} is the direct sum of the eigenspaces ${texInline(String.raw`\ker(\sigma-\lambda_iE)`)}, so an eigenbasis exists.` : `复数域上就是 ${texInline("m")} 没有重根。可对角化时 ${texInline(String.raw`\operatorname{diag}(\lambda_1,\dots,\lambda_n)`)} 的最小多项式显然是互异一次因式之积；反过来，若 ${texInline("m")} 是这样的乘积，${texInline("V")} 分解成各 ${texInline(String.raw`\ker(\sigma-\lambda_iE)`)} 的直和，每一块都由特征向量组成。`),
        },
      ],
      pitfalls: [
        (en ? `The minimal and characteristic polynomials need not coincide. For the identity matrix ${texInline("E")}, the characteristic polynomial is ${texInline(String.raw`(\lambda-1)^n`)} and the minimal polynomial is ${texInline(String.raw`\lambda-1`)}.` : `以为最小多项式总等于特征多项式。单位矩阵 ${texInline("E")} 的特征多项式是 ${texInline(String.raw`(\lambda-1)^n`)}，最小多项式是 ${texInline(String.raw`\lambda-1`)}。`),
        (en ? `The equation ${texInline("p(A)v=0")} for one vector ${texInline("v")} does not imply ${texInline("p(A)=O")}. The matrix ${texInline("p(A)")} must send every basis vector to ${texInline("0")}, so ${texInline("m")} is the least common multiple of the corresponding local polynomials ${texInline("m_v")}.` : `某一个向量 ${texInline("v")} 满足 ${texInline("p(A)v=0")}，就断定 ${texInline("p(A)=O")}。${texInline("p(A)")} 要把每个基向量都送到 ${texInline("0")}，所以 ${texInline("m")} 是各 ${texInline("m_v")} 的最小公倍式。`),
        (en ? `Equal minimal polynomials need not imply similarity. The matrices ${texInline(String.raw`\operatorname{diag}(J(2,2),J(2,2))`)} and ${texInline(String.raw`\operatorname{diag}(J(2,2),2,2)`)} both have minimal polynomial ${texInline(String.raw`(\lambda-2)^2`)} but have different Jordan forms.` : `以为最小多项式相同的矩阵一定相似。${texInline(String.raw`\operatorname{diag}(J(2,2),J(2,2))`)} 与 ${texInline(String.raw`\operatorname{diag}(J(2,2),2,2)`)} 的最小多项式都是 ${texInline(String.raw`(\lambda-2)^2`)}，若尔当形却不同。`),
      ],
    },
    example: {
      title: (en ? "Worked Example: Minimal Polynomial and Diagonalizability" : "例题：最小多项式与对角化"),
      question: (en ? `Find the minimal polynomial of ${texInline(String.raw`A=\begin{pmatrix}1&1&0\\-1&3&0\\0&0&2\end{pmatrix}`)} and decide whether ${texInline("A")} is diagonalizable.` : `求 ${texInline(String.raw`A=\begin{pmatrix}1&1&0\\-1&3&0\\0&0&2\end{pmatrix}`)} 的最小多项式，并判断 ${texInline("A")} 能否对角化。`),
      choices: [
        { correct: true, text: (en ? `${texInline(String.raw`m(\lambda)=(\lambda-2)^2`)}, and ${texInline("A")} is not diagonalizable.` : `${texInline(String.raw`m(\lambda)=(\lambda-2)^2`)}，${texInline("A")} 不能对角化。`) },
        { text: (en ? `${texInline(String.raw`m(\lambda)=(\lambda-2)^3`)}, the same as the characteristic polynomial, and ${texInline("A")} is not diagonalizable.` : `${texInline(String.raw`m(\lambda)=(\lambda-2)^3`)}，与特征多项式相同，${texInline("A")} 不能对角化。`) },
        { text: (en ? `${texInline(String.raw`m(\lambda)=\lambda-2`)}, and ${texInline("A")} is diagonalizable.` : `${texInline(String.raw`m(\lambda)=\lambda-2`)}，${texInline("A")} 能对角化。`) },
        { text: (en ? `${texInline(String.raw`m(\lambda)=(\lambda-2)^2`)}, and ${texInline("A")} is diagonalizable because there is just one eigenvalue.` : `${texInline(String.raw`m(\lambda)=(\lambda-2)^2`)}，${texInline("A")} 能对角化，因为特征值只有一个。`) },
      ],
      steps: [
        (en ? `Section 8 gives ${texInline(String.raw`f(\lambda)=(\lambda-2)^3`)}, so ${texInline("m")} must be one of ${texInline(String.raw`\lambda-2,\ (\lambda-2)^2,\ (\lambda-2)^3`)}.` : `§8 已求得 ${texInline(String.raw`f(\lambda)=(\lambda-2)^3`)}，所以 ${texInline("m")} 是 ${texInline(String.raw`\lambda-2,\ (\lambda-2)^2,\ (\lambda-2)^3`)} 之一。`),
        (en ? `Here ${texInline(String.raw`A-2E=\begin{pmatrix}-1&1&0\\-1&1&0\\0&0&0\end{pmatrix}\ne O`)} but ${texInline(String.raw`(A-2E)^2=O`)}. Thus ${texInline(String.raw`m(\lambda)=(\lambda-2)^2`)}, which has lower degree than ${texInline("f")}.` : `${texInline(String.raw`A-2E=\begin{pmatrix}-1&1&0\\-1&1&0\\0&0&0\end{pmatrix}\ne O`)}，而 ${texInline(String.raw`(A-2E)^2=O`)}，所以 ${texInline(String.raw`m(\lambda)=(\lambda-2)^2`)}，次数比 ${texInline("f")} 低。`),
        (en ? `The polynomial ${texInline("m")} has the repeated factor ${texInline(String.raw`(\lambda-2)^2`)}, so ${texInline("A")} is not diagonalizable.` : `${texInline("m")} 有重因式 ${texInline(String.raw`(\lambda-2)^2`)}，按判据 ${texInline("A")} 不能对角化。`),
        (en ? `In §8, the largest Jordan block has size ${texInline("2")}, which is the exponent of ${texInline(String.raw`\lambda-2`)} in ${texInline("m")}. The Jordan form is ${texInline(String.raw`J(2,2)\oplus J(2,1)`)}.` : `与 §8 对照：${texInline("m")} 中 ${texInline(String.raw`\lambda-2`)} 的次数 ${texInline("2")} 正是最大若尔当块的阶数，若尔当形是 ${texInline(String.raw`J(2,2)\oplus J(2,1)`)}。`),
      ],
    },
    quiz: [
      {
        question: (en ? `If ${texInline("A^2=A")}, must ${texInline("A")} be diagonalizable?` : `若 ${texInline("A^2=A")}，${texInline("A")} 一定可以对角化吗？`),
        answer: (en ? `Yes. Since ${texInline(String.raw`\lambda^2-\lambda=\lambda(\lambda-1)`)} annihilates ${texInline("A")}, its minimal polynomial ${texInline("m")} divides ${texInline(String.raw`\lambda(\lambda-1)`)}. The only possibilities are ${texInline(String.raw`\lambda`)}, ${texInline(String.raw`\lambda-1`)}, and ${texInline(String.raw`\lambda(\lambda-1)`)}, all products of distinct linear factors.` : `一定。${texInline(String.raw`\lambda^2-\lambda=\lambda(\lambda-1)`)} 零化 ${texInline("A")}，所以 ${texInline("m")} 整除 ${texInline(String.raw`\lambda(\lambda-1)`)}，只能是 ${texInline(String.raw`\lambda`)}、${texInline(String.raw`\lambda-1`)} 或 ${texInline(String.raw`\lambda(\lambda-1)`)}，都是互素一次因式之积。`),
      },
      {
        question: (en ? `Over the reals, is a matrix satisfying ${texInline("A^2=-E")} diagonalizable?` : `在实数域上，满足 ${texInline("A^2=-E")} 的矩阵能对角化吗？`),
        answer: (en ? `No. The minimal polynomial ${texInline("m")} divides ${texInline(String.raw`\lambda^2+1`)}. It cannot be linear: a linear minimal polynomial would give ${texInline("A=aE")} with ${texInline("a^2=-1")}, which has no real solution. Thus ${texInline(String.raw`m=\lambda^2+1`)}, which does not split into real linear factors.` : `不能。${texInline("m")} 整除 ${texInline(String.raw`\lambda^2+1`)}，而 ${texInline("m")} 不能是一次的（${texInline("A=aE")} 时 ${texInline("a^2=-1")} 无实根），所以 ${texInline(String.raw`m=\lambda^2+1`)}，它在实数域上不能分解成一次因式。`),
      },
      {
        question: (en ? `Suppose ${texInline(String.raw`\sigma`)} has a block diagonal matrix ${texInline(String.raw`\operatorname{diag}(A_1,A_2)`)} in some basis. How is the minimal polynomial of ${texInline(String.raw`\sigma`)} related to those of ${texInline("A_1")} and ${texInline("A_2")}, denoted by ${texInline("m_1")} and ${texInline("m_2")}?` : `${texInline(String.raw`\sigma`)} 在某组基下的矩阵是准对角矩阵 ${texInline(String.raw`\operatorname{diag}(A_1,A_2)`)}，${texInline(String.raw`\sigma`)} 的最小多项式与 ${texInline("A_1")}、${texInline("A_2")} 的最小多项式 ${texInline("m_1")}、${texInline("m_2")} 是什么关系？`),
        answer: (en ? `It is the monic least common multiple of ${texInline("m_1")} and ${texInline("m_2")}. Since ${texInline(String.raw`g(\operatorname{diag}(A_1,A_2))=\operatorname{diag}(g(A_1),g(A_2))`)}, the left side is ${texInline("O")} exactly when both ${texInline("m_1")} and ${texInline("m_2")} divide ${texInline("g")}.` : `是 ${texInline("m_1")} 与 ${texInline("m_2")} 的最小公倍式：${texInline(String.raw`g(\operatorname{diag}(A_1,A_2))=\operatorname{diag}(g(A_1),g(A_2))`)}，它为 ${texInline("O")} 当且仅当 ${texInline("m_1")} 与 ${texInline("m_2")} 都整除 ${texInline("g")}。`),
      },
    ],
    summary: [
      (en ? `The minimal polynomial ${texInline("m")} is the monic annihilator of least degree. It divides every annihilator, including the characteristic polynomial.` : `最小多项式 ${texInline("m")} 是次数最低的首一零化多项式，整除每个零化多项式，也整除特征多项式。`),
      (en ? `The first dependence among ${texInline(String.raw`E,A,A^2,\dots`)} determines ${texInline("m")}. The local minimal polynomial ${texInline("m_v")} for a single vector divides ${texInline("m")}.` : `${texInline(String.raw`E,A,A^2,\dots`)} 第一次线性相关给出 ${texInline("m")}；单个向量的 ${texInline("m_v")} 整除 ${texInline("m")}。`),
      (en ? `${texInline("A")} is diagonalizable ${texInline(String.raw`\iff`)} ${texInline("m")} splits over the field into distinct linear factors.` : `${texInline("A")} 可对角化 ${texInline(String.raw`\iff`)} ${texInline("m")} 是数域上互素一次因式之积。`),
    ],
  });
})();
