defineChapter3Section("binary-higher-degree", window.LAI18n?.english ? {
  number: "＊§7",
  textbookSection: "Higher-Degree Systems in Two Variables",
  title: "Higher-Degree Systems in Two Variables",
  navTitle: "Polynomial Systems",
  question: "How does elimination work when the equations are nonlinear? How can the intersection of two curves be reduced to finding candidate roots of a single-variable polynomial?",
  goal: "Interpret common solutions as intersections of algebraic curves. Choose a variable to eliminate, form the Sylvester matrix and resultant, and back-substitute to verify candidates. Recognize repeated roots and drops in degree.",
  tags: ["Optional", "Polynomial elimination", "Sylvester matrix", "Resultant", "Back-substitution and verification"],
  intro:
    `Treat both equations as polynomials in ${texInline("x")} with coefficients that are polynomials in ${texInline("y")}. Values at which the resultant ${texInline("R(y)")} vanishes are candidates for ${texInline("y")}, the second coordinate of an intersection. Back-substitute each candidate to find ${texInline("x")} and check both original equations.`,
  videoPlan: {
    title: "From intersecting lines to intersecting curves",
    duration: "About 2.5 minutes",
    scenes: [
      "Move from eliminating a variable in two line equations to a circle and a line.",
      "Arrange the coefficients of f and g in descending powers of x and stack shifted rows to form the Sylvester matrix.",
      "Compute the determinant to get a resultant polynomial in y alone.",
      "Substitute candidate y-values to find x and distinguish unverified points from confirmed intersections.",
    ],
  },
  concepts: [
    {
      label: "Curve intersections",
      text: `${texInline(String.raw`f(x,y)=0`)} and ${texInline(String.raw`g(x,y)=0`)} represent two algebraic curves. Common solutions are their intersections.`,
    },
    {
      label: "Choosing a variable to eliminate",
      text: `Treat ${texInline("f")} and ${texInline("g")} as polynomials in ${texInline("x")} with coefficients in ${texInline("y")}. Alternatively, eliminate ${texInline("y")}. One choice can simplify the calculation.`,
    },
    {
      label: "Sylvester matrix",
      text: "Arrange the coefficient lists in shifted rows to form a square matrix. Its determinant is the resultant in the variable you keep.",
    },
    {
      label: "The resultant criterion",
      text: `When specialization preserves both degrees, ${texInline(String.raw`\operatorname{Res}_x(f,g)=0`)} holds exactly when ${texInline("f")} and ${texInline("g")} have a common root in ${texInline("x")} over an algebraic closure.`,
    },
    {
      label: "Candidates and verification",
      text: "Find candidate values of the retained variable, then back-substitute to solve for the eliminated variable. Verify each point in the original equations, watching for vanishing leading coefficients, repeated roots, and nonreal roots.",
    },
  ],
  textbook: {
    reference: "Higher Algebra (Peking University edition), Chapter 3, optional §7",
    page: "",
    items: ["Higher-Degree Systems in Two Variables", "Elimination", "Resultant", "Back-substitution and verification", "Repeated roots and degenerate cases"],
  },
  interactive: {
    type: "slot",
    title: "Lab: From intersecting curves to one variable",
    description: "Work through the crossing, tangent, and no-real-intersection presets, from coefficient lists to verification.",
    task: "First eliminate x for the unit circle and x = y. Then switch to the tangent example to see a repeated root arising from tangency.",
    prompts: [
      "Advance through the coefficients, Sylvester matrix, resultant, candidates, and verification.",
      "Compare the two simple roots in the crossing case with the double root in the tangent case.",
      "In the last preset, distinguish complex candidates from intersections in the real plane.",
      "Eliminate the other variable and confirm that the verified intersections are unchanged.",
    ],
  },
  example: {
    title: "Worked example: The resultant of a circle and a line",
    question: `Find the real common solutions of ${texInline(String.raw`x^2+y^2=1`)} and ${texInline(String.raw`x-y=0`)}. Treat both equations as polynomials in ${texInline("x")}. Form the Sylvester matrix and resultant, then verify by substitution.`,
    choices: [
      {
        correct: true,
        text: `The resultant is ${texInline(String.raw`2y^2-1`)}; hence ${texInline(String.raw`y=\pm\frac{\sqrt2}{2}`)}. Since ${texInline(String.raw`x=y`)}, the intersections are ${texInline(String.raw`\left(\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)`)} and ${texInline(String.raw`\left(-\tfrac{\sqrt2}{2},-\tfrac{\sqrt2}{2}\right)`)}.`,
      },
      { text: "Every root of the resultant automatically gives a solution, so there is no need to check." },
      { text: "Their degrees are 2 and 1, so there must be three real intersections." },
      { text: `Eliminating ${texInline("x")} can only give ${texInline(String.raw`y=0`)}.` },
    ],
    steps: [
      `Write ${texInline(String.raw`f=x^2+(y^2-1)`)} and ${texInline(String.raw`g=x-y`)}.`,
      `One Sylvester matrix is ${texInline(String.raw`\begin{bmatrix}1&0&y^2-1\\1&-y&0\\0&1&-y\end{bmatrix}`)}.`,
      `Its determinant is ${texInline(String.raw`2y^2-1`)}.`,
      `Solve to get ${texInline(String.raw`y=\pm\sqrt2/2`)}.`,
      `Use ${texInline(String.raw`x-y=0`)} to get ${texInline(String.raw`x=y`)}.`,
      "Both points satisfy both equations, confirming two real intersections.",
    ],
  },
  quiz: [
    {
      question: `In solving ${texInline("x^2+y^2=5,\\ xy=2")}, the candidate ${texInline("y=1")} gives ${texInline("x^2=4")}. Is ${texInline("(-2,1)")} a solution?`,
      answer: `No. ${texInline("x")} must be a root of both ${texInline("f(x,1)=x^2-4")} and ${texInline("g(x,1)=x-2")}; only ${texInline("x=2")} is a common root. Check both equations when back-substituting.`,
    },
    {
      question: `${texInline("x^2+y^2=2")} and ${texInline("y=x^2")}. Eliminating ${texInline("x")} gives ${texInline("R(y)=(y-1)^2(y+2)^2")}. Does the double root ${texInline("y=1")} indicate tangency?`,
      answer: `No. ${texInline("y=1")} corresponds to the transverse intersections ${texInline("(1,1)")} and ${texInline("(-1,1)")}. They have the same y-coordinate, so ${texInline("y=1")} is a double root. Substituting ${texInline("y=-2")} gives ${texInline("x=\\pm\\sqrt2\\,i")}, so there are no real intersections with that y-coordinate.`,
    },
    {
      question: `${texInline("xy=1")} and ${texInline("xy=2")}. Eliminating ${texInline("x")} gives ${texInline("R(y)=-y")}. Why does ${texInline("y=0")} fail to give a solution?`,
      answer: `Both equations have leading coefficient ${texInline("y")} when viewed as polynomials in ${texInline("x")}; at ${texInline("y=0")}, both vanish, and the resultant gives a spurious candidate. Substitution gives ${texInline("0=1")}, a contradiction.`,
    },
  ],
  summary: [
    "The resultant replaces the curve-intersection problem with a polynomial in one variable.",
    "Resultant roots give candidates: some lead to nonreal intersections, and vanishing leading coefficients can produce spurious candidates.",
    "Back-substitute each candidate to find the other coordinate, then check both original equations.",
  ],
  exercises: [
    "For the unit circle and x = y, eliminate y instead. Compare the Sylvester matrices and the verified intersections.",
    "For y = x² and y = 2x − 1, explain how the double root of the resultant reflects tangency.",
  ],
} : {
  number: "＊§7",
  textbookSection: "二元高次方程组",
  title: "二元高次方程组",
  navTitle: "二元高次",
  question: "当方程不再线性时，消元思想还能怎样工作？怎样把两个变量的曲线交点问题压缩成一个变量的候选根问题？",
  goal: "理解二元多项式方程组的公共解是代数曲线交点；会选择消元变量；认识 Sylvester 矩阵与结式；能够从结式得到候选根、回代求另一坐标并逐点验解，同时识别重根与次数退化。",
  tags: ["选学", "多项式消元", "Sylvester 矩阵", "结式", "回代验解"],
  intro:
    `把两个方程都看成关于 ${texInline("x")} 的多项式，系数是 ${texInline("y")} 的多项式。结式 ${texInline("R(y)")} 为 0 的 ${texInline("y")} 是交点纵坐标的候选；每个候选都要回代求 ${texInline("x")}，并代回两个原方程检验。`,
  videoPlan: {
    title: "从直线交点到曲线交点",
    duration: "约 2.5 分钟",
    scenes: [
      "两条直线的消元逐渐过渡为圆与直线的消元。",
      "把 f、g 按 x 的次数排列系数，错位堆叠成 Sylvester 矩阵。",
      "行列式化为只含 y 的结式多项式。",
      "候选 y 回代求 x，未验证点与已验证交点使用不同标记。",
    ],
  },
  concepts: [
    {
      label: "曲线交点",
      text: `${texInline(String.raw`f(x,y)=0`)} 与 ${texInline(String.raw`g(x,y)=0`)} 的公共解对应两条代数曲线的交点。`,
    },
    {
      label: "选择消元变量",
      text: `把 ${texInline("f")}、${texInline("g")} 看成关于 ${texInline("x")} 的多项式时，其系数是 ${texInline("y")} 的多项式；也可以反过来消去 ${texInline("y")}。不同选择影响计算复杂度。`,
    },
    {
      label: "Sylvester 矩阵",
      text: "把两多项式的系数按次数错位排列成方阵；其行列式就是关于被保留变量的结式。",
    },
    {
      label: "结式条件",
      text: `在次数保持正常时，${texInline(String.raw`\operatorname{Res}_x(f,g)=0`)} 等价于 ${texInline("f")}、${texInline("g")} 关于 ${texInline("x")} 有公共根。`,
    },
    {
      label: "候选与验解",
      text: "先解结式得到保留变量候选，再回代求被消去变量；每个候选点必须代回原方程，特别留意首项系数为零、重根与复根。",
    },
  ],
  textbook: {
    reference: "北大版《高等代数》第三章 ＊§7",
    page: "",
    items: ["二元高次方程组", "消元法", "结式", "回代与验解", "重根和退化情形"],
  },
  interactive: {
    type: "slot",
    title: "实验：从曲线交点到一元方程",
    description: "在相交、相切与无实交点三个预设中，逐步显示系数表、Sylvester 矩阵、结式、候选根和回代验证。",
    task: "先处理单位圆与直线 x=y，消去 x；再切换到抛物线与切线，观察结式出现重根并与相切几何对应。",
    prompts: [
      "逐步点击‘整理系数—构造矩阵—计算结式—求候选—回代验解’。",
      "比较相交预设的两个单根与相切预设的一个二重根。",
      "在无实交点预设中区分复候选与实平面中的交点。",
      "切换消元方向，确认最终通过验解的交点集合一致。",
    ],
  },
  example: {
    title: "例题：单位圆与直线的结式",
    question: `求 ${texInline(String.raw`x^2+y^2=1`)} 与 ${texInline(String.raw`x-y=0`)} 的公共实解。要求把两式看成关于 ${texInline("x")} 的多项式，写出 Sylvester 矩阵与结式，并回代验解。`,
    choices: [
      {
        correct: true,
        text: `结式为 ${texInline(String.raw`2y^2-1`)}；故 ${texInline(String.raw`y=\pm\frac{\sqrt2}{2}`)}，由 ${texInline(String.raw`x=y`)} 得两个交点 ${texInline(String.raw`\left(\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2}\right)`)} 与 ${texInline(String.raw`\left(-\tfrac{\sqrt2}{2},-\tfrac{\sqrt2}{2}\right)`)}。`,
      },
      { text: "结式为零的每个根都自动对应原方程组解，无需回代。" },
      { text: "圆与直线的次数分别为 2 和 1，因此一定有三个实交点。" },
      { text: `消去 ${texInline("x")} 后只能得到 ${texInline(String.raw`y=0`)}。` },
    ],
    steps: [
      `写成 ${texInline(String.raw`f=x^2+(y^2-1)`)} 与 ${texInline(String.raw`g=x-y`)}。`,
      `Sylvester 矩阵可取 ${texInline(String.raw`\begin{bmatrix}1&0&y^2-1\\1&-y&0\\0&1&-y\end{bmatrix}`)}。`,
      `其行列式为 ${texInline(String.raw`2y^2-1`)}。`,
      `解得 ${texInline(String.raw`y=\pm\sqrt2/2`)}。`,
      `由 ${texInline(String.raw`x-y=0`)} 得 ${texInline(String.raw`x=y`)}。`,
      "把两点代回两个原方程，均成立，因此都是已验证实交点。",
    ],
  },
  quiz: [
    {
      question: `解 ${texInline("x^2+y^2=5,\\ xy=2")} 时，候选 ${texInline("y=1")} 给出 ${texInline("x^2=4")}。${texInline("(-2,1)")} 是解吗？`,
      answer: `不是。${texInline("x")} 必须同时是 ${texInline("f(x,1)=x^2-4")} 与 ${texInline("g(x,1)=x-2")} 的根，只有 ${texInline("x=2")}。回代时要用两个方程。`,
    },
    {
      question: `${texInline("x^2+y^2=2")} 与 ${texInline("y=x^2")} 消去 ${texInline("x")} 得 ${texInline("R(y)=(y-1)^2(y+2)^2")}。二重根 ${texInline("y=1")} 表示两条曲线在那里相切吗？`,
      answer: `不是。${texInline("y=1")} 对应两个横截交点 ${texInline("(1,1)")} 与 ${texInline("(-1,1)")}，它们纵坐标相同，所以 ${texInline("y=1")} 是二重根。${texInline("y=-2")} 回代得 ${texInline("x=\\pm\\sqrt2\\,i")}，没有实交点。`,
    },
    {
      question: `${texInline("xy=1")} 与 ${texInline("xy=2")} 消去 ${texInline("x")} 得 ${texInline("R(y)=-y")}。${texInline("y=0")} 为什么不是解？`,
      answer: `两个方程关于 ${texInline("x")} 的首项系数都是 ${texInline("y")}，在 ${texInline("y=0")} 处同时为 0，结式的根在这里只是伪候选。回代得 ${texInline("0=1")}，不成立。`,
    },
  ],
  summary: [
    "结式把两条曲线的交点问题化为一个单变量多项式的根。",
    "结式的根只是候选：可能对应复交点，也可能来自首项系数同时为零的伪候选。",
    "每个候选都要回代求另一坐标，并代回两个原方程检验。",
  ],
  exercises: [
    "对单位圆与 x=y 改为消去 y，比较两个 Sylvester 矩阵与最终交点。",
    "研究 y=x² 与 y=2x−1，说明结式二重根为什么对应相切点。",
  ],
});
