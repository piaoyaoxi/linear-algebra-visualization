const ch8s6 = (zh, en) => window.LAI18n?.english ? en : zh;

defineChapter8Section("jordan-derivation", {
  number: "§6",
  textbookSection: ch8s6("若尔当标准形的理论推导", "Deriving Jordan Canonical Form"),
  title: ch8s6("若尔当标准形的理论推导", "Deriving Jordan Canonical Form"),
  navTitle: ch8s6("若尔当标准形的推导", "Jordan Canonical Form"),
  question: ch8s6("为什么初等因子恰好对应若尔当块？", "Why does each elementary divisor correspond to one Jordan block?"),
  goal: ch8s6(`会求若尔当块与若尔当形矩阵的初等因子；掌握复矩阵相似于若尔当形矩阵，且块与初等因子一一对应；会用 ${texInline(String.raw`\operatorname{rank}(A-\lambda_0E)^j`)} 逐层数出块的个数与阶数。`, `Find the elementary divisors of a Jordan block and of a matrix in Jordan form. Prove that every complex matrix is similar to a Jordan matrix, with one block per elementary divisor. Use ${texInline(String.raw`\operatorname{rank}\bigl((A-\lambda_0E)^j\bigr)`)} to count the blocks for an eigenvalue by size.`),
  tags: [ch8s6("若尔当块", "Jordan blocks"), ch8s6("初等因子", "Elementary divisors"), ch8s6("若尔当标准形", "Jordan canonical form"), ch8s6("核空间的维数", "Kernel dimensions")],
  intro:
    ch8s6(`一个若尔当块的特征矩阵只有一个初等因子，块拼起来，初等因子也拼起来。于是只要读出 ${texInline("A")} 的初等因子，就知道它的若尔当形。块的大小还能从 ${texInline(String.raw`\ker(A-\lambda_0E)^j`)} 一层层的维数看出来，下面把它搭成一座塔。`, `A single Jordan block has one elementary divisor, and the divisors of a block diagonal Jordan matrix are the combined divisors of its blocks. The elementary divisors of ${texInline("A")} therefore determine its Jordan form. The sizes of the blocks for an eigenvalue also appear in the successive dimensions of ${texInline(String.raw`\ker(A-\lambda_0E)^j`)}. The lab builds these dimensions as layers of a tower.`),
  concepts: [
    { label: ch8s6("若尔当块", "Jordan block"), text: texInline(String.raw`\lambda E-J(\lambda_0,k)\simeq\operatorname{diag}(1,\dots,1,(\lambda-\lambda_0)^k)`) },
    { label: ch8s6("块数", "Blocks of size at least j"), text: texInline(ch8s6(String.raw`\#\{\text{阶}\ge j\}=\nu_j-\nu_{j-1}`, String.raw`b_j=\nu_j-\nu_{j-1}`)) },
  ],
  textbook: { reference: ch8s6("北大版《高等代数》第八章 §6", "Advanced Algebra (Peking University edition), Chapter 8 §6"), items: [ch8s6("若尔当块的初等因子", "Elementary divisors of one Jordan block"), ch8s6("若尔当形矩阵的初等因子", "Elementary divisors of a matrix in Jordan form"), ch8s6("复矩阵相似于若尔当形矩阵", "Existence of Jordan form over the complex numbers")] },
  interactive: { type: "slot", title: ch8s6("核空间一层一层长高", "Build the kernel one layer at a time") },
  theory: {
    blocks: [
      {
        title: ch8s6("若尔当块的初等因子", "Elementary divisors of a Jordan block"),
        tex: ch8s6(String.raw`J(\lambda_0,k)=\begin{pmatrix}\lambda_0&&&\\1&\lambda_0&&\\&\ddots&\ddots&\\&&1&\lambda_0\end{pmatrix},\qquad \lambda E-J(\lambda_0,k)\simeq\begin{pmatrix}1&&&\\&\ddots&&\\&&1&\\&&&(\lambda-\lambda_0)^k\end{pmatrix}`, String.raw`\begin{gathered}J(\lambda_0,k)=\begin{pmatrix}\lambda_0&&&\\1&\lambda_0&&\\&\ddots&\ddots&\\&&1&\lambda_0\end{pmatrix},\\ \lambda E-J(\lambda_0,k)\simeq\operatorname{diag}\bigl(1,\ldots,1,(\lambda-\lambda_0)^k\bigr).\end{gathered}`),
        text: ch8s6(`${texInline(String.raw`|\lambda E-J|=(\lambda-\lambda_0)^k`)}，所以 ${texInline(String.raw`D_k=(\lambda-\lambda_0)^k`)}。去掉第一行和最后一列，剩下的 ${texInline("k-1")} 阶子式是对角线全为 ${texInline("-1")} 的三角形行列式，等于 ${texInline("(-1)^{k-1}")}，所以 ${texInline("D_{k-1}=1")}，从而 ${texInline(String.raw`D_1=\cdots=D_{k-1}=1`)}。${texInline(String.raw`J(\lambda_0,k)`)} 只有一个初等因子 ${texInline(String.raw`(\lambda-\lambda_0)^k`)}。`, `For a block of order ${texInline("k")}, its characteristic determinant is ${texInline(String.raw`|\lambda E-J|=(\lambda-\lambda_0)^k`)}, so ${texInline(String.raw`D_k=(\lambda-\lambda_0)^k`)}. For k ≥ 2, delete the first row and last column: the remaining triangular minor has diagonal entries ${texInline("-1")} and determinant ${texInline("(-1)^{k-1}")}. Thus ${texInline("D_{k-1}=1")}; the earlier determinantal divisors are also 1 by divisibility. For k = 1, use the usual convention D₀ = 1. Therefore the block ${texInline(String.raw`J(\lambda_0,k)`)} has just one elementary divisor, ${texInline(String.raw`(\lambda-\lambda_0)^k`)}.`),
        ponder: {
          q: ch8s6(`若尔当块 ${texInline(String.raw`J(\lambda_0,k)`)} 的最小多项式是什么？`, `What is the minimal polynomial of the block ${texInline(String.raw`J(\lambda_0,k)`)}?`),
          a: ch8s6(`${texInline(String.raw`(\lambda-\lambda_0)^k`)}。它是最后一个不变因子；也可以看链 ${texInline(String.raw`\varepsilon_1\to\varepsilon_2\to\cdots\to\varepsilon_k\to0`)}，${texInline(String.raw`(J-\lambda_0E)^{k-1}\varepsilon_1=\varepsilon_k\ne0`)}。`, `${texInline(String.raw`(\lambda-\lambda_0)^k`)}. This is the largest invariant factor. Equivalently, the chain is ${texInline(String.raw`\varepsilon_1\to\varepsilon_2\to\cdots\to\varepsilon_k\to0`)}, so ${texInline(String.raw`(J-\lambda_0E)^{k-1}\varepsilon_1=\varepsilon_k\ne0`)} but the kth power annihilates the entire block.`),
        },
      },
      {
        title: ch8s6("复矩阵的若尔当标准形", "Jordan canonical form over the complex numbers"),
        tex: ch8s6(String.raw`A\sim J=\begin{pmatrix}J(\lambda_1,k_1)&&\\&\ddots&\\&&J(\lambda_s,k_s)\end{pmatrix}\iff A\ \text{的初等因子是}\ (\lambda-\lambda_1)^{k_1},\dots,(\lambda-\lambda_s)^{k_s}`, String.raw`\begin{gathered} A\sim J=\operatorname{diag}\bigl(J(\lambda_1,k_1),\ldots,J(\lambda_s,k_s)\bigr)\\\Longleftrightarrow\quad\operatorname{ED}(A)=\bigl[(\lambda-\lambda_1)^{k_1},\ldots,(\lambda-\lambda_s)^{k_s}\bigr].\end{gathered}`),
        text: ch8s6(`若尔当形矩阵 ${texInline("J")} 的特征矩阵等价于把各块的标准形拼成的对角形，由上一节，${texInline("J")} 的初等因子就是各块初等因子的全体。任给复矩阵 ${texInline("A")}，按它的初等因子 ${texInline(String.raw`(\lambda-\lambda_i)^{k_i}`)} 写出若尔当块并拼成 ${texInline("J")}，${texInline("A")} 与 ${texInline("J")} 的初等因子相同，所以相似。除去块的排列次序，${texInline("J")} 由 ${texInline("A")} 唯一决定。`, `The characteristic matrix of a Jordan matrix ${texInline("J")} is equivalent to the diagonal matrix formed by combining the Smith forms of its blocks. By §5, collect the elementary divisors of those blocks to find the elementary divisors of ${texInline("J")}. Conversely, for any complex matrix ${texInline("A")}, take one block ${texInline(String.raw`J(\lambda_i,k_i)`)} for each elementary divisor ${texInline(String.raw`(\lambda-\lambda_i)^{k_i}`)} and assemble their block diagonal matrix ${texInline("J")}. It has the same elementary divisors as A and is therefore similar to A. The block list is unique up to order.`),
      },
      {
        title: ch8s6("逐层数出块的大小", "Count block sizes layer by layer"),
        tex: ch8s6(String.raw`\nu_j=\dim\ker(A-\lambda_0E)^j,\qquad \#\{\lambda_0\ \text{的块中阶数}\ge j\ \text{的}\}=\nu_j-\nu_{j-1}=\operatorname{rank}(A-\lambda_0E)^{j-1}-\operatorname{rank}(A-\lambda_0E)^j`, String.raw`\begin{gathered}\nu_j=\dim\ker N^j,\qquad b_j=\nu_j-\nu_{j-1},\\ b_j=\operatorname{rank}(N^{j-1})-\operatorname{rank}(N^j).\end{gathered}`),
        text: ch8s6(`记 ${texInline(String.raw`N=A-\lambda_0E`)}。每个属于 ${texInline(String.raw`\lambda_0`)} 的 ${texInline("k")} 阶块给出一条链 ${texInline(String.raw`\varepsilon_1\to\varepsilon_2\to\cdots\to\varepsilon_k\to0`)}，第 ${texInline("j")} 层的向量落在 ${texInline(String.raw`\ker N^j`)} 中、不落在 ${texInline(String.raw`\ker N^{j-1}`)} 中。所以 ${texInline(String.raw`\ker N^j`)} 比 ${texInline(String.raw`\ker N^{j-1}`)} 多出的维数，正是阶数不小于 ${texInline("j")} 的块的个数。不求初等因子，只算几个秩，也能写出若尔当形。`, `Let ${texInline(String.raw`N=A-\lambda_0E`)} and write ${texInline("b_j")} for the number of blocks for this eigenvalue of size at least j. A block of size ${texInline("k")} gives a chain ${texInline(String.raw`\varepsilon_1\to\varepsilon_2\to\cdots\to\varepsilon_k\to0`)}. On that block, the last min(j,k) basis vectors span the kernel of ${texInline(String.raw`N^j`)}. It adds one dimension in layer j exactly when k ≥ j. The restriction of N to a block for another eigenvalue is invertible, so that block contributes nothing. Thus the successive differences of kernel dimensions give bⱼ, and bⱼ − bⱼ₊₁ counts blocks of size exactly j. Rank–nullity gives the equivalent rank formula.`),
        ponder: {
          q: ch8s6(`${texInline(String.raw`\nu_1=2`)}，${texInline(String.raw`\nu_2=3`)}，${texInline(String.raw`\nu_3=4=n`)}，块的阶数是多少？`, `If ${texInline(String.raw`\nu_1=2`)}, ${texInline(String.raw`\nu_2=3`)}, and ${texInline(String.raw`\nu_3=4=n`)}, what are the block sizes?`),
          a: ch8s6(`${texInline("b_1=2")}，${texInline("b_2=1")}，${texInline("b_3=1")}：两个块，其中一个的阶数至少是 3，所以是 3 阶与 1 阶。`, `${texInline("b_1=2")}, ${texInline("b_2=1")}, and ${texInline("b_3=1")}. There are two blocks, exactly one of size at least 3. Together they have size 4, so their sizes are 3 and 1.`),
        },
      },
    ],
    pitfalls: [
      ch8s6(`把若尔当块写成上三角。本书的若尔当块中 1 在主对角线下方，对应链 ${texInline(String.raw`(J-\lambda_0E)\varepsilon_i=\varepsilon_{i+1}`)}。`, `Match the book’s convention: the ones are below the diagonal, so ${texInline(String.raw`(J-\lambda_0E)\varepsilon_i=\varepsilon_{i+1}`)} for i < k.`),
      ch8s6(`只看 ${texInline(String.raw`\operatorname{rank}(A-\lambda_0E)`)} 就断定块的大小。它只给出块的个数，阶数要看更高次幂的秩。`, `The rank ${texInline(String.raw`\operatorname{rank}(A-\lambda_0E)`)} alone gives the block count for this eigenvalue, not the sizes. Use ranks of higher powers to read the sizes.`),
      ch8s6(`把初等因子 ${texInline(String.raw`(\lambda-2)^2`)} 与两个 ${texInline(String.raw`\lambda-2`)} 混为一谈。前者是一个 2 阶块，后者是两个 1 阶块。`, `Keep ${texInline(String.raw`(\lambda-2)^2`)} distinct from two copies of ${texInline(String.raw`\lambda-2`)}. The first gives one block of size 2; the second gives two blocks of size 1.`),
    ],
  },
  example: {
    title: ch8s6("例题：由不变因子写出若尔当形", "Worked example: Read Jordan form from invariant factors"),
    question: ch8s6(`三阶复矩阵 ${texInline("A")} 的不变因子是 ${texInline(String.raw`1,\ \lambda-1,\ (\lambda-1)^2`)}。${texInline("A")} 的若尔当标准形是哪一个？`, `A 3×3 complex matrix ${texInline("A")} has invariant factors ${texInline(String.raw`1,\ \lambda-1,\ (\lambda-1)^2`)}. Which choice is its Jordan form?`),
    choices: [
      { correct: true, text: texInline(String.raw`\begin{pmatrix}1&0&0\\1&1&0\\0&0&1\end{pmatrix}`) },
      { text: texInline(String.raw`\begin{pmatrix}1&0&0\\1&1&0\\0&1&1\end{pmatrix}`) },
      { text: texInline(String.raw`\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}`) },
      { text: texInline(String.raw`\begin{pmatrix}1&0&0\\1&1&0\\0&0&2\end{pmatrix}`) },
    ],
    steps: [
      ch8s6(`初等因子是 ${texInline(String.raw`\lambda-1,\ (\lambda-1)^2`)}，对应若尔当块 ${texInline("J(1,1)")} 与 ${texInline("J(1,2)")}。`, `The elementary divisors ${texInline(String.raw`\lambda-1,\ (\lambda-1)^2`)} give the blocks ${texInline("J(1,1)")} and ${texInline("J(1,2)")}.`),
      ch8s6(`拼起来是 ${texInline(String.raw`\operatorname{diag}(J(1,2),J(1,1))`)}，即 ${texInline(String.raw`\begin{pmatrix}1&0&0\\1&1&0\\0&0&1\end{pmatrix}`)}（块的次序可以交换）。`, `The block diagonal matrix ${texInline(String.raw`\operatorname{diag}(J(1,2),J(1,1))`)} is ${texInline(String.raw`\begin{pmatrix}1&0&0\\1&1&0\\0&0&1\end{pmatrix}`)}. The blocks may be permuted.`),
      ch8s6(`主对角线下方有两个 1 的那一个是 ${texInline("J(1,3)")}，初等因子为 ${texInline(String.raw`(\lambda-1)^3`)}；单位矩阵的初等因子是三个 ${texInline(String.raw`\lambda-1`)}；右下角为 2 的那一个，特征多项式是 ${texInline(String.raw`(\lambda-1)^2(\lambda-2)`)}。`, `The matrix with two subdiagonal ones is ${texInline("J(1,3)")}, with elementary divisor ${texInline(String.raw`(\lambda-1)^3`)}. The identity has three copies of ${texInline(String.raw`\lambda-1`)}. The matrix with bottom-right entry 2 has characteristic polynomial ${texInline(String.raw`(\lambda-1)^2(\lambda-2)`)}.`),
    ],
  },
  quiz: [
    {
      question: ch8s6(`用初等因子怎样判断复矩阵 ${texInline("A")} 能否对角化？`, `How do the elementary divisors determine whether a complex matrix ${texInline("A")} is diagonalizable?`),
      answer: ch8s6(`${texInline("A")} 可对角化当且仅当它的初等因子全是一次的，此时每个若尔当块都是 1 阶。`, `${texInline("A")} is diagonalizable exactly when every elementary divisor has degree 1, so every Jordan block has size 1.`),
    },
    {
      question: ch8s6(`若尔当形中属于 ${texInline(String.raw`\lambda_0`)} 的块数，与 ${texInline(String.raw`\lambda_0`)} 的特征向量有什么关系？`, `How is the number of blocks for ${texInline(String.raw`\lambda_0`)} related to the eigenspace for ${texInline(String.raw`\lambda_0`)}?`),
      answer: ch8s6(`块数等于 ${texInline(String.raw`\dim\ker(A-\lambda_0E)`)}，即属于 ${texInline(String.raw`\lambda_0`)} 的线性无关特征向量的最大个数：每个块恰好贡献一个特征向量。`, `The number equals ${texInline(String.raw`\dim\ker(A-\lambda_0E)`)}, the dimension of the eigenspace. Each block for that eigenvalue contributes one basis vector of the eigenspace.`),
    },
    {
      question: ch8s6(`四阶矩阵 ${texInline("A")} 只有特征值 2，${texInline(String.raw`\operatorname{rank}(A-2E)=2`)}，${texInline("(A-2E)^2=0")}。写出 ${texInline("A")} 的若尔当形。`, `A 4×4 matrix ${texInline("A")} has only the eigenvalue 2, with ${texInline(String.raw`\operatorname{rank}(A-2E)=2`)} and ${texInline("(A-2E)^2=0")}. Find its Jordan form.`),
      answer: ch8s6(`${texInline(String.raw`\nu_1=2`)}，${texInline(String.raw`\nu_2=4`)}，两个块且都不超过 2 阶，阶数之和为 4，所以是 ${texInline(String.raw`\operatorname{diag}(J(2,2),J(2,2))`)}。`, `${texInline(String.raw`\nu_1=2`)} and ${texInline(String.raw`\nu_2=4`)}. There are two blocks of size at most 2, and their sizes sum to 4, so the form is ${texInline(String.raw`\operatorname{diag}(J(2,2),J(2,2))`)}.`),
    },
  ],
  summary: [
    ch8s6(`若尔当块 ${texInline(String.raw`J(\lambda_0,k)`)} 的特征矩阵只有一个初等因子 ${texInline(String.raw`(\lambda-\lambda_0)^k`)}。`, `The characteristic matrix of ${texInline(String.raw`J(\lambda_0,k)`)} has a single elementary divisor ${texInline(String.raw`(\lambda-\lambda_0)^k`)}.`),
    ch8s6(`复矩阵相似于若尔当形矩阵，每个初等因子 ${texInline(String.raw`(\lambda-\lambda_i)^{k_i}`)} 对应一个块 ${texInline(String.raw`J(\lambda_i,k_i)`)}，除次序外唯一。`, `Every complex matrix is similar to a Jordan matrix. Its elementary divisor ${texInline(String.raw`(\lambda-\lambda_i)^{k_i}`)} gives a block ${texInline(String.raw`J(\lambda_i,k_i)`)}, and the blocks are unique up to permutation.`),
    ch8s6(`${texInline(String.raw`\nu_j=\dim\ker(A-\lambda_0E)^j`)} 逐层增长，${texInline(String.raw`\nu_j-\nu_{j-1}`)} 是阶数不小于 ${texInline("j")} 的块的个数。`, `The dimensions ${texInline(String.raw`\nu_j=\dim\ker(A-\lambda_0E)^j`)} grow in layers; ${texInline(String.raw`\nu_j-\nu_{j-1}`)} counts blocks for this eigenvalue of size at least ${texInline("j")}.`),
  ],
});
