defineChapter6Section("basis-coordinates", window.LAI18n?.english ? {
  number: "§3",
  textbookSection: "Dimension, Bases, and Coordinates",
  title: "Dimension, Bases, and Coordinates",
  navTitle: "Dimension, Bases, and Coordinates",
  question: "Once you choose a basis, how does an abstract vector become a list of numbers? Why is that list unique?",
  goal: "Understand bases, dimension, and coordinates. Use coordinates to test polynomials or matrices for linear dependence, and find the coordinates of a vector in a given basis.",
  tags: ["basis", "dimension", "coordinates", "finite-dimensional", "infinite-dimensional"],
  intro: `With the basis ${texInline(String.raw`1,x,x^2`)} of ${texInline(String.raw`P[x]_3`)}, a polynomial ${texInline(String.raw`a_0+a_1x+a_2x^2`)} becomes the point ${texInline(String.raw`(a_0,a_1,a_2)`)} in three-dimensional coordinate space. Coordinates preserve addition and scalar multiplication, so you can read linear relations between the polynomials directly from their coordinate vectors.`,
  concepts: [
    { label: "Basis", text: "A linearly independent list of vectors spanning the whole space." },
    { label: "Coordinates", text: "The unique coefficients that express a vector as a linear combination of an ordered basis." },
  ],
  textbook: { reference: "Higher Algebra (Peking University edition), Chapter 6, §3", items: ["Linear independence and span", "Bases and dimension", "Coordinates", "Finite- and infinite-dimensional spaces"] },
  interactive: { type: "slot", title: "Polynomials and their coordinate points" },
  theory: {
    blocks: [
      {
        title: "Bases and dimension",
        tex: String.raw`V=L(\varepsilon_1,\dots,\varepsilon_n),\qquad \varepsilon_1,\dots,\varepsilon_n\ \text{linearly independent}`,
        text: `Under these conditions, ${texInline("\\varepsilon_1,\\dots,\\varepsilon_n")} is a basis of ${texInline("V")} and ${texInline("\\dim V=n")}. The space ${texInline("P[x]_n")} has basis ${texInline("1,x,\\dots,x^{n-1}")} and dimension ${texInline("n")}. The matrix space ${texInline("P^{m\\times n}")} has the matrix units ${texInline("E_{ij}")} as a basis and has dimension ${texInline("mn")}. In contrast, any finite list of polynomials has bounded degree and cannot span all of ${texInline("P[x]")}, so that space is infinite-dimensional.`,
      },
      {
        title: "Coordinates",
        tex: String.raw`\alpha=a_1\varepsilon_1+a_2\varepsilon_2+\cdots+a_n\varepsilon_n\ \longleftrightarrow\ (a_1,a_2,\dots,a_n)`,
        text: `The basis vectors are linearly independent, so the coefficients in this expansion are unique. They are the coordinates of ${texInline("\\alpha")} in the given basis. Their order matters: swapping two basis vectors swaps the corresponding coordinates.`,
      },
      {
        title: "Testing dependence in coordinates",
        tex: String.raw`k_1\alpha_1+\cdots+k_s\alpha_s=0\iff k_1X_1+\cdots+k_sX_s=0`,
        text: `Here ${texInline("X_i")} is the coordinate vector of ${texInline("\\alpha_i")} in one fixed basis. The coordinate map preserves linear combinations and is one-to-one. Thus the original vectors are linearly dependent exactly when their coordinate vectors are. In an ${texInline("n")}-dimensional space, a list is a basis exactly when it has ${texInline("n")} vectors and its coordinate matrix has rank ${texInline("n")}. For this square matrix, a nonzero determinant is an equivalent test.`,
      },
    ],
    pitfalls: [
      "Counting entries is not the same as finding the dimension. A real symmetric 2 × 2 matrix has four entries, but only three can vary independently.",
      "Coordinates are relative to a choice of basis and its order.",
      "Three polynomials may be dependent even if no two are scalar multiples. The preset shows an example.",
    ],
  },
  example: {
    title: "Worked example: Testing a basis and finding coordinates",
    question: `Do ${texInline("1+x,\\ x+x^2,\\ 1+x^2")} form a basis of ${texInline("P[x]_3")}? If so, find the coordinates of ${texInline("2+3x+x^2")} in that basis.`,
    choices: [
      { text: `No. The polynomial ${texInline("1+x^2")} is a linear combination of the first two.` },
      { text: `Yes. The coordinates are ${texInline("(1,1,1)")}.` },
      { text: `Yes. The coordinates are ${texInline("(2,3,1)")}.` },
      { correct: true, text: `Yes. The coordinates are ${texInline("(2,1,0)")}.` },
    ],
    steps: [
      `In the basis ${texInline("1,x,x^2")}, the three coordinate vectors are ${texInline("(1,1,0),(0,1,1),(1,0,1)")}. The coordinate matrix has determinant ${texInline("2\\ne0")}, so the three are independent. Since ${texInline("\\dim P[x]_3=3")}, they form a basis.`,
      `Write ${texInline("2+3x+x^2=a(1+x)+b(x+x^2)+c(1+x^2)")}. Comparing coefficients gives ${texInline("a+c=2,\\ a+b=3,\\ b+c=1")}.`,
      `Adding the three equations gives ${texInline("a+b+c=3")}, hence ${texInline("a=2,\\ b=1,\\ c=0")}.`,
      `Check: ${texInline("2(1+x)+(x+x^2)=2+3x+x^2")}. The new coordinates ${texInline("(2,1,0)")} differ from ${texInline("(2,3,1)")}, the coordinates in ${texInline("1,x,x^2")}.`,
    ],
  },
  quiz: [
    { question: "What is the dimension of the space of real symmetric 2 × 2 matrices?", answer: `Three. One basis is ${texInline("E_{11},\\ E_{22},\\ E_{12}+E_{21}")}. The two diagonal entries and one off-diagonal entry determine the matrix.` },
    { question: `What is the dimension of ${texInline("\\mathbb C")} over ${texInline("\\mathbb R")}? What is its dimension over ${texInline("\\mathbb C")}?`, answer: `Two and one, respectively. Over ${texInline("\\mathbb R")}, use ${texInline("1,\\mathrm i")}; over ${texInline("\\mathbb C")}, any single nonzero complex number is a basis.` },
    { question: `Why does ${texInline("P[x]")} have no finite basis?`, answer: `Take any finite list of polynomials and choose an upper bound ${texInline("m")} for their degrees. A linear combination still has degree at most ${texInline("m")} if it is nonzero. In particular, the list cannot span ${texInline("x^{m+1}")}.` },
    { question: `In the lab, if you move the coordinate point for ${texInline("p_3")} to ${texInline("(-1,-\\tfrac12,-\\tfrac12)")}, do the three polynomials form a basis?`, answer: `No. The coordinate relation ${texInline("(-1,-\\tfrac12,-\\tfrac12)=(1,0,2)-\\tfrac12(4,1,5)")} gives ${texInline("p_3=p_1-\\tfrac12p_2")}. The three points and the origin lie in a plane.` },
  ],
  summary: [
    "A basis is linearly independent and spans the whole space. The number of vectors in a finite basis is the dimension.",
    "In an ordered basis, each vector has unique coordinates, and the coordinate map preserves vector operations.",
    "Test abstract vectors for linear dependence by testing their coordinate vectors.",
  ],
} : {
  number: "§3",
  textbookSection: "维数·基与坐标",
  title: "维数·基与坐标",
  navTitle: "维数·基与坐标",
  question: "选定一组基以后，抽象向量怎样变成一列数？这列数为什么唯一？",
  goal: "理解基、维数与坐标；会把多项式、矩阵的线性相关问题转化为坐标的线性相关问题；会求向量在给定基下的坐标。",
  tags: ["基", "维数", "坐标", "有限维", "无限维"],
  intro:
    `在 ${texInline(String.raw`P[x]_3`)} 中取基 ${texInline(String.raw`1,x,x^2`)}，多项式 ${texInline(String.raw`a_0+a_1x+a_2x^2`)} 就对应三维空间中的点 ${texInline(String.raw`(a_0,a_1,a_2)`)}。坐标保持加法与数乘，所以多项式之间的线性关系，都能在坐标空间里直接看出来。`,
  concepts: [
    { label: "基", text: "线性无关、并且能线性表出空间中每个向量的有序向量组。" },
    { label: "坐标", text: "向量由一组基线性表出时唯一的系数组。" },
  ],
  textbook: { reference: "北大版《高等代数》第六章 §3", items: ["线性无关与线性表出", "基与维数", "坐标", "有限维与无限维"] },
  interactive: { type: "slot", title: "多项式与它的坐标点" },
  theory: {
    blocks: [
      {
        title: "基与维数",
        tex: String.raw`V=L(\varepsilon_1,\dots,\varepsilon_n),\qquad \varepsilon_1,\dots,\varepsilon_n\ \text{线性无关}`,
        text: `这时 ${texInline("\\varepsilon_1,\\dots,\\varepsilon_n")} 是 ${texInline("V")} 的一组基，${texInline("\\dim V=n")}。${texInline("P[x]_n")} 有基 ${texInline("1,x,\\dots,x^{n-1}")}，维数 ${texInline("n")}；${texInline("P^{m\\times n}")} 有基 ${texInline("E_{ij}")}，维数 ${texInline("mn")}。有限个多项式的次数有上界，张不满全体多项式，所以 ${texInline("P[x]")} 是无限维的。`,
      },
      {
        title: "坐标",
        tex: String.raw`\alpha=a_1\varepsilon_1+a_2\varepsilon_2+\cdots+a_n\varepsilon_n\ \longleftrightarrow\ (a_1,a_2,\dots,a_n)`,
        text: `基线性无关，所以这种表法唯一，系数组称为 ${texInline("\\alpha")} 在这组基下的坐标。基是有序的：交换两个基向量，坐标的两个分量也随之交换。`,
      },
      {
        title: "相关性可以在坐标里判断",
        tex: String.raw`k_1\alpha_1+\cdots+k_s\alpha_s=0\iff k_1X_1+\cdots+k_sX_s=0`,
        text: `${texInline("X_i")} 是 ${texInline("\\alpha_i")} 的坐标。坐标保持加法与数乘，所以一组向量线性相关，当且仅当它们的坐标向量线性相关。判断几个多项式或矩阵是否构成基，就化为求坐标矩阵的秩或行列式。`,
      },
    ],
    pitfalls: [
      "维数与“看起来有几个数”不同：2 阶实对称矩阵有 4 个元素，所成空间的维数是 3。",
      "坐标依赖于基和基的顺序，离开基谈坐标没有意义。",
      "三个多项式两两不成比例，仍可能线性相关：实验中预设的三条曲线就是例子。",
    ],
  },
  example: {
    title: "例题：判断基并求坐标",
    question: `${texInline("1+x,\\ x+x^2,\\ 1+x^2")} 是 ${texInline("P[x]_3")} 的一组基吗？若是，求 ${texInline("2+3x+x^2")} 在这组基下的坐标。`,
    choices: [
      { text: `不是基，因为 ${texInline("1+x^2")} 能由前两个表出。` },
      { text: `是基，坐标为 ${texInline("(1,1,1)")}。` },
      { text: `是基，坐标为 ${texInline("(2,3,1)")}。` },
      { correct: true, text: `是基，坐标为 ${texInline("(2,1,0)")}。` },
    ],
    steps: [
      `在基 ${texInline("1,x,x^2")} 下，三个多项式的坐标是 ${texInline("(1,1,0),(0,1,1),(1,0,1)")}，坐标矩阵的行列式为 ${texInline("2\\ne0")}，三者线性无关；${texInline("\\dim P[x]_3=3")}，所以它们是一组基。`,
      `设 ${texInline("2+3x+x^2=a(1+x)+b(x+x^2)+c(1+x^2)")}，比较系数：${texInline("a+c=2,\\ a+b=3,\\ b+c=1")}。`,
      `三式相加得 ${texInline("a+b+c=3")}，于是 ${texInline("a=2,\\ b=1,\\ c=0")}。`,
      `验证：${texInline("2(1+x)+(x+x^2)=2+3x+x^2")}。新坐标 ${texInline("(2,1,0)")} 与它在 ${texInline("1,x,x^2")} 下的坐标 ${texInline("(2,3,1)")} 不同。`,
    ],
  },
  quiz: [
    {
      question: "2 阶实对称矩阵构成的空间维数是多少？",
      answer: `3。基可取 ${texInline("E_{11},\\ E_{22},\\ E_{12}+E_{21}")}：对称矩阵由两个对角元和一个非对角元决定。`,
    },
    {
      question: `${texInline("\\mathbb C")} 看成 ${texInline("\\mathbb R")} 上的线性空间和看成 ${texInline("\\mathbb C")} 上的线性空间，维数分别是多少？`,
      answer: `2 和 1。在 ${texInline("\\mathbb R")} 上可取基 ${texInline("1,\\mathrm i")}；在 ${texInline("\\mathbb C")} 上任何一个非零复数单独构成基。`,
    },
    {
      question: `为什么全体多项式 ${texInline("P[x]")} 没有有限的基？`,
      answer: `任取有限个多项式，设最高次数为 ${texInline("m")}，它们的线性组合次数都不超过 ${texInline("m")}，表不出 ${texInline("x^{m+1}")}。`,
    },
    {
      question: `实验中把 ${texInline("p_3")} 的坐标点拖到 ${texInline("(-1,-\\tfrac12,-\\tfrac12)")}，三个多项式还是基吗？`,
      answer: `不是。${texInline("(-1,-\\tfrac12,-\\tfrac12)=(1,0,2)-\\tfrac12(4,1,5)")}，即 ${texInline("p_3=p_1-\\tfrac12p_2")}，三个坐标点与原点共面。`,
    },
  ],
  summary: [
    "基 = 线性无关 + 能表出全部向量；维数是基所含向量的个数。",
    "取定有序基，每个向量对应唯一的坐标，并且坐标保持运算。",
    "抽象向量的线性相关，归结为坐标的线性相关。",
  ],
});
