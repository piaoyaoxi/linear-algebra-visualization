(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("diagonal-matrices", {
    number: "§5",
    textbookSection: en ? "Diagonal Matrices" : "对角矩阵",
    title: en ? "Diagonal Matrices" : "对角矩阵",
    navTitle: en ? "Diagonal Matrices" : "对角矩阵",
    question: en ? `Why does an eigenbasis make ${texInline(String.raw`A^k`)} easy to compute?` : `有了特征向量组成的基，${texInline("A^k")} 为什么变得好算？`,
    goal: en ? `Decide when ${texInline(String.raw`\sigma`)} is diagonalizable. Use ${texInline(String.raw`X^{-1}AX=\operatorname{diag}(\lambda_1,\dots,\lambda_n)`)} to compute ${texInline(String.raw`A^k`)} and explain the long-term behavior of ${texInline(String.raw`x_{k+1}=Ax_k`)}.` : `掌握 ${texInline(String.raw`\sigma`)} 可对角化的条件，会写 ${texInline(String.raw`X^{-1}AX=\operatorname{diag}(\lambda_1,\dots,\lambda_n)`)} 并用它计算 ${texInline("A^k")}；看懂迭代 ${texInline("x_{k+1}=Ax_k")} 的长期走向。`,
    tags: en ? ["diagonalizability", "eigenbasis", "matrix powers"] : ["可对角化", "特征向量基", "矩阵的幂"],
    intro:
      en ? `In an eigenbasis, ${texInline(String.raw`\sigma`)} scales each coordinate independently. Apply it ${texInline(String.raw`k`)} times and the factor for coordinate ${texInline(String.raw`i`)} is ${texInline(String.raw`\lambda_i^k`)}. Decompose the initial vector into eigenvector components to see which shrink and which grow. Apply ${texInline(String.raw`A`)} repeatedly in the lab and follow the point.` : `在特征向量组成的基下，${texInline(String.raw`\sigma`)} 只把每个坐标各乘一个数，作用 ${texInline("k")} 次就是各乘 ${texInline(String.raw`\lambda_i^k`)}。把初始向量拆成特征向量的组合，每一份按自己的 ${texInline(String.raw`\lambda`)} 独立增长或衰减。下面反复作用 ${texInline("A")}，看点最终跑向哪里。`,
    concepts: [
      { label: en ? "Diagonalizability" : "可对角化", text: en ? `A linear transformation on an ${texInline(String.raw`n`)}-dimensional space has a diagonal matrix in some basis if and only if it has ${texInline(String.raw`n`)} linearly independent eigenvectors.` : `${texInline(String.raw`\sigma`)} 在某组基下的矩阵是对角矩阵，当且仅当 ${texInline(String.raw`\sigma`)} 有 ${texInline("n")} 个线性无关的特征向量。` },
      { label: en ? "Powers" : "幂", text: `${texInline(String.raw`A^k=X\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k)X^{-1}`)}` },
    ],
    textbook: en ? { reference: "Advanced Algebra (Peking University edition), Chapter 7, §5", items: ["Criterion for diagonalizability", "Independence of eigenvectors for distinct eigenvalues", "Diagonalization of a matrix"] } : { reference: "北大版《高等代数》第七章 §5", items: ["线性变换可对角化的条件", "属于不同特征值的特征向量线性无关", "矩阵的对角化"] },
    interactive: { type: "slot", title: en ? "What happens when you apply A repeatedly?" : "反复作用 A，点跑向哪里" },
    theory: {
      blocks: [
        {
          title: en ? "The diagonalizability criterion" : "可对角化的判别",
          tex: en ? String.raw`X^{-1}AX=\operatorname{diag}(\lambda_1,\dots,\lambda_n)\iff AX_i=\lambda_iX_i\ (i=1,\dots,n),\ X_1,\dots,X_n\text{ linearly independent}` : String.raw`X^{-1}AX=\operatorname{diag}(\lambda_1,\dots,\lambda_n)\iff AX_i=\lambda_iX_i\ (i=1,\dots,n),\ X_1,\dots,X_n\ \text{线性无关}`,
          text: en ? `Column ${texInline(String.raw`i`)} of ${texInline(String.raw`X`)} is the eigenvector ${texInline(String.raw`X_i`)} for ${texInline(String.raw`\lambda_i`)}. The column order must match the diagonal order. Eigenvectors belonging to distinct eigenvalues are linearly independent, so ${texInline(String.raw`n`)} distinct eigenvalues in the scalar field guarantee diagonalizability. In general, the dimensions of the eigenspaces must add to ${texInline(String.raw`n`)}.` : `${texInline("X_i")} 是 ${texInline("X")} 的第 ${texInline("i")} 列，它是属于 ${texInline(String.raw`\lambda_i`)} 的特征向量，列的顺序与对角元一一对应。属于不同特征值的特征向量线性无关，所以 ${texInline("n")} 个互不相同的特征值保证可对角化；有重根时，要看各特征子空间的维数之和是否等于 ${texInline("n")}。`,
        },
        {
          title: en ? "Powers and iteration" : "幂与迭代",
          tex: String.raw`x_0=c_1X_1+\cdots+c_nX_n\ \Longrightarrow\ A^kx_0=c_1\lambda_1^kX_1+\cdots+c_n\lambda_n^kX_n`,
          text: en ? `A component with ${texInline(String.raw`|\lambda|<1`)} decays, one with ${texInline(String.raw`|\lambda|>1`)} grows in magnitude, and one with ${texInline(String.raw`\lambda=1`)} remains unchanged. If one nonzero component has strictly greater ${texInline(String.raw`|\lambda|`)} than all other nonzero components, it dominates after many steps and the direction approaches its eigenline. If the largest magnitudes are tied, consider those components together.` : `${texInline(String.raw`|\lambda|<1`)} 的分量衰减，${texInline(String.raw`|\lambda|>1`)} 的分量增长，${texInline(String.raw`\lambda=1`)} 的分量保持不变。${texInline("k")} 很大时，${texInline(String.raw`|\lambda|`)} 最大且系数不为 0 的特征分量若只有一份，它就占主导，方向趋近对应的特征直线；有并列时要一起考虑。`,
        },
        {
          title: en ? "When there are too few independent eigenvectors" : "特征向量不够时",
          text: en ? `For ${texInline(String.raw`A=\begin{pmatrix}1&1\\0&1\end{pmatrix}`)}, the eigenvalue ${texInline(String.raw`1`)} is a double root, but ${texInline(String.raw`V_1`)} is one-dimensional, so ${texInline(String.raw`A`)} is not diagonalizable. Each iteration ${texInline(String.raw`(x_1,x_2)\mapsto(x_1+x_2,x_2)`)} adds the same amount ${texInline(String.raw`x_2`)} to the first coordinate. This constant drift cannot be described by scaling two independent eigenvector components. In §8, Jordan form accounts for this behavior.` : `${texInline(String.raw`A=\begin{pmatrix}1&1\\0&1\end{pmatrix}`)} 的特征值 ${texInline("1")} 是二重根，${texInline("V_1")} 只有一维，不能对角化。它的迭代 ${texInline(String.raw`(x_1,x_2)\mapsto(x_1+x_2,x_2)`)} 每步平移 ${texInline("x_2")}，是等差的漂移，拆不成按几何级数伸缩的分量。§8 用若尔当形描述这种情形。`,
        },
      ],
      pitfalls: [
        en ? `Mismatching columns and diagonal entries. If you swap two columns of ${texInline(String.raw`X`)}, swap their eigenvalues on the diagonal as well.` : `${texInline("X")} 的列顺序与对角元顺序对不上。交换 ${texInline("X")} 的两列，对角矩阵里的两个特征值也要交换。`,
        en ? `Assuming a repeated eigenvalue prevents diagonalization. The identity matrix ${texInline(String.raw`E`)} has just one distinct eigenvalue, and it is already diagonal.` : `以为有重特征值就不能对角化。单位矩阵 ${texInline("E")} 的特征值全相同，它本身就是对角矩阵。`,
        en ? "Requiring the eigenvectors to be perpendicular. To form a basis, the eigenvectors need only be linearly independent." : "以为特征向量必须互相垂直。一般矩阵的特征向量只需线性无关。",
      ],
    },
    example: {
      title: en ? "Example: Compute Aⁿ by diagonalizing" : "例题：用对角化求 Aⁿ",
      question: en ? `Find ${texInline(String.raw`A^n`)} for ${texInline(String.raw`A=\begin{pmatrix}4&1\\2&3\end{pmatrix}`)}.` : `${texInline(String.raw`A=\begin{pmatrix}4&1\\2&3\end{pmatrix}`)}，求 ${texInline("A^n")}。`,
      choices: [
        { correct: true, text: texInline(en ? String.raw`\tfrac13\begin{pmatrix}2\cdot5^n+2^n&5^n-2^n\\2(5^n-2^n)&5^n+2\cdot2^n\end{pmatrix}` : String.raw`A^n=\tfrac13\begin{pmatrix}2\cdot5^n+2^n&5^n-2^n\\2\cdot5^n-2\cdot2^n&5^n+2\cdot2^n\end{pmatrix}`) },
        { text: texInline(String.raw`${en ? "" : "A^n="}\begin{pmatrix}4^n&1\\2&3^n\end{pmatrix}`) },
        { text: texInline(String.raw`${en ? "" : "A^n="}\begin{pmatrix}5^n&0\\0&2^n\end{pmatrix}`) },
        { text: texInline(en ? String.raw`\tfrac13\begin{pmatrix}2\cdot2^n+5^n&2^n-5^n\\2(2^n-5^n)&2^n+2\cdot5^n\end{pmatrix}` : String.raw`A^n=\tfrac13\begin{pmatrix}2\cdot2^n+5^n&2^n-5^n\\2\cdot2^n-2\cdot5^n&2^n+2\cdot5^n\end{pmatrix}`) },
      ],
      steps: [
        en ? `Factor the characteristic polynomial: ${texInline(String.raw`|\lambda E-A|=(\lambda-4)(\lambda-3)-2=(\lambda-5)(\lambda-2)`)}.` : `${texInline(String.raw`|\lambda E-A|=(\lambda-4)(\lambda-3)-2=(\lambda-5)(\lambda-2)`)}。`,
        en ? `For ${texInline(String.raw`\lambda=5`)}, solve ${texInline(String.raw`x_1=x_2`)} and choose ${texInline(String.raw`X_1=(1,1)^T`)}. For ${texInline(String.raw`\lambda=2`)}, solve ${texInline(String.raw`2x_1+x_2=0`)} and choose ${texInline(String.raw`X_2=(1,-2)^T`)}.` : `${texInline(String.raw`\lambda=5`)}：${texInline("x_1=x_2")}，取 ${texInline(String.raw`X_1=(1,1)^T`)}；${texInline(String.raw`\lambda=2`)}：${texInline("2x_1+x_2=0")}，取 ${texInline(String.raw`X_2=(1,-2)^T`)}。`,
        en ? `Use ${texInline(String.raw`X=\begin{pmatrix}1&1\\1&-2\end{pmatrix}`)} and ${texInline(String.raw`X^{-1}=\tfrac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}`)}. Multiplying out ${texInline(String.raw`A^n=X\operatorname{diag}(5^n,2^n)X^{-1}`)} gives the choice with top-left entry ${texInline(String.raw`\tfrac13(2\cdot5^n+2^n)`)}.` : `${texInline(String.raw`X=\begin{pmatrix}1&1\\1&-2\end{pmatrix}`)}，${texInline(String.raw`X^{-1}=\tfrac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}`)}，${texInline(String.raw`A^n=X\operatorname{diag}(5^n,2^n)X^{-1}`)}，乘出来就是左上角为 ${texInline(String.raw`\tfrac13(2\cdot5^n+2^n)`)} 的那一项。`,
        en ? `Check ${texInline(String.raw`n=1`)}: ${texInline(String.raw`\tfrac13\begin{pmatrix}12&3\\6&9\end{pmatrix}=A`)}. The choice with top-left entry ${texInline(String.raw`\tfrac13(2\cdot2^n+5^n)`)} pairs the powers ${texInline(String.raw`5^n,2^n`)} with the wrong columns of ${texInline(String.raw`X`)}, and does not give ${texInline(String.raw`A`)} when ${texInline(String.raw`n=1`)}.` : `检验 ${texInline("n=1")}：${texInline(String.raw`\tfrac13\begin{pmatrix}12&3\\6&9\end{pmatrix}=A`)}。左上角为 ${texInline(String.raw`\tfrac13(2\cdot2^n+5^n)`)} 的那一项把 ${texInline(String.raw`5^n,2^n`)} 与 ${texInline("X")} 的列配错了，${texInline("n=1")} 时得不到 ${texInline("A")}。`,
      ],
    },
    quiz: [
      {
        question: en ? `${texInline(String.raw`n`)} distinct eigenvalues guarantee diagonalizability. Does a diagonalizable ${texInline(String.raw`n\times n`)} matrix necessarily have ${texInline(String.raw`n`)} distinct eigenvalues?` : `${texInline("n")} 个互不相同的特征值能推出可对角化。反过来，可对角化的矩阵一定有 ${texInline("n")} 个互不相同的特征值吗？`,
        answer: en ? `No. In dimensions greater than one, the identity ${texInline(String.raw`E`)} is a counterexample.` : `不一定，单位矩阵 ${texInline("E")} 就是反例。`,
      },
      {
        question: en ? `In the worked example, start at ${texInline(String.raw`x_0=(1,-2)^T`)} and apply ${texInline(String.raw`A`)} repeatedly. How does the point move? What if it starts at ${texInline(String.raw`(1,0)^T`)} instead?` : `在上面的例题中，从 ${texInline("x_0=(1,-2)^T")} 出发反复乘 ${texInline("A")}，点怎样运动？从 ${texInline("(1,0)^T")} 出发呢？`,
        answer: en ? `${texInline(String.raw`(1,-2)^T`)} is an eigenvector for ${texInline(String.raw`2`)}, so ${texInline(String.raw`x_k=2^k(1,-2)^T`)} remains on that line. For ${texInline(String.raw`(1,0)^T=\tfrac23(1,1)^T+\tfrac13(1,-2)^T`)}, we get ${texInline(String.raw`x_k=\tfrac23\cdot5^k(1,1)^T+\tfrac13\cdot2^k(1,-2)^T`)}. The ${texInline(String.raw`5^k`)} term dominates, so the direction approaches ${texInline(String.raw`(1,1)^T`)}.` : `${texInline("(1,-2)^T")} 是属于 ${texInline("2")} 的特征向量，${texInline(String.raw`x_k=2^k(1,-2)^T`)} 一直在这条直线上。${texInline(String.raw`(1,0)^T=\tfrac23(1,1)^T+\tfrac13(1,-2)^T`)}，${texInline(String.raw`x_k=\tfrac23\cdot5^k(1,1)^T+\tfrac13\cdot2^k(1,-2)^T`)}，${texInline("5^k")} 的分量占主导，方向趋近 ${texInline("(1,1)^T")}。`,
      },
      {
        question: en ? `If ${texInline(String.raw`A^2=A`)}, what are the possible eigenvalues of ${texInline(String.raw`A`)}?` : `若 ${texInline("A^2=A")}，${texInline("A")} 的特征值只能是什么？`,
        answer: en ? `For a nonzero eigenvector ${texInline(String.raw`\xi`)}, ${texInline(String.raw`A\xi=\lambda\xi`)} gives ${texInline(String.raw`A^2\xi=\lambda^2\xi=\lambda\xi`)}. Thus ${texInline(String.raw`\lambda^2=\lambda`)}, so ${texInline(String.raw`\lambda=0`)} or ${texInline(String.raw`1`)}. In §9, we will see that every such ${texInline(String.raw`A`)} is diagonalizable.` : `${texInline(String.raw`A\xi=\lambda\xi`)} 推出 ${texInline(String.raw`A^2\xi=\lambda^2\xi=\lambda\xi`)}，所以 ${texInline(String.raw`\lambda^2=\lambda`)}，${texInline(String.raw`\lambda=0`)} 或 ${texInline("1")}。§9 会说明这样的 ${texInline("A")} 一定可对角化。`,
      },
    ],
    summary: [
      en ? `${texInline(String.raw`\sigma`)} is diagonalizable exactly when it has ${texInline(String.raw`n`)} linearly independent eigenvectors. The order of the columns of ${texInline(String.raw`X`)} must match the order of the eigenvalues on the diagonal.` : `${texInline(String.raw`\sigma`)} 可对角化当且仅当有 ${texInline("n")} 个线性无关的特征向量；${texInline("X")} 的列与对角元一一对应。`,
      en ? `${texInline(String.raw`A^k=X\operatorname{diag}(\lambda_i^k)X^{-1}`)}. In an eigenbasis, each component scales independently by a power of its own eigenvalue.` : `${texInline(String.raw`A^k=X\operatorname{diag}(\lambda_i^k)X^{-1}`)}：把向量拆成特征分量，每一份按自己的 ${texInline(String.raw`\lambda`)} 独立伸缩。`,
      en ? "An eigenbasis may not exist. The shear above then produces a constant drift instead of independent scalings. Jordan form explains this behavior in §8." : "特征向量不够时不能对角化，本节剪切的迭代出现等差漂移，留给若尔当形处理。",
    ],
  });
})();
