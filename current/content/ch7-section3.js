(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("matrix-of-linear-map", {
    number: "§3",
    textbookSection: en ? "The Matrix of a Linear Transformation" : "线性变换的矩阵",
    title: en ? "The Matrix of a Linear Transformation" : "线性变换的矩阵",
    navTitle: en ? "Matrix of a Linear Transformation" : "线性变换的矩阵",
    question: en ? "Why does a change of basis give a similar matrix for the same linear transformation?" : "同一个线性变换换一组基，矩阵为什么变成相似的矩阵？",
    goal: en ? `Write the matrix of a linear transformation in a chosen basis. Use the coordinate formula and the change-of-basis identity ${texInline(String.raw`B=X^{-1}AX`)}. Recognize that similar matrices have the same trace and determinant.` : `会写线性变换在一组基下的矩阵，掌握坐标公式与换基公式 ${texInline("B=X^{-1}AX")}，知道相似矩阵有相同的迹与行列式。`,
    tags: en ? ["matrix representation", "change-of-basis matrix", "similarity"] : ["线性变换的矩阵", "过渡矩阵", "相似"],
    intro:
      en ? `Choose a basis ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)}. Put the coordinates of ${texInline(String.raw`\sigma\varepsilon_j`)} in column ${texInline(String.raw`j`)} to obtain the matrix of ${texInline(String.raw`\sigma`)} in that basis. Changing basis gives a different description of the same transformation. Drag the new basis vectors below. Which features of the matrix change, and which stay the same?` : `取定基 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)}，把 ${texInline(String.raw`\sigma\varepsilon_j`)} 的坐标排成第 ${texInline("j")} 列，就得到 ${texInline(String.raw`\sigma`)} 在这组基下的矩阵。换一组基，${texInline(String.raw`\sigma`)} 本身没有变，记录它的矩阵却变了。下面拖动新基，看矩阵怎样变，又有什么始终不变。`,
    concepts: [
      { label: en ? "Matrix representation" : "矩阵", text: `${texInline(String.raw`\sigma(\varepsilon_1,\dots,\varepsilon_n)=(\varepsilon_1,\dots,\varepsilon_n)A`)}` },
      { label: en ? "Change of basis" : "换基", text: `${texInline(String.raw`(\eta)=(\varepsilon)X\Rightarrow B=X^{-1}AX`)}` },
    ],
    textbook: en ? { reference: "Advanced Algebra (Peking University edition), Chapter 7, §3", items: ["Matrix representation in a basis", "Coordinate formula", "Matrix similarity"] } : { reference: "北大版《高等代数》第七章 §3", items: ["线性变换在一组基下的矩阵", "坐标公式", "相似矩阵"] },
    interactive: { type: "slot", title: en ? "One transformation, two bases" : "同一个 σ，换一组基记录" },
    theory: {
      blocks: [
        {
          title: en ? "Each column records the image of a basis vector" : "矩阵的列是基向量的像的坐标",
          tex: String.raw`\sigma(\varepsilon_1,\dots,\varepsilon_n)=(\varepsilon_1,\dots,\varepsilon_n)A`,
          text: en ? `Column ${texInline(String.raw`j`)} of ${texInline(String.raw`A`)} is the coordinate column of ${texInline(String.raw`\sigma\varepsilon_j`)} in the basis ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)}. If ${texInline(String.raw`\xi`)} has coordinate column ${texInline(String.raw`x`)}, then ${texInline(String.raw`\sigma\xi`)} has coordinate column ${texInline(String.raw`Ax`)}. Any choice of ${texInline(String.raw`n`)} vectors ${texInline(String.raw`\alpha_1,\dots,\alpha_n`)} determines a unique linear transformation with ${texInline(String.raw`\sigma\varepsilon_j=\alpha_j`)} for every ${texInline(String.raw`j`)}. In a fixed basis, linear transformations therefore correspond one-to-one to ${texInline(String.raw`n\times n`)} matrices. This correspondence preserves sums and products, and inverses when they exist.` : `${texInline("A")} 的第 ${texInline("j")} 列是 ${texInline(String.raw`\sigma\varepsilon_j`)} 在 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)} 下的坐标。若 ${texInline(String.raw`\xi`)} 的坐标是列向量 ${texInline("x")}，则 ${texInline(String.raw`\sigma\xi`)} 的坐标是 ${texInline("Ax")}。任给 ${texInline("n")} 个向量 ${texInline(String.raw`\alpha_1,\dots,\alpha_n`)}，有唯一的线性变换使 ${texInline(String.raw`\sigma\varepsilon_j=\alpha_j`)}，所以取定基以后，线性变换与 ${texInline("n")} 阶矩阵一一对应，和、乘积、逆分别对应矩阵的和、乘积、逆。`,
        },
        {
          title: en ? `Change of basis: ${texInline(String.raw`B=X^{-1}AX`)}` : `换基：${texInline("B=X^{-1}AX")}`,
          tex: String.raw`(\eta_1,\dots,\eta_n)=(\varepsilon_1,\dots,\varepsilon_n)X\ \Longrightarrow\ B=X^{-1}AX`,
          text: en ? `The ${texInline(String.raw`j`)}th column of the change-of-basis matrix ${texInline(String.raw`X`)} gives the coordinates of ${texInline(String.raw`\eta_j`)} in the ${texInline(String.raw`\varepsilon`)} basis. Let ${texInline(String.raw`B`)} be the matrix of ${texInline(String.raw`\sigma`)} in the ${texInline(String.raw`\eta`)} basis. Read ${texInline(String.raw`X^{-1}AX`)} from right to left: ${texInline(String.raw`X`)} converts ${texInline(String.raw`\eta`)}-coordinates to ${texInline(String.raw`\varepsilon`)}-coordinates, ${texInline(String.raw`A`)} acts in those coordinates, and ${texInline(String.raw`X^{-1}`)} converts the result back. The matrices representing the same transformation in two bases are similar, so they have the same trace, determinant, and characteristic polynomial.` : `${texInline("X")} 是由 ${texInline(String.raw`\varepsilon`)} 到 ${texInline(String.raw`\eta`)} 的过渡矩阵，第 ${texInline("j")} 列是 ${texInline(String.raw`\eta_j`)} 在 ${texInline(String.raw`\varepsilon`)} 下的坐标；${texInline("B")} 是 ${texInline(String.raw`\sigma`)} 在 ${texInline(String.raw`\eta`)} 下的矩阵。读法：${texInline("X")} 把 ${texInline(String.raw`\eta`)} 坐标翻译成 ${texInline(String.raw`\varepsilon`)} 坐标，${texInline("A")} 在 ${texInline(String.raw`\varepsilon`)} 坐标里作用，${texInline("X^{-1}")} 再翻译回 ${texInline(String.raw`\eta`)} 坐标。同一个线性变换在不同基下的矩阵彼此相似，迹、行列式和特征多项式都相同。`,
        },
        {
          title: en ? "How the right basis simplifies a matrix" : "好的基让矩阵变简单",
          text: en ? `If ${texInline(String.raw`\sigma\eta_j=\lambda_j\eta_j`)}, column ${texInline(String.raw`j`)} of ${texInline(String.raw`B`)} has entry ${texInline(String.raw`\lambda_j`)} in the diagonal position and zero elsewhere. If this holds for every ${texInline(String.raw`\eta_j`)}, then ${texInline(String.raw`B`)} is diagonal. In §4 we look for these vectors; in §5 we ask when they form a basis.` : `若 ${texInline(String.raw`\sigma\eta_j=\lambda_j\eta_j`)}，${texInline("B")} 的第 ${texInline("j")} 列只在对角位置上有数 ${texInline(String.raw`\lambda_j`)}。每个 ${texInline(String.raw`\eta_j`)} 都这样时，${texInline("B")} 是对角矩阵。§4 寻找这样的向量，§5 讨论它们什么时候够组成一组基。`,
        },
      ],
      pitfalls: [
        en ? `Putting the coordinates of ${texInline(String.raw`\sigma\varepsilon_j`)} in rows. This course uses coordinate columns, which become the columns of ${texInline(String.raw`A`)}.` : `把 ${texInline(String.raw`\sigma\varepsilon_j`)} 的坐标写成行。按北大版约定，坐标写成列，依次排成 ${texInline("A")} 的各列。`,
        en ? `Writing ${texInline(String.raw`XAX^{-1}`)} instead of ${texInline(String.raw`B=X^{-1}AX`)}. The columns of ${texInline(String.raw`X`)} record the new basis in the old basis, so ${texInline(String.raw`X`)} acts first on the right.` : `把 ${texInline("B=X^{-1}AX")} 写成 ${texInline("XAX^{-1}")}。${texInline("X")} 的列是新基在旧基下的坐标，${texInline("B")} 在右边先乘 ${texInline("X")}。`,
        en ? "Thinking a change of basis changes the transformation. It changes only the matrix representing it." : "以为换基改变了变换本身。改变的只是记录它的矩阵。",
      ],
    },
    example: {
      title: en ? "Example: The matrix of differentiation in two bases" : "例题：求导在两组基下的矩阵",
      question: en ? `Let ${texInline(String.raw`P[x]_4`)} be the vector space of real polynomials of degree less than 4, including zero. Find the matrix ${texInline(String.raw`M`)} of differentiation ${texInline(String.raw`D`)} in the basis ${texInline(String.raw`1,x,x^2,x^3`)} and its matrix ${texInline(String.raw`N`)} in the basis ${texInline(String.raw`1,x,\tfrac{x^2}{2},\tfrac{x^3}{6}`)}.` : `${texInline(String.raw`P[x]_4`)} 是次数小于 4 的实系数多项式（连同 0）组成的空间。求导 ${texInline("D")} 在基 ${texInline(String.raw`1,x,x^2,x^3`)} 下的矩阵 ${texInline("M")}，在基 ${texInline(String.raw`1,x,\tfrac{x^2}{2},\tfrac{x^3}{6}`)} 下的矩阵 ${texInline("N")}。`,
      choices: [
        { correct: true, text: en ? `The entries immediately above the diagonal of ${texInline(String.raw`M`)} are ${texInline(String.raw`1,2,3`)}, and all other entries are zero. In ${texInline(String.raw`N`)}, those three entries are all ${texInline(String.raw`1`)}.` : `${texInline("M")} 在主对角线上方的一条斜线上依次是 ${texInline("1,2,3")}，其余为 ${texInline("0")}；${texInline("N")} 在这条斜线上全是 ${texInline("1")}。` },
        { text: en ? `The entries immediately below the diagonal of ${texInline(String.raw`M`)} are ${texInline(String.raw`1,2,3`)} (the image coordinates are placed in rows).` : `${texInline("M")} 在主对角线下方的一条斜线上依次是 ${texInline("1,2,3")}（把像的坐标排成了行）。` },
        { text: en ? `${texInline(String.raw`M`)} and ${texInline(String.raw`N`)} are the same because they represent the same ${texInline(String.raw`D`)}.` : `${texInline("M")} 与 ${texInline("N")} 相同，因为它们记录的是同一个 ${texInline("D")}。` },
        { text: en ? `The entries immediately above the diagonal are ${texInline(String.raw`1,2,3`)} in ${texInline(String.raw`M`)} and ${texInline(String.raw`1,\tfrac12,\tfrac16`)} in ${texInline(String.raw`N`)}.` : `${texInline("M")} 在主对角线上方依次是 ${texInline("1,2,3")}；${texInline("N")} 在这条斜线上依次是 ${texInline(String.raw`1,\tfrac12,\tfrac16`)}。` },
      ],
      steps: [
        en ? `Differentiate the basis vectors: ${texInline(String.raw`D1=0,\ Dx=1,\ Dx^2=2x,\ Dx^3=3x^2`)}. The four coordinate columns are ${texInline(String.raw`(0,0,0,0)^T`)}, ${texInline(String.raw`(1,0,0,0)^T`)}, ${texInline(String.raw`(0,2,0,0)^T`)} and ${texInline(String.raw`(0,0,3,0)^T`)}, so ${texInline(String.raw`M=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\\0&0&0&0\end{pmatrix}`)}.` : `${texInline(String.raw`D1=0,\ Dx=1,\ Dx^2=2x,\ Dx^3=3x^2`)}，坐标列依次是 ${texInline(String.raw`(0,0,0,0)^T,(1,0,0,0)^T,(0,2,0,0)^T,(0,0,3,0)^T`)}，所以 ${texInline(String.raw`M=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\\0&0&0&0\end{pmatrix}`)}。`,
        en ? `For the new basis ${texInline(String.raw`\eta_1,\dots,\eta_4`)}, we have ${texInline(String.raw`D\eta_1=0`)}, ${texInline(String.raw`D\eta_2=\eta_1`)}, ${texInline(String.raw`D\tfrac{x^2}{2}=x=\eta_2`)} and ${texInline(String.raw`D\tfrac{x^3}{6}=\tfrac{x^2}{2}=\eta_3`)}. Thus the three entries immediately above the diagonal of ${texInline(String.raw`N`)} are all ${texInline(String.raw`1`)}.` : `新基 ${texInline(String.raw`\eta_1,\dots,\eta_4`)}：${texInline(String.raw`D\eta_1=0,\ D\eta_2=\eta_1,\ D\tfrac{x^2}{2}=x=\eta_2,\ D\tfrac{x^3}{6}=\tfrac{x^2}{2}=\eta_3`)}，所以 ${texInline("N")} 在主对角线上方全是 ${texInline("1")}。`,
        en ? `The change-of-basis matrix is ${texInline(String.raw`X=\operatorname{diag}(1,1,\tfrac12,\tfrac16)`)}. As a check of ${texInline(String.raw`N=X^{-1}MX`)}, the entry in row 3, column 4 is ${texInline(String.raw`2\cdot3\cdot\tfrac16=1`)}.` : `过渡矩阵 ${texInline(String.raw`X=\operatorname{diag}(1,1,\tfrac12,\tfrac16)`)}，验证 ${texInline(String.raw`N=X^{-1}MX`)}：例如第 3 行第 4 列是 ${texInline(String.raw`2\cdot3\cdot\tfrac16=1`)}。`,
        en ? `In this basis, ${texInline(String.raw`D`)} sends each basis vector after the first to its predecessor, and sends the first to zero. Reverse the basis order to ${texInline(String.raw`\tfrac{x^3}{6},\tfrac{x^2}{2},x,1`)}: the ones move immediately below the diagonal. This is the Jordan block ${texInline(String.raw`J(0,4)`)} in the convention of §8.` : `${texInline("N")} 中 ${texInline("D")} 把每个基向量送到前一个。把这组基倒过来排成 ${texInline(String.raw`\tfrac{x^3}{6},\tfrac{x^2}{2},x,1`)}，${texInline("1")} 就移到主对角线下方，这正是 §8 的若尔当块 ${texInline("J(0,4)")}。`,
      ],
    },
    quiz: [
      {
        question: en ? `The matrix of ${texInline(String.raw`\sigma`)} in one basis is the identity ${texInline(String.raw`E`)}. What is its matrix in another basis? What transformation is ${texInline(String.raw`\sigma`)}?` : `${texInline(String.raw`\sigma`)} 在某组基下的矩阵是单位矩阵 ${texInline("E")}。${texInline(String.raw`\sigma`)} 在其他基下的矩阵是什么？${texInline(String.raw`\sigma`)} 是什么变换？`,
        answer: en ? `${texInline(String.raw`X^{-1}EX=E`)}, so its matrix is ${texInline(String.raw`E`)} in every basis. The map ${texInline(String.raw`\sigma`)} is the identity transformation.` : `${texInline("X^{-1}EX=E")}，在任何基下都是 ${texInline("E")}；${texInline(String.raw`\sigma`)} 是单位变换。`,
      },
      {
        question: en ? "Why do similar matrices have the same trace?" : "为什么相似矩阵的迹相同？",
        answer: en ? `Similar matrices have the same characteristic polynomial: ${texInline(String.raw`|\lambda E-X^{-1}AX|=|X^{-1}(\lambda E-A)X|=|\lambda E-A|`)}. The trace is the negative of the coefficient of ${texInline(String.raw`\lambda^{n-1}`)}. Geometrically, the two matrices represent the same transformation in different bases.` : `${texInline(String.raw`|\lambda E-X^{-1}AX|=|X^{-1}(\lambda E-A)X|=|\lambda E-A|`)}，特征多项式相同；迹是 ${texInline(String.raw`\lambda^{n-1}`)} 项系数的相反数。从几何上看，它们记录的是同一个线性变换。`,
      },
      {
        question: en ? `Can a 90° rotation on ${texInline(String.raw`\mathbb R^2`)} have a diagonal matrix in any real basis?` : `${texInline(String.raw`\mathbb R^2`)} 上旋转 90° 的变换，在某组实基下的矩阵能是对角矩阵吗？`,
        answer: en ? `No. A diagonal matrix would require ${texInline(String.raw`\sigma\eta_1=\lambda_1\eta_1`)}, so the line spanned by ${texInline(String.raw`\eta_1`)} would map into itself. A 90° rotation sends every line through the origin to a different line.` : `不能。对角就意味着 ${texInline(String.raw`\sigma\eta_1=\lambda_1\eta_1`)}，有一条直线被保持；旋转 90° 把每条过原点的直线都转走了。`,
      },
      {
        question: en ? `In the lab, replace ${texInline(String.raw`\eta_1`)} with ${texInline(String.raw`2\eta_1`)} while keeping ${texInline(String.raw`\eta_2`)} fixed. How do the four entries of ${texInline(String.raw`B`)} change?` : `在实验中把 ${texInline(String.raw`\eta_1`)} 换成 ${texInline(String.raw`2\eta_1`)}、${texInline(String.raw`\eta_2`)} 不动，${texInline("B")} 的四个元素怎样变化？`,
        answer: en ? `The diagonal entries stay the same. Multiply ${texInline(String.raw`b_{21}`)} by 2 and divide ${texInline(String.raw`b_{12}`)} by 2: ${texInline(String.raw`\sigma(2\eta_1)=b_{11}(2\eta_1)+2b_{21}\eta_2`)}, while the coefficient of ${texInline(String.raw`\eta_1`)} in ${texInline(String.raw`\sigma\eta_2`)} halves when written against ${texInline(String.raw`2\eta_1`)}.` : `对角元不变，${texInline("b_{21}")} 乘 2，${texInline("b_{12}")} 除以 2：${texInline(String.raw`\sigma(2\eta_1)=b_{11}(2\eta_1)+2b_{21}\eta_2`)}，而 ${texInline(String.raw`\sigma\eta_2`)} 用 ${texInline(String.raw`2\eta_1`)} 表示时系数减半。`,
      },
    ],
    summary: [
      en ? `Column ${texInline(String.raw`j`)} of the matrix ${texInline(String.raw`A`)} of ${texInline(String.raw`\sigma`)} in the ${texInline(String.raw`\varepsilon`)} basis records ${texInline(String.raw`\sigma\varepsilon_j`)} in that basis. Multiply ${texInline(String.raw`A`)} by the coordinate column of ${texInline(String.raw`\xi`)} to get the coordinates of ${texInline(String.raw`\sigma\xi`)}.` : `${texInline(String.raw`\sigma`)} 在基 ${texInline(String.raw`\varepsilon`)} 下的矩阵 ${texInline("A")}：第 ${texInline("j")} 列是 ${texInline(String.raw`\sigma\varepsilon_j`)} 的坐标；${texInline(String.raw`\sigma\xi`)} 的坐标等于 ${texInline("A")} 乘 ${texInline(String.raw`\xi`)} 的坐标。`,
      en ? `When ${texInline(String.raw`(\eta)=(\varepsilon)X`)}, the new matrix is ${texInline(String.raw`B=X^{-1}AX`)}. Matrices of one transformation in different bases are similar; trace and determinant are unchanged.` : `${texInline(String.raw`(\eta)=(\varepsilon)X`)} 时 ${texInline("B=X^{-1}AX")}：同一线性变换在不同基下的矩阵相似，迹与行列式不变。`,
      en ? `The matrix is diagonal when each basis vector is mapped into its own line, including when its image is zero. This is the starting point for §4 and §5.` : `基向量都落在被 ${texInline(String.raw`\sigma`)} 保持的直线上时，矩阵成为对角矩阵，这是 §4、§5 的出发点。`,
    ],
  });
})();
