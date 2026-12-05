(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter10Section("linear-functional", {
    number: "§1",
    textbookSection: copy("线性函数", "Linear functionals"),
    title: copy("线性函数", "Linear Functionals"),
    navTitle: copy("线性函数", "Linear Functionals"),
    question: copy("线性函数怎样把每个向量读成一个数？", "How does a linear functional assign a scalar to each vector?"),
    goal: copy(`理解线性函数的定义，会由基上的值写出 ${texInline(String.raw`f(x)=a_1x_1+\cdots+a_nx_n`)}，知道非零线性函数的核是 ${texInline("n-1")} 维子空间，等值面彼此平行。`, `Define a linear functional and use its values on a basis to write ${texInline(String.raw`f(x)=a_1x_1+\cdots+a_nx_n`)}. Show that a nonzero functional on an n-dimensional space has a kernel of dimension ${texInline("n-1")} and parallel level sets.`),
    tags: [copy("线性函数", "linear functional"), copy("基上的值", "basis values"), copy("核", "kernel"), copy("等值线", "level lines")],
    intro:
      copy(`线性函数 ${texInline("f")} 把每个向量读成数域 ${texInline("P")} 中的一个数，并且保持加法与数乘。在实平面上，非零线性函数 ${texInline("f")} 取同一个值的点排成一条直线，不同的值给出一族平行线。下面拖动向量 ${texInline("x")} 读出 ${texInline("f(x)")}，再看 ${texInline("f")} 在基上的两个值怎样决定整族直线。`, `A linear functional ${texInline("f")} assigns each vector a scalar in the field ${texInline("P")} and preserves addition and scalar multiplication. In the real plane, a nonzero ${texInline("f")} is constant along each of a family of parallel lines. Drag ${texInline("x")} to read ${texInline("f(x)")}, then see how the two basis values of ${texInline("f")} determine the whole family.`),
    concepts: [
      { label: copy("线性函数", "Linear functional"), text: texInline(String.raw`f(k\alpha+l\beta)=kf(\alpha)+lf(\beta)`) },
      { label: copy("坐标表示", "Coordinate representation"), text: texInline(String.raw`f(x)=a_1x_1+\cdots+a_nx_n,\ a_i=f(\varepsilon_i)`) },
    ],
    textbook: { reference: copy("北大版《高等代数》第十章 §1", "Higher Algebra (Peking University edition), Chapter 10, §1"), items: [copy("线性函数的定义与例", "Definition and examples of linear functionals"), copy("线性函数由基上的值唯一决定", "Determining a linear functional from its basis values")] },
    interactive: { type: "slot", title: copy("等值线读出 f(x)", "Read f(x) from its level line") },
    theory: {
      blocks: [
        {
          title: copy("线性函数的定义", "Definition of a linear functional"),
          tex: String.raw`f:V\to P,\qquad f(k\alpha+l\beta)=kf(\alpha)+lf(\beta)`,
          text: copy(`${texInline("V")} 是数域 ${texInline("P")} 上的线性空间。例如 ${texInline("P^n")} 上的 ${texInline(String.raw`a_1x_1+\cdots+a_nx_n`)}，${texInline("n")} 阶矩阵的迹 ${texInline(String.raw`\operatorname{tr}A`)}，${texInline("P[x]")} 上的 ${texInline("f(p)=p(t_0)")}。由定义 ${texInline("f(0)=0")}，并且 ${texInline("f")} 把线性组合读成读数的线性组合。`, `Let ${texInline("V")} be a vector space over ${texInline("P")}. Examples include ${texInline(String.raw`a_1x_1+\cdots+a_nx_n`)} on ${texInline("P^n")}, the trace ${texInline(String.raw`\operatorname{tr}A`)} on the space of ${texInline(String.raw`n\times n`)} matrices, and evaluation at a fixed point in the field, ${texInline("f(p)=p(t_0)")} on ${texInline("P[x]")}. Linearity gives ${texInline("f(0)=0")}, and ${texInline("f")} sends a linear combination of vectors to the same linear combination of their values.`),
          ponder: {
            q: copy(`${texInline("f(x_1,x_2)=x_1+x_2+1")} 是线性函数吗？`, `Is ${texInline("f(x_1,x_2)=x_1+x_2+1")} a linear functional?`),
            a: copy(`不是。${texInline(String.raw`f(0)=1\ne0`)}。它的等值线也彼此平行，但 ${texInline("f=0")} 的那一条不过原点。`, `No: ${texInline(String.raw`f(0)=1\ne0`)}. Its level lines are parallel, but the line ${texInline("f=0")} does not pass through the origin.`),
          },
        },
        {
          title: copy("由基上的值唯一决定", "Determination by basis values"),
          tex: String.raw`f(x_1\varepsilon_1+\cdots+x_n\varepsilon_n)=a_1x_1+\cdots+a_nx_n,\qquad a_i=f(\varepsilon_i)`,
          text: copy(`取定 ${texInline("V")} 的基 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)}，${texInline("f")} 由 ${texInline("n")} 个数 ${texInline(String.raw`f(\varepsilon_1),\dots,f(\varepsilon_n)`)} 完全决定。反过来，任给 ${texInline("P")} 中 ${texInline("n")} 个数 ${texInline(String.raw`a_1,\dots,a_n`)}，存在唯一的线性函数 ${texInline("f")} 使 ${texInline(String.raw`f(\varepsilon_i)=a_i`)}。`, `Fix a basis ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)} of ${texInline("V")}. The ${texInline("n")} values ${texInline(String.raw`f(\varepsilon_1),\dots,f(\varepsilon_n)`)} determine ${texInline("f")}. Conversely, choose any ${texInline("n")} scalars ${texInline(String.raw`a_1,\dots,a_n`)} in ${texInline("P")}. There is a unique linear functional ${texInline("f")} with ${texInline(String.raw`f(\varepsilon_i)=a_i`)} for every basis vector.`),
          ponder: {
            q: copy(`${texInline("f")} 在一组基上的值全是 0，${texInline("f")} 是什么？`, `If ${texInline("f")} is zero on every vector of a basis, what is ${texInline("f")}?`),
            a: copy(`零函数：对一切 ${texInline("x")}，${texInline(String.raw`f(x)=0\cdot x_1+\cdots+0\cdot x_n=0`)}。`, `The zero functional: for every ${texInline("x")}, ${texInline(String.raw`f(x)=0\cdot x_1+\cdots+0\cdot x_n=0`)}.`),
          },
        },
        {
          title: copy("核与等值面", "Kernel and level sets"),
          tex: String.raw`\ker f=\{\alpha\in V\mid f(\alpha)=0\},\qquad \dim\ker f=n-1\quad(f\ne 0)`,
          text: copy(`${texInline(String.raw`f\ne0`)} 时值域是整个 ${texInline("P")}，由维数公式得 ${texInline(String.raw`\dim\ker f=n-1`)}。取 ${texInline(String.raw`\alpha_0`)} 使 ${texInline(String.raw`f(\alpha_0)=c`)}，则 ${texInline("f=c")} 的全体向量恰好是 ${texInline(String.raw`\alpha_0+\ker f`)}。实平面上 ${texInline(String.raw`\ker f`)} 是过原点的直线，其余等值线都与它平行。`, `If ${texInline(String.raw`f\ne0`)}, the image is all of ${texInline("P")}, so rank–nullity gives ${texInline(String.raw`\dim\ker f=n-1`)}. Choose ${texInline(String.raw`\alpha_0`)} with ${texInline(String.raw`f(\alpha_0)=c`)}. The level set ${texInline("f=c")} is exactly ${texInline(String.raw`\alpha_0+\ker f`)}. In the real plane, ${texInline(String.raw`\ker f`)} is a line through the origin, and every other level line is parallel to it.`),
          ponder: {
            q: copy(`两个非零线性函数 ${texInline("f")}、${texInline("g")} 的核相同，它们有什么关系？`, `How are two nonzero linear functionals ${texInline("f")} and ${texInline("g")} related if their kernels agree?`),
            a: copy(`相差一个非零常数倍。取 ${texInline(String.raw`\alpha_0`)} 使 ${texInline(String.raw`f(\alpha_0)=1`)}，则 ${texInline(String.raw`V=L(\alpha_0)\oplus\ker f`)}，两边比较得 ${texInline(String.raw`g=g(\alpha_0)f`)}。`, `They are nonzero scalar multiples of each other. Choose ${texInline(String.raw`\alpha_0`)} with ${texInline(String.raw`f(\alpha_0)=1`)}. Then ${texInline(String.raw`V=L(\alpha_0)\oplus\ker f`)}, where L denotes linear span. On the kernel both functionals vanish, and on the span they agree after rescaling. Thus ${texInline(String.raw`g=g(\alpha_0)f`)}.`),
          },
        },
      ],
      pitfalls: [
        copy(`把 ${texInline("a_1x_1+a_2x_2+b")}（${texInline(String.raw`b\ne0`)}）当成线性函数。线性函数必须满足 ${texInline("f(0)=0")}。`, `Treating ${texInline("a_1x_1+a_2x_2+b")} with ${texInline(String.raw`b\ne0`)} as linear. A linear functional must satisfy ${texInline("f(0)=0")}.`),
        copy(`以为系数 ${texInline("a_i")} 只属于 ${texInline("f")}。${texInline(String.raw`a_i=f(\varepsilon_i)`)} 依赖所选的基，换一组基，同一个 ${texInline("f")} 的系数一般会变。`, `Treating the coefficients ${texInline("a_i")} as intrinsic to ${texInline("f")}. The values ${texInline(String.raw`a_i=f(\varepsilon_i)`)} depend on the basis. A different basis can give different coefficients for the same ${texInline("f")}.`),
        copy(`把直线 ${texInline("a_1x_1+a_2x_2=0")} 的方向当成 ${texInline("(a_1,a_2)")}。系数不全为零时，这条直线的方向是 ${texInline("(-a_2,a_1)")}。`, `Mistaking ${texInline("(a_1,a_2)")} for the direction of the line ${texInline("a_1x_1+a_2x_2=0")}. If the coefficient pair is nonzero, the line has direction ${texInline("(-a_2,a_1)")}.`),
      ],
    },
    example: {
      title: copy("例题：由基上的值求线性函数", "Worked example: Recover a functional from its basis values"),
      question: copy(`在 ${texInline("P^3")} 中取基 ${texInline(String.raw`\alpha_1=(1,1,0),\ \alpha_2=(0,1,1),\ \alpha_3=(1,0,1)`)}，线性函数 ${texInline("f")} 满足 ${texInline(String.raw`f(\alpha_1)=1,\ f(\alpha_2)=2,\ f(\alpha_3)=3`)}。${texInline(String.raw`f(x_1,x_2,x_3)`)} 等于什么？`, `In ${texInline("P^3")}, take the basis ${texInline(String.raw`\alpha_1=(1,1,0),\ \alpha_2=(0,1,1),\ \alpha_3=(1,0,1)`)}. Suppose the linear functional ${texInline("f")} satisfies ${texInline(String.raw`f(\alpha_1)=1,\ f(\alpha_2)=2,\ f(\alpha_3)=3`)}. Find ${texInline(String.raw`f(x_1,x_2,x_3)`)}.`),
      choices: [
        { correct: true, text: texInline("x_1+2x_3") },
        { text: copy(`${texInline("x_1+2x_2+3x_3")}：把 1, 2, 3 直接当作系数。`, `${texInline("x_1+2x_2+3x_3")}; use 1, 2, and 3 directly as the coordinate coefficients.`) },
        { text: texInline("2x_1+x_3") },
        { text: copy(`条件不够，${texInline("f")} 不唯一。`, `The data do not determine a unique ${texInline("f")}.`) },
      ],
      steps: [
        copy(`设 ${texInline("f(x)=a_1x_1+a_2x_2+a_3x_3")}，${texInline("P^3")} 上的线性函数都是这种形状。`, `Write ${texInline("f(x)=a_1x_1+a_2x_2+a_3x_3")}; every linear functional on ${texInline("P^3")} has this form in standard coordinates.`),
        copy(`代入三个基向量：${texInline("a_1+a_2=1,\\ a_2+a_3=2,\\ a_1+a_3=3")}。`, `Substituting the three basis vectors gives ${texInline("a_1+a_2=1,\\ a_2+a_3=2,\\ a_1+a_3=3")}.`),
        copy(`三式相加得 ${texInline("2(a_1+a_2+a_3)=6")}，于是 ${texInline("a_3=2,\\ a_1=1,\\ a_2=0")}。`, `Adding the three equations gives ${texInline("2(a_1+a_2+a_3)=6")}. Subtract each pairwise sum from 3 to get ${texInline("a_3=2,\\ a_1=1,\\ a_2=0")}.`),
        copy(`所以 ${texInline("f=x_1+2x_3")}。检验：${texInline("f(\\alpha_1)=1,\\ f(\\alpha_2)=2,\\ f(\\alpha_3)=3")}。基上的值唯一决定 ${texInline("f")}。`, `Thus ${texInline("f=x_1+2x_3")}. Checking the basis values gives ${texInline("f(\\alpha_1)=1,\\ f(\\alpha_2)=2,\\ f(\\alpha_3)=3")}. These values uniquely determine ${texInline("f")}.`),
        copy(`系数取 1, 2, 3 时 ${texInline("f(\\alpha_1)=3")}；系数取 2, 0, 1 时 ${texInline("f(\\alpha_1)=2")}，都与条件不符。`, `The coefficients 1, 2, 3 give ${texInline("f(\\alpha_1)=3")}, and the coefficients 2, 0, 1 give ${texInline("f(\\alpha_1)=2")}. Neither matches the required value.`),
      ],
    },
    quiz: [
      {
        question: copy(`${texInline("f(x_1,x_2)=x_1x_2")} 是线性函数吗？`, `Is ${texInline("f(x_1,x_2)=x_1x_2")} a linear functional?`),
        answer: copy(`不是。${texInline("f(2x)=4f(x)")}，不满足 ${texInline(String.raw`f(k\alpha)=kf(\alpha)`)}，例如在 x = (1, 1) 处。在实平面上，非零等值集是双曲线。`, `No. For example, ${texInline("f(2x)=4f(x)")}, so homogeneity ${texInline(String.raw`f(k\alpha)=kf(\alpha)`)} fails at ${texInline("x=(1,1)")}. In the real plane, nonzero level sets are hyperbolas.`),
      },
      {
        question: copy(`${texInline("V")} 是 ${texInline("n")} 维空间，${texInline(String.raw`f\ne0`)}。${texInline(String.raw`\ker f`)} 是几维的？${texInline("f=1")} 的全体向量构成子空间吗？`, `Let ${texInline("V")} be an ${texInline("n")}-dimensional space and assume ${texInline(String.raw`f\ne0`)}. What is the dimension of ${texInline(String.raw`\ker f`)}? Is the level set ${texInline("f=1")} a subspace?`),
        answer: copy(`${texInline(String.raw`\ker f`)} 是 ${texInline("n-1")} 维的。${texInline("f=1")} 的向量不含零向量，不构成子空间；它是 ${texInline(String.raw`\alpha_0+\ker f`)}，其中 ${texInline(String.raw`f(\alpha_0)=1`)}。`, `The kernel ${texInline(String.raw`\ker f`)} has dimension ${texInline("n-1")}. The level set ${texInline("f=1")} does not contain zero, so it is not a subspace. It is the translate ${texInline(String.raw`\alpha_0+\ker f`)}, where ${texInline(String.raw`f(\alpha_0)=1`)}.`),
      },
      {
        question: copy(`在 ${texInline("P[x]_n")} 中，${texInline("f(p)=p(1)")} 是线性函数吗？它在基 ${texInline("1,x,\\dots,x^{n-1}")} 上的值是多少？`, `Is evaluation ${texInline("f(p)=p(1)")} a linear functional on ${texInline("P[x]_n")}? What values does it take on the basis ${texInline("1,x,\\dots,x^{n-1}")}?`),
        answer: copy(`是线性函数：${texInline(String.raw`(kp+lq)(1)=kp(1)+lq(1)`)}。它在每个基向量上的值都是 1，所以 ${texInline(String.raw`f(a_0+a_1x+\cdots)=a_0+a_1+\cdots+a_{n-1}`)}。`, `Yes: ${texInline(String.raw`(kp+lq)(1)=kp(1)+lq(1)`)}. It takes the value 1 on each basis vector, so ${texInline(String.raw`f(a_0+a_1x+\cdots)=a_0+a_1+\cdots+a_{n-1}`)}.`),
      },
    ],
    summary: [
      copy(`线性函数 ${texInline(String.raw`f:V\to P`)} 保持线性组合；取定基后 ${texInline(String.raw`f(x)=a_1x_1+\cdots+a_nx_n`)}，${texInline(String.raw`a_i=f(\varepsilon_i)`)}。`, `A linear functional ${texInline(String.raw`f:V\to P`)} preserves linear combinations. In a fixed basis, ${texInline(String.raw`f(x)=a_1x_1+\cdots+a_nx_n`)} with ${texInline(String.raw`a_i=f(\varepsilon_i)`)}.`),
      copy(`基上的 ${texInline("n")} 个值可以任意给定，并且唯一决定 ${texInline("f")}。`, `You may assign any ${texInline("n")} values to the basis vectors, and these values uniquely determine ${texInline("f")}.`),
      copy(`${texInline(String.raw`f\ne0`)} 时 ${texInline(String.raw`\ker f`)} 是 ${texInline("n-1")} 维子空间，${texInline("f=c")} 的向量是它的平移，各等值面彼此平行。`, `If ${texInline(String.raw`f\ne0`)}, the kernel ${texInline(String.raw`\ker f`)} has dimension ${texInline("n-1")}. Each level set ${texInline("f=c")} is a translate of the kernel, so the level sets are parallel.`),
    ],
  });
})();
