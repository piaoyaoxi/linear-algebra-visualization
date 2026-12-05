(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("invariant-subspaces", {
    number: "§7",
    textbookSection: (en ? "Invariant Subspaces" : "不变子空间"),
    title: (en ? "Invariant Subspaces" : "不变子空间"),
    navTitle: (en ? "Invariant Subspaces" : "不变子空间"),
    question: (en ? `Which subspaces stay inside themselves under ${texInline(String.raw`\sigma`)}?` : `哪些子空间在 ${texInline(String.raw`\sigma`)} 作用下不会离开自己？`),
    goal: (en ? "Recognize invariant subspaces, connect their direct-sum decompositions to block diagonal matrices, and use generalized eigenspaces to decompose the space by eigenvalue." : "理解不变子空间的定义与常见例子，知道不变子空间的直和分解对应准对角矩阵，了解按特征值的根子空间分解。"),
    tags: [(en ? "invariant subspaces" : "不变子空间"), (en ? "block diagonal matrices" : "准对角矩阵"), (en ? "generalized eigenspaces" : "根子空间")],
    intro:
      (en ? `Under ${texInline(String.raw`\sigma`)}, a subspace ${texInline("W")} is invariant if its image lies in ${texInline("W")}; we can then restrict the study of ${texInline(String.raw`\sigma`)} to ${texInline("W")}. The one-dimensional invariant subspaces are precisely the lines spanned by eigenvectors, but a two-dimensional real invariant subspace can have no real eigenvectors.` : `${texInline(String.raw`\sigma`)} 把子空间 ${texInline("W")} 映进 ${texInline("W")} 自身时，${texInline("W")} 称为 ${texInline(String.raw`\sigma`)} 的不变子空间，这时可以只在 ${texInline("W")} 里研究 ${texInline(String.raw`\sigma`)}，矩阵也随之分块。一维的不变子空间就是特征向量所在的直线；二维的不变平面却可以不含任何实特征向量。`),
    concepts: [
      { label: (en ? "Invariant subspace" : "不变子空间"), text: (en ? `${texInline(String.raw`\sigma W\subseteq W`)} means the image of every vector in ${texInline("W")} still lies in ${texInline("W")}.` : `${texInline(String.raw`\sigma W\subseteq W`)}，即 ${texInline("W")} 中每个向量的像仍在 ${texInline("W")} 中。`) },
      { label: (en ? "Block diagonal form" : "准对角"), text: (en ? `If ${texInline("V")} is a direct sum of invariant subspaces, then the matrix of ${texInline(String.raw`\sigma`)} is block diagonal in a basis formed from bases of the summands.` : `${texInline("V")} 分解成不变子空间的直和时，适配基下 ${texInline(String.raw`\sigma`)} 的矩阵是准对角矩阵。`) },
    ],
    textbook: { reference: (en ? "Higher Algebra (Peking University edition), Chapter 7, §7" : "北大版《高等代数》第七章 §7"), items: [(en ? "Definition and examples of invariant subspaces" : "不变子空间的定义与例"), (en ? "Invariant subspaces and matrix simplification" : "不变子空间与矩阵化简"), (en ? "Direct-sum decomposition by eigenvalue" : "按特征值分解为不变子空间的直和")] },
    interactive: { type: "slot", title: (en ? "Does σW stay inside W?" : "σW 有没有离开 W") },
    theory: {
      blocks: [
        {
          title: (en ? "Definition and common examples" : "定义与常见的不变子空间"),
          tex: String.raw`\sigma W\subseteq W\iff \sigma\alpha_1,\dots,\sigma\alpha_s\in W\quad(W=L(\alpha_1,\dots,\alpha_s))`,
          text: (en ? `It is enough to test the images of a spanning set. The zero subspace ${texInline(String.raw`\{0\}`)}, the whole space ${texInline("V")}, the image ${texInline(String.raw`\sigma V`)}, the kernel ${texInline(String.raw`\sigma^{-1}(0)`)}, and each eigenspace ${texInline(String.raw`V_\lambda`)} are all invariant under ${texInline(String.raw`\sigma`)}. A one-dimensional subspace ${texInline(String.raw`L(\xi)`)} is invariant exactly when ${texInline(String.raw`\xi`)} is an eigenvector. If ${texInline(String.raw`\sigma\tau=\tau\sigma`)}, then both the image and the kernel of ${texInline(String.raw`\tau`)} are invariant under ${texInline(String.raw`\sigma`)}.` : `检验时只需看生成元的像。${texInline(String.raw`\{0\}`)}、${texInline("V")}、值域 ${texInline(String.raw`\sigma V`)}、核 ${texInline(String.raw`\sigma^{-1}(0)`)}、每个特征子空间 ${texInline(String.raw`V_\lambda`)} 都是 ${texInline(String.raw`\sigma`)} 的不变子空间。一维子空间 ${texInline(String.raw`L(\xi)`)} 不变，当且仅当 ${texInline(String.raw`\xi`)} 是特征向量。若 ${texInline(String.raw`\sigma\tau=\tau\sigma`)}，则 ${texInline(String.raw`\tau`)} 的值域与核都是 ${texInline(String.raw`\sigma`)} 的不变子空间。`),
        },
        {
          title: (en ? "Invariant subspaces give matrix blocks" : "不变子空间让矩阵分块"),
          tex: String.raw`V=W_1\oplus W_2,\ \ \sigma W_i\subseteq W_i\ \Longrightarrow\ \sigma(\varepsilon_1,\dots,\varepsilon_n)=(\varepsilon_1,\dots,\varepsilon_n)\begin{pmatrix}A_1&0\\0&A_2\end{pmatrix}`,
          text: (en ? `Let ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_k`)} be a basis of ${texInline("W_1")} and ${texInline(String.raw`\varepsilon_{k+1},\dots,\varepsilon_n`)} a basis of ${texInline("W_2")}. Then ${texInline("A_1")} and ${texInline("A_2")} represent the restrictions of ${texInline(String.raw`\sigma`)} to ${texInline("W_1")} and ${texInline("W_2")}, respectively. If only ${texInline("W_1")} is known to be invariant, extending its basis to a basis of ${texInline("V")} gives a block upper triangular matrix, with a potentially nonzero upper-right block. In the experiment, the invariant plane and a complementary invariant line of ${texInline("A")} give one block of order 2 and one of order 1.` : `${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_k`)} 是 ${texInline("W_1")} 的基，${texInline(String.raw`\varepsilon_{k+1},\dots,\varepsilon_n`)} 是 ${texInline("W_2")} 的基，${texInline("A_1")}、${texInline("A_2")} 是 ${texInline(String.raw`\sigma`)} 限制在 ${texInline("W_1")}、${texInline("W_2")} 上的矩阵。只有 ${texInline("W_1")} 不变时，把 ${texInline("W_1")} 的基扩充成 ${texInline("V")} 的基，矩阵是右上角带一块的分块上三角形。实验中 ${texInline("A")} 的不变平面配上不变直线，得到 2 阶块和 1 阶块。`),
        },
        {
          title: (en ? "Decomposition by eigenvalue" : "按特征值分解"),
          tex: String.raw`f(\lambda)=(\lambda-\lambda_1)^{r_1}\cdots(\lambda-\lambda_s)^{r_s}\ \Longrightarrow\ V=V_1\oplus\cdots\oplus V_s,\quad V_i=\{\xi:\ (\sigma-\lambda_iE)^{r_i}\xi=0\}`,
          text: (en ? `Here ${texInline("f")} is the characteristic polynomial of ${texInline(String.raw`\sigma`)}. When it splits over the field as shown, with the eigenvalues distinct, each generalized eigenspace ${texInline("V_i")} is invariant. The matrix of ${texInline(String.raw`\sigma`)} therefore splits into ${texInline("s")} blocks, and the only eigenvalue of the restriction to each block is ${texInline(String.raw`\lambda_i`)}. The generalized eigenspace ${texInline("V_i")} contains the eigenspace ${texInline(String.raw`V_{\lambda_i}`)} and can be strictly larger. Section 8 simplifies the restriction to each ${texInline("V_i")} further.` : `${texInline("f")} 是 ${texInline(String.raw`\sigma`)} 的特征多项式。每个 ${texInline("V_i")} 都是不变子空间，于是 ${texInline(String.raw`\sigma`)} 的矩阵化成 ${texInline("s")} 块，每块只有一个特征值 ${texInline(String.raw`\lambda_i`)}。${texInline("V_i")} 一般比特征子空间 ${texInline(String.raw`V_{\lambda_i}`)} 大，§8 在每个 ${texInline("V_i")} 里继续化简。`),
        },
      ],
      pitfalls: [
        (en ? `Invariance is not pointwise fixation. It only requires ${texInline(String.raw`\sigma W`)} to lie in ${texInline("W")}; vectors can move within ${texInline("W")}.` : `把不变理解成逐点不动。不变只要求 ${texInline(String.raw`\sigma W`)} 落在 ${texInline("W")} 里，${texInline("W")} 中的向量可以在 ${texInline("W")} 内部移动。`),
        (en ? "An invariant subspace need not have an invariant complement. The shear has only one invariant line, so it has no complementary invariant line." : "以为不变子空间一定有不变的补空间。剪切只有一条不变直线，它没有不变的补空间。"),
        (en ? `An invariant subspace need not contain a real eigenvector. The ${texInline("x_1x_2")}-plane in the experiment is invariant, but every line in it is rotated to a different line.` : `以为不变子空间里一定有实特征向量。实验中的 ${texInline("x_1x_2")} 平面不变，平面里每条直线却都被转走。`),
      ],
    },
    example: {
      title: (en ? "Worked Example: Invariant Subspaces of Differentiation" : "例题：求导的全部不变子空间"),
      question: (en ? `Let ${texInline(String.raw`P[x]_4`)} be the space of real polynomials of degree less than 4, including zero, and let ${texInline("D")} be differentiation. What are all the invariant subspaces of ${texInline("D")}?` : `${texInline(String.raw`P[x]_4`)} 是次数小于 4 的实系数多项式（连同 0）组成的空间，${texInline("D")} 是求导。${texInline("D")} 有哪些不变子空间？`),
      choices: [
        { correct: true, text: (en ? `Exactly five: ${texInline(String.raw`\{0\}`)}, ${texInline("P[x]_1")}, ${texInline("P[x]_2")}, ${texInline("P[x]_3")}, and ${texInline("P[x]_4")}.` : `恰有 5 个：${texInline(String.raw`\{0\},\ P[x]_1,\ P[x]_2,\ P[x]_3,\ P[x]_4`)}。`) },
        { text: (en ? `Only ${texInline(String.raw`\{0\}`)} and ${texInline(String.raw`P[x]_4`)}.` : `只有 ${texInline(String.raw`\{0\}`)} 和 ${texInline(String.raw`P[x]_4`)}。`) },
        { text: (en ? `Every line ${texInline(String.raw`L(x^k)`)} is invariant, so there are at least four one-dimensional invariant subspaces.` : `每条直线 ${texInline(String.raw`L(x^k)`)} 都是不变子空间，所以至少有 4 个一维的。`) },
        { text: (en ? `There are infinitely many because ${texInline("P[x]_4")} has infinitely many subspaces.` : `有无穷多个，因为 ${texInline("P[x]_4")} 有无穷多个子空间。`) },
      ],
      steps: [
        (en ? `The space ${texInline(String.raw`P[x]_k`)} (polynomials of degree less than ${texInline("k")}, including zero) is invariant: differentiation lowers the degree of a nonconstant polynomial and sends constants to zero.` : `${texInline(String.raw`P[x]_k`)}（次数小于 ${texInline("k")}）显然不变：求导降低次数。`),
        (en ? `Conversely, suppose ${texInline(String.raw`W\ne\{0\}`)} is invariant. In ${texInline("W")} choose a polynomial ${texInline("f")} of maximal degree ${texInline("k-1")}. The polynomials ${texInline(String.raw`f,Df,\dots,D^{k-1}f`)} all lie in ${texInline("W")}. Their degrees are ${texInline(String.raw`k-1,\dots,1,0`)}, so they are linearly independent and span the polynomials of degree less than k. Thus ${texInline(String.raw`P[x]_k\subseteq W`)}.` : `反过来，设 ${texInline(String.raw`W\ne\{0\}`)} 不变，取 ${texInline("W")} 中次数最高的 ${texInline("f")}，次数为 ${texInline("k-1")}。则 ${texInline(String.raw`f,Df,\dots,D^{k-1}f`)} 都在 ${texInline("W")} 里，次数依次是 ${texInline(String.raw`k-1,\dots,1,0`)}，线性无关，所以 ${texInline(String.raw`P[x]_k\subseteq W`)}。`),
        (en ? `Every polynomial in ${texInline("W")} has degree at most ${texInline("k-1")} or is zero, so ${texInline(String.raw`W\subseteq P[x]_k`)}. Therefore ${texInline(String.raw`W=P[x]_k`)}.` : `${texInline("W")} 中多项式次数都不超过 ${texInline("k-1")}，又有 ${texInline(String.raw`W\subseteq P[x]_k`)}，故 ${texInline(String.raw`W=P[x]_k`)}。`),
        (en ? `The line ${texInline(String.raw`L(x^k)`)} is not invariant for ${texInline(String.raw`k\ge1`)}: ${texInline(String.raw`Dx^k=kx^{k-1}\notin L(x^k)`)}. The only invariant line is ${texInline("L(1)")}, and the only eigenvalue of ${texInline("D")} is ${texInline("0")}.` : `${texInline(String.raw`L(x^k)`)}（${texInline(String.raw`k\ge1`)}）不变不成立：${texInline(String.raw`Dx^k=kx^{k-1}\notin L(x^k)`)}。一维不变子空间只有 ${texInline("L(1)")}，对应 ${texInline("D")} 唯一的特征值 ${texInline("0")}。`),
      ],
    },
    quiz: [
      {
        question: (en ? `What are the real invariant subspaces of the lab matrix ${texInline("A")}, which rotates by 90° about the ${texInline("x_3")}-axis and then stretches along the ${texInline("x_3")}-axis by a factor of 2?` : `实验中的 ${texInline("A")}（绕 ${texInline("x_3")} 轴转 90°，再沿 ${texInline("x_3")} 轴拉伸 2 倍）在实数域上恰有哪几个不变子空间？`),
        answer: (en ? `There are four: ${texInline(String.raw`\{0\}`)}, the ${texInline("x_3")}-axis, the ${texInline("x_1x_2")}-plane, and ${texInline(String.raw`\mathbb R^3`)}. An invariant line is spanned by a real eigenvector; for ${texInline(String.raw`\lambda=2`)} this is the ${texInline("x_3")}-axis. The characteristic polynomial of the restriction to an invariant plane must be a real quadratic factor of ${texInline(String.raw`(\lambda^2+1)(\lambda-2)`)}, hence is ${texInline(String.raw`\lambda^2+1`)}. By Cayley–Hamilton the plane lies in ${texInline(String.raw`\ker(A^2+E)`)}, which is precisely the ${texInline("x_1x_2")}-plane.` : `4 个：${texInline(String.raw`\{0\}`)}、${texInline("x_3")} 轴、${texInline("x_1x_2")} 平面、${texInline(String.raw`\mathbb R^3`)}。一维不变子空间是实特征向量的直线，只有 ${texInline(String.raw`\lambda=2`)} 的 ${texInline("x_3")} 轴；二维不变子空间上的限制，其特征多项式是 ${texInline(String.raw`(\lambda^2+1)(\lambda-2)`)} 的二次实因式，只能是 ${texInline(String.raw`\lambda^2+1`)}，对应 ${texInline(String.raw`\ker(A^2+E)`)}，即 ${texInline("x_1x_2")} 平面。`),
      },
      {
        question: (en ? `If ${texInline(String.raw`\sigma\tau=\tau\sigma`)}, why is the kernel of ${texInline(String.raw`\tau`)}, namely ${texInline(String.raw`\tau^{-1}(0)`)}, invariant under ${texInline(String.raw`\sigma`)}?` : `若 ${texInline(String.raw`\sigma\tau=\tau\sigma`)}，为什么 ${texInline(String.raw`\tau`)} 的核 ${texInline(String.raw`\tau^{-1}(0)`)} 是 ${texInline(String.raw`\sigma`)} 的不变子空间？`),
        answer: (en ? `If ${texInline(String.raw`\xi\in\tau^{-1}(0)`)}, then ${texInline(String.raw`\tau(\sigma\xi)=\sigma(\tau\xi)=\sigma0=0`)}, so ${texInline(String.raw`\sigma\xi`)} is still in ${texInline(String.raw`\tau^{-1}(0)`)}.` : `${texInline(String.raw`\xi\in\tau^{-1}(0)`)} 时 ${texInline(String.raw`\tau(\sigma\xi)=\sigma(\tau\xi)=\sigma0=0`)}，所以 ${texInline(String.raw`\sigma\xi`)} 仍在 ${texInline(String.raw`\tau^{-1}(0)`)} 里。`),
      },
      {
        question: (en ? `If ${texInline("W_1")} and ${texInline("W_2")} are invariant under ${texInline(String.raw`\sigma`)}, are ${texInline(String.raw`W_1\cap W_2`)} and ${texInline("W_1+W_2")} invariant too?` : `${texInline("W_1")}、${texInline("W_2")} 都是 ${texInline(String.raw`\sigma`)} 的不变子空间，${texInline(String.raw`W_1\cap W_2`)} 和 ${texInline("W_1+W_2")} 还是吗？`),
        answer: (en ? `Yes. For ${texInline(String.raw`\alpha\in W_1\cap W_2`)}, the vector ${texInline(String.raw`\sigma\alpha`)} lies in both ${texInline("W_1")} and ${texInline("W_2")}. For a sum with one vector from each subspace, ${texInline(String.raw`\sigma(\alpha_1+\alpha_2)=\sigma\alpha_1+\sigma\alpha_2\in W_1+W_2`)}.` : `都是。${texInline(String.raw`\alpha\in W_1\cap W_2`)} 时 ${texInline(String.raw`\sigma\alpha`)} 同时在 ${texInline("W_1")}、${texInline("W_2")} 中；${texInline(String.raw`\sigma(\alpha_1+\alpha_2)=\sigma\alpha_1+\sigma\alpha_2\in W_1+W_2`)}。`),
      },
      {
        question: (en ? `Can the shear ${texInline(String.raw`\begin{pmatrix}1&1\\0&1\end{pmatrix}`)} be put into block diagonal form with two blocks of order 1?` : `剪切 ${texInline(String.raw`\begin{pmatrix}1&1\\0&1\end{pmatrix}`)} 的矩阵能化成准对角（两个 1 阶块）吗？`),
        answer: (en ? `No. Two blocks of order 1 give a direct sum of two invariant lines, but the shear has just one invariant line, the ${texInline("x_1")}-axis. A basis adapted to that line gives an upper triangular matrix.` : `不能。两个 1 阶块意味着两条不变直线组成直和，而剪切只有 ${texInline("x_1")} 轴一条不变直线；适配基下最多化成上三角形。`),
      },
    ],
    summary: [
      (en ? `If ${texInline(String.raw`\sigma W\subseteq W`)}, then ${texInline("W")} is invariant. Check the images of a spanning set.` : `${texInline(String.raw`\sigma W\subseteq W`)} 时 ${texInline("W")} 是不变子空间；只需检查生成元的像。`),
      (en ? `A direct-sum decomposition of ${texInline("V")} into invariant subspaces gives a block diagonal matrix for ${texInline(String.raw`\sigma`)}. The invariant lines are exactly the lines spanned by eigenvectors.` : `${texInline("V")} 分解成不变子空间的直和，就把 ${texInline(String.raw`\sigma`)} 的矩阵化成准对角形；一维不变子空间就是特征直线。`),
      (en ? `When the characteristic polynomial splits, ${texInline("V")} decomposes as a direct sum of generalized eigenspaces, each with just one eigenvalue. Section 8 simplifies the operator on each summand.` : `按特征值把 ${texInline("V")} 分成根子空间的直和，每块只剩一个特征值，§8 再在每块里化简。`),
    ],
  });
})();
