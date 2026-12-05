(() => {
  const en = window.LAI18n?.english;
  defineChapter8Section("lambda-matrix", {
    number: "§1",
    textbookSection: (en ? "λ-Matrices" : "λ-矩阵"),
    title: (en ? "λ-Matrices" : "λ-矩阵"),
    navTitle: (en ? "λ-Matrices" : "λ-矩阵"),
    question: (en ? `What can ${texInline(String.raw`\lambda E-A`)} tell us about ${texInline("A")}?` : `${texInline(String.raw`\lambda E-A`)} 比 ${texInline("A")} 多告诉了我们什么？`),
    goal: (en ? `Recognize a ${texInline(String.raw`\lambda`)}-matrix as a matrix whose entries are polynomials in ${texInline(String.raw`\lambda`)}. Find its rank and test its invertibility. Use rank after a substitution in a characteristic matrix ${texInline(String.raw`\lambda_0 E-A`)} to find the corresponding eigenspace dimension.` : `知道 ${texInline(String.raw`\lambda`)}-矩阵是元素为 ${texInline(String.raw`\lambda`)} 的多项式的矩阵；会判断 ${texInline(String.raw`\lambda`)}-矩阵的秩与可逆性；理解代入 ${texInline(String.raw`\lambda_0`)} 后的秩记录了对应特征子空间的维数。`),
    tags: [(en ? "λ-matrices" : "λ-矩阵"), (en ? "characteristic matrix" : "特征矩阵"), (en ? "rank" : "秩"), (en ? "invertible λ-matrices" : "可逆 λ-矩阵")],
    intro:
      (en ? `Treat ${texInline(String.raw`\lambda E-A`)} as a matrix whose entries are polynomials in ${texInline(String.raw`\lambda`)}. Its determinant, the characteristic polynomial, tells us at which values of ${texInline(String.raw`\lambda`)} the rank drops. The matrix itself also tells us how far the rank drops. Sweep ${texInline(String.raw`\lambda_0`)} along the number line to compare examples with the same characteristic polynomial.` : `把 ${texInline(String.raw`\lambda E-A`)} 看成一个整体，它是元素为 ${texInline(String.raw`\lambda`)} 的多项式的矩阵。它的行列式是特征多项式，只告诉我们 ${texInline(String.raw`\lambda`)} 在哪里使矩阵降秩；矩阵本身还告诉我们降了多少。下面让 ${texInline(String.raw`\lambda_0`)} 扫过数轴，比较几个特征多项式相同的例子。`),
    concepts: [
      { label: (en ? "λ-matrix" : "λ-矩阵"), text: texInline(String.raw`A(\lambda)=(a_{ij}(\lambda)),\ a_{ij}(\lambda)\in P[\lambda]`) },
      { label: en ? "Invertibility" : "可逆", text: texInline(en ? String.raw`A(\lambda)\text{ invertible}\iff|A(\lambda)|=d\in P\setminus\{0\}` : String.raw`A(\lambda)\ \text{可逆}\iff|A(\lambda)|=d\ne0`) },
    ],
    textbook: { reference: (en ? "Higher Algebra (Peking University edition), Chapter 8, §1" : "北大版《高等代数》第八章 §1"), items: [(en ? "λ-matrices" : "λ-矩阵"), (en ? "Rank of a λ-matrix" : "λ-矩阵的秩"), (en ? "Invertible λ-matrices" : "可逆的 λ-矩阵")] },
    interactive: { type: "slot", title: (en ? "Sweep λ along the number line" : "沿数轴扫描 λ") },
    theory: {
      blocks: [
        {
          title: (en ? "λ-matrices and their rank" : "λ-矩阵与它的秩"),
          tex: String.raw`A(\lambda)=\begin{pmatrix}a_{11}(\lambda)&\cdots&a_{1n}(\lambda)\\\vdots&&\vdots\\a_{m1}(\lambda)&\cdots&a_{mn}(\lambda)\end{pmatrix},\qquad a_{ij}(\lambda)\in P[\lambda]`,
          text: (en ? `A ${texInline(String.raw`\lambda`)}-matrix uses the usual rules for addition, multiplication, and determinants, with polynomial entries. The rank of ${texInline(String.raw`A(\lambda)`)} is the largest order of a minor that is not the zero polynomial. Since ${texInline(String.raw`|\lambda E-A|`)} is a nonzero polynomial of degree ${texInline("n")}, the rank of ${texInline(String.raw`\lambda E-A`)} is ${texInline("n")}. After substituting a scalar for ${texInline(String.raw`\lambda`)}, say ${texInline(String.raw`\lambda_0`)}, the numerical matrix ${texInline(String.raw`\lambda_0E-A`)} can have smaller rank. Its rank deficiency ${texInline(String.raw`n-\operatorname{rank}(\lambda_0E-A)`)} is the dimension of its kernel. If ${texInline(String.raw`\lambda_0`)} is an eigenvalue, that kernel is its eigenspace. Otherwise the kernel is zero.` : `${texInline(String.raw`\lambda`)}-矩阵的加法、乘法和行列式与数字矩阵的规则相同，只是元素换成了多项式。${texInline(String.raw`A(\lambda)`)} 中不恒为零的子式的最高阶数称为它的秩。${texInline(String.raw`|\lambda E-A|`)} 是 ${texInline("n")} 次多项式，不是零多项式，所以 ${texInline(String.raw`\lambda E-A`)} 的秩总是 ${texInline("n")}；把 ${texInline(String.raw`\lambda`)} 换成一个数 ${texInline(String.raw`\lambda_0`)} 以后，数字矩阵 ${texInline(String.raw`\lambda_0E-A`)} 的秩可能更小，降低的数目 ${texInline(String.raw`n-\operatorname{rank}(\lambda_0E-A)`)} 就是属于 ${texInline(String.raw`\lambda_0`)} 的特征子空间的维数（若不是特征值，则核为零）。`),
          ponder: {
            q: (en ? `The matrices ${texInline(String.raw`A=\begin{pmatrix}2&0\\1&2\end{pmatrix}`)} and ${texInline("2E")} both have characteristic polynomial ${texInline(String.raw`(\lambda-2)^2`)}. After substituting ${texInline(String.raw`\lambda=2`)}, do their characteristic matrices have the same rank?` : `${texInline(String.raw`A=\begin{pmatrix}2&0\\1&2\end{pmatrix}`)} 与 ${texInline("2E")} 的特征多项式都是 ${texInline(String.raw`(\lambda-2)^2`)}。代入 ${texInline(String.raw`\lambda=2`)} 后，两个特征矩阵的秩一样吗？`),
            a: (en ? `No. The rank of ${texInline("2E-A")} is 1, whereas ${texInline("2E-2E")} is the zero matrix and has rank 0. The characteristic polynomials agree, but the characteristic matrices differ.` : `不一样。${texInline("2E-A")} 的秩是 1，${texInline("2E-2E")} 是零矩阵，秩为 0。特征多项式相同，特征矩阵却不同。`),
          },
        },
        {
          title: (en ? "Invertible λ-matrices" : "可逆的 λ-矩阵"),
          tex: en ? String.raw`\begin{gathered}A(\lambda)B(\lambda)=B(\lambda)A(\lambda)=E\\ \iff |A(\lambda)|=d,\quad d\text{ a nonzero constant}\end{gathered}` : String.raw`A(\lambda)B(\lambda)=B(\lambda)A(\lambda)=E\quad\iff\quad |A(\lambda)|=d,\ d\ \text{是非零常数}`,
          text: (en ? `If ${texInline(String.raw`A(\lambda)B(\lambda)=E`)}, taking determinants gives ${texInline(String.raw`|A(\lambda)|\cdot|B(\lambda)|=1`)}. The two polynomial factors of 1 must both be nonzero constants. Conversely, when ${texInline(String.raw`|A(\lambda)|=d\ne0`)}, the inverse ${texInline(String.raw`B(\lambda)=A^*(\lambda)/d`)} has polynomial entries because the adjugate does and we divide by a nonzero constant. Thus the determinant must be a nonzero constant, not merely a nonzero polynomial.` : `若 ${texInline(String.raw`A(\lambda)B(\lambda)=E`)}，两边取行列式得 ${texInline(String.raw`|A(\lambda)|\cdot|B(\lambda)|=1`)}，两个多项式相乘等于 1，它们只能都是非零常数。反过来，${texInline(String.raw`|A(\lambda)|=d\ne0`)} 时 ${texInline(String.raw`B(\lambda)=A^*(\lambda)/d`)} 的元素仍是多项式。所以判断标准是行列式为非零常数，仅仅不是零多项式还不够。`),
          ponder: {
            q: (en ? `Is ${texInline(String.raw`\lambda E-A`)} invertible as a ${texInline(String.raw`\lambda`)}-matrix?` : `${texInline(String.raw`\lambda E-A`)} 是可逆的 ${texInline(String.raw`\lambda`)}-矩阵吗？`),
            a: (en ? `No. The determinant ${texInline(String.raw`|\lambda E-A|`)} has degree ${texInline("n")}, where ${texInline(String.raw`n\ge1`)}, so it is not constant.` : `不是。${texInline(String.raw`|\lambda E-A|`)} 是 ${texInline("n")} 次多项式（${texInline(String.raw`n\ge1`)}），不是常数。`),
          },
        },
      ],
      pitfalls: [
        (en ? `Full rank ${texInline("n")} need not imply invertibility over the polynomial ring. The determinant ${texInline(String.raw`|\lambda E-A|`)} is a nonzero polynomial, so the rank is ${texInline("n")}, but the determinant is not constant.` : `把“秩为 ${texInline("n")}”当成“可逆”。${texInline(String.raw`|\lambda E-A|`)} 不是零多项式，秩为 ${texInline("n")}；它不是常数，所以不可逆。`),
        (en ? `Full rank at every real ${texInline(String.raw`\lambda_0`)} does not imply polynomial invertibility. The determinant ${texInline(String.raw`|A(\lambda)|=\lambda^2+1`)} has no real zeros, yet ${texInline(String.raw`A(\lambda)`)} is not invertible over the polynomial ring.` : `以为对每个实数 ${texInline(String.raw`\lambda_0`)} 都满秩就可逆。${texInline(String.raw`|A(\lambda)|=\lambda^2+1`)} 在实轴上没有零点，${texInline(String.raw`A(\lambda)`)} 仍然不可逆。`),
        (en ? `The characteristic polynomial does not determine the rank at an eigenvalue. That rank depends on the matrix ${texInline(String.raw`\lambda_0E-A`)} itself.` : `以为特征多项式相同，代入同一个特征值后秩就相同。秩要由 ${texInline(String.raw`\lambda_0E-A`)} 本身决定。`),
      ],
    },
    example: {
      title: (en ? "Worked Example: Which λ-Matrix Is Invertible?" : "例题：哪一个 λ-矩阵可逆"),
      question: (en ? `Which of these ${texInline(String.raw`\lambda`)}-matrices is invertible as a ${texInline(String.raw`\lambda`)}-matrix?` : `下列 ${texInline(String.raw`\lambda`)}-矩阵中，哪一个是可逆的 ${texInline(String.raw`\lambda`)}-矩阵？`),
      choices: [
        { correct: true, text: texInline(String.raw`\begin{pmatrix}\lambda&\lambda+1\\\lambda-1&\lambda\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}2&0\\0&\lambda\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}\lambda&1\\-1&\lambda\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}\lambda&\lambda\\1&1\end{pmatrix}`) },
      ],
      steps: [
        (en ? `Compute the determinants. Here ${texInline(String.raw`\lambda\cdot\lambda-(\lambda+1)(\lambda-1)=1`)} is a nonzero constant, so ${texInline(String.raw`\begin{pmatrix}\lambda&\lambda+1\\\lambda-1&\lambda\end{pmatrix}`)} is invertible, with inverse ${texInline(String.raw`\begin{pmatrix}\lambda&-\lambda-1\\1-\lambda&\lambda\end{pmatrix}`)}.` : `逐个算行列式：${texInline(String.raw`\lambda\cdot\lambda-(\lambda+1)(\lambda-1)=1`)}，是非零常数，所以 ${texInline(String.raw`\begin{pmatrix}\lambda&\lambda+1\\\lambda-1&\lambda\end{pmatrix}`)} 可逆，逆矩阵为 ${texInline(String.raw`\begin{pmatrix}\lambda&-\lambda-1\\1-\lambda&\lambda\end{pmatrix}`)}。`),
        (en ? `The determinant ${texInline(String.raw`\begin{vmatrix}2&0\\0&\lambda\end{vmatrix}=2\lambda`)} is not constant, and the inverse would contain ${texInline(String.raw`\tfrac1\lambda`)}.` : `${texInline(String.raw`\begin{vmatrix}2&0\\0&\lambda\end{vmatrix}=2\lambda`)}，不是常数，逆矩阵中会出现 ${texInline(String.raw`\tfrac1\lambda`)}。`),
        (en ? `The determinant ${texInline(String.raw`\begin{vmatrix}\lambda&1\\-1&\lambda\end{vmatrix}=\lambda^2+1`)} never vanishes on the real line, but it is not constant. The inverse has entries with denominator ${texInline(String.raw`\lambda^2+1`)}.` : `${texInline(String.raw`\begin{vmatrix}\lambda&1\\-1&\lambda\end{vmatrix}=\lambda^2+1`)}，在实数处都不为零，但它不是常数，逆矩阵的元素带分母 ${texInline(String.raw`\lambda^2+1`)}。`),
        (en ? `Here ${texInline(String.raw`\begin{vmatrix}\lambda&\lambda\\1&1\end{vmatrix}=0`)}. The two columns are equal and nonzero, so the rank is 1.` : `${texInline(String.raw`\begin{vmatrix}\lambda&\lambda\\1&1\end{vmatrix}=0`)}，两列相同，秩为 1。`),
      ],
    },
    quiz: [
      {
        question: (en ? `Let ${texInline("n")} be the order of ${texInline("A")}. What is the rank of the characteristic matrix ${texInline(String.raw`\lambda E-A`)}? What does the rank after substituting ${texInline(String.raw`\lambda_0`)} tell us?` : `${texInline("n")} 阶矩阵 ${texInline("A")} 的特征矩阵 ${texInline(String.raw`\lambda E-A`)} 的秩是多少？代入 ${texInline(String.raw`\lambda_0`)} 后的秩说明了什么？`),
        answer: (en ? `The rank is ${texInline("n")} since ${texInline(String.raw`|\lambda E-A|`)} is a nonzero polynomial of degree ${texInline("n")}. The deficiency ${texInline(String.raw`n-\operatorname{rank}(\lambda_0E-A)`)} is the dimension of the kernel at ${texInline(String.raw`\lambda_0`)}; if it is zero, ${texInline(String.raw`\lambda_0`)} is not an eigenvalue.` : `秩是 ${texInline("n")}，因为 ${texInline(String.raw`|\lambda E-A|`)} 是 ${texInline("n")} 次多项式。${texInline(String.raw`n-\operatorname{rank}(\lambda_0E-A)`)} 是属于 ${texInline(String.raw`\lambda_0`)} 的特征子空间的维数（若不是特征值，则核为零），它为 0 说明 ${texInline(String.raw`\lambda_0`)} 不是特征值。`),
      },
      {
        question: (en ? `For an invertible ${texInline(String.raw`\lambda`)}-matrix ${texInline(String.raw`A(\lambda)`)}, what is the determinant of its inverse?` : `可逆 ${texInline(String.raw`\lambda`)}-矩阵 ${texInline(String.raw`A(\lambda)`)} 的逆矩阵的行列式是什么？`),
        answer: (en ? `If ${texInline(String.raw`|A(\lambda)|=d`)}, then ${texInline(String.raw`|A(\lambda)^{-1}|=1/d`)}, also a nonzero constant.` : `若 ${texInline(String.raw`|A(\lambda)|=d`)}，则 ${texInline(String.raw`|A(\lambda)^{-1}|=1/d`)}，也是非零常数。`),
      },
      {
        question: (en ? `Is the product of two invertible ${texInline(String.raw`\lambda`)}-matrices invertible?` : `两个可逆 ${texInline(String.raw`\lambda`)}-矩阵的乘积可逆吗？`),
        answer: (en ? `Yes. Its determinant is a product of two nonzero constants and is therefore a nonzero constant. The inverse of the product is ${texInline(String.raw`B(\lambda)^{-1}A(\lambda)^{-1}`)}.` : `可逆。乘积的行列式是两个非零常数之积，仍是非零常数；逆矩阵为 ${texInline(String.raw`B(\lambda)^{-1}A(\lambda)^{-1}`)}。`),
      },
    ],
    summary: [
      (en ? `The entries of a ${texInline(String.raw`\lambda`)}-matrix are polynomials in ${texInline(String.raw`P[\lambda]`)}. Such a matrix is invertible exactly when its determinant is a nonzero constant.` : `${texInline(String.raw`\lambda`)}-矩阵的元素是 ${texInline(String.raw`P[\lambda]`)} 中的多项式；它可逆当且仅当行列式是非零常数。`),
      (en ? `The characteristic matrix ${texInline(String.raw`\lambda E-A`)} has rank ${texInline("n")}, and its determinant is the characteristic polynomial.` : `${texInline(String.raw`\lambda E-A`)} 的秩总是 ${texInline("n")}，行列式就是特征多项式。`),
      (en ? `At ${texInline(String.raw`\lambda_0`)}, the quantity ${texInline(String.raw`n-\operatorname{rank}(\lambda_0E-A)`)} is the dimension of the kernel at ${texInline(String.raw`\lambda_0`)}. Matrices with identical characteristic polynomials may give different dimensions.` : `代入 ${texInline(String.raw`\lambda_0`)} 后，${texInline(String.raw`n-\operatorname{rank}(\lambda_0E-A)`)} 记录属于 ${texInline(String.raw`\lambda_0`)} 的特征子空间维数；特征多项式相同的矩阵在这里可以不同。`),
    ],
  });
})();
