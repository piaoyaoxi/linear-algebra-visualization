(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter10Section("dual-space", {
    number: "§2",
    textbookSection: copy("对偶空间", "Dual space"),
    title: copy("对偶空间", "The Dual Space"),
    navTitle: copy("对偶空间", "Dual Space"),
    question: copy("对偶基怎样读出一个向量的坐标？", "How does a dual basis extract the coordinates of a vector?"),
    goal: copy(`知道有限维情况下 ${texInline("V^*=L(V,P)")} 与 ${texInline("V")} 同维，会求一组基的对偶基；掌握两组基的对偶基之间的过渡矩阵是 ${texInline("(A^T)^{-1}")}。`, `Show that ${texInline("V^*=L(V,P)")} and ${texInline("V")} have equal dimension when V is finite-dimensional. Compute dual bases and use ${texInline("(A^T)^{-1}")} as their change-of-basis matrix.`),
    tags: [copy("对偶空间", "dual space"), copy("对偶基", "dual basis"), copy("坐标读取", "coordinate functionals"), "(Aᵀ)⁻¹"],
    intro:
      copy(`${texInline("V")} 上的全体线性函数在加法与数乘下也组成线性空间，称为对偶空间 ${texInline("V^*")}。取定 ${texInline("V")} 的一组基，有一组线性函数恰好读出向量在这组基下的各个坐标，这就是对偶基。下面拖动一组斜的基，看两族读数直线怎样跟着变。`, `The linear functionals on ${texInline("V")} form a vector space under addition and scalar multiplication, called the dual space ${texInline("V^*")}. Once a basis of ${texInline("V")} is fixed, each member of the dual basis reads one coordinate. Drag the vectors of an oblique basis to see how the two families of level lines change.`),
    concepts: [
      { label: copy("对偶基", "Dual basis"), text: texInline(String.raw`f_i(\varepsilon_j)=\delta_{ij}`) },
      { label: copy("过渡矩阵", "Change-of-basis matrix"), text: texInline(String.raw`(\eta)=(\varepsilon)A\Rightarrow(g)=(f)(A^T)^{-1}`) },
    ],
    textbook: { reference: copy("北大版《高等代数》第十章 §2", "Higher Algebra (Peking University edition), Chapter 10, §2"), items: [copy("对偶空间 L(V,P)", "The dual space L(V,P)"), copy("对偶基", "Dual bases"), copy("对偶基之间的过渡矩阵", "Change of dual basis"), copy("V 与 V** 的同构", "The canonical isomorphism with the double dual")] },
    interactive: { type: "slot", title: copy("斜基与它的对偶基", "An oblique basis and its dual") },
    theory: {
      blocks: [
        {
          title: copy("对偶空间与对偶基", "The dual space and its dual bases"),
          tex: String.raw`f_i(\varepsilon_j)=\delta_{ij}=\begin{cases}1,&i=j\\0,&i\ne j\end{cases},\qquad \dim V^*=\dim V`,
          text: copy(`${texInline("V^*")} 中的运算逐点定义：${texInline(String.raw`(f+g)(\alpha)=f(\alpha)+g(\alpha)`)}，${texInline(String.raw`(kf)(\alpha)=kf(\alpha)`)}。基 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)} 的对偶基 ${texInline(String.raw`f_1,\dots,f_n`)} 是 ${texInline("V^*")} 的一组基；${texInline("f_i")} 读出第 ${texInline("i")} 个坐标，所以 ${texInline(String.raw`\alpha=f_1(\alpha)\varepsilon_1+\cdots+f_n(\alpha)\varepsilon_n`)}，${texInline(String.raw`f=f(\varepsilon_1)f_1+\cdots+f(\varepsilon_n)f_n`)}。`, `Let ${texInline("V")} be finite-dimensional. The operations on ${texInline("V^*")} are defined pointwise: ${texInline(String.raw`(f+g)(\alpha)=f(\alpha)+g(\alpha)`)} and ${texInline(String.raw`(kf)(\alpha)=kf(\alpha)`)}. The dual basis ${texInline(String.raw`f_1,\dots,f_n`)} of ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)} is a basis of ${texInline("V^*")}. Each ${texInline("f_i")} reads coordinate ${texInline("i")}, so ${texInline(String.raw`\alpha=f_1(\alpha)\varepsilon_1+\cdots+f_n(\alpha)\varepsilon_n`)}. Likewise, every functional is determined by its basis values: ${texInline(String.raw`f=f(\varepsilon_1)f_1+\cdots+f(\varepsilon_n)f_n`)}.`),
          ponder: {
            q: copy(`${texInline(String.raw`\eta_1,\eta_2`)} 的对偶基中，${texInline("g_1")} 只与 ${texInline(String.raw`\eta_1`)} 有关吗？`, `In the dual basis of ${texInline(String.raw`\eta_1,\eta_2`)}, does ${texInline("g_1")} depend only on ${texInline(String.raw`\eta_1`)}?`),
            a: copy(`还与 ${texInline(String.raw`\eta_2`)} 有关。${texInline("g_1")} 要满足 ${texInline(String.raw`g_1(\eta_2)=0`)}，当 ${texInline(String.raw`\eta_2`)} 转动且仍构成基时，${texInline("g_1")} 的零线也随之转动。`, `It also depends on ${texInline(String.raw`\eta_2`)}: ${texInline("g_1")} must satisfy ${texInline(String.raw`g_1(\eta_2)=0`)}. As the direction of ${texInline(String.raw`\eta_2`)} turns, the kernel line of ${texInline("g_1")} turns with it, provided the two vectors still form a basis.`),
          },
        },
        {
          title: copy("对偶基的过渡矩阵", "Change of dual basis"),
          tex: String.raw`(\eta_1,\dots,\eta_n)=(\varepsilon_1,\dots,\varepsilon_n)A\ \Longrightarrow\ (g_1,\dots,g_n)=(f_1,\dots,f_n)(A^T)^{-1}`,
          text: copy(`${texInline(String.raw`f_1,\dots,f_n`)} 与 ${texInline(String.raw`g_1,\dots,g_n`)} 分别是两组基的对偶基。例：${texInline(String.raw`\eta_1=\varepsilon_1`)}，${texInline(String.raw`\eta_2=\varepsilon_1+\varepsilon_2`)}，则 ${texInline(String.raw`A=\begin{pmatrix}1&1\\0&1\end{pmatrix}`)}，${texInline(String.raw`(A^T)^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}`)}，于是 ${texInline("g_1=f_1-f_2")}，${texInline("g_2=f_2")}。${texInline(String.raw`\eta_1`)} 没有变，${texInline("g_1")} 却变了。`, `Let ${texInline(String.raw`f_1,\dots,f_n`)} and ${texInline(String.raw`g_1,\dots,g_n`)} be the duals of the old and new bases, respectively. For example, if ${texInline(String.raw`\eta_1=\varepsilon_1`)} and ${texInline(String.raw`\eta_2=\varepsilon_1+\varepsilon_2`)}, then ${texInline(String.raw`A=\begin{pmatrix}1&1\\0&1\end{pmatrix}`)} and ${texInline(String.raw`(A^T)^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}`)}. Thus ${texInline("g_1=f_1-f_2")} and ${texInline("g_2=f_2")}. The vector ${texInline(String.raw`\eta_1`)} is unchanged, but ${texInline("g_1")} has changed.`),
          ponder: {
            q: copy("把每个基向量都放大 2 倍，对偶基怎样变？", "What happens to the dual basis if every basis vector is doubled?"),
            a: copy(`${texInline("A=2E")}，${texInline(String.raw`(A^T)^{-1}=\tfrac12E`)}，所以每个 ${texInline(String.raw`g_i=\tfrac12f_i`)}。量尺变长，读数变小。`, `Here ${texInline("A=2E")} and ${texInline(String.raw`(A^T)^{-1}=\tfrac12E`)}, so ${texInline(String.raw`g_i=\tfrac12f_i`)} for every i. Doubling the basis vectors halves the coordinates read by the dual basis.`),
          },
        },
        {
          title: copy("V 与 V** 的同构", "The canonical isomorphism with the double dual"),
          tex: String.raw`\alpha\mapsto\alpha^{**},\qquad \alpha^{**}(f)=f(\alpha)\quad(f\in V^*)`,
          text: copy(`把 ${texInline(String.raw`\alpha`)} 看成 ${texInline("V^*")} 上“在 ${texInline(String.raw`\alpha`)} 处取值”的函数，在有限维情形得到 ${texInline("V")} 到 ${texInline("V^{**}")} 的同构映射，它的定义不依赖基的选取。因此 ${texInline("V")} 也可以看成 ${texInline("V^*")} 的对偶空间。`, `Send ${texInline(String.raw`\alpha`)} to evaluation on ${texInline("V^*")} at ${texInline(String.raw`\alpha`)}. In finite dimensions this gives an isomorphism from ${texInline("V")} to ${texInline("V^{**}")}. Its definition does not require a basis, so it canonically identifies ${texInline("V")} with the dual of ${texInline("V^*")}.`),
        },
      ],
      pitfalls: [
        copy(`以为 ${texInline("g_i")} 只由 ${texInline(String.raw`\eta_i`)} 决定。条件 ${texInline(String.raw`g_i(\eta_j)=0`)}（${texInline(String.raw`j\ne i`)}）把其余基向量都牵连进来。`, `Assuming ${texInline("g_i")} is determined just by ${texInline(String.raw`\eta_i`)}. The conditions ${texInline(String.raw`g_i(\eta_j)=0`)} for ${texInline(String.raw`j\ne i`)} also involve the other basis vectors.`),
        copy(`把对偶基的过渡矩阵写成 ${texInline("A")} 或 ${texInline("A^{-1}")}。正确的是 ${texInline("(A^T)^{-1}")}。`, `Using ${texInline("A")} or ${texInline("A^{-1}")} as the dual change-of-basis matrix. The correct matrix is ${texInline("(A^T)^{-1}")}.`),
        copy(`把 ${texInline("V^*")} 的元素当成 ${texInline("V")} 的向量。${texInline("f")} 是函数，取定基以后才用 ${texInline("n")} 个数 ${texInline(String.raw`f(\varepsilon_1),\dots,f(\varepsilon_n)`)} 记录它。`, `Confusing elements of ${texInline("V^*")} with vectors of ${texInline("V")}. A functional ${texInline("f")} is a map. Once a basis is chosen, ${texInline("n")} values ${texInline(String.raw`f(\varepsilon_1),\dots,f(\varepsilon_n)`)} record it in coordinates.`),
      ],
    },
    example: {
      title: copy("例题：基向量没变，对偶基却变了", "Worked example: The same basis vector can have a different dual functional"),
      question: copy(`${texInline("f_1,f_2")} 是 ${texInline(String.raw`\varepsilon_1,\varepsilon_2`)} 的对偶基。新基 ${texInline(String.raw`\eta_1=\varepsilon_1,\ \eta_2=\varepsilon_1+\varepsilon_2`)} 的对偶基中，${texInline("g_1")} 等于什么？`, `Let ${texInline("f_1,f_2")} be the dual basis of ${texInline(String.raw`\varepsilon_1,\varepsilon_2`)}. In the dual basis of the new basis ${texInline(String.raw`\eta_1=\varepsilon_1,\ \eta_2=\varepsilon_1+\varepsilon_2`)}, what is ${texInline("g_1")}?`),
      choices: [
        { correct: true, text: texInline("f_1-f_2") },
        { text: copy(`${texInline("f_1")}，因为 ${texInline(String.raw`\eta_1=\varepsilon_1`)}`, `${texInline("f_1")}, because ${texInline(String.raw`\eta_1=\varepsilon_1`)}`) },
        { text: texInline("f_1+f_2") },
        { text: texInline("f_2-f_1") },
      ],
      steps: [
        copy(`设 ${texInline("g_1=af_1+bf_2")}，它要满足 ${texInline(String.raw`g_1(\eta_1)=1,\ g_1(\eta_2)=0`)}。`, `Write ${texInline("g_1=af_1+bf_2")}. The defining conditions are ${texInline(String.raw`g_1(\eta_1)=1,\ g_1(\eta_2)=0`)}.`),
        copy(`${texInline(String.raw`g_1(\eta_1)=g_1(\varepsilon_1)=a=1`)}；${texInline(String.raw`g_1(\eta_2)=a+b=0`)}，所以 ${texInline("b=-1")}。`, `The first condition gives ${texInline(String.raw`g_1(\eta_1)=g_1(\varepsilon_1)=a=1`)}. The second gives ${texInline(String.raw`g_1(\eta_2)=a+b=0`)}, so ${texInline("b=-1")}.`),
        copy(`于是 ${texInline("g_1=f_1-f_2")}。用公式核对：${texInline(String.raw`(A^T)^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}`)} 的第一列是 ${texInline("(1,-1)^T")}。`, `Hence ${texInline("g_1=f_1-f_2")}. As a check, the first column of ${texInline(String.raw`(A^T)^{-1}=\begin{pmatrix}1&0\\-1&1\end{pmatrix}`)} is ${texInline("(1,-1)^T")}.`),
        copy(`${texInline(String.raw`f_1(\eta_2)=1\ne0`)}，所以 ${texInline("f_1")} 不满足条件；${texInline("f_1+f_2")} 在 ${texInline(String.raw`\eta_2`)} 上的值是 2；${texInline("f_2-f_1")} 在 ${texInline(String.raw`\eta_1`)} 上的值是 ${texInline("-1")}。`, `Since ${texInline(String.raw`f_1(\eta_2)=1\ne0`)}, ${texInline("f_1")} does not satisfy the conditions. Also, ${texInline("f_1+f_2")} takes the value 2 at ${texInline(String.raw`\eta_2`)}, and ${texInline("f_2-f_1")} takes the value ${texInline("-1")} at ${texInline(String.raw`\eta_1`)}.`),
      ],
    },
    quiz: [
      {
        question: copy(`${texInline(String.raw`\dim V=n`)} 时，${texInline(String.raw`\dim V^*`)} 是多少？${texInline("V^*")} 的一组基可以怎样得到？`, `If ${texInline(String.raw`\dim V=n`)}, what is ${texInline(String.raw`\dim V^*`)}? How can you obtain a basis of ${texInline("V^*")}?`),
        answer: copy(`${texInline(String.raw`\dim V^*=n`)}。任取 ${texInline("V")} 的一组基，它的对偶基就是 ${texInline("V^*")} 的一组基。`, `${texInline(String.raw`\dim V^*=n`)}. Choose any basis of ${texInline("V")}; its dual basis is a basis of ${texInline("V^*")}.`),
      },
      {
        question: copy(`接上面的例题，线性函数 ${texInline("f=3f_1+f_2")} 在对偶基 ${texInline("g_1,g_2")} 下的坐标是什么？`, `In the worked example, what are the coordinates of ${texInline("f=3f_1+f_2")} in the dual basis ${texInline("g_1,g_2")}?`),
        answer: copy(`坐标是 ${texInline(String.raw`(f(\eta_1),f(\eta_2))=(3,4)`)}，即 ${texInline("f=3g_1+4g_2")}。核对：${texInline("3(f_1-f_2)+4f_2=3f_1+f_2")}。`, `The coordinates are ${texInline(String.raw`(f(\eta_1),f(\eta_2))=(3,4)`)}, so ${texInline("f=3g_1+4g_2")}. Check: ${texInline("3(f_1-f_2)+4f_2=3f_1+f_2")}.`),
      },
      {
        question: copy(`怎样用对偶基 ${texInline(String.raw`g_1,\dots,g_n`)} 写出向量 ${texInline(String.raw`\alpha`)} 在基 ${texInline(String.raw`\eta_1,\dots,\eta_n`)} 下的坐标？`, `How do you use the dual basis ${texInline(String.raw`g_1,\dots,g_n`)} to find the coordinates of ${texInline(String.raw`\alpha`)} in the basis ${texInline(String.raw`\eta_1,\dots,\eta_n`)}?`),
        answer: copy(`${texInline(String.raw`\alpha=g_1(\alpha)\eta_1+\cdots+g_n(\alpha)\eta_n`)}，第 ${texInline("i")} 个坐标就是 ${texInline(String.raw`g_i(\alpha)`)}。`, `Use ${texInline(String.raw`\alpha=g_1(\alpha)\eta_1+\cdots+g_n(\alpha)\eta_n`)}. Coordinate ${texInline("i")} is ${texInline(String.raw`g_i(\alpha)`)}.`),
      },
    ],
    summary: [
      copy(`有限维时，${texInline("V^*=L(V,P)")} 与 ${texInline("V")} 同维；基 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)} 的对偶基满足 ${texInline(String.raw`f_i(\varepsilon_j)=\delta_{ij}`)}。`, `For finite-dimensional ${texInline("V")}, the dual space ${texInline("V^*=L(V,P)")} has the same dimension. The dual of ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n`)} is characterized by ${texInline(String.raw`f_i(\varepsilon_j)=\delta_{ij}`)}.`),
      copy(`对偶基是读坐标的工具：${texInline(String.raw`\alpha=\sum f_i(\alpha)\varepsilon_i`)}，${texInline(String.raw`f=\sum f(\varepsilon_i)f_i`)}；每个 ${texInline("f_i")} 由整组基决定。`, `A dual basis reads coordinates: ${texInline(String.raw`\alpha=\sum f_i(\alpha)\varepsilon_i`)} and ${texInline(String.raw`f=\sum f(\varepsilon_i)f_i`)}. Each ${texInline("f_i")} depends on the whole original basis.`),
      copy(`${texInline(String.raw`(\eta)=(\varepsilon)A`)} 时，对偶基满足 ${texInline("(g)=(f)(A^T)^{-1}")}。`, `If ${texInline(String.raw`(\eta)=(\varepsilon)A`)}, the dual bases satisfy ${texInline("(g)=(f)(A^T)^{-1}")}.`),
    ],
  });
})();
