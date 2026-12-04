defineChapter3Section("elimination", window.LAI18n?.english ? {
  number: "§1",
  textbookSection: "Elimination",
  title: "Elimination",
  navTitle: "Elimination",
  question: "Why do the elementary row operations preserve the solution set? What does eliminating a variable do to the picture?",
  goal: "Explain why each elementary row operation is reversible. Use an augmented matrix to eliminate variables and back-substitute, and read off whether the system has one solution, no solution, or infinitely many solutions.",
  tags: ["elementary row operations", "augmented matrix", "row echelon form", "back substitution", "planes"],
  intro: "A linear equation in three variables with a nonzero coefficient vector describes a plane in space. A solution to the system lies on every plane. Elimination replaces equations with new combinations: the planes can move, but their common points stay put.",
  concepts: [
    { label: "Elementary row operations", text: "Swap two rows, multiply a row by a nonzero scalar, or add a multiple of another row to a row. Each operation has an inverse." },
    { label: "Row echelon form", text: "Each pivot is strictly to the right of the one in the row above. Start back substitution at the last pivot." },
  ],
  textbook: { reference: "Peking University edition of Advanced Algebra, Chapter 3 §1", items: ["Elementary operations and equivalent systems", "Row echelon form and back substitution"] },
  interactive: { type: "slot", title: "Elimination: Rotate planes without changing the solution set" },
  theory: {
    blocks: [
      {
        title: "The three elementary operations are reversible",
        tex: String.raw`R_i\leftrightarrow R_j,\qquad R_i\leftarrow kR_i\ (k\ne0),\qquad R_i\leftarrow R_i+cR_j\ (i\ne j)`,
        text: `To undo these operations, swap the rows again, multiply by ${texInline("1/k")}, or subtract ${texInline("cR_j")}, respectively. Any solution of the original equations satisfies their linear combinations, and applying the inverse operation gives the reverse implication. Multiplication by zero has no inverse and can discard a constraint.`,
      },
      {
        title: "The geometry of adding a multiple of another row",
        ponder: {
          q: `Planes 1 and 2 have the same normal but distinct right-hand sides ${texInline("d_1\\ne d_2")}. What results from ${texInline("R_2\\leftarrow R_2-R_1")}?`,
          a: `The result is ${texInline("0=d_2-d_1\\ne0")}. The planes are parallel and disjoint, so the result is a contradictory equation. The system has no solution.`,
        },
        text: `When the planes for ${texInline("R_i")} and ${texInline("R_j")} meet in a line, every point on it satisfies ${texInline("R_i+cR_j")}. As ${texInline("c")} varies, the new plane rotates through that line. When the coefficient of a variable becomes zero, the corresponding coordinate direction is parallel to the new plane.`,
      },
      {
        title: "Read the solution set from row echelon form",
        figure: "three-planes",
        tex: String.raw`\begin{array}{l}[0\ \cdots\ 0\mid d],\ d\ne0\ \Rightarrow\ \text{no solution}\\ \text{Consistent, all variable columns have pivots}\\ \qquad\Rightarrow\ \text{one solution}\\ \text{Consistent, a variable column has no pivot}\\ \qquad\Rightarrow\ \text{infinitely many solutions}\end{array}`,
      },
    ],
    pitfalls: [
      "A system can be inconsistent even when no two planes are parallel. The planes may intersect in pairs and still have no point common to all three.",
      "Apply each row operation to the right-hand side as well as to the coefficients.",
      "Having as many equations as unknowns does not guarantee a unique solution.",
    ],
  },
  example: {
    title: "Example: Geometric meaning of an elimination step",
    question: `Solve ${texInline("x+y+z=2")}, ${texInline("2x+2y+3z=5")}, and ${texInline("x-y+z=0")}. Which coordinate axes are parallel to the new second plane after ${texInline(String.raw`R_2\leftarrow R_2-2R_1`)}?`,
    choices: [
      { correct: true, text: `The solution is ${texInline("(0,1,1)")}. The plane ${texInline("z=1")} is parallel to the ${texInline("x")}- and ${texInline("y")}-axes.` },
      { text: `The solution is ${texInline("(1,1,0)")}. The new plane is parallel only to the ${texInline("x")}-axis.` },
      { text: `The solution is ${texInline("(0,1,1)")}. The new plane is parallel to the ${texInline("z")}-axis.` },
      { text: "The system has infinitely many solutions because only one variable remains in the second equation." },
    ],
    steps: [
      `The augmented matrix is ${texInline(String.raw`\left[\begin{array}{ccc|c}1&1&1&2\\2&2&3&5\\1&-1&1&0\end{array}\right]`)}.`,
      `The operation ${texInline(String.raw`R_2\leftarrow R_2-2R_1`)} gives ${texInline("z=1")}. Both other coefficients vanish, so the plane is parallel to the ${texInline("x")}- and ${texInline("y")}-axes.`,
      `The operation ${texInline(String.raw`R_3\leftarrow R_3-R_1`)} gives ${texInline("-2y=-2")}. To put the pivot in column two above the pivot in column three, swap the second and third rows.`,
      `Back-substitute: ${texInline("z=1")}, ${texInline("y=1")}, and ${texInline("x=2-1-1=0")}.`,
      `Check the original equations: ${texInline(String.raw`0+\nobreak1+\nobreak1=2`)}, ${texInline(String.raw`0+\nobreak2+\nobreak3=5`)}, and ${texInline(String.raw`0-\nobreak1+\nobreak1=0`)}.`,
    ],
  },
  quiz: [
    {
      question: `Apply ${texInline(String.raw`R_3\leftarrow R_3-4R_1`)}. If planes 1 and 3 meet in a line, which line must the new third plane contain?`,
      answer: "The line where the original planes 1 and 3 meet. Every solution to the system lies on that line.",
    },
    {
      question: "Three planes meet pairwise in lines, but share no common point. What does the final row echelon form show?",
      answer: `There is a contradictory row ${texInline(String.raw`[0\ 0\ 0\mid d]`)} with ${texInline(String.raw`d\ne0`)}. In this case ${texInline(String.raw`\operatorname{rank}A=2<\operatorname{rank}[A\mid b]=3`)}.`,
    },
    {
      question: "Suppose the lab's three-equation system has a unique solution. What happens if you multiply one whole row by zero? Why is this disallowed?",
      answer: "The solution set grows from a point to a line: in this three-by-three system the distinct pivot constraints were independent. Multiplication by zero cannot be undone and fails to preserve the solution set.",
    },
  ],
  summary: [
    "Each elementary row operation is reversible, so elimination preserves the solution set.",
    "When two planes meet in a line, adding a multiple of one equation to the other rotates a plane through that line. The resulting plane is parallel to the coordinate direction of any variable eliminated.",
    "A contradictory row rules out solutions. If there is no contradiction, a pivot in every variable column gives a unique solution; a missing pivot gives a free variable.",
  ],
} : {
  number: "§1",
  textbookSection: "消元法",
  title: "消元法",
  navTitle: "消元法",
  question: "为什么交换、倍乘或倍加方程以后，解集不变？“消去一个未知量”在几何上做了什么？",
  goal: "理解三类初等行变换都可逆，因此保持解集；会用增广矩阵完成消元与回代，并从阶梯形读出唯一解、无解或无穷多解。",
  tags: ["初等行变换", "增广矩阵", "阶梯形", "回代", "三平面"],
  intro:
    "三元一次方程的每一个方程是空间里的一个平面，方程组的解就是三个平面的公共点。消元不断把方程换成新的组合：平面在变，公共点不变。",
  concepts: [
    { label: "初等行变换", text: "交换两行、一行乘非零数、一行加上另一行的倍数；每一种都有逆变换。" },
    { label: "阶梯形", text: "主元逐行向右下推进；从最后一个主元开始回代。" },
  ],
  textbook: { reference: "北大版《高等代数》第三章 §1", items: ["初等变换与同解方程组", "阶梯形与回代"] },
  interactive: { type: "slot", title: "消元：平面绕交线转动，解点不动" },
  theory: {
    blocks: [
      {
        title: "三类变换都可逆，所以解集不变",
        tex: String.raw`R_i\leftrightarrow R_j,\qquad R_i\leftarrow kR_i\ (k\ne0),\qquad R_i\leftarrow R_i+cR_j`,
        text: `它们的逆变换分别是再交换一次、乘 ${texInline("1/k")}、减去 ${texInline("cR_j")}。新方程组的每个方程都由旧方程组合而来，所以旧解都是新解；再用逆变换倒回去，新解也都是旧解。乘 0 没有逆变换，会丢掉一个约束，因此不允许。`,
      },
      {
        title: "倍加的几何含义",
        ponder: {
          q: `平面 1、2 平行（法向相同、右端 ${texInline("d_1\\ne d_2")}），做 ${texInline("R_2\\leftarrow R_2-R_1")} 会得到什么？`,
          a: `得到 ${texInline("0=d_2-d_1\\ne0")}：两个平行平面没有交线，转不出新平面，只剩一个矛盾行，方程组无解。`,
        },
        text: `新方程 ${texInline("R_i+cR_j")} 被所有同时满足 ${texInline("R_i")}、${texInline("R_j")} 的点满足，所以新平面始终含着这两个平面的交线；${texInline("c")} 变化时，新平面绕这条交线转动。选对 ${texInline("c")} 让某个系数变成 0，新平面就与对应的坐标轴平行，这就是“消去一个未知量”。`,
      },
      {
        title: "从阶梯形读出结果",
        figure: "three-planes",
        tex: String.raw`\begin{array}{l}\text{出现 }[0\ \cdots\ 0\mid d],\ d\ne0\ \Rightarrow\ \text{无解}\\ \text{无矛盾行且每列都有主元}\ \Rightarrow\ \text{唯一解}\\ \text{无矛盾行且有非主元列}\ \Rightarrow\ \text{无穷多解}\end{array}`,
      },
    ],
    pitfalls: [
      "以为无解就意味着有两个平行平面。三个平面可以两两相交，却围成一个“三棱柱”，没有公共点。",
      "只对系数做变换，忘记右端常数要跟着一起变。",
      "以为方程个数等于未知量个数就一定有唯一解。",
    ],
  },
  example: {
    title: "例题：消元，并读出每一步的几何含义",
    question: `解方程组 ${texInline("x+y+z=2")}，${texInline("2x+2y+3z=5")}，${texInline("x-y+z=0")}。做完 ${texInline(String.raw`R_2\leftarrow R_2-2R_1`)} 以后，新的第二个平面与哪些坐标轴平行？`,
    choices: [
      { correct: true, text: `解为 ${texInline("(0,1,1)")}；新平面 ${texInline("z=1")} 同时平行于 ${texInline("x")} 轴和 ${texInline("y")} 轴。` },
      { text: `解为 ${texInline("(1,1,0)")}；新平面只平行于 ${texInline("x")} 轴。` },
      { text: `解为 ${texInline("(0,1,1)")}；新平面平行于 ${texInline("z")} 轴。` },
      { text: "方程组有无穷多解，因为第二行消元后只剩一个未知量。" },
    ],
    steps: [
      `增广矩阵为 ${texInline(String.raw`\left[\begin{array}{ccc|c}1&1&1&2\\2&2&3&5\\1&-1&1&0\end{array}\right]`)}。`,
      `${texInline(String.raw`R_2\leftarrow R_2-2R_1`)} 得到 ${texInline("z=1")}：${texInline("x")}、${texInline("y")} 的系数同时变成 0，这个平面与 ${texInline("x")} 轴、${texInline("y")} 轴都平行。`,
      `${texInline(String.raw`R_3\leftarrow R_3-R_1`)} 得到 ${texInline("-2y=-2")}。第二列的主元位置是 0，交换第二、三行后继续。`,
      `回代：${texInline("z=1")}，${texInline("y=1")}，${texInline("x=2-1-1=0")}。`,
      `代回三个原方程检验：${texInline("0+1+1=2")}，${texInline("0+2+3=5")}，${texInline("0-1+1=0")}。`,
    ],
  },
  quiz: [
    {
      question: `对一个方程组做 ${texInline(String.raw`R_3\leftarrow R_3-4R_1`)}。若平面 1 与平面 3 相交，新的第三个平面一定包含哪条直线？`,
      answer: "原来的平面 1 与平面 3 的交线。若方程组有解，这条线也经过解。",
    },
    {
      question: "三个平面两两相交，但没有公共点。消元到最后会出现什么？",
      answer: `出现形如 ${texInline(String.raw`[0\ 0\ 0\mid d]`)}（${texInline(String.raw`d\ne0`)}）的矛盾行，此时 ${texInline(String.raw`\operatorname{rank}A=2<\operatorname{rank}[A\mid b]=3`)}。`,
    },
    {
      question: "把唯一解方程组的某一行乘 0，解集会怎样？这一步为什么不允许？",
      answer: "少了一个约束，解集一般从一个点扩大成一条直线。乘 0 没有逆变换，解集不再保持。",
    },
  ],
  summary: [
    "三类初等行变换都可逆，所以消元前后解集相同。",
    "倍加让平面绕两平面的交线转动；消去一个未知量，就是把平面转到与对应坐标轴平行。",
    "阶梯形里的矛盾行、主元与非主元列，分别对应无解、唯一解和自由变量。",
  ],
});
