(() => {
  const matrixText = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter4Section("matrix-language", {
    englishExtras: { ponders: [{
      q: `How does a ${texInline(String.raw`3\times1`)} matrix differ from a ${texInline(String.raw`1\times3`)} matrix?`,
      a: "The first is a column vector (3 rows and 1 column); the second is a row vector (1 row and 3 columns). Their dimensions differ, so the matrices cannot be equal even if their entries appear in the same order.",
    }] },
    number: "§1",
    textbookSection: matrixText("矩阵概念的一些背景", "Background and Motivation for Matrices"),
    title: matrixText("矩阵概念的一些背景", "Background and Motivation for Matrices"),
    navTitle: matrixText("矩阵概念背景", "Matrix Notation"),
    question: matrixText("矩阵为什么会出现？一张有行有列的数字表，怎样同时记录数据、方程组和方向变化？", "Why do matrices arise? How can the same rectangular array represent data, equations, or the effect of a transformation?"),
    goal: matrixText("读懂矩阵的行、列、阶、元素与相等；理解矩阵尺寸和输入输出维数的关系；最后从两列读出二维变换对基本方向的作用。", "Read a matrix’s rows, columns, dimensions, and entries; test matrices for equality; connect matrix dimensions to input and output dimensions; and read a plane transformation from its two columns."),
    tags: [matrixText("行列与阶", "Rows, columns, and dimensions"), matrixText("位置结构", "Position of entries"), matrixText("输入输出", "Inputs and outputs"), matrixText("先看列", "Read the columns")],
    intro:
      matrixText("矩阵把一组彼此相关的数字连同它们的位置一起保存下来。行和列可以对应样本与变量、方程与未知量，也可以记录基本方向经过变换后的坐标。先读清结构，再解释这些数字来自哪里。", "A matrix stores related numbers in fixed positions. Its rows and columns can organize observations and variables, equations and unknowns, or the coordinates of transformed basis vectors. Start by reading the array, then ask where the entries come from."),
    concepts: [
      {
        label: matrixText("行、列与阶", "Rows, columns, and dimensions"),
        text: (window.LAI18n?.english ? `${texInline("m\\times n")} means ${texInline("m")} rows and ${texInline("n")} columns. Together these numbers give the dimensions of the matrix.` : `${texInline("m\\times n")} 表示 ${texInline("m")} 行 ${texInline("n")} 列；行数和列数共同决定矩阵的形状。`),
      },
      {
        label: matrixText("元素位置", "Position of an entry"),
        text: (window.LAI18n?.english ? `${texInline("a_{ij}")} is the entry in row ${texInline("i")}, column ${texInline("j")}. Read the row index first.` : `${texInline("a_{ij}")} 表示第 ${texInline("i")} 行第 ${texInline("j")} 列的元素，下标先读行、再读列。`),
      },
      {
        label: matrixText("矩阵相等", "Matrix equality"),
        text: matrixText("两个矩阵先要形状相同，再要求所有对应位置的元素分别相等。", "Two matrices are equal if and only if they have the same dimensions and their corresponding entries are equal."),
      },
      {
        label: matrixText("输入与输出", "Inputs and outputs"),
        text: (window.LAI18n?.english ? `A ${texInline("m\\times n")} matrix takes ${texInline("n")} input coordinates to ${texInline("m")} output coordinates.` : `${texInline("m\\times n")} 矩阵接收 ${texInline("n")} 个输入坐标，产生 ${texInline("m")} 个输出坐标。`),
      },
      {
        label: matrixText("列的含义", "What each column represents"),
        text: (window.LAI18n?.english ? `Column ${texInline("j")} is ${texInline("Ae_j")}: the image of standard basis vector ${texInline("j")}.` : `把矩阵看成变换记录时，第 ${texInline("j")} 列就是 ${texInline("Ae_j")}，记录第 ${texInline("j")} 个标准基向量的去向。`),
      },
    ],
    textbook: {
      reference: matrixText("北大版《高等代数》第四章", "Advanced Algebra, Peking University edition, Chapter 4"),
      page: "",
      items: [
        matrixText("矩阵出现的背景与记录作用", "How matrices arise and what they record"),
        matrixText("矩阵的行、列、阶与元素", "Rows, columns, dimensions, and entries"),
        matrixText("矩阵相等和基础矩阵类型", "Matrix equality and basic matrix types"),
        matrixText("矩阵尺寸与输入输出坐标数", "Matrix dimensions and input and output coordinates"),
        matrixText("矩阵列向量的几何读取", "Geometric interpretation of matrix columns"),
      ],
    },
    interactive: {
      type: "slot",
      title: matrixText("实验：同一张表，三种读法", "Experiment: One matrix, three interpretations"),
      description: matrixText("同一个 2×2 矩阵同时读作数据表、方程组的系数和两个方向 Ae₁、Ae₂。", "Read the same 2×2 matrix as a data table, the coefficients of a linear system, and the two images Ae₁ and Ae₂."),
    },
    example: {
      title: matrixText("例题：从矩阵的两列读出平面变化", "Example: Reading a plane transformation from its columns"),
      question: (window.LAI18n?.english ? `Let ${texInline("A=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}. Without testing points one at a time, describe what ${texInline("A")} does to a plane grid. Does it collapse the plane?` : `设 ${texInline("A=\\begin{bmatrix}2&1\\\\0&1\\end{bmatrix}")}。不逐点代入，说明 ${texInline("A")} 对平面网格的大致作用，并判断它是否会把平面压扁。`),
      choices: [
        {
          correct: true,
          text: (window.LAI18n?.english ? `The first column gives ${texInline("Ae_1=(2,0)^T")}, and the second gives ${texInline("Ae_2=(1,1)^T")}. The grid stretches horizontally and shears to the right. The columns are not collinear, so the plane does not collapse.` : `第一列给出 ${texInline("Ae_1=(2,0)^T")}，第二列给出 ${texInline("Ae_2=(1,1)^T")}；网格横向拉伸并向右剪切，两列不共线，所以平面没有坍缩。`),
        },
        {
          text: (window.LAI18n?.english ? `The first column gives ${texInline("Ae_2=(2,0)^T")}, and the second gives ${texInline("Ae_1=(1,1)^T")}. Read the columns from right to left.` : `第一列给出 ${texInline("Ae_2=(2,0)^T")}，第二列给出 ${texInline("Ae_1=(1,1)^T")}；矩阵的列需要从右向左读取。`),
        },
        { text: matrixText("两列都含有非零元素，所以两个标准基向量都保持不变。", "Both columns contain nonzero entries, so both standard basis vectors are unchanged.") },
        { text: matrixText("必须把平面上每个点逐一代入，单看两列无法判断网格变化。", "The two columns tell us too little; we need to apply the matrix to every point in the plane.") },
      ],
      steps: [
        (window.LAI18n?.english ? `The first column is ${texInline("Ae_1=(2,0)^T")}. The horizontal direction stays on the ${texInline("x")}-axis and doubles in length.` : `第一列是 ${texInline("Ae_1=(2,0)^T")}：水平方向仍沿 ${texInline("x")} 轴，但长度变为原来的 2 倍。`),
        (window.LAI18n?.english ? `The second column is ${texInline("Ae_2=(1,1)^T")}. The vertical basis vector still points up, but now it also has a rightward component.` : `第二列是 ${texInline("Ae_2=(1,1)^T")}：竖直方向保留向上分量，同时向右偏移。`),
        (window.LAI18n?.english ? `Every vector is a linear combination of ${texInline("e_1")} and ${texInline("e_2")}, so their images determine the entire transformed grid.` : `任意向量都由 ${texInline("e_1")}、${texInline("e_2")} 线性组合而成，所以两列的去向会带动整张网格。`),
        matrixText("两列不共线，仍能张成整个平面；因此这是横向拉伸与剪切的组合，不会把平面压扁。", "The columns are not collinear, so they span the plane. The transformation combines a horizontal stretch with a shear and does not collapse the plane."),
      ],
    },
    quiz: [
      {
        question: (window.LAI18n?.english ? `Where is entry ${texInline("a_{23}")} in the matrix?` : `${texInline("a_{23}")} 位于矩阵的哪个位置？`),
        answer: matrixText("第 2 行第 3 列。", "Row 2, column 3."),
      },
      {
        question: matrixText("两个矩阵含有完全相同的一组数字，它们一定相等吗？", "Two matrices contain exactly the same numbers. Must they be equal?"),
        answer: matrixText("不一定。还要检查形状和每个数字所在的对应位置。", "No. Their dimensions and the entries in corresponding positions must also agree."),
      },
      {
        question: (window.LAI18n?.english ? `What are the input and output dimensions for a ${texInline("3\\times2")} matrix?` : `${texInline("3\\times2")} 矩阵接收几维输入，产生几维输出？`),
        answer: matrixText("接收 2 维输入，产生 3 维输出。", "The input has dimension 2 and the output has dimension 3."),
      },
      {
        question: matrixText("一个 2 阶矩阵的两列都非零，是否一定不会把平面压扁？", "Does a 2×2 matrix with two nonzero columns necessarily avoid collapsing the plane?"),
        answer: matrixText("不一定。若两列共线，它们仍然只提供一个独立方向，网格会压到一条直线上。", "No. If the two columns are collinear, they span a line, and the grid collapses onto that line."),
      },
    ],
    summary: [
      (window.LAI18n?.english ? `A matrix stores numbers and their positions. In ${texInline("a_{ij}")}, the row index comes first.` : `矩阵同时保存数字和位置；${texInline("a_{ij}")} 的下标先读行、再读列。`),
      matrixText("矩阵可以来自数据、方程组和方向变化，但这些来源都依赖稳定的行列结构。", "Data tables, linear systems, and transformations all use a fixed arrangement of rows and columns."),
      (window.LAI18n?.english ? `An ${texInline("m\\times n")} matrix maps ${texInline("n")} input coordinates to ${texInline("m")} output coordinates.` : `${texInline("m\\times n")} 矩阵把 ${texInline("n")} 个输入坐标组织成 ${texInline("m")} 个输出坐标。`),
      matrixText("二维变换中，先读两列，就能抓住两个基本方向以及整张网格的去向。", "For a plane transformation, the two columns show where the basis vectors go and therefore determine the whole grid."),
    ],
    exercises: [
      (window.LAI18n?.english ? `Write a general ${texInline("2\\times3")} matrix and identify the position of ${texInline("a_{23}")}.` : `写出一个一般的 ${texInline("2\\times3")} 矩阵，并指出 ${texInline("a_{23}")} 的位置。`),
      (window.LAI18n?.english ? `Construct a 2×2 matrix with two nonzero columns that collapses the plane onto a line.` : `构造一个两列都非零但会把平面压到直线上的 2 阶矩阵。`),
    ],
  });
})();
