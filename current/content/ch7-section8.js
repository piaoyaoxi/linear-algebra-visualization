(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("jordan-form-introduction", {
    number: "§8",
    textbookSection: (en ? "Introduction to Jordan Form" : "若尔当标准形简介"),
    title: (en ? "Introduction to Jordan Form" : "若尔当标准形简介"),
    navTitle: (en ? "Jordan Form" : "若尔当标准形"),
    question: (en ? "What is the simplest form a matrix can take when its eigenvectors do not form a basis?" : "特征向量不够组成一组基时，矩阵最简能化成什么样？"),
    goal: (en ? `Recognize Jordan blocks and Jordan form. Know that every complex square matrix is similar to a Jordan matrix, and use the ranks of powers of ${texInline(String.raw`A-\lambda E`)} to find the number and size of its blocks.` : `认识若尔当块与若尔当形，知道复数域上每个矩阵都相似于若尔当形；会由 ${texInline(String.raw`A-\lambda E`)} 的各次幂的秩读出若尔当块的个数与大小。`),
    tags: [(en ? "Jordan blocks" : "若尔当块"), (en ? "Jordan form" : "若尔当形"), (en ? "Jordan chains" : "链")],
    intro:
      (en ? `Too few independent eigenvectors rule out diagonalization. Over the complex numbers, we can still choose a basis in which the only nonzero off-diagonal entries are ones immediately below the main diagonal. The basis vectors occur in chains: ${texInline(String.raw`\sigma-\lambda E`)} sends each vector to the next, and sends the last one, an eigenvector, to ${texInline("0")}.` : `特征向量不够时，矩阵化不成对角形。退一步，在复数域上总能找到一组基，使矩阵只在主对角线下方多出一些 ${texInline("1")}：每串基向量被 ${texInline(String.raw`\sigma-\lambda E`)} 依次推到下一个，最后一个是特征向量，再推一次就是 ${texInline("0")}。`),
    concepts: [
      { label: (en ? "Jordan block" : "若尔当块"), text: (en ? `The block ${texInline(String.raw`J(\lambda,k)`)} has order ${texInline("k")}, with ${texInline(String.raw`\lambda`)} along the main diagonal and ${texInline("1")} immediately below it.` : `${texInline(String.raw`J(\lambda,k)`)}：${texInline("k")} 阶，主对角线上全是 ${texInline(String.raw`\lambda`)}，紧挨在下方的一条斜线上全是 ${texInline("1")}。`) },
      { label: (en ? "Jordan form" : "若尔当形"), text: (en ? "A block diagonal matrix whose diagonal blocks are Jordan blocks." : "由若干若尔当块组成的准对角矩阵。") },
    ],
    textbook: { reference: (en ? "Higher Algebra (Peking University edition), Chapter 7, §8" : "北大版《高等代数》第七章 §8"), items: [(en ? "Jordan blocks and Jordan matrices" : "若尔当块与若尔当形矩阵"), (en ? "Similarity of a complex matrix to Jordan form" : "复矩阵相似于若尔当形")] },
    interactive: false,
    theory: {
      blocks: [
        {
          title: (en ? "A Jordan block describes a chain" : "若尔当块就是一条链"),
          tex: en ? String.raw`\begin{gathered}J(\lambda,k)=\begin{pmatrix}\lambda&&&\\1&\lambda&&\\&\ddots&\ddots&\\&&1&\lambda\end{pmatrix},\\(\sigma-\lambda E)\varepsilon_1=\varepsilon_2,\ \dots,\ (\sigma-\lambda E)\varepsilon_k=0\end{gathered}` : String.raw`J(\lambda,k)=\begin{pmatrix}\lambda&&&\\1&\lambda&&\\&\ddots&\ddots&\\&&1&\lambda\end{pmatrix},\qquad (\sigma-\lambda E)\varepsilon_1=\varepsilon_2,\ \dots,\ (\sigma-\lambda E)\varepsilon_k=0`,
          figure: "jordan-chain",
          text: (en ? `For ${texInline("j<k")}, column ${texInline("j")} records ${texInline(String.raw`\sigma\varepsilon_j=\lambda\varepsilon_j+\varepsilon_{j+1}`)}. The last vector ${texInline(String.raw`\varepsilon_k`)} satisfies ${texInline(String.raw`\sigma\varepsilon_k=\lambda\varepsilon_k`)}, so it is an eigenvector. Earlier vectors take more than one application of ${texInline(String.raw`\sigma-\lambda E`)} to reach ${texInline("0")}. The two chains shown give ${texInline(String.raw`J(\lambda,3)\oplus J(\lambda,1)`)}: the two blocks provide an eigenspace basis consisting of ${texInline(String.raw`\varepsilon_3`)} and ${texInline(String.raw`\varepsilon_4`)}. For ${texInline("k=1")} we have ${texInline(String.raw`J(\lambda,1)=(\lambda)`)}, so a Jordan matrix with only blocks of order 1 is diagonal.` : `第 ${texInline("j")} 列表示 ${texInline(String.raw`\sigma\varepsilon_j=\lambda\varepsilon_j+\varepsilon_{j+1}`)}。链尾 ${texInline(String.raw`\varepsilon_k`)} 满足 ${texInline(String.raw`\sigma\varepsilon_k=\lambda\varepsilon_k`)}，是真正的特征向量；前面的向量要多作用几次 ${texInline(String.raw`\sigma-\lambda E`)} 才变成 ${texInline("0")}。图中两条链给出 ${texInline(String.raw`J(\lambda,3)\oplus J(\lambda,1)`)}：两个块，恰有两个线性无关的特征向量 ${texInline(String.raw`\varepsilon_3`)}、${texInline(String.raw`\varepsilon_4`)}。${texInline("k=1")} 时 ${texInline(String.raw`J(\lambda,1)=(\lambda)`)}，全由 1 阶块组成的若尔当形就是对角矩阵。`),
        },
        {
          title: (en ? "Existence and uniqueness" : "存在与唯一"),
          tex: String.raw`A\sim J=\begin{pmatrix}J(\lambda_1,k_1)&&\\&\ddots&\\&&J(\lambda_s,k_s)\end{pmatrix}`,
          text: (en ? `Every complex square matrix of order ${texInline("n")} is similar to a Jordan matrix. Its Jordan form is determined by ${texInline("A")} up to reordering the blocks. Equivalently, each linear transformation ${texInline(String.raw`\sigma`)} of a finite-dimensional complex vector space has a Jordan matrix in some basis.` : `复数域上每个 ${texInline("n")} 阶矩阵都相似于一个若尔当形矩阵；除去若尔当块的排列次序，这个若尔当形由 ${texInline("A")} 唯一决定。说成线性变换：复线性空间上的 ${texInline(String.raw`\sigma`)} 在某组基下的矩阵是若尔当形。`),
        },
        {
          title: (en ? "Read the block sizes from ranks" : "用秩读出块的结构"),
          tex: en ? String.raw`\begin{gathered}\#\{\lambda\text{-blocks}\}=n-\operatorname{rank}(A-\lambda E)\\ \#\{\lambda\text{-blocks of size at least }k\}\\ =\operatorname{rank}\big((A-\lambda E)^{k-1}\big)-\operatorname{rank}\big((A-\lambda E)^k\big)\end{gathered}` : String.raw`\#\{\lambda\ \text{的块}\}=n-\operatorname{rank}(A-\lambda E),\qquad \#\{\lambda\ \text{的块中阶数}\ge k\ \text{的}\}=\operatorname{rank}(A-\lambda E)^{k-1}-\operatorname{rank}(A-\lambda E)^{k}`,
          text: (en ? `For a given eigenvalue, the last vector in each block contributes one basis vector to its eigenspace, so the number of blocks is the eigenspace dimension. The sizes of the blocks for ${texInline(String.raw`\lambda`)} sum to the algebraic multiplicity of ${texInline(String.raw`\lambda`)}. If the algebraic multiplicity of ${texInline(String.raw`\lambda`)} is ${texInline(String.raw`\le3`)}, these two facts determine the block sizes for ${texInline(String.raw`\lambda`)}. For higher multiplicities, use the second formula.` : `每个块恰好贡献一个特征向量（链尾），所以块数等于特征子空间的维数；所有属于 ${texInline(String.raw`\lambda`)} 的块的阶数之和等于 ${texInline(String.raw`\lambda`)} 的重数。${texInline(String.raw`\lambda`)} 的重数 ${texInline(String.raw`\le3`)} 时这两条信息已够定出属于 ${texInline(String.raw`\lambda`)} 的若尔当块，更高阶时要用第二个公式。`),
        },
      ],
      pitfalls: [
        (en ? `The characteristic polynomial and eigenspace dimensions need not determine the Jordan form. For one eigenvalue of multiplicity 4, the block sizes ${texInline("2+2")} and ${texInline("3+1")} give the same data.` : `以为特征多项式加上特征子空间的维数总能确定若尔当形。4 阶时 ${texInline("2+2")} 与 ${texInline("3+1")} 两种块结构的这两项数据完全相同。`),
        (en ? `The arrows in a chain represent ${texInline(String.raw`\sigma-\lambda E`)}, not ${texInline(String.raw`\sigma`)}. The transformation ${texInline(String.raw`\sigma`)} itself sends ${texInline(String.raw`\varepsilon_j`)} to ${texInline(String.raw`\lambda\varepsilon_j+\varepsilon_{j+1}`)} before the last vector in the chain.` : `把链上的箭头当成 ${texInline(String.raw`\sigma`)} 的作用。推动链的是 ${texInline(String.raw`\sigma-\lambda E`)}，${texInline(String.raw`\sigma`)} 本身把 ${texInline(String.raw`\varepsilon_j`)} 送到 ${texInline(String.raw`\lambda\varepsilon_j+\varepsilon_{j+1}`)}。`),
        (en ? "Jordan form over the real numbers requires the characteristic polynomial to split into real linear factors. A 90° plane rotation has no Jordan form over the reals." : "在实数域上套用若尔当形。存在性要求特征多项式分解成一次因式，旋转 90° 在实数域上就没有若尔当形。"),
      ],
    },
    example: {
      title: (en ? "Worked Example: Determine Jordan Form from Rank" : "例题：由秩确定若尔当形"),
      question: (en ? `Find the Jordan form of ${texInline(String.raw`A=\begin{pmatrix}1&1&0\\-1&3&0\\0&0&2\end{pmatrix}`)}, and give the corresponding Jordan chains.` : `求 ${texInline(String.raw`A=\begin{pmatrix}1&1&0\\-1&3&0\\0&0&2\end{pmatrix}`)} 的若尔当形，并找出对应的链。`),
      choices: [
        { correct: true, text: texInline(String.raw`J=\begin{pmatrix}2&0&0\\1&2&0\\0&0&2\end{pmatrix}`) + (en ? ", with one block of order 2 and one of order 1." : "，一个 2 阶块和一个 1 阶块。") },
        { text: texInline(String.raw`J=\begin{pmatrix}2&0&0\\1&2&0\\0&1&2\end{pmatrix}`) + (en ? ", with a single block of order 3." : "，一个 3 阶块。") },
        { text: texInline(String.raw`J=2E`) + (en ? ", since 2 is the only eigenvalue." : "，因为特征值只有 2。") },
        { text: texInline(String.raw`J=\operatorname{diag}(1,3,2)`) + (en ? ", obtained by reading the diagonal entries." : "，读对角元即可。") },
      ],
      steps: [
        (en ? `${texInline(String.raw`|\lambda E-A|=(\lambda-2)\big[(\lambda-1)(\lambda-3)+1\big]=(\lambda-2)^3`)}. The only eigenvalue is 2, with algebraic multiplicity 3.` : `${texInline(String.raw`|\lambda E-A|=(\lambda-2)\big[(\lambda-1)(\lambda-3)+1\big]=(\lambda-2)^3`)}，特征值只有 2，重数 3。`),
        (en ? `The matrix ${texInline(String.raw`A-2E=\begin{pmatrix}-1&1&0\\-1&1&0\\0&0&0\end{pmatrix}`)} has rank ${texInline("1")}, so ${texInline(String.raw`\dim V_2=3-1=2`)}. There are two blocks whose orders sum to ${texInline("3")}; the only possibility is ${texInline("2+1")}.` : `${texInline(String.raw`A-2E=\begin{pmatrix}-1&1&0\\-1&1&0\\0&0&0\end{pmatrix}`)}，秩为 ${texInline("1")}，所以 ${texInline(String.raw`\dim V_2=3-1=2`)}：有 2 个块，阶数之和为 ${texInline("3")}，只能是 ${texInline("2+1")}。`),
        (en ? `Choose ${texInline(String.raw`\eta_1=(1,0,0)^T`)}. Then ${texInline(String.raw`\eta_2=(A-2E)\eta_1=(-1,-1,0)^T`)} and ${texInline(String.raw`(A-2E)\eta_2=0`)}. The eigenvector ${texInline(String.raw`\eta_3=(0,0,1)^T`)} forms its own chain of length 1.` : `链：取 ${texInline(String.raw`\eta_1=(1,0,0)^T`)}，${texInline(String.raw`\eta_2=(A-2E)\eta_1=(-1,-1,0)^T`)}，${texInline(String.raw`(A-2E)\eta_2=0`)}；另取特征向量 ${texInline(String.raw`\eta_3=(0,0,1)^T`)}，它单独组成一条长为 1 的链。`),
        (en ? `To check the chains, compute ${texInline(String.raw`A\eta_1=(1,-1,0)^T=2\eta_1+\eta_2`)}, ${texInline(String.raw`A\eta_2=2\eta_2`)}, and ${texInline(String.raw`A\eta_3=2\eta_3`)}. With change-of-basis matrix ${texInline(String.raw`X=(\eta_1,\eta_2,\eta_3)`)}, we have ${texInline(String.raw`X^{-1}AX=J`)}.` : `验证：${texInline(String.raw`A\eta_1=(1,-1,0)^T=2\eta_1+\eta_2`)}，${texInline(String.raw`A\eta_2=2\eta_2`)}，${texInline(String.raw`A\eta_3=2\eta_3`)}。以 ${texInline(String.raw`X=(\eta_1,\eta_2,\eta_3)`)} 为过渡矩阵，${texInline(String.raw`X^{-1}AX=J`)}。`),
      ],
    },
    quiz: [
      {
        question: (en ? `Two matrices of order 4 have characteristic polynomial ${texInline(String.raw`(\lambda-2)^4`)}, and ${texInline("V_2")} is two-dimensional for both. Must the matrices be similar?` : `两个 4 阶矩阵的特征多项式都是 ${texInline(String.raw`(\lambda-2)^4`)}，特征子空间 ${texInline("V_2")} 都是 2 维的。它们一定相似吗？`),
        answer: (en ? `No. The two block sizes may be ${texInline("2+2")} or ${texInline("3+1")}. Compute ${texInline(String.raw`\operatorname{rank}(A-2E)^2`)} to distinguish them: for ${texInline("2+2")} it is ${texInline("0")}, and for ${texInline("3+1")} it is ${texInline("1")}.` : `不一定。两个块的阶数可以是 ${texInline("2+2")}，也可以是 ${texInline("3+1")}。用 ${texInline(String.raw`\operatorname{rank}(A-2E)^2`)} 区分：${texInline("2+2")} 时为 ${texInline("0")}，${texInline("3+1")} 时为 ${texInline("1")}。`),
      },
      {
        question: (en ? `If ${texInline("A^2=O")}, how large can a Jordan block of ${texInline("A")} be?` : `若 ${texInline("A^2=O")}，${texInline("A")} 的若尔当块最大是几阶？`),
        answer: (en ? `The only eigenvalue is ${texInline("0")}. Since ${texInline(String.raw`J(0,k)^{k-1}\ne O`)} but ${texInline("J(0,k)^k=O")}, we have ${texInline(String.raw`k\le2`)}. Each block has order 1 or 2.` : `特征值只能是 ${texInline("0")}，${texInline(String.raw`J(0,k)^{k-1}\ne O`)} 而 ${texInline("J(0,k)^k=O")}，所以 ${texInline(String.raw`k\le2`)}，每个块是 1 阶或 2 阶。`),
      },
      {
        question: (en ? "When is a Jordan matrix diagonal? How does this relate to the diagonalizability test in §5?" : "若尔当形什么时候是对角矩阵？这和 §5 的可对角化条件是什么关系？"),
        answer: (en ? `Every block must have order 1. For each ${texInline(String.raw`\lambda`)}, the number of blocks (the eigenspace dimension) must equal the algebraic multiplicity of ${texInline(String.raw`\lambda`)}. Equivalently, there are ${texInline("n")} linearly independent eigenvectors.` : `每个块都是 1 阶，即每个 ${texInline(String.raw`\lambda`)} 的块数（特征子空间的维数）等于 ${texInline(String.raw`\lambda`)} 的重数。这正是 ${texInline("n")} 个线性无关的特征向量存在的条件。`),
      },
      {
        question: (en ? `What is the Jordan form of differentiation ${texInline("D")} on ${texInline(String.raw`P[x]_4`)} from §3? Which basis gives this form?` : `§3 的求导 ${texInline("D")} 作用在 ${texInline(String.raw`P[x]_4`)} 上，它的若尔当形是什么？用哪组基？`),
        answer: (en ? `The only eigenvalue of ${texInline("D")} is ${texInline("0")}, and the kernel is one-dimensional, so there is one block ${texInline("J(0,4)")}. In the ordered basis ${texInline(String.raw`\tfrac{x^3}{6},\tfrac{x^2}{2},x,1`)}, ${texInline("D")} sends each vector to the next until ${texInline("D1=0")}.` : `${texInline("D")} 的特征值只有 ${texInline("0")}，核是一维的，所以只有一个块 ${texInline("J(0,4)")}。基取 ${texInline(String.raw`\tfrac{x^3}{6},\tfrac{x^2}{2},x,1`)}：${texInline("D")} 把每个依次送到下一个，最后 ${texInline("D1=0")}。`),
      },
    ],
    summary: [
      (en ? `A Jordan block ${texInline(String.raw`J(\lambda,k)`)} represents one chain: ${texInline(String.raw`\sigma-\lambda E`)} sends each basis vector to the next, and the last vector is an eigenvector.` : `若尔当块 ${texInline(String.raw`J(\lambda,k)`)} 是一条链：${texInline(String.raw`\sigma-\lambda E`)} 把基向量依次推到下一个，链尾是特征向量。`),
      (en ? "Each complex square matrix is similar to a Jordan matrix, unique up to the order of its blocks." : "复数域上每个矩阵都相似于若尔当形，除块的次序外唯一。"),
      (en ? `For the eigenvalue ${texInline(String.raw`\lambda`)}, the number of blocks is ${texInline(String.raw`\dim V_\lambda`)}, and the sum of their sizes is the algebraic multiplicity of ${texInline(String.raw`\lambda`)}. The ranks of ${texInline(String.raw`(A-\lambda E)^k`)} determine the individual sizes.` : `${texInline(String.raw`\lambda`)} 的块数 ${texInline(String.raw`=\dim V_\lambda`)}，各块阶数之和 ${texInline(String.raw`=\lambda`)} 的重数；更细的结构由 ${texInline(String.raw`(A-\lambda E)^k`)} 的秩决定。`),
    ],
  });
})();
