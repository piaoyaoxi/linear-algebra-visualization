(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter10Section("bilinear-form", {
    number: "§3",
    textbookSection: copy("双线性函数", "Bilinear forms"),
    title: copy("双线性函数", "Bilinear Forms"),
    navTitle: copy("双线性函数", "Bilinear Forms"),
    question: copy("两个向量怎样一起读出一个数？", "How can a pair of vectors determine a scalar?"),
    goal: copy(`理解双线性函数与度量矩阵 ${texInline(String.raw`a_{ij}=f(\varepsilon_i,\varepsilon_j)`)}，会用 ${texInline(String.raw`f(\alpha,\beta)=X^TAY`)} 计算；掌握换基公式 ${texInline("B=C^TAC")}，会判断非退化，能把双线性函数分成对称与反对称两部分。`, `Describe bilinear forms and their matrices ${texInline(String.raw`a_{ij}=f(\varepsilon_i,\varepsilon_j)`)}. Compute ${texInline(String.raw`f(\alpha,\beta)=X^TAY`)}, apply the change-of-basis formula ${texInline("B=C^TAC")}, test for nondegeneracy, and decompose a form into symmetric and skew-symmetric parts.`),
    tags: [copy("双线性函数", "bilinear form"), copy("度量矩阵", "matrix of a bilinear form"), copy("合同", "congruence"), copy("非退化", "nondegenerate"), copy("对称与反对称", "symmetric and skew-symmetric")],
    intro:
      copy(`双线性函数 ${texInline(String.raw`f(\alpha,\beta)`)} 同时读两个向量，对每个变量都是线性的。固定 ${texInline(String.raw`\beta`)}，${texInline(String.raw`f(\cdot,\beta)`)} 就是一个线性函数；在实平面上，若它非零，等值线是一族平行线。${texInline(String.raw`\beta`)} 变化时，等值线的方向和疏密也可能改变。取定基后，${texInline("f")} 的全部信息记在度量矩阵 ${texInline("A")} 里。`, `A bilinear form ${texInline(String.raw`f(\alpha,\beta)`)} is linear in each argument separately. Fix ${texInline(String.raw`\beta`)} and ${texInline(String.raw`f(\cdot,\beta)`)} becomes a linear functional. In the real plane, its level lines are parallel when that functional is nonzero. Varying ${texInline(String.raw`\beta`)} can change their direction and spacing. In a fixed basis, the matrix ${texInline("A")} records the entire form ${texInline("f")}.`),
    concepts: [
      { label: copy("度量矩阵", "Matrix of a bilinear form"), text: texInline(String.raw`f(\alpha,\beta)=X^TAY,\ a_{ij}=f(\varepsilon_i,\varepsilon_j)`) },
      { label: copy("换基", "Change of basis"), text: texInline(String.raw`(\eta)=(\varepsilon)C\Rightarrow B=C^TAC`) },
    ],
    textbook: { reference: copy("北大版《高等代数》第十章 §3", "Peking University edition of Advanced Algebra, Chapter 10 §3"), items: [copy("双线性函数与度量矩阵", "Bilinear forms and their matrices"), copy("换基与合同", "Change of basis and congruence"), copy("非退化双线性函数", "Nondegenerate bilinear forms"), copy("对称与反对称双线性函数", "Symmetric and skew-symmetric forms")] },
    interactive: { type: "slot", title: copy("固定一个变量，得到一个线性函数", "Fix one argument to get a linear functional") },
    theory: {
      blocks: [
        {
          title: copy("度量矩阵", "The matrix of a bilinear form"),
          tex: String.raw`f(\alpha,\beta)=X^TAY,\qquad A=\big(f(\varepsilon_i,\varepsilon_j)\big)_{n\times n}`,
          text: copy(`${texInline("f")} 对每个变量都线性：${texInline(String.raw`f(k_1\alpha_1+k_2\alpha_2,\beta)=k_1f(\alpha_1,\beta)+k_2f(\alpha_2,\beta)`)}，对 ${texInline(String.raw`\beta`)} 同样成立。${texInline(String.raw`X`)}、${texInline(String.raw`Y`)} 是 ${texInline(String.raw`\alpha`)}、${texInline(String.raw`\beta`)} 的坐标。固定 ${texInline(String.raw`\beta`)}，${texInline(String.raw`f(\alpha,\beta)`)} 是 ${texInline(String.raw`\alpha`)} 的线性函数，系数是 ${texInline(String.raw`AY`)}；固定 ${texInline(String.raw`\alpha`)}，系数是 ${texInline(String.raw`A^TX`)}。`, `The map ${texInline("f")} is linear in each argument: ${texInline(String.raw`f(k_1\alpha_1+k_2\alpha_2,\beta)=k_1f(\alpha_1,\beta)+k_2f(\alpha_2,\beta)`)}, and likewise in ${texInline(String.raw`\beta`)}. The columns ${texInline(String.raw`X`)} and ${texInline(String.raw`Y`)} are the coordinate vectors of ${texInline(String.raw`\alpha`)} and ${texInline(String.raw`\beta`)}, respectively. With ${texInline(String.raw`\beta`)} fixed, ${texInline(String.raw`f(\alpha,\beta)`)} is linear in ${texInline(String.raw`\alpha`)}, with coefficient column ${texInline(String.raw`AY`)}. With ${texInline(String.raw`\alpha`)} fixed, the coefficient column is ${texInline(String.raw`A^TX`)}.`),
          ponder: {
            q: copy(`${texInline("a_{12}")} 与 ${texInline("a_{21}")} 分别读的是什么？`, `What do ${texInline("a_{12}")} and ${texInline("a_{21}")} measure?`),
            a: copy(`${texInline(String.raw`a_{12}=f(\varepsilon_1,\varepsilon_2)`)}，${texInline(String.raw`a_{21}=f(\varepsilon_2,\varepsilon_1)`)}。${texInline("f")} 不对称时两者可以不同，下标的次序不能交换。`, `They are ${texInline(String.raw`a_{12}=f(\varepsilon_1,\varepsilon_2)`)} and ${texInline(String.raw`a_{21}=f(\varepsilon_2,\varepsilon_1)`)}, respectively. If ${texInline("f")} is not symmetric, the two values may differ: the order matters.`),
          },
        },
        {
          title: copy("换基与合同", "Change of basis and congruence"),
          tex: String.raw`(\eta_1,\dots,\eta_n)=(\varepsilon_1,\dots,\varepsilon_n)C\ \Longrightarrow\ B=C^TAC`,
          text: copy(`${texInline("B")} 的 ${texInline("(i,j)")} 元是 ${texInline(String.raw`f(\eta_i,\eta_j)`)}。同一个双线性函数在不同基下的度量矩阵彼此合同，秩相同。${texInline("f")} 称为非退化的，指 ${texInline(String.raw`f(\alpha,\beta)=0`)} 对一切 ${texInline(String.raw`\beta`)} 成立时必有 ${texInline(String.raw`\alpha=0`)}；这当且仅当度量矩阵满足 ${texInline(String.raw`|A|\ne0`)}。`, `Entry ${texInline("(i,j)")} of ${texInline("B")} is ${texInline(String.raw`f(\eta_i,\eta_j)`)}. The matrices of the same bilinear form in different bases are congruent and have equal rank. The form ${texInline("f")} is nondegenerate if ${texInline(String.raw`f(\alpha,\beta)=0`)} for all ${texInline(String.raw`\beta`)} implies ${texInline(String.raw`\alpha=0`)}. This is equivalent to ${texInline(String.raw`|A|\ne0`)}.`),
          ponder: {
            q: copy(`${texInline("B=C^TAC")} 与第七章线性变换的换基公式 ${texInline("X^{-1}AX")} 为什么不同？`, `Why does ${texInline("B=C^TAC")} differ from the change-of-basis formula ${texInline("X^{-1}AX")} for linear transformations in Chapter 7?`),
            a: copy(`双线性函数的两个变量都要换坐标：把 ${texInline("X=CX'")}、${texInline("Y=CY'")} 代入 ${texInline("X^TAY")}，得到 ${texInline("X'^T(C^TAC)Y'")}。`, `Both arguments change coordinates. Substitute ${texInline("X=CX'")} and ${texInline("Y=CY'")} into ${texInline("X^TAY")} to get ${texInline("X'^T(C^TAC)Y'")}.`),
          },
        },
        {
          title: copy("对称与反对称", "Symmetric and skew-symmetric forms"),
          tex: String.raw`A=\tfrac12\left(A+A^T\right)+\tfrac12\left(A-A^T\right)`,
          text: copy(`${texInline(String.raw`f(\alpha,\beta)=f(\beta,\alpha)`)} 时称 ${texInline("f")} 对称，度量矩阵对称，并且可以选基使它成为对角矩阵；${texInline(String.raw`f(\alpha,\beta)=-f(\beta,\alpha)`)} 时称 ${texInline("f")} 反对称。在特征不为 2 的数域上， ${texInline(String.raw`f(\alpha,\alpha)=0`)}。每个双线性函数都唯一地写成对称部分与反对称部分之和。`, `If ${texInline(String.raw`f(\alpha,\beta)=f(\beta,\alpha)`)}, then ${texInline("f")} is symmetric. Its matrix is symmetric and can be made diagonal by a change of basis. If ${texInline(String.raw`f(\alpha,\beta)=-f(\beta,\alpha)`)}, then ${texInline("f")} is skew-symmetric. Over a field of characteristic different from 2, this gives ${texInline(String.raw`f(\alpha,\alpha)=0`)}, and every bilinear form is uniquely the sum of a symmetric form and a skew-symmetric form.`),
          ponder: {
            q: copy(`${texInline(String.raw`f(\alpha,\beta)=x_1y_2`)} 的对称部分与反对称部分各是什么？`, `What are the symmetric and skew-symmetric parts of ${texInline(String.raw`f(\alpha,\beta)=x_1y_2`)}?`),
            a: copy(`对称部分 ${texInline(String.raw`\tfrac12(x_1y_2+x_2y_1)`)}，反对称部分 ${texInline(String.raw`\tfrac12(x_1y_2-x_2y_1)`)}。`, `The symmetric part is ${texInline(String.raw`\tfrac12(x_1y_2+x_2y_1)`)} and the skew-symmetric part is ${texInline(String.raw`\tfrac12(x_1y_2-x_2y_1)`)}.`),
          },
        },
      ],
      pitfalls: [
        copy(`换基时写成 ${texInline("C^{-1}AC")}。双线性函数的度量矩阵按合同 ${texInline("C^TAC")} 变化。`, `Using ${texInline("C^{-1}AC")} to change basis. The matrix of a bilinear form changes by congruence: ${texInline("C^TAC")}.`),
        copy(`把 ${texInline("a_{ij}")} 记成 ${texInline(String.raw`f(\varepsilon_j,\varepsilon_i)`)}。${texInline("f")} 不对称时，次序一换矩阵就成了 ${texInline("A^T")}。`, `Writing ${texInline("a_{ij}")} as ${texInline(String.raw`f(\varepsilon_j,\varepsilon_i)`)}. Swapping the arguments of ${texInline("f")} transposes the matrix to ${texInline("A^T")}.`),
        copy(`以为 ${texInline(String.raw`A\ne0`)} 就非退化。非退化要求 ${texInline(String.raw`|A|\ne0`)}。`, `Assuming that ${texInline(String.raw`A\ne0`)} implies nondegeneracy. The required condition is ${texInline(String.raw`|A|\ne0`)}.`),
      ],
    },
    example: {
      title: copy("例题：换基后的度量矩阵", "Worked example: Change the basis of a bilinear form"),
      question: copy(`双线性函数 ${texInline("f")} 在基 ${texInline(String.raw`\varepsilon_1,\varepsilon_2`)} 下的度量矩阵是 ${texInline(String.raw`A=\begin{pmatrix}1&2\\0&3\end{pmatrix}`)}。新基 ${texInline(String.raw`\eta_1=\varepsilon_1,\ \eta_2=\varepsilon_1+\varepsilon_2`)} 下的度量矩阵是什么？`, `In the basis ${texInline(String.raw`\varepsilon_1,\varepsilon_2`)}, the form ${texInline("f")} has matrix ${texInline(String.raw`A=\begin{pmatrix}1&2\\0&3\end{pmatrix}`)}. Find its matrix in the new basis ${texInline(String.raw`\eta_1=\varepsilon_1,\ \eta_2=\varepsilon_1+\varepsilon_2`)}.`),
      choices: [
        { correct: true, text: texInline(String.raw`\begin{pmatrix}1&3\\1&6\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}1&0\\0&3\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}1&3\\0&3\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}1&2\\0&3\end{pmatrix}`) },
      ],
      steps: [
        copy(`过渡矩阵 ${texInline(String.raw`C=\begin{pmatrix}1&1\\0&1\end{pmatrix}`)}，新矩阵 ${texInline("B=C^TAC")}。`, `The change-of-basis matrix is ${texInline(String.raw`C=\begin{pmatrix}1&1\\0&1\end{pmatrix}`)}. The new matrix is ${texInline("B=C^TAC")}.`),
        copy(`逐个读出：${texInline(String.raw`f(\eta_1,\eta_1)=a_{11}=1`)}，${texInline(String.raw`f(\eta_1,\eta_2)=a_{11}+a_{12}=3`)}，${texInline(String.raw`f(\eta_2,\eta_1)=a_{11}+a_{21}=1`)}，${texInline(String.raw`f(\eta_2,\eta_2)=1+2+0+3=6`)}。`, `Evaluate the form on each ordered pair of new basis vectors: ${texInline(String.raw`f(\eta_1,\eta_1)=a_{11}=1`)}, ${texInline(String.raw`f(\eta_1,\eta_2)=a_{11}+a_{12}=3`)}, ${texInline(String.raw`f(\eta_2,\eta_1)=a_{11}+a_{21}=1`)}, and ${texInline(String.raw`f(\eta_2,\eta_2)=1+2+0+3=6`)}.`),
        copy(`所以 ${texInline(String.raw`B=\begin{pmatrix}1&3\\1&6\end{pmatrix}`)}，与 ${texInline("C^TAC")} 相符。`, `Thus ${texInline(String.raw`B=\begin{pmatrix}1&3\\1&6\end{pmatrix}`)}, which agrees with ${texInline("C^TAC")}.`),
        copy(`${texInline(String.raw`\begin{pmatrix}1&0\\0&3\end{pmatrix}`)} 是 ${texInline("C^{-1}AC")}，那是线性变换的换基公式；${texInline(String.raw`\begin{pmatrix}1&3\\0&3\end{pmatrix}`)} 是 ${texInline("AC")}，只换了第二个变量；${texInline("A")} 本身是旧基下的矩阵。`, `The matrix ${texInline(String.raw`\begin{pmatrix}1&0\\0&3\end{pmatrix}`)} equals ${texInline("C^{-1}AC")}, the formula for changing the basis of a linear operator. The matrix ${texInline(String.raw`\begin{pmatrix}1&3\\0&3\end{pmatrix}`)} equals ${texInline("AC")}, which changes only the second argument. Finally, ${texInline("A")} is the original matrix.`),
      ],
    },
    quiz: [
      {
        question: copy(`${texInline("P^2")} 上 ${texInline("f(x,y)=x_1y_2")} 的度量矩阵是什么？${texInline("f")} 非退化吗？`, `What is the matrix of ${texInline("f(x,y)=x_1y_2")} on ${texInline("P^2")}? Is ${texInline("f")} nondegenerate?`),
        answer: copy(`${texInline(String.raw`A=\begin{pmatrix}0&1\\0&0\end{pmatrix}`)}，${texInline("|A|=0")}，${texInline("f")} 退化：例如 ${texInline(String.raw`f(\varepsilon_2,\beta)=0`)} 对一切 ${texInline(String.raw`\beta`)} 成立，而 ${texInline(String.raw`\varepsilon_2\ne0`)}。`, `We have ${texInline(String.raw`A=\begin{pmatrix}0&1\\0&0\end{pmatrix}`)} and ${texInline("|A|=0")}, so ${texInline("f")} is degenerate. For example, ${texInline(String.raw`f(\varepsilon_2,\beta)=0`)} for every ${texInline(String.raw`\beta`)}, even though ${texInline(String.raw`\varepsilon_2\ne0`)}.`),
      },
      {
        question: copy("为什么同一个双线性函数在不同基下的度量矩阵秩相同？", "Why do the matrices of a bilinear form in different bases have the same rank?"),
        answer: copy(`${texInline("B=C^TAC")}，${texInline("C")} 可逆，乘可逆矩阵不改变秩。所以“非退化”与基的选取无关。`, `Since ${texInline("B=C^TAC")} with ${texInline("C")} invertible, multiplication by the invertible matrices leaves the rank unchanged. Nondegeneracy is therefore independent of the basis.`),
      },
      {
        question: copy(`欧氏空间的内积 ${texInline(String.raw`(\alpha,\beta)`)} 是双线性函数吗？它的度量矩阵有什么特点？`, `Is the Euclidean inner product ${texInline(String.raw`(\alpha,\beta)`)} bilinear? What can you say about its matrix?`),
        answer: copy("是，并且是对称的；它的度量矩阵对称正定，就是第九章的度量矩阵。", "Yes. It is also symmetric, and its matrix is symmetric positive definite: this is the Gram matrix from Chapter 9."),
      },
    ],
    summary: [
      copy(`取定基后 ${texInline(String.raw`f(\alpha,\beta)=X^TAY`)}，${texInline(String.raw`a_{ij}=f(\varepsilon_i,\varepsilon_j)`)}；固定一个变量，就得到另一个变量的线性函数。`, `In a fixed basis, ${texInline(String.raw`f(\alpha,\beta)=X^TAY`)} with ${texInline(String.raw`a_{ij}=f(\varepsilon_i,\varepsilon_j)`)}. Fix either argument and the form is a linear functional in the other.`),
      copy(`换基 ${texInline(String.raw`(\eta)=(\varepsilon)C`)} 时度量矩阵变成 ${texInline("C^TAC")}，彼此合同；${texInline("f")} 非退化当且仅当 ${texInline(String.raw`|A|\ne0`)}。`, `Under the basis change ${texInline(String.raw`(\eta)=(\varepsilon)C`)} the matrix becomes ${texInline("C^TAC")}, so the two matrices are congruent. The form ${texInline("f")} is nondegenerate exactly when ${texInline(String.raw`|A|\ne0`)}.`),
      copy("当数域的特征不为 2 时，每个双线性函数唯一地分成对称部分与反对称部分。", "Every bilinear form over a field of characteristic different from 2 splits uniquely into symmetric and skew-symmetric parts."),
    ],
  });
})();
