(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("eigenvalues-eigenvectors", {
    number: "§4",
    textbookSection: en ? "Eigenvalues and Eigenvectors" : "特征值与特征向量",
    title: en ? "Eigenvalues and Eigenvectors" : "特征值与特征向量",
    navTitle: en ? "Eigenvalues and Eigenvectors" : "特征值与特征向量",
    question: en ? "Which lines does a linear transformation map into themselves?" : "哪些方向在线性变换下只被伸缩？",
    goal: en ? `Learn what eigenvalues, eigenvectors, and eigenspaces are. Find eigenvalues from ${texInline(String.raw`|\lambda E-A|`)} and eigenvectors by solving ${texInline(String.raw`(\lambda_0E-A)x=0`)}. State the Cayley–Hamilton theorem.` : `理解特征值、特征向量与特征子空间；会用特征多项式 ${texInline(String.raw`|\lambda E-A|`)} 求特征值，用 ${texInline(String.raw`(\lambda_0E-A)x=0`)} 求特征向量；知道哈密顿–凯莱定理。`,
    tags: en ? ["eigenvalues", "eigenvectors", "characteristic polynomial", "eigenspaces"] : ["特征值", "特征向量", "特征多项式", "特征子空间"],
    intro:
      en ? `In these examples, most vectors leave their original lines. A nonzero vector ${texInline(String.raw`\xi`)} is an eigenvector if ${texInline(String.raw`\sigma\xi=\lambda_0\xi`)} for some scalar ${texInline(String.raw`\lambda_0`)}. Its image lies on the original line, even when ${texInline(String.raw`\lambda_0=0`)} and the image is the origin. Rotate the test vector to find such lines. In the three-dimensional example, they fill a whole plane.` : `多数向量经过 ${texInline(String.raw`\sigma`)} 都会偏离原来的直线。若非零向量 ${texInline(String.raw`\xi`)} 满足 ${texInline(String.raw`\sigma\xi=\lambda_0\xi`)}，它就被映到自己所在的直线上：可以伸缩或反向，也可以在 ${texInline(String.raw`\lambda_0=0`)} 时被映到原点。转动下面的候选方向，找出这样的直线；在三维的例子里，它们能铺满一整个平面。`,
    concepts: [
      { label: en ? "Eigenvector" : "特征向量", text: en ? `A nonzero vector ${texInline(String.raw`\xi`)} with ${texInline(String.raw`\sigma\xi=\lambda_0\xi`)} for some scalar ${texInline(String.raw`\lambda_0`)}.` : `${texInline(String.raw`\sigma\xi=\lambda_0\xi`)}，${texInline(String.raw`\xi\ne0`)}。` },
      { label: en ? "Characteristic polynomial" : "特征多项式", text: en ? `The roots of ${texInline(String.raw`f(\lambda)=|\lambda E-A|`)} in the scalar field are the eigenvalues.` : `${texInline(String.raw`f(\lambda)=|\lambda E-A|`)}，它的根是特征值。` },
    ],
    textbook: en ? { reference: "Advanced Algebra (Peking University edition), Chapter 7, §4", items: ["Eigenvalues and eigenvectors", "Characteristic polynomial", "Eigenspaces", "The Cayley–Hamilton theorem"] } : { reference: "北大版《高等代数》第七章 §4", items: ["特征值与特征向量", "特征多项式", "特征子空间", "哈密顿–凯莱定理"] },
    interactive: { type: "slot", title: en ? "Find the eigenlines" : "哪些方向只被伸缩" },
    theory: {
      blocks: [
        {
          title: en ? "Definition and computation" : "定义与求法",
          tex: en ? String.raw`\exists\,\xi\ne0:\ \sigma\xi=\lambda_0\xi\quad\Longleftrightarrow\quad\lvert\lambda_0E-A\rvert=0` : String.raw`\exists\,\xi\ne0\ \text{使}\ \sigma\xi=\lambda_0\xi\quad\Longleftrightarrow\quad\lvert\lambda_0E-A\rvert=0`,
          text: en ? `Let ${texInline(String.raw`A`)} be the matrix of ${texInline(String.raw`\sigma`)} on an n-dimensional space over the scalar field ${texInline("P")}, in a chosen basis, and let ${texInline(String.raw`x`)} be the coordinate column of ${texInline(String.raw`\xi`)}. For a given nonzero ${texInline(String.raw`\xi`)}, it is an eigenvector for ${texInline(String.raw`\lambda_0`)} if and only if ${texInline(String.raw`(\lambda_0E-A)x=0`)}. To test whether ${texInline(String.raw`\lambda_0`)} is an eigenvalue, check whether that equation has a nonzero solution. The roots of the characteristic polynomial ${texInline(String.raw`f(\lambda)=|\lambda E-A|`)} in the scalar field ${texInline(String.raw`P`)} are exactly the eigenvalues. A basis of the solution space gives a linearly independent set of eigenvectors spanning the eigenspace.` : `${texInline("x")} 是 ${texInline(String.raw`\xi`)} 在一组基下的坐标，${texInline("A")} 是 ${texInline(String.raw`\sigma`)} 在这组基下的矩阵。${texInline(String.raw`f(\lambda)=|\lambda E-A|`)} 称为 ${texInline("A")} 的特征多项式。对给定的非零向量 ${texInline(String.raw`\xi`)}，它属于 ${texInline(String.raw`\lambda_0`)} 当且仅当 ${texInline(String.raw`(\lambda_0E-A)x=0`)}。多项式 ${texInline(String.raw`f`)} 在数域 ${texInline("P")} 中的根就是 ${texInline(String.raw`\sigma`)} 的全部特征值；对每个特征值 ${texInline(String.raw`\lambda_0`)} 解 ${texInline(String.raw`(\lambda_0E-A)x=0`)}，所得解空间的一组基由属于 ${texInline(String.raw`\lambda_0`)} 的特征向量组成。`,
        },
        {
          title: en ? "An eigenspace can have dimension greater than one" : "特征子空间可以是多维的",
          tex: String.raw`V_{\lambda_0}=\{\xi\in V:\ \sigma\xi=\lambda_0\xi\},\qquad \dim V_{\lambda_0}=n-\operatorname{rank}(\lambda_0E-A)`,
          text: en ? `The eigenspace ${texInline(String.raw`V_{\lambda_0}`)} contains all eigenvectors for ${texInline(String.raw`\lambda_0`)} and the zero vector. It can have dimension greater than one. In the lab's 3 × 3 example, ${texInline(String.raw`V_{-1}`)} is the whole plane ${texInline(String.raw`x_1+x_2+x_3=0`)}. Every vector in that plane is sent to its negative.` : `${texInline(String.raw`V_{\lambda_0}`)} 由属于 ${texInline(String.raw`\lambda_0`)} 的全部特征向量连同零向量组成，是一个子空间。它的维数可以大于 1：实验里的三阶矩阵，${texInline("V_{-1}")} 是整个平面 ${texInline("x_1+x_2+x_3=0")}，平面里每个方向都被反向。`,
        },
        {
          title: en ? "The Cayley–Hamilton theorem" : "哈密顿–凯莱定理",
          tex: String.raw`f(\lambda)=|\lambda E-A|\ \Longrightarrow\ f(A)=a_nA^n+\cdots+a_1A+a_0E=O`,
          text: en ? `Similar matrices have the same characteristic polynomial, so ${texInline(String.raw`f`)} depends only on the linear transformation. The theorem gives ${texInline(String.raw`f(\sigma)=0`)}. It lets you write powers of ${texInline(String.raw`A`)} of degree ${texInline(String.raw`n`)} or higher as linear combinations of ${texInline(String.raw`E,A,\ldots,A^{n-1}`)}. The minimal polynomial in §9 divides ${texInline(String.raw`f`)}.` : `相似矩阵的特征多项式相同，所以特征多项式属于线性变换本身，${texInline(String.raw`f(\sigma)=0`)}。用它可以把 ${texInline("A")} 的高次幂写成 ${texInline(String.raw`E,A,\ldots,A^{n-1}`)} 的线性组合；§9 的最小多项式是 ${texInline("f")} 的因式。`,
        },
      ],
      pitfalls: [
        en ? `Counting the zero vector as an eigenvector. The equation ${texInline(String.raw`\sigma 0=\lambda\,0`)} holds for every scalar, so we require ${texInline(String.raw`\xi\ne0`)}. The eigenvalue ${texInline(String.raw`\lambda_0=0`)} is allowed.` : `把零向量算作特征向量。${texInline(String.raw`\sigma0=\lambda0`)} 对任何 ${texInline(String.raw`\lambda`)} 都成立，所以要求 ${texInline(String.raw`\xi\ne0`)}；特征值 ${texInline(String.raw`\lambda_0=0`)} 却是允许的。`,
        en ? `Forgetting the scalar field. A 90° rotation has no real eigenvalues, but its complex eigenvalues are ${texInline(String.raw`\pm i`)}.` : `不说数域。旋转 90° 在实数域上没有特征值，在复数域上有 ${texInline(String.raw`\pm i`)}。`,
        en ? `Assuming an eigenvector is unique. Any nonzero linear combination of eigenvectors for the same ${texInline(String.raw`\lambda_0`)} is still an eigenvector for ${texInline(String.raw`\lambda_0`)}.` : `以为特征向量是唯一的。属于 ${texInline(String.raw`\lambda_0`)} 的特征向量的非零线性组合仍是属于 ${texInline(String.raw`\lambda_0`)} 的特征向量。`,
      ],
    },
    example: {
      title: en ? "Example: One eigenvalue, an entire plane" : "例题：一个特征值对应一个平面",
      question: en ? `Find the eigenvalues and eigenspaces of ${texInline(String.raw`A=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix}`)}.` : `求 ${texInline(String.raw`A=\begin{pmatrix}1&2&2\\2&1&2\\2&2&1\end{pmatrix}`)} 的特征值与特征子空间。`,
      choices: [
        { correct: true, text: en ? `${texInline(String.raw`\lambda=5`)} with ${texInline(String.raw`V_5=L((1,1,1)^T)`)}; ${texInline(String.raw`\lambda=-1`)} (multiplicity 2) with ${texInline(String.raw`V_{-1}`)} the plane ${texInline(String.raw`x_1+x_2+x_3=0`)} of dimension 2.` : `${texInline(String.raw`\lambda=5`)}，${texInline(String.raw`V_5=L((1,1,1)^T)`)}；${texInline(String.raw`\lambda=-1`)}（二重），${texInline(String.raw`V_{-1}`)} 是平面 ${texInline("x_1+x_2+x_3=0")}，维数 2。` },
        { text: en ? `${texInline(String.raw`\lambda=5,-1,-1`)}, with a one-dimensional eigenspace for each distinct eigenvalue.` : `${texInline(String.raw`\lambda=5,-1,-1`)}，每个特征值各对应一条特征直线。` },
        { text: en ? `${texInline(String.raw`\lambda=1`)} (multiplicity 3), because all diagonal entries are ${texInline(String.raw`1`)}.` : `${texInline(String.raw`\lambda=1`)}（三重），因为对角元都是 ${texInline("1")}。` },
        { text: en ? `${texInline(String.raw`\lambda=3,1,-1`)}, because they sum to the trace ${texInline(String.raw`3`)}.` : `${texInline(String.raw`\lambda=3,1,-1`)}，因为它们的和等于迹 ${texInline("3")}。` },
      ],
      steps: [
        en ? `${texInline(String.raw`|\lambda E-A|=(\lambda-5)(\lambda+1)^2`)}. You can also obtain this from ${texInline(String.raw`A=2J-E`)}, where the all-ones matrix ${texInline(String.raw`J`)} has eigenvalues ${texInline(String.raw`3,0,0`)}.` : `${texInline(String.raw`|\lambda E-A|=(\lambda-5)(\lambda+1)^2`)}。（${texInline("A=2J-E")}，${texInline("J")} 是全 1 矩阵，也可以由 ${texInline("J")} 的特征值 ${texInline("3,0,0")} 直接得到。）`,
        en ? `For ${texInline(String.raw`\lambda=5`)}, ${texInline(String.raw`(5E-A)x=0`)} reduces to ${texInline(String.raw`x_1=x_2=x_3`)}, giving ${texInline(String.raw`V_5=L((1,1,1)^T)`)}.` : `${texInline(String.raw`\lambda=5`)}：${texInline(String.raw`(5E-A)x=0`)} 化简得 ${texInline("x_1=x_2=x_3")}，${texInline(String.raw`V_5=L((1,1,1)^T)`)}。`,
        en ? `For ${texInline(String.raw`\lambda=-1`)}, all three equations in ${texInline(String.raw`(-E-A)x=0`)} reduce to ${texInline(String.raw`x_1+x_2+x_3=0`)}. The coefficient matrix has rank 1. A basis of the solution space is ${texInline(String.raw`(-1,1,0)^T,\;(-1,0,1)^T`)}, so ${texInline(String.raw`\dim V_{-1}=2`)}.` : `${texInline(String.raw`\lambda=-1`)}：${texInline(String.raw`(-E-A)x=0`)} 的三个方程都是 ${texInline("x_1+x_2+x_3=0")}，秩为 1，基础解系 ${texInline(String.raw`(-1,1,0)^T,(-1,0,1)^T`)}，${texInline(String.raw`\dim V_{-1}=2`)}。`,
        en ? `Check the trace ${texInline(String.raw`5+(-1)+(-1)=3=\operatorname{tr}A`)} and the determinant ${texInline(String.raw`5\cdot(-1)\cdot(-1)=5=|A|`)}.` : `检验：${texInline(String.raw`5+(-1)+(-1)=3=\operatorname{tr}A`)}，${texInline(String.raw`5\cdot(-1)\cdot(-1)=5=|A|`)}。`,
      ],
    },
    quiz: [
      {
        question: en ? `Find the eigenvalues and eigenvectors of differentiation ${texInline(String.raw`D`)} on ${texInline(String.raw`P[x]_n`)}, where ${texInline(String.raw`n\ge2`)}.` : `求导 ${texInline("D")} 在 ${texInline(String.raw`P[x]_n`)}（${texInline(String.raw`n\ge2`)}）上有哪些特征值和特征向量？`,
        answer: en ? `In the basis ${texInline(String.raw`1,x,\dots,x^{n-1}`)}, the matrix of ${texInline(String.raw`D`)} is strictly upper triangular. Its characteristic polynomial is ${texInline(String.raw`\lambda^n`)}, so ${texInline(String.raw`0`)} is the only eigenvalue. The nonzero solutions of ${texInline(String.raw`Df=0`)} are the nonzero constant polynomials, and ${texInline(String.raw`\dim V_0=1`)}.` : `在基 ${texInline(String.raw`1,x,\dots,x^{n-1}`)} 下 ${texInline("D")} 的矩阵主对角线全为 ${texInline("0")} 且是上三角的，特征多项式是 ${texInline(String.raw`\lambda^n`)}，只有特征值 ${texInline("0")}；${texInline("Df=0")} 的非零 ${texInline("f")} 是非零常数，${texInline("V_0")} 是一维的。`,
      },
      {
        question: en ? `Find the eigenvalues of the transpose map ${texInline(String.raw`T(X)=X^T`)} on ${texInline(String.raw`M_2(\mathbb R)`)}. What is the dimension of each eigenspace?` : `${texInline(String.raw`M_2(\mathbb R)`)} 上的转置变换 ${texInline(String.raw`T(X)=X^T`)} 有哪些特征值？特征子空间各是几维？`,
        answer: en ? `Since ${texInline(String.raw`T^2=E`)}, the only possible eigenvalues are ${texInline(String.raw`\pm1`)}. The ${texInline(String.raw`+1`)} eigenspace consists of symmetric matrices and has dimension 3. The ${texInline(String.raw`-1`)} eigenspace consists of skew-symmetric matrices and has dimension 1. Their direct sum is all of ${texInline(String.raw`M_2(\mathbb R)`)}.` : `${texInline("T^2=E")}，所以特征值只能是 ${texInline(String.raw`\pm1`)}。${texInline(String.raw`\lambda=1`)} 对应对称矩阵，维数 3；${texInline(String.raw`\lambda=-1`)} 对应反对称矩阵，维数 1。${texInline("3+1=4")}，两者铺满 ${texInline("M_2")}。`,
      },
      {
        question: en ? `Do ${texInline(String.raw`A`)} and ${texInline(String.raw`A^T`)} have the same eigenvalues? What about their eigenvectors?` : `${texInline("A")} 与 ${texInline("A^T")} 的特征值相同吗？特征向量呢？`,
        answer: en ? `The eigenvalues agree because ${texInline(String.raw`|\lambda E-A^T|=|\lambda E-A|`)}. The eigenvectors can differ. For ${texInline(String.raw`A=\begin{pmatrix}1&1\\0&2\end{pmatrix}`)}, ${texInline(String.raw`(1,0)^T`)} is an eigenvector for ${texInline(String.raw`1`)}; for ${texInline(String.raw`A^T`)}, ${texInline(String.raw`(1,-1)^T`)} is an eigenvector for ${texInline(String.raw`1`)}.` : `${texInline(String.raw`|\lambda E-A^T|=|\lambda E-A|`)}，特征值相同。特征向量一般不同：${texInline(String.raw`A=\begin{pmatrix}1&1\\0&2\end{pmatrix}`)} 属于 ${texInline("1")} 的是 ${texInline("(1,0)^T")}，${texInline("A^T")} 属于 ${texInline("1")} 的是 ${texInline("(1,-1)^T")}。`,
      },
    ],
    summary: [
      en ? `An eigenvector ${texInline(String.raw`\xi\ne0`)} stays on its original line under ${texInline(String.raw`\sigma`)}: ${texInline(String.raw`\sigma\xi=\lambda_0\xi`)}. Its image can be zero.` : `特征向量是经过 ${texInline(String.raw`\sigma`)} 后仍落在原来直线上的非零向量（像可以为零）：${texInline(String.raw`\sigma\xi=\lambda_0\xi`)}。`,
      en ? `Eigenvalues are the roots of ${texInline(String.raw`|\lambda E-A|`)} in ${texInline(String.raw`P`)}. The eigenspace ${texInline(String.raw`V_{\lambda_0}`)} is the solution space of ${texInline(String.raw`(\lambda_0E-A)x=0`)} in coordinates and can have dimension greater than one.` : `特征值是 ${texInline(String.raw`|\lambda E-A|`)} 在 ${texInline("P")} 中的根；${texInline(String.raw`V_{\lambda_0}`)} 是 ${texInline(String.raw`(\lambda_0E-A)x=0`)} 的解空间，维数可以大于 1。`,
      en ? `Cayley–Hamilton: substituting ${texInline(String.raw`A`)} into its characteristic polynomial gives ${texInline(String.raw`f(A)=O`)}.` : `哈密顿–凯莱定理：${texInline("A")} 是自己特征多项式的根，${texInline("f(A)=O")}。`,
    ],
  });
})();
