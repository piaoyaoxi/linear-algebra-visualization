(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("image-and-kernel", {
    number: "§6",
    textbookSection: en ? "Image and Kernel of a Linear Transformation" : "线性变换的值域与核",
    title: en ? "Image and Kernel of a Linear Transformation" : "线性变换的值域与核",
    navTitle: en ? "Image and Kernel" : "值域与核",
    question: en ? "Which directions collapse, and which outputs can the transformation reach?" : "线性变换丢掉了哪些方向，又保留了哪些方向？",
    goal: en ? `Find the image ${texInline(String.raw`\sigma V`)} and kernel ${texInline(String.raw`\sigma^{-1}(0)`)}. Use the rank–nullity formula ${texInline(String.raw`\dim\sigma V+\dim\sigma^{-1}(0)=n`)} and distinguish it from a direct sum.` : `会求线性变换的值域 ${texInline(String.raw`\sigma V`)} 与核 ${texInline(String.raw`\sigma^{-1}(0)`)}，理解维数公式 ${texInline(String.raw`\dim\sigma V+\dim\sigma^{-1}(0)=n`)}，知道值域与核不一定互补。`,
    tags: en ? ["image", "kernel", "rank", "nullity"] : ["值域", "核", "秩", "维数公式"],
    intro:
      en ? `The kernel ${texInline(String.raw`\sigma^{-1}(0)`)} consists of the vectors sent to zero. The image ${texInline(String.raw`\sigma V`)} consists of all outputs. On an ${texInline(String.raw`n`)}-dimensional space, their dimensions add to ${texInline(String.raw`n`)}: the more dimensions collapse to zero, the fewer dimensions the output can occupy. In the lab, move in a kernel direction and see why the image point stays put.` : `${texInline(String.raw`\sigma`)} 把一部分向量压成零，它们组成核 ${texInline(String.raw`\sigma^{-1}(0)`)}；全体像组成值域 ${texInline(String.raw`\sigma V`)}。核越大，值域越小，两者的维数之和恰好是 ${texInline("n")}。下面沿核拖动一个点，看它的像为什么一动不动。`,
    concepts: [
      { label: en ? "Image" : "值域", text: en ? `${texInline(String.raw`\sigma V=\{\sigma\alpha:\ \alpha\in V\}`)}. Its dimension is the rank of ${texInline(String.raw`\sigma`)}.` : `${texInline(String.raw`\sigma V=\{\sigma\alpha:\ \alpha\in V\}`)}，维数称为 ${texInline(String.raw`\sigma`)} 的秩。` },
      { label: en ? "Kernel" : "核", text: en ? `${texInline(String.raw`\sigma^{-1}(0)=\{\alpha\in V:\ \sigma\alpha=0\}`)}. Its dimension is the nullity of ${texInline(String.raw`\sigma`)}.` : `${texInline(String.raw`\sigma^{-1}(0)=\{\alpha\in V:\ \sigma\alpha=0\}`)}，维数称为 ${texInline(String.raw`\sigma`)} 的零度。` },
    ],
    textbook: en ? { reference: "Advanced Algebra (Peking University edition), Chapter 7, §6", items: ["Image and kernel", "Rank and nullity", "The rank–nullity theorem"] } : { reference: "北大版《高等代数》第七章 §6", items: ["值域与核", "秩与零度", "维数公式"] },
    interactive: { type: "slot", title: en ? "Move along the kernel and watch the image" : "沿核滑动，像不动" },
    theory: {
      blocks: [
        {
          title: en ? "The images of the basis vectors span the image" : "值域由基的像张成，维数等于矩阵的秩",
          tex: String.raw`\sigma V=L(\sigma\varepsilon_1,\dots,\sigma\varepsilon_n),\qquad \dim\sigma V=\operatorname{rank}A`,
          text: en ? `Let ${texInline(String.raw`A`)} be the matrix of ${texInline(String.raw`\sigma`)} in the basis ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)}. Column ${texInline(String.raw`j`)} of ${texInline(String.raw`A`)} is the coordinate column of ${texInline(String.raw`\sigma\varepsilon_j`)}, so the image corresponds to the column space of ${texInline(String.raw`A`)}. The kernel corresponds to the solution space of ${texInline(String.raw`Ax=0`)}. A basis of that solution space gives a basis of the kernel in these coordinates.` : `${texInline("A")} 是 ${texInline(String.raw`\sigma`)} 在基 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)} 下的矩阵。${texInline(String.raw`\sigma\varepsilon_j`)} 的坐标是 ${texInline("A")} 的第 ${texInline("j")} 列，所以值域对应 ${texInline("A")} 的列空间；核对应齐次方程组 ${texInline("Ax=0")} 的解空间，它的一个基础解系给出核的一组基。`,
        },
        {
          title: en ? "The rank–nullity theorem" : "维数公式",
          tex: String.raw`\dim\sigma V+\dim\sigma^{-1}(0)=n`,
          text: en ? `Extend a basis ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_k`)} of the kernel to a basis ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)} of ${texInline(String.raw`V`)}. Then ${texInline(String.raw`\sigma\varepsilon_{k+1},\dots,\sigma\varepsilon_n`)} form a basis of the image. For a transformation from a finite-dimensional space to itself, injectivity, surjectivity, and invertibility are equivalent. In the lab, ${texInline(String.raw`\sigma x'=\sigma x`)} whenever ${texInline(String.raw`x'-x`)} belongs to the kernel. The complete preimage of ${texInline(String.raw`\sigma x`)} is ${texInline(String.raw`x+\sigma^{-1}(0)`)}.` : `取核的一组基 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_k`)}，扩充成 ${texInline("V")} 的基 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)}，则 ${texInline(String.raw`\sigma\varepsilon_{k+1},\dots,\sigma\varepsilon_n`)} 是值域的一组基。推论：有限维空间上，${texInline(String.raw`\sigma`)} 是单射 ${texInline(String.raw`\iff`)} ${texInline(String.raw`\sigma`)} 是满射 ${texInline(String.raw`\iff`)} ${texInline(String.raw`\sigma`)} 可逆。实验中沿核移动 ${texInline("x'")}，${texInline(String.raw`\sigma x'`)} 不变，因为 ${texInline("x'-x")} 在核里；${texInline(String.raw`\sigma x`)} 的全部原像恰好组成 ${texInline(String.raw`x+\sigma^{-1}(0)`)}。`,
        },
        {
          title: en ? "Do the image and kernel form a direct sum?" : "维数互补，子空间未必互补",
          tex: String.raw`\sigma^2=\sigma\ \Longrightarrow\ V=\sigma V\oplus\sigma^{-1}(0)`,
          text: en ? `The dimensions add to ${texInline(String.raw`n`)} even when ${texInline(String.raw`\sigma V`)} and ${texInline(String.raw`\sigma^{-1}(0)`)} have a nonzero intersection. For differentiation ${texInline(String.raw`D`)} on ${texInline(String.raw`P[x]_3`)}, the kernel of constant polynomials lies inside the image: every constant is the derivative of a scalar multiple of ${texInline(String.raw`x`)}. If ${texInline(String.raw`\sigma^2=\sigma`)}, then ${texInline(String.raw`\alpha=\sigma\alpha+(\alpha-\sigma\alpha)`)} gives a direct sum. The first preset is an example.` : `维数公式只保证维数加起来是 ${texInline("n")}，${texInline(String.raw`\sigma V`)} 与 ${texInline(String.raw`\sigma^{-1}(0)`)} 却可以相交。求导 ${texInline("D")} 作用在 ${texInline("P[x]_3")} 上，常数既在核里，又是 ${texInline("x")} 的导数，于是核含在值域里。${texInline(String.raw`\sigma^2=\sigma`)} 时 ${texInline(String.raw`\alpha=\sigma\alpha+(\alpha-\sigma\alpha)`)} 给出直和分解，实验的第一种模式就是这种情形。`,
        },
      ],
      pitfalls: [
        en ? `Assuming ${texInline(String.raw`V=\sigma V\oplus\sigma^{-1}(0)`)} in every case. A direct sum here requires a zero intersection. Differentiation on ${texInline(String.raw`P[x]_3`)} fails this test.` : `以为 ${texInline(String.raw`V=\sigma V\oplus\sigma^{-1}(0)`)} 总成立。它要求两者只交于零向量，${texInline("D")} 在 ${texInline("P[x]_3")} 上就不满足。`,
        en ? `Reading ${texInline(String.raw`\sigma^{-1}(0)`)} as applying an inverse transformation to ${texInline(String.raw`0`)}. Here it denotes the preimage of ${texInline(String.raw`0`)}; ${texInline(String.raw`\sigma`)} need not be invertible.` : `把核 ${texInline(String.raw`\sigma^{-1}(0)`)} 读成逆变换作用在 ${texInline("0")} 上。${texInline(String.raw`\sigma^{-1}(0)`)} 是被送到 ${texInline("0")} 的向量的集合，${texInline(String.raw`\sigma`)} 不必可逆。`,
        en ? `Taking columns of the row-echelon matrix as a basis of the image. Locate the pivots there, then take the corresponding columns of the original matrix ${texInline(String.raw`A`)}.` : `用阶梯形里的列作为值域的基。应该取 ${texInline("A")} 中主元所在的原来的列，它们是 ${texInline(String.raw`\sigma\varepsilon_j`)} 的坐标。`,
      ],
    },
    example: {
      title: en ? "Example: Image and kernel on a matrix space" : "例题：矩阵空间上的值域与核",
      question: en ? `Let ${texInline(String.raw`\sigma(X)=X-X^T`)} on ${texInline(String.raw`M_2(\mathbb R)`)}. Find the kernel and image and give their dimensions.` : `在 ${texInline(String.raw`M_2(\mathbb R)`)} 上令 ${texInline(String.raw`\sigma(X)=X-X^{T}`)}。求 ${texInline(String.raw`\sigma`)} 的核与值域，它们的维数各是多少？`,
      choices: [
        { correct: true, text: en ? "The kernel is the 3-dimensional space of symmetric matrices. The image is the 1-dimensional space of skew-symmetric matrices." : "核是全体对称矩阵（3 维），值域是全体反对称矩阵（1 维）。" },
        { text: en ? "The kernel is the 1-dimensional space of skew-symmetric matrices. The image is the 3-dimensional space of symmetric matrices." : "核是全体反对称矩阵（1 维），值域是全体对称矩阵（3 维）。" },
        { text: en ? `The kernel contains only the zero matrix, so ${texInline(String.raw`\sigma`)} is invertible.` : `核只有零矩阵，${texInline(String.raw`\sigma`)} 可逆。` },
        { text: en ? `The kernel is the 3-dimensional space of symmetric matrices. The image is the whole 4-dimensional space ${texInline(String.raw`M_2(\mathbb R)`)}.` : `核是全体对称矩阵（3 维），值域是整个 ${texInline("M_2")}（4 维）。` },
      ],
      steps: [
        en ? `Since ${texInline(String.raw`\sigma(X)=0\iff X=X^T`)}, the kernel consists of the matrices ${texInline(String.raw`\begin{pmatrix}a&b\\b&c\end{pmatrix}`)} and has dimension 3.` : `${texInline(String.raw`\sigma(X)=0\iff X=X^{T}`)}，所以核是对称矩阵 ${texInline(String.raw`\begin{pmatrix}a&b\\b&c\end{pmatrix}`)} 组成的子空间，维数 3。`,
        en ? `The identity ${texInline(String.raw`(X-X^T)^T=-(X-X^T)`)} shows that every output is skew-symmetric. Conversely, every skew-symmetric 2 × 2 matrix has the form ${texInline(String.raw`\begin{pmatrix}0&t\\-t&0\end{pmatrix}`)}, which is the image of ${texInline(String.raw`\begin{pmatrix}0&t\\0&0\end{pmatrix}`)}. Thus the image is the 1-dimensional space of skew-symmetric matrices.` : `${texInline(String.raw`(X-X^{T})^{T}=-(X-X^{T})`)}，所以值域含在反对称矩阵里；反对称矩阵都是 ${texInline(String.raw`\begin{pmatrix}0&t\\-t&0\end{pmatrix}`)}，而它等于 ${texInline(String.raw`\sigma\begin{pmatrix}0&t\\0&0\end{pmatrix}`)}，所以值域恰是反对称矩阵，维数 1。`,
        en ? `Check: ${texInline(String.raw`3+1=4=\dim M_2(\mathbb R)`)}.` : `核对：${texInline(String.raw`3+1=4=\dim M_2(\mathbb R)`)}。`,
        en ? `The kernel and image intersect only in the zero matrix, so ${texInline(String.raw`M_2(\mathbb R)=\sigma V\oplus\sigma^{-1}(0)`)}. Compare this with differentiation ${texInline(String.raw`D`)} on ${texInline(String.raw`P[x]_3`)}: rank–nullity holds in both examples, but only here do the image and kernel form a direct sum.` : `对称矩阵与反对称矩阵只有零矩阵是公共的，所以这里 ${texInline(String.raw`M_2(\mathbb R)=\sigma V\oplus\sigma^{-1}(0)`)}。和 ${texInline("D")} 在 ${texInline("P[x]_3")} 上的情形对照：维数公式两边都成立，直和只在这里成立。`,
      ],
    },
    quiz: [
      {
        question: en ? `What relation between the image and the kernel is equivalent to ${texInline(String.raw`\sigma^2=0`)}? Check it for the matrix ${texInline(String.raw`\begin{pmatrix}0&1\\0&0\end{pmatrix}`)}.` : `${texInline(String.raw`\sigma^2=0`)}（${texInline(String.raw`\sigma`)} 作用两次得零变换）等价于值域与核之间的什么关系？用 ${texInline(String.raw`\begin{pmatrix}0&1\\0&0\end{pmatrix}`)} 检验。`,
        answer: en ? `The identity ${texInline(String.raw`\sigma^2=0`)} means ${texInline(String.raw`\sigma(\sigma\alpha)=0`)} for every ${texInline(String.raw`\alpha`)}, or equivalently ${texInline(String.raw`\sigma V\subseteq\sigma^{-1}(0)`)}. This matrix sends ${texInline(String.raw`(a,b)^T`)} to ${texInline(String.raw`(b,0)^T`)}. Both the image and kernel are the ${texInline(String.raw`x_1`)} axis, and their dimensions add to ${texInline(String.raw`1+1=2`)}.` : `${texInline(String.raw`\sigma^2=0\iff\sigma(\sigma\alpha)=0`)} 对一切 ${texInline(String.raw`\alpha`)} ${texInline(String.raw`\iff\sigma V\subseteq\sigma^{-1}(0)`)}。这个矩阵把 ${texInline("(a,b)^T")} 送到 ${texInline("(b,0)^T")}：核是 ${texInline("x_1")} 轴，值域也是 ${texInline("x_1")} 轴，两者重合，维数 ${texInline("1+1=2")}。`,
      },
      {
        question: en ? `For a linear transformation ${texInline(String.raw`\sigma`)} on a finite-dimensional space ${texInline(String.raw`V`)}, how are injectivity and surjectivity related? What happens for differentiation ${texInline(String.raw`D`)} on ${texInline(String.raw`P[x]`)}?` : `有限维空间 ${texInline("V")} 上，${texInline(String.raw`\sigma`)} 是单射和 ${texInline(String.raw`\sigma`)} 是满射有什么关系？在 ${texInline("P[x]")} 上求导 ${texInline("D")} 是什么情形？`,
        answer: en ? `In finite dimension, injectivity means nullity zero. By rank–nullity that holds exactly when the rank is ${texInline(String.raw`n`)}, which is equivalent to surjectivity. On the infinite-dimensional space ${texInline(String.raw`P[x]`)}, ${texInline(String.raw`D`)} is surjective because each polynomial has an antiderivative. It is not injective because all constants map to ${texInline(String.raw`0`)}.` : `有限维时二者等价：单射 ${texInline(String.raw`\iff`)} 核为 ${texInline("0")} ${texInline(String.raw`\iff`)} 值域维数为 ${texInline("n")} ${texInline(String.raw`\iff`)} 满射。${texInline("P[x]")} 是无限维的，${texInline("D")} 是满射（每个多项式都有原函数），却不是单射（常数被送到 ${texInline("0")}）。`,
      },
      {
        question: en ? `In the first preset, ${texInline(String.raw`\sigma^2=\sigma`)}. Why does this imply ${texInline(String.raw`\mathbb R^3=\sigma V\oplus\sigma^{-1}(0)`)}?` : `实验第一种模式中 ${texInline(String.raw`\sigma^2=\sigma`)}。为什么这时 ${texInline(String.raw`\mathbb R^3=\sigma V\oplus\sigma^{-1}(0)`)}？`,
        answer: en ? `For any ${texInline(String.raw`\alpha`)}, write ${texInline(String.raw`\alpha=\sigma\alpha+(\alpha-\sigma\alpha)`)}. The first term is in the image and the second is in the kernel because ${texInline(String.raw`\sigma(\alpha-\sigma\alpha)=\sigma\alpha-\sigma^2\alpha=0`)}. If ${texInline(String.raw`\beta=\sigma\gamma`)} also lies in the kernel, then ${texInline(String.raw`\beta=\sigma^2\gamma=\sigma\beta=0`)}. Thus the sum is direct.` : `任一 ${texInline(String.raw`\alpha=\sigma\alpha+(\alpha-\sigma\alpha)`)}，且 ${texInline(String.raw`\sigma(\alpha-\sigma\alpha)=\sigma\alpha-\sigma^2\alpha=0`)}，所以和是全空间；若 ${texInline(String.raw`\beta=\sigma\gamma`)} 又在核里，则 ${texInline(String.raw`\beta=\sigma\gamma=\sigma^2\gamma=\sigma\beta=0`)}，交为零。`,
      },
      {
        question: en ? `The matrix ${texInline(String.raw`A`)} of ${texInline(String.raw`\sigma`)} in some basis is ${texInline(String.raw`3\times3`)} with ${texInline(String.raw`\operatorname{rank}A=2`)}. What is the dimension of its kernel? Can ${texInline(String.raw`\sigma`)} be surjective?` : `${texInline(String.raw`\sigma`)} 在某组基下的矩阵是 3 阶矩阵 ${texInline("A")}，${texInline(String.raw`\operatorname{rank}A=2`)}。${texInline(String.raw`\sigma`)} 的核是几维的？${texInline(String.raw`\sigma`)} 可能是满射吗？`,
        answer: en ? `The kernel has dimension ${texInline(String.raw`3-2=1`)}. The image is only two-dimensional, so ${texInline(String.raw`\sigma`)} is not surjective.` : `核是 ${texInline("3-2=1")} 维的；值域只有 2 维，不是满射。`,
      },
    ],
    summary: [
      en ? `The image ${texInline(String.raw`\sigma V=L(\sigma\varepsilon_1,\dots,\sigma\varepsilon_n)`)} has dimension ${texInline(String.raw`\operatorname{rank}A`)}. The kernel corresponds to the solution space of ${texInline(String.raw`Ax=0`)}.` : `值域 ${texInline(String.raw`\sigma V=L(\sigma\varepsilon_1,\dots,\sigma\varepsilon_n)`)}，维数等于 ${texInline(String.raw`\operatorname{rank}A`)}；核对应 ${texInline("Ax=0")} 的解空间。`,
      en ? `${texInline(String.raw`\dim\sigma V+\dim\sigma^{-1}(0)=n`)}. In finite dimension, a linear transformation from a space to itself is injective exactly when it is surjective, and hence invertible.` : `${texInline(String.raw`\dim\sigma V+\dim\sigma^{-1}(0)=n`)}；有限维时单射、满射、可逆三者等价。`,
      en ? `The image and kernel can intersect even when their dimensions add to ${texInline(String.raw`n`)}. They give a direct sum precisely when their intersection is zero, as it is when ${texInline(String.raw`\sigma^2=\sigma`)}.` : `维数互补不等于子空间互补：${texInline(String.raw`\sigma V`)} 与 ${texInline(String.raw`\sigma^{-1}(0)`)} 可以相交；只有两者只交于零向量时才是直和（例如 ${texInline(String.raw`\sigma^2=\sigma`)} 时）。`,
    ],
  });
})();
