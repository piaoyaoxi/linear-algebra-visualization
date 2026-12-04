(() => {
  const tr = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter4Section("matrix-product-determinant-rank", {
    englishExtras: { ponders: [{
 q: `Can ${texInline(String.raw`\operatorname{rank}(AB)`)} be strictly smaller than both ${texInline(String.raw`\operatorname{rank}(A)`)} and ${texInline(String.raw`\operatorname{rank}(B)`)}?`,
 a: `Yes. The matrices ${texInline(String.raw`A=\begin{pmatrix}1&0\\0&0\end{pmatrix},\ B=\begin{pmatrix}0&0\\0&1\end{pmatrix}`)} both have rank 1, but ${texInline("AB=0")} has rank 0.`,
}] },
    number: "§3",
    textbookSection: tr("矩阵乘积的行列式与秩", "Determinant and Rank of a Matrix Product"),
    title: tr("矩阵乘积的行列式与秩", "Determinant and Rank of a Matrix Product"),
    navTitle: tr("乘积的行列式与秩", "Determinant and Rank of a Product"),
    question: tr("连续施加两个矩阵后，面积倍率怎样累积？已经丢失的独立方向还能被后面的矩阵恢复吗？", "How do area scale factors combine when you apply two matrices in succession? Can the second matrix recover any independent directions lost in the first step?"),
    goal: tr("把行列式读成有向面积倍率，把秩读成输出中保留下来的独立方向数；再用连续变换理解乘积行列式与乘积秩的约束。", "Interpret the determinant as a signed area scale factor and rank as the number of independent output directions. Use successive transformations to see how both quantities behave under multiplication."),
    tags: [tr("有向面积", "Signed area"), tr("乘积行列式", "Determinant of a product"), tr("秩", "Rank"), tr("秩瓶颈", "Rank bound")],
    intro:
      tr("矩阵乘积表示过程的复合。沿着复合过程追踪两个量：行列式记录面积或体积被放大多少以及方向是否翻转；秩记录输出还能沿多少个独立方向变化。倍率可以继续相乘，丢掉的方向却不会凭空回来。", "A matrix product represents a composition. Track two quantities as you apply the two maps: the determinant records the factor by which area or volume scales and whether orientation reverses, and the rank counts the independent directions in the output. Scale factors multiply, but a later map cannot recover a lost direction."),
    concepts: [
      {
        label: tr("有向面积", "Signed area"),
        text: tr(`${texInline("\\det(A)")} 的绝对值是二维面积倍率；正负号记录方向是否翻转。`, `The absolute value of ${texInline("\\det(A)")} is the area scale factor in two dimensions. Its sign records whether orientation is preserved or reversed when the determinant is nonzero.`),
      },
      {
        label: tr("乘积行列式", "Determinant of a product"),
        text: tr(`${texInline("\\det(AB)=\\det(A)\\det(B)")}；连续两步的面积倍率依次相乘。`, `For square matrices of the same size, ${texInline("\\det(AB)=\\det(A)\\det(B)")}. The area scale factors of successive transformations multiply.`),
      },
      {
        label: tr("秩", "Rank"),
        text: tr(`${texInline("\\operatorname{rank}(A)")} 是列空间的维数，也等于行空间的维数。`, `The rank ${texInline("\\operatorname{rank}(A)")} is the dimension of the column space, which equals the dimension of the row space.`),
      },
      {
        label: tr("方阵的临界状态", "When a square matrix loses rank"),
        text: tr(`对 ${texInline("n")} 阶矩阵，${texInline("\\det(A)\\ne0")} 等价于 ${texInline("\\operatorname{rank}(A)=n")}；行列式为 0 时至少丢掉一个方向。`, `For an ${texInline("n")}-by-${texInline("n")} matrix, ${texInline("\\det(A)\\ne0")} if and only if ${texInline("\\operatorname{rank}(A)=n")}. A zero determinant means at least one dimension is lost.`),
      },
      {
        label: tr("秩瓶颈", "Rank bound for a product"),
        text: `${texInline("\\operatorname{rank}(AB)\\leq\\min\\{\\operatorname{rank}(A),\\operatorname{rank}(B)\\}")}${tr("。", ".")}`,
      },
      {
        label: tr("可逆因子保持秩", "Invertible factors preserve rank"),
        text: tr(`若 ${texInline("A")} 可逆，则 ${texInline("\\operatorname{rank}(AB)=\\operatorname{rank}(B)")}；若 ${texInline("B")} 可逆，则 ${texInline("\\operatorname{rank}(AB)=\\operatorname{rank}(A)")}。`, `If ${texInline("A")} is invertible, then ${texInline("\\operatorname{rank}(AB)=\\operatorname{rank}(B)")}. If ${texInline("B")} is invertible, then ${texInline("\\operatorname{rank}(AB)=\\operatorname{rank}(A)")}.`),
      },
    ],
    textbook: {
      reference: tr("北大版《高等代数》第四章", "Higher Algebra (Peking University edition), Chapter 4"),
      page: "",
      items: [
        tr("矩阵乘积的行列式", "Determinant of a matrix product"),
        tr("行列式为零与列向量相关", "Zero determinant and linearly dependent columns"),
        tr("矩阵的行秩、列秩与秩", "Row rank, column rank, and rank"),
        tr("乘积的秩不等式", "Rank inequality for a product"),
        tr("可逆矩阵乘法对秩的保持", "Preservation of rank under multiplication by an invertible matrix"),
      ],
    },
    interactive: {
      type: "rank",
      title: tr("连续作用两个矩阵", "Compose Two Matrix Transformations"),
      description: tr("同步播放 AB 与 BA，比较形状与面积倍率；再让 A 作用在 B 压出的直线上，看丢掉的方向能否找回。", "Play AB and BA side by side to compare their shapes and area scale factors. Then apply A to the line produced by B and see whether the lost dimension can be recovered."),
    },
    example: {
      title: tr("例题：不展开乘积，判断行列式与秩", "Worked Example: Find the Determinant and Rank Without Expanding the Product"),
      question: tr(`设 ${texInline("A=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}，${texInline("B=\\begin{bmatrix}1&1\\\\2&2\\end{bmatrix}")}。不必先算出 ${texInline("AB")} 的全部元素，判断 ${texInline("\\det(AB)")} 与 ${texInline("\\operatorname{rank}(AB)")}。`, `Let ${texInline("A=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")} and ${texInline("B=\\begin{bmatrix}1&1\\\\2&2\\end{bmatrix}")}. Without computing all the entries of ${texInline("AB")}, find ${texInline("\\det(AB)")} and ${texInline("\\operatorname{rank}(AB)")}.`),
      choices: [
        {
          correct: true,
          text: tr(`${texInline("\\det(AB)=0")}，且 ${texInline("\\operatorname{rank}(AB)=1")}；${texInline("B")} 的两列相同，而 ${texInline("A")} 可逆。`, `${texInline("\\det(AB)=0")} and ${texInline("\\operatorname{rank}(AB)=1")}: the columns of ${texInline("B")} are equal, and ${texInline("A")} is invertible.`),
        },
        {
          text: tr(`${texInline("\\det(AB)=4")}，且 ${texInline("\\operatorname{rank}(AB)=2")}；${texInline("A")} 的行列式会把 ${texInline("B")} 的秩也放大两倍。`, `${texInline("\\det(AB)=4")} and ${texInline("\\operatorname{rank}(AB)=2")}: the determinant of ${texInline("A")} doubles the rank of ${texInline("B")}.`),
        },
        {
          text: tr(`${texInline("\\det(AB)=0")}，但 ${texInline("\\operatorname{rank}(AB)=0")}；行列式为 0 就意味着零矩阵。`, `${texInline("\\det(AB)=0")} and ${texInline("\\operatorname{rank}(AB)=0")}: a zero determinant means the matrix is zero.`),
        },
        {
          text: tr(`必须完整计算 ${texInline("AB")} 后才能判断，单看两个因子无法得到任何结论。`, `You have to compute all of ${texInline("AB")}; the two factors alone tell you nothing.`),
        },
      ],
      steps: [
        tr(`先看 ${texInline("B")}：两列都等于 ${texInline("(1,2)^T")}，所以 ${texInline("\\operatorname{rank}(B)=1")} 且 ${texInline("\\det(B)=0")}。`, `Start with ${texInline("B")}. Both columns equal ${texInline("(1,2)^T")}, so ${texInline("\\operatorname{rank}(B)=1")} and ${texInline("\\det(B)=0")}.`),
        tr(`由乘积行列式，${texInline("\\det(AB)=\\det(A)\\det(B)=2\\cdot0=0")}。`, `By the product rule for determinants, ${texInline("\\det(AB)=\\det(A)\\det(B)=2\\cdot0=0")}.`),
        tr(`${texInline("A")} 的行列式为 ${texInline("2\\ne0")}，所以 ${texInline("A")} 可逆。可逆的左因子只改变方向和尺度，不改变 ${texInline("B")} 已有的独立方向数。`, `The determinant of ${texInline("A")} is ${texInline("2\\ne0")}, so ${texInline("A")} is invertible. An invertible left factor may change lengths and directions, but it preserves the dimension of the image of ${texInline("B")}.`),
        tr(`因此 ${texInline("\\operatorname{rank}(AB)=\\operatorname{rank}(B)=1")}。`, `Therefore, ${texInline("\\operatorname{rank}(AB)=\\operatorname{rank}(B)=1")}.`),
        tr(`结论来自结构：面积已经在 ${texInline("B")} 这一步降为 0；${texInline("A")} 可以移动那条输出直线，却不能把它重新撑成平面。`, `Area drops to zero when ${texInline("B")} acts. The matrix ${texInline("A")} can change the direction of the resulting line, but it cannot turn the line back into a plane.`),
      ],
    },
    quiz: [
      {
        question: tr(`二维矩阵的 ${texInline("\\det(A)=-3")} 表示什么？`, `What does ${texInline("\\det(A)=-3")} mean for a transformation of the plane?`),
        answer: tr("面积放大为原来的 3 倍，同时方向发生翻转。", "It scales areas by a factor of 3 and reverses orientation."),
      },
      {
        question: tr(`${texInline("\\det(A)=1")} 是否说明 ${texInline("A")} 没有改变图形？`, `Does ${texInline("\\det(A)=1")} tell you that ${texInline("A")} leaves every shape unchanged?`),
        answer: tr("不说明。剪切或一方向放大、另一方向缩小都可能保持面积 1。", "No. A shear, or a stretch in one direction offset by a shrink in the other, can preserve area."),
      },
      {
        question: tr(`在二维中，${texInline("\\det(A)")} 连续趋近 0 时，秩会怎样变化？`, `How does rank behave as ${texInline("\\det(A)")} approaches zero along a continuous family of 2-by-2 matrices?`),
        answer: tr("只要行列式仍非零，秩仍是 2；到达行列式恰为 0 的临界状态时，秩才降为 1 或 0。", "Wherever the determinant is nonzero, the rank is 2. Where the determinant reaches zero, the rank is 1 or 0."),
      },
      {
        question: tr(`若 ${texInline("\\operatorname{rank}(B)=1")}，是否可能有 ${texInline("\\operatorname{rank}(AB)=2")}？`, `If ${texInline("\\operatorname{rank}(B)=1")}, can ${texInline("\\operatorname{rank}(AB)=2")}?`),
        answer: tr(`不可能。${texInline("B")} 的输出已经限制在一条线，${texInline("A")} 只能把这条线变成另一条线或一个点。`, `No. The image of ${texInline("B")} is a line through the origin. The matrix ${texInline("A")} maps that line to a line through the origin or to the origin itself.`),
      },
    ],
    summary: [
      tr("行列式的绝对值记录面积倍率，符号记录方向；行列式为 0 是坍缩的临界信号。", "The magnitude of the determinant gives the area scale factor; its sign gives the orientation when nonzero. A zero determinant signals collapse."),
      tr(`连续变换的面积倍率相乘，所以 ${texInline("\\det(AB)=\\det(A)\\det(B)")}。${texInline("A")}、${texInline("B")} 是同阶方阵时，${texInline("AB")} 与 ${texInline("BA")} 一般不相等，行列式却都等于 ${texInline("\\det A\\cdot\\det B")}。`, `Successive area scale factors multiply, and the signed version is ${texInline("\\det(AB)=\\det(A)\\det(B)")}. For square matrices ${texInline("A")} and ${texInline("B")} of the same size, ${texInline("AB")} and ${texInline("BA")} need not be equal, but both determinants equal ${texInline("\\det A\\cdot\\det B")}.`),
      tr("秩是输出中保留下来的独立方向数；行秩与列秩相等。", "Rank is the dimension of the image. Row rank and column rank are equal."),
      tr(`乘积受最窄的一步限制：${texInline("\\operatorname{rank}(AB)")} 不超过两个因子的秩；可逆因子则保持另一因子的秩。`, `The rank ${texInline("\\operatorname{rank}(AB)")} is at most the rank of either factor. An invertible factor preserves the rank of the other factor.`),
    ],
    exercises: [
      tr(`构造三个不同的 2 阶矩阵，使它们的行列式都为 1，但分别表现为单位变换、剪切和非等比例缩放。`, `Construct three distinct 2-by-2 matrices with determinant 1: an identity, a shear, and a scaling that stretches by different factors along the two axes.`),
      tr(`取秩为 1 的矩阵 ${texInline("B")}，分别选择可逆 ${texInline("A")} 和不可逆 ${texInline("A")}，验证 ${texInline("\\operatorname{rank}(AB)")} 只能保持或下降。`, `Choose a rank-one matrix ${texInline("B")}. Try both an invertible and a singular choice of ${texInline("A")}. Verify that ${texInline("\\operatorname{rank}(AB)")} cannot exceed the rank of the second factor.`),
    ],
  });
})();
