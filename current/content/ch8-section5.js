const ch8s5 = (zh, en) => window.LAI18n?.english ? en : zh;

defineChapter8Section("elementary-divisors", {
  number: "§5",
  textbookSection: ch8s5("初等因子", "Elementary Divisors"),
  title: ch8s5("初等因子", "Elementary Divisors"),
  navTitle: ch8s5("初等因子", "Elementary Divisors"),
  question: ch8s5("把不变因子拆成素因式的方幂，会得到什么？", "What do we obtain by factoring each invariant factor into powers of irreducible polynomials?"),
  goal: ch8s5("会由不变因子求初等因子，也会由初等因子还原不变因子；知道初等因子依赖数域；掌握复矩阵相似当且仅当初等因子相同。", "Find the elementary divisors from the invariant factors and reconstruct the invariant factors from them. Explain why elementary divisors depend on the field, and use them to decide whether two complex matrices are similar."),
  tags: [ch8s5("初等因子", "Elementary divisors"), ch8s5("素因式分解", "Irreducible factorization"), ch8s5("数域", "Field"), ch8s5("相似的判别", "Similarity criterion")],
  intro:
    ch8s5("不变因子是一列依次整除的多项式。把每一个分解成不可约因式的方幂，这些方幂就是初等因子。它们是更小的积木，下一节每一块会对应一个若尔当块。下面把积木拆开、再拼回去。", "Each invariant factor divides the next. Factor every invariant factor into powers of irreducible polynomials. These powers, kept separately, are the elementary divisors. In the next section, each power of a linear factor corresponds to one Jordan block. Here we will split the factors apart and assemble them again."),
  concepts: [
    { label: ch8s5("初等因子", "Elementary divisors"), text: ch8s5("不变因子分解后得到的全部不可约因式方幂（计重数）", "The multiset of powers of irreducible polynomials obtained by factoring the invariant factors separately.") },
    { label: ch8s5("相似判别", "Similarity criterion"), text: ch8s5(`复矩阵 ${texInline(String.raw`A\sim B`)} ${texInline(String.raw`\Leftrightarrow`)} 初等因子相同`, `For complex matrices of the same order, ${texInline(String.raw`A\sim B`)} exactly when their elementary divisors agree as multisets.`) },
  ],
  textbook: { reference: ch8s5("北大版《高等代数》第八章 §5", "Advanced Algebra (Peking University edition), Chapter 8 §5"), items: [ch8s5("初等因子的定义", "Definition of elementary divisors"), ch8s5("由初等因子还原不变因子", "Reconstructing invariant factors"), ch8s5("初等因子与相似", "Elementary divisors and similarity"), ch8s5("用对角形求初等因子", "Finding elementary divisors from a diagonal form")] },
  interactive: { type: "slot", title: ch8s5("初等因子积木", "Elementary divisor blocks") },
  theory: {
    blocks: [
      {
        title: ch8s5("初等因子", "Elementary divisors"),
        tex: ch8s5(String.raw`d_i(\lambda)=(\lambda-\lambda_1)^{k_{i1}}(\lambda-\lambda_2)^{k_{i2}}\cdots(\lambda-\lambda_r)^{k_{ir}},\qquad 0\le k_{1j}\le k_{2j}\le\cdots\le k_{nj}`, String.raw`\begin{gathered}d_i(\lambda)=\prod_{j=1}^{r}(\lambda-\lambda_j)^{k_{ij}},\\ 0\le k_{1j}\le k_{2j}\le\cdots\le k_{nj}.\end{gathered}`),
        text: ch8s5(`在复数域上，把 ${texInline("A")} 的每个不变因子分解成一次因式的方幂。其中次数大于零的方幂 ${texInline(String.raw`(\lambda-\lambda_j)^{k_{ij}}`)}，按出现的次数计算重数，全体称为 ${texInline("A")} 的初等因子。由于 ${texInline("d_i")} 整除 ${texInline("d_{i+1}")}，同一个 ${texInline(String.raw`\lambda_j`)} 的幂次自上而下不减。`, `Over the complex numbers, factor each invariant factor of ${texInline("A")} into powers of distinct monic linear polynomials. The powers ${texInline(String.raw`(\lambda-\lambda_j)^{k_{ij}}`)} with positive exponents, counted with multiplicity across all invariant factors, are the elementary divisors. Because ${texInline("d_i")} divides ${texInline("d_{i+1}")}, the exponents for any fixed ${texInline(String.raw`\lambda_j`)} are nondecreasing in i.`),
        ponder: {
          q: ch8s5(`在实数域上，${texInline(String.raw`\lambda^2+1`)} 能再分解吗？在复数域上呢？`, `Does ${texInline(String.raw`\lambda^2+1`)} factor over the reals? What about over the complex numbers?`),
          a: ch8s5(`实数域上不可约，它本身是一个初等因子；复数域上 ${texInline(String.raw`\lambda^2+1=(\lambda-\mathrm{i})(\lambda+\mathrm{i})`)}，拆成两个初等因子。初等因子依赖数域。`, `Over the reals it is irreducible and contributes one elementary divisor. Over the complex numbers, ${texInline(String.raw`\lambda^2+1=(\lambda-\mathrm{i})(\lambda+\mathrm{i})`)}, so it contributes two. Elementary divisors depend on the field.`),
        },
      },
      {
        title: ch8s5("初等因子与相似", "Elementary divisors and similarity"),
        tex: ch8s5(String.raw`A\sim B\iff A\ \text{与}\ B\ \text{有相同的初等因子}\quad(A,B\ \text{为}\ n\ \text{阶复矩阵})`, String.raw`A\sim B\iff \operatorname{ED}(A)=\operatorname{ED}(B)`),
        text: ch8s5(`初等因子连同阶数 ${texInline("n")} 能还原不变因子：把每个 ${texInline(String.raw`\lambda_j`)} 的方幂按次数从高到低排好，各取最高的相乘得 ${texInline("d_n")}，各取次高的相乘得 ${texInline("d_{n-1}")}，依此类推，不够的位置补 1。所以初等因子与不变因子包含同样多的信息，也是相似的完整判别。`, `Write ED(A) for the multiset of elementary divisors of A. To recover the invariant factors of a matrix of order ${texInline("n")}, group elementary divisors by their underlying irreducible factor. In each group, sort the powers by decreasing exponent. Multiply the largest powers, one from each group, to obtain ${texInline("d_n")}. Multiply the second-largest powers to obtain ${texInline("d_{n-1}")}, and continue, filling missing places with 1. For matrices of the same order over a fixed field, the two lists determine each other and yield equivalent similarity tests.`),
        ponder: {
          q: ch8s5(`五阶复矩阵的初等因子是 ${texInline(String.raw`\lambda,\ \lambda,\ \lambda^2,\ \lambda-1`)}，不变因子是什么？`, `A 5×5 complex matrix has elementary divisors ${texInline(String.raw`\lambda,\ \lambda,\ \lambda^2,\ \lambda-1`)}. What are its invariant factors?`),
          a: ch8s5(`${texInline(String.raw`d_5=\lambda^2(\lambda-1)`)}，${texInline(String.raw`d_4=\lambda`)}，${texInline(String.raw`d_3=\lambda`)}，${texInline("d_2=d_1=1")}。`, `${texInline(String.raw`d_5=\lambda^2(\lambda-1)`)}, ${texInline(String.raw`d_4=\lambda`)}, ${texInline(String.raw`d_3=\lambda`)}, and ${texInline("d_2=d_1=1")}.`),
        },
      },
      {
        title: ch8s5("用对角形求初等因子", "Reading elementary divisors from a diagonal form"),
        tex: ch8s5(String.raw`\lambda E-A\simeq\operatorname{diag}(h_1(\lambda),\dots,h_n(\lambda))\ \Longrightarrow\ \text{各 }h_i\text{ 的素因式方幂全体就是初等因子}`, String.raw`\lambda E-A\simeq\operatorname{diag}(h_1(\lambda),\ldots,h_n(\lambda))`),
        text: ch8s5(`${texInline(String.raw`\lambda E-A`)} 化成对角形以后，不必再整理成标准形：把每个对角元 ${texInline(String.raw`h_i(\lambda)`)} 分解成素因式的方幂，全部合在一起就是 ${texInline("A")} 的初等因子。例如 ${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1,\lambda(\lambda+1))`)} 的初等因子是 ${texInline(String.raw`\lambda,\ \lambda+1,\ \lambda,\ \lambda+1`)}。`, `Once ${texInline(String.raw`\lambda E-A`)} is equivalent to a diagonal matrix, there is no need to finish the Smith reduction. Factor each diagonal entry ${texInline(String.raw`h_i(\lambda)`)} into powers of monic irreducibles, ignoring nonzero scalar factors, and collect all the powers. For example, ${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1,\lambda(\lambda+1))`)} gives ${texInline(String.raw`\lambda,\ \lambda+1,\ \lambda,\ \lambda+1`)}.`),
      },
    ],
    pitfalls: [
      ch8s5("把不同不变因子中同一个素因式的方幂相乘合并。它们分别计数，是不同的初等因子。", "Keep powers from distinct invariant factors separate, even when they are powers of the same irreducible polynomial."),
      ch8s5(`由初等因子还原不变因子时把幂次相加。${texInline("d_n")} 只取每个素因式的最高次方幂。`, `Do not add exponents when reconstructing the invariant factors. For ${texInline("d_n")}, use only the highest power of each irreducible factor.`),
      ch8s5(`不说明数域就数初等因子。${texInline(String.raw`\lambda^2+1`)} 在实数域上是一个，在复数域上是两个。`, `Specify the field before counting elementary divisors. For example, ${texInline(String.raw`\lambda^2+1`)} contributes one over the reals and two over the complex numbers.`),
    ],
  },
  example: {
    title: ch8s5("例题：由初等因子还原不变因子", "Worked example: Reconstruct the invariant factors"),
    question: ch8s5(`五阶复矩阵 ${texInline("A")} 的初等因子是 ${texInline(String.raw`\lambda,\ \lambda,\ \lambda^2,\ \lambda-1`)}。${texInline("A")} 的不变因子是什么？`, `Let ${texInline("A")} be a 5×5 complex matrix with elementary divisors ${texInline(String.raw`\lambda,\ \lambda,\ \lambda^2,\ \lambda-1`)}. Find its invariant factors.`),
    choices: [
      { correct: true, text: texInline(String.raw`1,\ 1,\ \lambda,\ \lambda,\ \lambda^2(\lambda-1)`) },
      { text: texInline(String.raw`1,\ 1,\ 1,\ \lambda,\ \lambda^3(\lambda-1)`) },
      { text: texInline(String.raw`1,\ 1,\ 1,\ \lambda^2,\ \lambda^2(\lambda-1)`) },
      { text: texInline(String.raw`\lambda,\ \lambda,\ \lambda^2,\ \lambda-1,\ 1`) },
    ],
    steps: [
      ch8s5(`${texInline(String.raw`\lambda`)} 的方幂从高到低是 ${texInline(String.raw`\lambda^2,\ \lambda,\ \lambda`)}，${texInline(String.raw`\lambda-1`)} 的方幂只有 ${texInline(String.raw`\lambda-1`)}。`, `The powers of ${texInline(String.raw`\lambda`)} in descending order are ${texInline(String.raw`\lambda^2,\ \lambda,\ \lambda`)}. The other group contains only ${texInline(String.raw`\lambda-1`)}.`),
      ch8s5(`各取最高次：${texInline(String.raw`d_5=\lambda^2(\lambda-1)`)}；再取次高：${texInline(String.raw`d_4=\lambda`)}；再下一层：${texInline(String.raw`d_3=\lambda`)}；其余 ${texInline("d_2=d_1=1")}。`, `Multiply the largest power in each group to get ${texInline(String.raw`d_5=\lambda^2(\lambda-1)`)}. The next two layers give ${texInline(String.raw`d_4=\lambda`)} and ${texInline(String.raw`d_3=\lambda`)}. The two remaining factors are ${texInline("d_2=d_1=1")}.`),
      ch8s5(`把 ${texInline(String.raw`\lambda`)} 与 ${texInline(String.raw`\lambda^2`)} 合成 ${texInline(String.raw`\lambda^3`)} 会改变初等因子；${texInline(String.raw`1,1,1,\lambda^2,\lambda^2(\lambda-1)`)} 的初等因子是 ${texInline(String.raw`\lambda^2,\ \lambda^2,\ \lambda-1`)}；${texInline(String.raw`\lambda,\lambda,\lambda^2,\lambda-1,1`)} 那一组不满足依次整除（${texInline(String.raw`\lambda^2`)} 不整除 ${texInline(String.raw`\lambda-1`)}）。`, `Combining ${texInline(String.raw`\lambda`)} and ${texInline(String.raw`\lambda^2`)} into ${texInline(String.raw`\lambda^3`)} changes the elementary divisors. The list ${texInline(String.raw`1,1,1,\lambda^2,\lambda^2(\lambda-1)`)} instead gives ${texInline(String.raw`\lambda^2,\ \lambda^2,\ \lambda-1`)}. The list ${texInline(String.raw`\lambda,\lambda,\lambda^2,\lambda-1,1`)} fails the divisibility condition because ${texInline(String.raw`\lambda^2`)} does not divide ${texInline(String.raw`\lambda-1`)}.`),
    ],
  },
  quiz: [
    {
      question: ch8s5(`${texInline(String.raw`\lambda E-A`)} 等价于 ${texInline(String.raw`\operatorname{diag}(\lambda-1,(\lambda-1)(\lambda+2),\lambda+2)`)}，${texInline("A")} 的初等因子是什么？`, `Suppose ${texInline(String.raw`\lambda E-A`)} is equivalent to ${texInline(String.raw`\operatorname{diag}(\lambda-1,(\lambda-1)(\lambda+2),\lambda+2)`)}. What are the elementary divisors of ${texInline("A")}?`),
      answer: ch8s5(`${texInline(String.raw`\lambda-1,\ \lambda-1,\ \lambda+2,\ \lambda+2`)}。对角形不必是标准形，把每个对角元分解即可。`, `${texInline(String.raw`\lambda-1,\ \lambda-1,\ \lambda+2,\ \lambda+2`)}. Factor the diagonal entries separately; the diagonal matrix need not be in Smith normal form.`),
    },
    {
      question: ch8s5(`三阶复矩阵的特征多项式是 ${texInline(String.raw`(\lambda-2)^3`)}，它的初等因子可能是哪几种？`, `A 3×3 complex matrix has characteristic polynomial ${texInline(String.raw`(\lambda-2)^3`)}. What are the possible multisets of elementary divisors?`),
      answer: ch8s5(`三种：${texInline(String.raw`(\lambda-2)^3`)}；${texInline(String.raw`(\lambda-2)^2,\ \lambda-2`)}；${texInline(String.raw`\lambda-2,\ \lambda-2,\ \lambda-2`)}。初等因子的次数之和等于 3，分法对应 3 的三种拆分。`, `There are three: ${texInline(String.raw`(\lambda-2)^3`)}; ${texInline(String.raw`(\lambda-2)^2,\ \lambda-2`)}; or ${texInline(String.raw`\lambda-2,\ \lambda-2,\ \lambda-2`)}. The exponents give the three partitions of 3.`),
    },
    {
      question: ch8s5("两个复矩阵的特征多项式相同，初等因子一定相同吗？", "If two complex matrices have the same characteristic polynomial, must their elementary divisors agree?"),
      answer: ch8s5(`不一定。${texInline("2E")} 的初等因子是 ${texInline(String.raw`\lambda-2,\ \lambda-2`)}，若尔当块 ${texInline("J(2,2)")} 的初等因子是 ${texInline(String.raw`(\lambda-2)^2`)}，特征多项式都是 ${texInline(String.raw`(\lambda-2)^2`)}。`, `No. The elementary divisors of ${texInline("2E")} are ${texInline(String.raw`\lambda-2,\ \lambda-2`)}, while the single Jordan block ${texInline("J(2,2)")} has elementary divisor ${texInline(String.raw`(\lambda-2)^2`)}. Both have characteristic polynomial ${texInline(String.raw`(\lambda-2)^2`)}.`),
    },
  ],
  summary: [
    ch8s5("把每个不变因子分解成不可约因式的方幂，全部方幂（计重数）就是初等因子；它依赖数域。", "Factor each invariant factor into powers of irreducible polynomials. Keep the powers with their multiplicities. This list depends on the underlying field."),
    ch8s5(`初等因子连同阶数能还原不变因子：${texInline("d_n")} 取各素因式的最高次方幂，${texInline("d_{n-1}")} 取次高的，依此类推。`, `The elementary divisors and matrix order determine the invariant factors: take the highest power from each group for ${texInline("d_n")}, the next highest for ${texInline("d_{n-1}")}, and so on.`),
    ch8s5(`复矩阵 ${texInline("A")} 与 ${texInline("B")} 相似 ${texInline(String.raw`\Leftrightarrow`)} 它们有相同的初等因子。`, `Complex matrices ${texInline("A")} and ${texInline("B")} of the same order are similar if and only if they have identical multisets of elementary divisors.`),
  ],
});
