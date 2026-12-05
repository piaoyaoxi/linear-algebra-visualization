(() => {
  const en = window.LAI18n?.english;
  defineChapter8Section("invariant-factors", {
    number: "§3",
    textbookSection: (en ? "Invariant Factors" : "不变因子"),
    title: (en ? "Invariant Factors" : "不变因子"),
    navTitle: (en ? "Invariant Factors" : "不变因子"),
    question: (en ? "Why do different sequences of elementary operations lead to the same Smith normal form?" : "化标准形的路线有很多条，为什么得到的标准形总是同一个？"),
    goal: (en ? `Compute the determinantal divisor ${texInline(String.raw`D_k(\lambda)`)} and the invariant factor ${texInline(String.raw`d_k(\lambda)=D_k/D_{k-1}`)}. Explain why elementary operations preserve the determinantal divisors and hence the Smith form is unique. Use these divisors to test equivalence of ${texInline(String.raw`\lambda`)}-matrices of the same size.` : `会求行列式因子 ${texInline(String.raw`D_k(\lambda)`)} 与不变因子 ${texInline(String.raw`d_k(\lambda)=D_k/D_{k-1}`)}；理解初等变换不改变行列式因子，从而标准形唯一；会用行列式因子判断两个同型 ${texInline(String.raw`\lambda`)}-矩阵是否等价。`),
    tags: [(en ? "determinantal divisors" : "行列式因子"), (en ? "invariant factors" : "不变因子"), (en ? "uniqueness of Smith normal form" : "标准形的唯一性"), (en ? "equivalence criterion" : "等价的判别")],
    intro:
      (en ? `There are many choices along a Smith reduction: which pivot to use, or whether to clear a row or a column first. To prove uniqueness, we need a quantity that no elementary operation can change. The greatest common divisor of all minors of order ${texInline("k")} is one such invariant. Test it on the grid of minors below.` : `化标准形时，每一步选哪个角元、先清行还是先清列，都可以不同。要说明结果唯一，得找一个初等变换改变不了的量。全部 ${texInline("k")} 阶子式的最大公因式就是这样的量。下面在子式墙上验证这一点。`),
    concepts: [
      { label: en ? "Determinantal divisor" : "行列式因子", text: texInline(en ? String.raw`D_k(\lambda)=\gcd\{\text{all }k\text{-minors}\}` : String.raw`D_k(\lambda)=\gcd\{\text{全部 }k\text{ 阶子式}\}`) },
      { label: (en ? "Invariant factor" : "不变因子"), text: texInline(String.raw`d_k=D_k/D_{k-1}`) },
    ],
    textbook: { reference: (en ? "Higher Algebra (Peking University edition), Chapter 8, §3" : "北大版《高等代数》第八章 §3"), items: [(en ? "Determinantal divisors" : "行列式因子"), (en ? "Equivalent λ-matrices have the same determinantal divisors" : "等价 λ-矩阵有相同的行列式因子"), (en ? "Uniqueness of Smith normal form" : "标准形的唯一性"), (en ? "Invariant factors" : "不变因子"), (en ? "Invertible λ-matrices as products of elementary matrices" : "可逆 λ-矩阵是初等矩阵之积")] },
    interactive: { type: "slot", title: (en ? "Grid of Minors" : "子式墙") },
    theory: {
      blocks: [
        {
          title: (en ? "Determinantal divisors" : "行列式因子"),
          tex: en ? String.raw`\begin{gathered}D_k(\lambda)=\text{monic gcd of the }k\text{-minors of }A(\lambda)\\D_k(\lambda)\mid D_{k+1}(\lambda)\end{gathered}` : String.raw`D_k(\lambda)=\text{首一的}\ \gcd\{A(\lambda)\ \text{的全部}\ k\ \text{阶子式}\},\qquad D_k(\lambda)\mid D_{k+1}(\lambda)`,
          text: (en ? `Let ${texInline(String.raw`A(\lambda)`)} have rank ${texInline("r")}. For ${texInline(String.raw`k=1,\dots,r`)}, the matrix ${texInline(String.raw`A(\lambda)`)} has a nonzero minor of order ${texInline("k")}. The monic gcd of all minors of this size is its determinantal divisor of order ${texInline("k")}. Expanding any minor of order ${texInline("k+1")} along a row expresses it as a polynomial linear combination of minors of order ${texInline("k")}, so ${texInline("D_k")} divides ${texInline("D_{k+1}")}.` : `设 ${texInline(String.raw`A(\lambda)`)} 的秩为 ${texInline("r")}，对 ${texInline(String.raw`k=1,\dots,r`)}，${texInline(String.raw`A(\lambda)`)} 中必有非零的 ${texInline("k")} 阶子式，它们的首项系数为 1 的最大公因式称为 ${texInline("k")} 阶行列式因子。每个 ${texInline("k+1")} 阶子式按一行展开，是 ${texInline("k")} 阶子式的组合，所以 ${texInline("D_k")} 整除 ${texInline("D_{k+1}")}。`),
          ponder: {
            q: (en ? `If ${texInline(String.raw`A(\lambda)`)} has a nonzero constant ${texInline("k")} minor, what are ${texInline(String.raw`D_1,\dots,D_k`)}?` : `${texInline(String.raw`A(\lambda)`)} 中有一个 ${texInline("k")} 阶子式是非零常数，${texInline(String.raw`D_1,\dots,D_k`)} 各是什么？`),
            a: (en ? `All are 1. Since ${texInline("D_k")} divides the nonzero constant and is monic, it is 1. For ${texInline("j")} less than ${texInline("k")}, ${texInline("D_j")} divides ${texInline("D_k")}, so these monic divisors are also 1.` : `都是 1。${texInline("D_k")} 整除这个常数，只能是 1；而 ${texInline("j")} 小于 ${texInline("k")} 时 ${texInline("D_j")} 整除 ${texInline("D_k")}，也都是 1。`),
          },
        },
        {
          title: (en ? "Elementary operations preserve determinantal divisors" : "初等变换不改变行列式因子"),
          tex: en ? String.raw`\begin{gathered}D_k(\lambda)=d_1(\lambda)d_2(\lambda)\cdots d_k(\lambda)\\d_k(\lambda)=\frac{D_k(\lambda)}{D_{k-1}(\lambda)}\quad(D_0=1)\end{gathered}` : String.raw`D_k(\lambda)=d_1(\lambda)d_2(\lambda)\cdots d_k(\lambda),\qquad d_k(\lambda)=\frac{D_k(\lambda)}{D_{k-1}(\lambda)}\quad(D_0=1)`,
          text: (en ? `Row swaps permute the minors up to sign, and scaling a row multiplies the affected minors by a nonzero constant. When a multiple of row ${texInline("j")} with multiplier ${texInline(String.raw`\varphi(\lambda)`)} is added to row ${texInline("i")}, an affected minor of order ${texInline("k")} becomes an old minor plus ${texInline(String.raw`\varphi(\lambda)`)} times another old minor, up to the sign for row order. The extra term vanishes if both rows were already selected. Thus ${texInline("D_k")} divides every new minor of order ${texInline("k")}. Since the move can be undone, ${texInline("D_k")} is unchanged. In Smith form, each nonzero minor of order ${texInline("k")} is a product of ${texInline("k")} diagonal entries and is divisible by ${texInline(String.raw`d_1\cdots d_k`)}, which itself occurs as a minor. The formula follows. Each ${texInline("d_k")} is determined by ${texInline(String.raw`A(\lambda)`)} and is called an invariant factor, so the Smith form is unique.` : `换行只会重新排列子式或改变它们的符号，乘非零常数只改变常数倍；把第 ${texInline("j")} 行的 ${texInline(String.raw`\varphi(\lambda)`)} 倍加到第 ${texInline("i")} 行，新的 ${texInline("k")} 阶子式等于旧子式加上 ${texInline(String.raw`\varphi(\lambda)`)} 乘另一个旧子式（行的顺序可能带来负号；两行都被选中时，附加项为零）。所以 ${texInline("D_k")} 整除变换后的每个 ${texInline("k")} 阶子式，再由变换可以撤回，两边的 ${texInline("D_k")} 相同。对标准形，非零的 ${texInline("k")} 阶子式只能是 ${texInline("k")} 个对角元之积，它们都被 ${texInline(String.raw`d_1\cdots d_k`)} 整除，于是得到上式。${texInline("d_k")} 由 ${texInline(String.raw`A(\lambda)`)} 唯一决定，称为不变因子，标准形因此唯一。`),
        },
        {
          title: (en ? "Equivalence criterion" : "等价的判别"),
          tex: en ? String.raw`\begin{gathered}A(\lambda)\simeq B(\lambda)\\\iff D_k\text{ agree for all }k\\\iff d_k\text{ agree for all }k\end{gathered}` : String.raw`A(\lambda)\simeq B(\lambda)\iff D_k\ \text{全部相同}\iff d_k\ \text{全部相同}`,
          text: (en ? `Two ${texInline(String.raw`\lambda`)}-matrices of the same size are equivalent exactly when their determinantal divisors agree, or equivalently, their invariant factors agree. In particular, a square ${texInline(String.raw`\lambda`)}-matrix of order ${texInline("n")} is invertible exactly when it is equivalent to ${texInline("E")}, or equivalently, when it is a product of elementary matrices.` : `两个同型 ${texInline(String.raw`\lambda`)}-矩阵等价，当且仅当它们有相同的行列式因子，也当且仅当它们有相同的不变因子。特别地，${texInline("n")} 阶 ${texInline(String.raw`\lambda`)}-矩阵可逆当且仅当它与 ${texInline("E")} 等价，也就是可以写成若干个初等矩阵的乘积。`),
          ponder: {
            q: (en ? `What are the invariant factors of an invertible matrix of order ${texInline("n")} with entries polynomial in ${texInline(String.raw`\lambda`)}?` : `可逆的 ${texInline("n")} 阶 ${texInline(String.raw`\lambda`)}-矩阵，它的不变因子是什么？`),
            a: (en ? `All are 1. After making ${texInline(String.raw`D_n=|A(\lambda)|`)} monic, it is 1. Thus ${texInline(String.raw`d_1\cdots d_n=1`)}, so each monic ${texInline("d_k")} equals 1.` : `全是 1。${texInline(String.raw`D_n=|A(\lambda)|`)} 首一化后是 1，于是 ${texInline(String.raw`d_1\cdots d_n=1`)}，每个 ${texInline("d_k")} 都是 1。`),
          },
        },
      ],
      pitfalls: [
        (en ? `One minor of order ${texInline("k")} alone need not be ${texInline("D_k")}. The divisor ${texInline("D_k")} is the gcd of all minors of order ${texInline("k")}.` : `只算一个 ${texInline("k")} 阶子式就当作 ${texInline("D_k")}。${texInline("D_k")} 是全部 ${texInline("k")} 阶子式的最大公因式。`),
        (en ? `Do not confuse determinantal divisors with invariant factors: ${texInline("d_k=D_k/D_{k-1}")}. For example, ${texInline("D_3")} is the product ${texInline("d_1d_2d_3")}.` : `把行列式因子当成不变因子。${texInline("d_k=D_k/D_{k-1}")}，例如 ${texInline("D_3")} 是 ${texInline("d_1d_2d_3")}。`),
        (en ? `The diagonal entries of a diagonal ${texInline(String.raw`\lambda`)}-matrix need not be its invariant factors. The invariant factors of ${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1)`)} are ${texInline(String.raw`1,\ \lambda(\lambda+1)`)}.` : `把对角 ${texInline(String.raw`\lambda`)}-矩阵的对角元直接当作不变因子。${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1)`)} 的不变因子是 ${texInline(String.raw`1,\ \lambda(\lambda+1)`)}。`),
      ],
    },
    example: {
      title: (en ? "Worked Example: Find Invariant Factors from Determinantal Divisors" : "例题：由行列式因子求不变因子"),
      question: (en ? `A 3 × 3 ${texInline(String.raw`\lambda`)}-matrix has determinantal divisors ${texInline("D_1=1")}, ${texInline(String.raw`D_2=\lambda-1`)}, and ${texInline(String.raw`D_3=(\lambda-1)^3(\lambda+2)`)}. What are its invariant factors?` : `三阶 ${texInline(String.raw`\lambda`)}-矩阵的行列式因子为 ${texInline(String.raw`D_1=1,\ D_2=\lambda-1,\ D_3=(\lambda-1)^3(\lambda+2)`)}。它的不变因子是什么？`),
      choices: [
        { correct: true, text: texInline(String.raw`1,\ \lambda-1,\ (\lambda-1)^2(\lambda+2)`) },
        { text: texInline(String.raw`1,\ \lambda-1,\ (\lambda-1)^3(\lambda+2)`) },
        { text: texInline(String.raw`1,\ \lambda-1,\ (\lambda-1)(\lambda+2)`) },
        { text: texInline(String.raw`\lambda-1,\ \lambda-1,\ (\lambda-1)(\lambda+2)`) },
      ],
      steps: [
        (en ? `First, ${texInline(String.raw`d_1=D_1=1`)} and ${texInline(String.raw`d_2=D_2/D_1=\lambda-1`)}.` : `${texInline(String.raw`d_1=D_1=1`)}，${texInline(String.raw`d_2=D_2/D_1=\lambda-1`)}。`),
        (en ? `Next, divide ${texInline(String.raw`D_3=(\lambda-1)^3(\lambda+2)`)} by ${texInline(String.raw`D_2=\lambda-1`)} to get ${texInline(String.raw`d_3=(\lambda-1)^2(\lambda+2)`)}. Check that ${texInline(String.raw`d_1\mid d_2\mid d_3`)} and that their product equals ${texInline("D_3")}.` : `${texInline(String.raw`d_3=D_3/D_2=(\lambda-1)^3(\lambda+2)/(\lambda-1)=(\lambda-1)^2(\lambda+2)`)}。核对：${texInline(String.raw`d_1\mid d_2\mid d_3`)}，乘积为 ${texInline("D_3")}。`),
        (en ? `Using ${texInline("D_3")} as ${texInline("d_3")} introduces an extra factor ${texInline(String.raw`\lambda-1`)}. Using ${texInline(String.raw`(\lambda-1)(\lambda+2)`)} omits a factor ${texInline(String.raw`\lambda-1`)}. Finally, the list starting with ${texInline(String.raw`\lambda-1,\ \lambda-1`)} has the wrong first entry, since ${texInline("d_1")} must equal ${texInline("D_1=1")}.` : `把 ${texInline("D_3")} 直接当作 ${texInline("d_3")}，乘积会多出 ${texInline(String.raw`\lambda-1`)}；${texInline(String.raw`(\lambda-1)(\lambda+2)`)} 使乘积少一个因子 ${texInline(String.raw`\lambda-1`)}；以 ${texInline(String.raw`\lambda-1,\ \lambda-1`)} 开头的那一组，${texInline("d_1")} 应为 ${texInline("D_1=1")}。`),
      ],
    },
    quiz: [
      {
        question: (en ? `For a square matrix ${texInline("A")} of order ${texInline("n")}, what is ${texInline("D_n")}, the determinantal divisor of order ${texInline("n")} of its characteristic matrix ${texInline(String.raw`\lambda E-A`)}?` : `${texInline("n")} 阶矩阵 ${texInline("A")} 的特征矩阵 ${texInline(String.raw`\lambda E-A`)}，它的 ${texInline("n")} 阶行列式因子 ${texInline("D_n")} 是什么？`),
        answer: (en ? `${texInline(String.raw`D_n=|\lambda E-A|`)} is the characteristic polynomial of ${texInline("A")} and already monic. Thus ${texInline(String.raw`d_1d_2\cdots d_n`)} equals the characteristic polynomial.` : `${texInline(String.raw`D_n=|\lambda E-A|`)}，就是 ${texInline("A")} 的特征多项式（首项系数为 1）。于是 ${texInline(String.raw`d_1d_2\cdots d_n`)} 等于特征多项式。`),
      },
      {
        question: (en ? `Can two ${texInline(String.raw`\lambda`)}-matrices of the same size be equivalent even if most of their corresponding entries differ?` : `两个同型 ${texInline(String.raw`\lambda`)}-矩阵对应位置的元素不全相同，它们可能等价吗？`),
        answer: (en ? `Yes. Equivalence requires matching determinantal divisors, not matching entries. For example, ${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1)`)} is equivalent to ${texInline(String.raw`\operatorname{diag}(1,\lambda^2+\lambda)`)}.` : `可能。等价只看行列式因子是否相同，例如 ${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1)`)} 与 ${texInline(String.raw`\operatorname{diag}(1,\lambda^2+\lambda)`)} 等价。`),
      },
      {
        question: (en ? "Why is the Smith normal form unique?" : "为什么说标准形是唯一的？"),
        answer: (en ? `Its diagonal entries satisfy ${texInline("d_k=D_k/D_{k-1}")}. Each ${texInline("D_k")} is invariant under elementary operations and is determined by ${texInline(String.raw`A(\lambda)`)}. Hence the ${texInline("d_k")} are the same regardless of the reduction path.` : `标准形的对角元 ${texInline("d_k=D_k/D_{k-1}")}，而 ${texInline("D_k")} 在初等变换下不变，只由 ${texInline(String.raw`A(\lambda)`)} 决定。无论走哪条化简路线，得到的 ${texInline("d_k")} 都相同。`),
      },
    ],
    summary: [
      (en ? `The divisor ${texInline(String.raw`D_k(\lambda)`)} is the monic gcd of all minors of order ${texInline("k")}. Elementary operations preserve it.` : `${texInline(String.raw`D_k(\lambda)`)} 是全部 ${texInline("k")} 阶子式的首一最大公因式，初等变换不改变它。`),
      (en ? `The invariant factors ${texInline("d_k=D_k/D_{k-1}")} are the nonzero entries on the diagonal of the Smith form, so the Smith form is unique.` : `不变因子 ${texInline("d_k=D_k/D_{k-1}")} 就是标准形的对角元，所以标准形唯一。`),
      (en ? `For ${texInline(String.raw`\lambda`)}-matrices of the same size, equivalence ${texInline(String.raw`\Leftrightarrow`)} matching determinantal divisors ${texInline(String.raw`\Leftrightarrow`)} matching invariant factors. Every invertible ${texInline(String.raw`\lambda`)}-matrix is a product of elementary matrices.` : `两个同型 ${texInline(String.raw`\lambda`)}-矩阵等价 ${texInline(String.raw`\Leftrightarrow`)} 行列式因子相同 ${texInline(String.raw`\Leftrightarrow`)} 不变因子相同；可逆 ${texInline(String.raw`\lambda`)}-矩阵是初等矩阵的乘积。`),
    ],
  });
})();
