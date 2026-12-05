(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter8Section("rational-canonical-form", {
    number: "§7",
    textbookSection: copy("矩阵的有理标准形", "Rational canonical form of a matrix"),
    title: copy("矩阵的有理标准形", "Rational Canonical Form"),
    navTitle: copy("有理标准形", "Rational Canonical Form"),
    question: copy(`不求特征值，能写出一个与 ${texInline("A")} 相似的标准矩阵吗？`, `Can we write a canonical matrix similar to ${texInline("A")} without finding its eigenvalues?`),
    goal: copy(`会写多项式的伴随矩阵，知道它的不变因子是 ${texInline(String.raw`1,\dots,1,d(\lambda)`)}；掌握数域 ${texInline("P")} 上的矩阵相似于由不变因子的伴随矩阵组成的有理标准形。`, `Construct the companion matrix of a monic polynomial and identify its invariant factors ${texInline(String.raw`1,\dots,1,d(\lambda)`)}. Over the field ${texInline("P")}, assemble a matrix’s rational canonical form from the companion matrices of its nonconstant invariant factors.`),
    tags: [copy("伴随矩阵", "companion matrix"), copy("弗罗贝尼乌斯块", "Frobenius block"), copy("有理标准形", "rational canonical form"), copy("任意数域", "arbitrary field")],
    intro:
      copy(`若尔当形要求把特征多项式分解成一次因式，在有理数域或实数域上常常做不到。不变因子本身就是数域 ${texInline("P")} 上的多项式，每个不变因子写成一个伴随矩阵，拼起来就得到不必分解因式的标准形。`, `Jordan form requires the characteristic polynomial to split into linear factors, which need not happen over the rationals or the reals. The invariant factors already lie in the polynomial ring over ${texInline("P")}. Take a companion matrix for each nonconstant invariant factor and assemble them without factoring those polynomials.`),
    concepts: [
      { label: copy("伴随矩阵", "Companion matrix"), text: copy(`${texInline(String.raw`d(\lambda)`)} 的伴随矩阵的不变因子为 ${texInline(String.raw`1,\dots,1,d(\lambda)`)}`, `The companion matrix of ${texInline(String.raw`d(\lambda)`)} has invariant factors ${texInline(String.raw`1,\dots,1,d(\lambda)`)}.`) },
      { label: copy("有理标准形", "Rational canonical form"), text: copy(`${texInline("A")} 相似于各个非常数不变因子的伴随矩阵拼成的准对角矩阵`, `The matrix ${texInline("A")} is similar to the block diagonal matrix formed from the companion matrices of its nonconstant invariant factors.`) },
    ],
    textbook: { reference: copy("北大版《高等代数》第八章 §7", "Higher Algebra (Peking University edition), Chapter 8, §7"), items: [copy("多项式的伴随矩阵", "Companion matrices of polynomials"), copy("伴随矩阵的不变因子", "Invariant factors of a companion matrix"), copy("有理标准形的存在与唯一", "Existence and uniqueness of rational canonical form")] },
    interactive: { type: "slot", title: copy("伴随矩阵：平移加反馈", "A companion matrix shifts and feeds back") },
    theory: {
      blocks: [
        {
          title: copy("伴随矩阵", "The companion matrix"),
          tex: String.raw`d(\lambda)=\lambda^n+a_{n-1}\lambda^{n-1}+\cdots+a_1\lambda+a_0,\qquad C=\begin{pmatrix}0&0&\cdots&0&-a_0\\1&0&\cdots&0&-a_1\\0&1&\cdots&0&-a_2\\\vdots&&\ddots&&\vdots\\0&0&\cdots&1&-a_{n-1}\end{pmatrix}`,
          text: copy(`${texInline("C")} 称为 ${texInline(String.raw`d(\lambda)`)} 的伴随矩阵。${texInline(String.raw`|\lambda E-C|=d(\lambda)`)}；去掉 ${texInline(String.raw`\lambda E-C`)} 的第一行和最后一列，剩下的 ${texInline("n-1")} 阶子式是对角线全为 ${texInline("-1")} 的三角形行列式，所以 ${texInline("D_{n-1}=1")}。于是 ${texInline(String.raw`\lambda E-C`)} 的不变因子是 ${texInline(String.raw`1,\dots,1,d(\lambda)`)}，${texInline("C")} 的最小多项式就是 ${texInline(String.raw`d(\lambda)`)}。`, `The matrix ${texInline("C")} is the companion matrix of ${texInline(String.raw`d(\lambda)`)}. Its characteristic polynomial is ${texInline(String.raw`|\lambda E-C|=d(\lambda)`)}. For degree at least 2, delete the first row and last column of ${texInline(String.raw`\lambda E-C`)}. The resulting ${texInline("n-1")} by ${texInline("n-1")} matrix is triangular with diagonal entries ${texInline("-1")}, so ${texInline("D_{n-1}=1")}. For degree 1 the same conclusion uses the convention that the zeroth determinantal divisor is 1. Hence the invariant factors of ${texInline(String.raw`\lambda E-C`)} are ${texInline(String.raw`1,\dots,1,d(\lambda)`)}, and the minimal polynomial of ${texInline("C")} is ${texInline(String.raw`d(\lambda)`)}.`),
          ponder: {
            q: copy(`实矩阵 ${texInline("A")} 的特征多项式是 ${texInline(String.raw`\lambda^2+1`)}，写出一个与它相似的实矩阵。`, `A real matrix ${texInline("A")} has characteristic polynomial ${texInline(String.raw`\lambda^2+1`)}. Give a real matrix similar to it.`),
            a: copy(`${texInline(String.raw`\lambda^2+1`)} 在实数域上不可约，${texInline("A")} 的不变因子只能是 ${texInline(String.raw`1,\ \lambda^2+1`)}，有理标准形是伴随矩阵 ${texInline(String.raw`\begin{pmatrix}0&-1\\1&0\end{pmatrix}`)}。`, `Since ${texInline(String.raw`\lambda^2+1`)} is irreducible over the reals, ${texInline("A")} must have invariant factors ${texInline(String.raw`1,\ \lambda^2+1`)}. Its rational canonical form is the companion matrix ${texInline(String.raw`\begin{pmatrix}0&-1\\1&0\end{pmatrix}`)}.`),
          },
        },
        {
          title: copy("有理标准形", "Rational canonical form"),
          tex: String.raw`A\sim\begin{pmatrix}C(d_{k+1})&&\\&\ddots&\\&&C(d_n)\end{pmatrix},\qquad d_{k+1}\mid d_{k+2}\mid\cdots\mid d_n`,
          text: copy(`设 ${texInline("A")} 是数域 ${texInline("P")} 上的 ${texInline("n")} 阶矩阵，${texInline(String.raw`d_1=\cdots=d_k=1`)}，${texInline(String.raw`d_{k+1},\dots,d_n`)} 是次数大于零的不变因子。把它们的伴随矩阵依次拼成准对角矩阵，拼成的矩阵与 ${texInline("A")} 有相同的不变因子，所以与 ${texInline("A")} 相似，而且由 ${texInline("A")} 唯一决定。整个过程只用到 ${texInline("P")} 上的多项式运算。例如不变因子为 ${texInline(String.raw`1,\ \lambda+1,\ \lambda^2-\lambda-2`)} 时，有理标准形是 ${texInline(String.raw`\operatorname{diag}\bigl((-1),\begin{pmatrix}0&2\\1&1\end{pmatrix}\bigr)`)}。`, `Let ${texInline("A")} be an ${texInline("n")} by ${texInline("n")} matrix over ${texInline("P")}. Suppose ${texInline(String.raw`d_1=\cdots=d_k=1`)} and the remaining invariant factors are ${texInline(String.raw`d_{k+1},\dots,d_n`)}. Assemble their companion matrices in divisibility order. Each corresponding characteristic-matrix block is equivalent over the polynomial ring to a diagonal block of units followed by its invariant factor. Reorder the unit entries to the front; the divisibility chain then gives the same invariant factors as ${texInline("A")}. Therefore this block matrix is similar to ${texInline("A")} and is uniquely determined by ${texInline("A")}. The construction uses only polynomial arithmetic over ${texInline("P")}. For example, the invariant factors ${texInline(String.raw`1,\ \lambda+1,\ \lambda^2-\lambda-2`)} give ${texInline(String.raw`\operatorname{diag}\bigl((-1),\begin{pmatrix}0&2\\1&1\end{pmatrix}\bigr)`)}.`),
          ponder: {
            q: copy(`${texInline("A")} 的有理标准形只有一个块，说明什么？`, `What does it mean if the rational canonical form of ${texInline("A")} has one block?`),
            a: copy(`${texInline("A")} 的不变因子是 ${texInline(String.raw`1,\dots,1,f(\lambda)`)}，最小多项式等于特征多项式。`, `Then ${texInline("A")} has invariant factors ${texInline(String.raw`1,\dots,1,f(\lambda)`)}. Its minimal polynomial equals its characteristic polynomial.`),
          },
        },
      ],
      pitfalls: [
        copy(`把伴随矩阵最后一列写成 ${texInline(String.raw`a_0,\ a_1,\ \dots`)}。应当是 ${texInline(String.raw`-a_0,\ -a_1,\ \dots,\ -a_{n-1}`)}。`, `Forgetting to negate the coefficients: the last column is ${texInline(String.raw`-a_0,\ -a_1,\ \dots,\ -a_{n-1}`)}, not ${texInline(String.raw`a_0,\ a_1,\ \dots`)}.`),
        copy("用初等因子拼伴随块。有理标准形用的是不变因子，每个次数大于零的不变因子一块。", "Using elementary divisors as the blocks. Rational canonical form uses one companion block for each nonconstant invariant factor."),
        copy("以为写有理标准形要先求特征值。它只需要不变因子，在任何数域上都能写出。", "Looking for eigenvalues first. Rational canonical form needs only the invariant factors and exists over any field."),
      ],
    },
    example: {
      title: copy("例题：写出有理标准形", "Worked example: Construct the rational canonical form"),
      question: copy(`三阶矩阵 ${texInline("A")} 的不变因子是 ${texInline(String.raw`1,\ \lambda-1,\ (\lambda-1)(\lambda+2)`)}。${texInline("A")} 的有理标准形是哪一个？`, `A 3 × 3 matrix ${texInline("A")} has invariant factors ${texInline(String.raw`1,\ \lambda-1,\ (\lambda-1)(\lambda+2)`)}. Which matrix is the rational canonical form of ${texInline("A")}?`),
      choices: [
        { correct: true, text: texInline(String.raw`\begin{pmatrix}1&0&0\\0&0&2\\0&1&-1\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}1&0&0\\0&0&-2\\0&1&1\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}1&0&0\\0&1&0\\0&0&-2\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}0&0&-2\\1&0&3\\0&1&0\end{pmatrix}`) },
      ],
      steps: [
        copy(`次数大于零的不变因子是 ${texInline(String.raw`\lambda-1`)} 与 ${texInline(String.raw`(\lambda-1)(\lambda+2)=\lambda^2+\lambda-2`)}。`, `The nonconstant invariant factors are ${texInline(String.raw`\lambda-1`)} and ${texInline(String.raw`(\lambda-1)(\lambda+2)=\lambda^2+\lambda-2`)}.`),
        copy(`${texInline(String.raw`\lambda-1`)} 的伴随矩阵是 ${texInline("(1)")}；${texInline(String.raw`\lambda^2+\lambda-2`)} 中 ${texInline("a_0=-2,\\ a_1=1")}，伴随矩阵是 ${texInline(String.raw`\begin{pmatrix}0&2\\1&-1\end{pmatrix}`)}。拼起来得 ${texInline(String.raw`\begin{pmatrix}1&0&0\\0&0&2\\0&1&-1\end{pmatrix}`)}。`, `The companion matrix for ${texInline(String.raw`\lambda-1`)} is ${texInline("(1)")}. For ${texInline(String.raw`\lambda^2+\lambda-2`)}, the coefficients are ${texInline("a_0=-2,\\ a_1=1")}, so its companion matrix is ${texInline(String.raw`\begin{pmatrix}0&2\\1&-1\end{pmatrix}`)}. Putting these blocks on the diagonal gives ${texInline(String.raw`\begin{pmatrix}1&0&0\\0&0&2\\0&1&-1\end{pmatrix}`)}.`),
        copy(`最后一列为 ${texInline(String.raw`(0,-2,1)^T`)} 的那一个没有变号；${texInline(String.raw`\operatorname{diag}(1,1,-2)`)} 是若尔当形，它与 ${texInline("A")} 相似，但不是有理标准形；左下方是 1、最后一列为 ${texInline(String.raw`(-2,3,0)^T`)} 的那一个是特征多项式 ${texInline(String.raw`\lambda^3-3\lambda+2`)} 的伴随矩阵，它的不变因子是 ${texInline(String.raw`1,1,(\lambda-1)^2(\lambda+2)`)}，与 ${texInline("A")} 不相似。`, `The choice with last column ${texInline(String.raw`(0,-2,1)^T`)} fails to negate the coefficients. The matrix ${texInline(String.raw`\operatorname{diag}(1,1,-2)`)} is a Jordan form of ${texInline("A")}, so it is similar to A but is not the rational canonical form. The single companion block with last column ${texInline(String.raw`(-2,3,0)^T`)} represents the polynomial ${texInline(String.raw`\lambda^3-3\lambda+2`)}. Its invariant factors are ${texInline(String.raw`1,1,(\lambda-1)^2(\lambda+2)`)}, so it is not similar to ${texInline("A")}.`),
      ],
    },
    quiz: [
      {
        question: copy("有理标准形与若尔当标准形相比，有什么优点？", "What advantage does rational canonical form have over Jordan form?"),
        answer: copy("有理标准形只用不变因子，在任何数域上都存在，不需要把特征多项式分解成一次因式。", "It uses only invariant factors and exists over any field, even when the characteristic polynomial does not split into linear factors."),
      },
      {
        question: copy(`${texInline("A")} 的有理标准形中最后一块是谁的伴随矩阵？它与 ${texInline("A")} 的最小多项式有什么关系？`, `Which polynomial gives the last block in the rational canonical form of ${texInline("A")}? How is it related to the minimal polynomial of ${texInline("A")}?`),
        answer: copy(`是最后一个不变因子 ${texInline(String.raw`d_n(\lambda)`)} 的伴随矩阵，而 ${texInline(String.raw`d_n(\lambda)`)} 就是 ${texInline("A")} 的最小多项式。`, `The final block is the companion matrix of the last invariant factor ${texInline(String.raw`d_n(\lambda)`)}. This polynomial ${texInline(String.raw`d_n(\lambda)`)} is the minimal polynomial of ${texInline("A")}.`),
      },
      {
        question: copy("两个有理数矩阵在复数域上相似，它们在有理数域上也相似吗？", "If two rational matrices are similar over the complex numbers, are they also similar over the rationals?"),
        answer: copy(`相似。不变因子由子式的最大公因式算出，不随数域扩大而改变；两者的有理标准形相同，相似矩阵 ${texInline("X")} 可以取有理矩阵。`, `Yes. The monic greatest common divisors of the minors stay unchanged under field extension. So the invariant factors and rational canonical forms are the same, and the similarity matrix ${texInline("X")} can be chosen over the rationals.`),
      },
    ],
    summary: [
      copy(`${texInline(String.raw`d(\lambda)`)} 的伴随矩阵：主对角线正下方的一条斜线上全是 1，最后一列是 ${texInline(String.raw`-a_0,\dots,-a_{n-1}`)}；它的不变因子是 ${texInline(String.raw`1,\dots,1,d(\lambda)`)}。`, `For ${texInline(String.raw`d(\lambda)`)}, the companion matrix has ones on the subdiagonal and ${texInline(String.raw`-a_0,\dots,-a_{n-1}`)} in its last column. Its invariant factors are ${texInline(String.raw`1,\dots,1,d(\lambda)`)}.`),
      copy(`数域 ${texInline("P")} 上的矩阵相似于由它的非常数不变因子的伴随矩阵拼成的有理标准形，且唯一。`, `Every matrix over ${texInline("P")} is similar to its unique rational canonical form, built from the companion blocks of its nonconstant invariant factors.`),
      copy("有理标准形不必分解因式，在任何数域上都能写出。", "No factorization into linear factors is needed. Rational canonical form exists over any field."),
    ],
  });
})();
