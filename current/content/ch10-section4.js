(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter10Section("symplectic-space", {
    number: "＊§4",
    textbookSection: copy("辛空间", "Symplectic spaces"),
    title: copy("辛空间", "Symplectic Spaces"),
    navTitle: copy("辛空间", "Symplectic Spaces"),
    question: copy("什么样的双线性函数可以当作“有向面积”？", "What kind of bilinear form can measure signed area?"),
    goal: copy(`知道辛空间是带有非退化反对称双线性函数的线性空间，维数是偶数，存在辛基；知道辛变换保持 ${texInline(String.raw`\omega`)}，在平面上就是行列式为 1 的线性变换。`, `Define a symplectic space as a vector space with a nondegenerate alternating bilinear form. See why its finite dimension is even and why it admits a symplectic basis. A symplectic transformation preserves ${texInline(String.raw`\omega`)}; in the plane this is equivalent to determinant 1.`),
    tags: [copy("选学", "optional"), copy("辛内积", "symplectic form"), copy("有向面积", "signed area"), copy("辛基", "symplectic basis"), copy("辛变换", "symplectic transformation")],
    intro:
      copy(`平面上 ${texInline(String.raw`\omega(x,y)=x_1y_2-x_2y_1`)} 是 ${texInline("x")}、${texInline("y")} 张成的平行四边形的有向面积。它是反对称的双线性函数，${texInline(String.raw`\omega(x,x)=0`)}，并且非退化。下面对 ${texInline("x")}、${texInline("y")} 施加几种线性变换：剪切可能改变长度和角度，${texInline(String.raw`\omega`)} 却保持不变。`, `In the real plane, ${texInline(String.raw`\omega(x,y)=x_1y_2-x_2y_1`)} is the signed area of the parallelogram spanned by ${texInline("x")} and ${texInline("y")}. This bilinear form is alternating, so ${texInline(String.raw`\omega(x,x)=0`)}, and it is nondegenerate. Apply different linear maps to ${texInline("x")} and ${texInline("y")}. A shear can change lengths and angles while leaving ${texInline(String.raw`\omega`)} unchanged.`),
    concepts: [
      { label: copy("辛内积", "Symplectic form"), text: copy(`${texInline(String.raw`\omega(\alpha,\beta)=-\omega(\beta,\alpha)`)}，且 ${texInline(String.raw`\omega`)} 非退化`, `Nondegenerate alternating form: ${texInline(String.raw`\omega(\alpha,\beta)=-\omega(\beta,\alpha)`)}`) },
      { label: copy("辛变换", "Symplectic transformation"), text: texInline(String.raw`K^TJK=J`) },
    ],
    textbook: { reference: copy("北大版《高等代数》第十章 ＊§4", "Peking University edition of Advanced Algebra, Chapter 10 ＊§4"), items: [copy("辛空间与辛内积", "Symplectic spaces and symplectic forms"), copy("辛基", "Symplectic bases"), copy("辛变换", "Symplectic transformations")] },
    interactive: { type: "slot", title: copy("保持有向面积的变换", "Transformations that preserve signed area") },
    theory: {
      blocks: [
        {
          title: copy("辛空间", "Symplectic spaces"),
          tex: String.raw`\omega(\alpha,\beta)=-\omega(\beta,\alpha),\qquad \omega(\alpha,\alpha)=0`,
          text: copy(`数域 ${texInline("P")} 上的线性空间 ${texInline("V")} 带有一个非退化的反对称双线性函数 ${texInline(String.raw`\omega`)}，称为辛空间，${texInline(String.raw`\omega`)} 称为辛内积。反对称矩阵满足 ${texInline(String.raw`|A|=|A^T|=|-A|=(-1)^n|A|`)}，当数域的特征不为 2 时，${texInline("n")} 为奇数就有 ${texInline(String.raw`|A|=0`)}，所以辛空间的维数是偶数。`, `A symplectic space is a vector space ${texInline("V")} over ${texInline("P")} equipped with a nondegenerate skew-symmetric bilinear form ${texInline(String.raw`\omega`)}, called the symplectic form ${texInline(String.raw`\omega`)}. The matrix A of the form satisfies ${texInline(String.raw`|A|=|A^T|=|-A|=(-1)^n|A|`)}. Since the field has characteristic different from 2, odd ${texInline("n")} would force ${texInline(String.raw`|A|=0`)}, contradicting nondegeneracy. Thus the dimension is even.`),
          ponder: {
            q: copy(`平面上 ${texInline(String.raw`\omega(x,y)=0`)} 说明 ${texInline("x")}、${texInline("y")} 是什么关系？`, `In the plane, what does ${texInline(String.raw`\omega(x,y)=0`)} tell you about ${texInline("x")} and ${texInline("y")}?`),
            a: copy(`${texInline("x")}、${texInline("y")} 共线：平行四边形退化成线段或一点，有向面积为 0。`, `The vectors ${texInline("x")} and ${texInline("y")} are linearly dependent. The parallelogram degenerates to a segment or a point, so its signed area is zero.`),
          },
        },
        {
          title: copy("辛基", "Symplectic bases"),
          tex: String.raw`\omega(\varepsilon_i,\varepsilon_{-i})=1\ (1\le i\le n),\quad \omega(\varepsilon_i,\varepsilon_j)=0\ (i+j\ne0),\qquad J=\begin{pmatrix}0&E_n\\-E_n&0\end{pmatrix}`,
          text: copy(`${texInline("2n")} 维辛空间中存在满足上式的基 ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n,\varepsilon_{-1},\dots,\varepsilon_{-n}`)}，称为辛基，${texInline(String.raw`\omega`)} 在辛基下的矩阵是 ${texInline("J")}。平面上 ${texInline(String.raw`\varepsilon_1=(1,0)`)}、${texInline(String.raw`\varepsilon_{-1}=(0,1)`)} 就是一组辛基。`, `Every ${texInline("2n")}-dimensional symplectic space has a basis ${texInline(String.raw`\varepsilon_1,\dots,\varepsilon_n,\varepsilon_{-1},\dots,\varepsilon_{-n}`)} satisfying these relations. The matrix of ${texInline(String.raw`\omega`)} in this symplectic basis is ${texInline("J")}. In the plane, ${texInline(String.raw`\varepsilon_1=(1,0)`)} and ${texInline(String.raw`\varepsilon_{-1}=(0,1)`)} give one such basis.`),
          ponder: {
            q: copy(`平面上给定 ${texInline(String.raw`\varepsilon_1=(1,0)`)}，满足 ${texInline(String.raw`\omega(\varepsilon_1,\varepsilon_{-1})=1`)} 的 ${texInline(String.raw`\varepsilon_{-1}`)} 唯一吗？`, `In the plane, fix ${texInline(String.raw`\varepsilon_1=(1,0)`)}. Is there a unique vector ${texInline(String.raw`\varepsilon_{-1}`)} satisfying ${texInline(String.raw`\omega(\varepsilon_1,\varepsilon_{-1})=1`)}?`),
            a: copy(`不唯一。${texInline(String.raw`\varepsilon_{-1}=(t,1)`)} 对任意 ${texInline("t")} 都满足 ${texInline(String.raw`\omega(\varepsilon_1,\varepsilon_{-1})=1`)}。`, `No. The vector ${texInline(String.raw`\varepsilon_{-1}=(t,1)`)} satisfies ${texInline(String.raw`\omega(\varepsilon_1,\varepsilon_{-1})=1`)} for every ${texInline("t")}.`),
          },
        },
        {
          title: copy("辛变换", "Symplectic transformations"),
          tex: String.raw`\omega(\sigma\alpha,\sigma\beta)=\omega(\alpha,\beta)\iff K^TJK=J`,
          text: copy(`保持辛内积的线性变换称为辛变换，${texInline("K")} 是它在辛基下的矩阵。平面上 ${texInline(String.raw`\omega(Kx,Ky)=|K|\,\omega(x,y)`)}，所以辛变换就是 ${texInline("|K|=1")} 的变换，例如剪切与旋转。高维时辛变换的行列式仍是 1，但 ${texInline("|K|=1")} 不能保证 ${texInline("K")} 是辛变换。`, `A symplectic transformation is a linear map that preserves the form. Let ${texInline("K")} be its matrix in a symplectic basis. In the plane, ${texInline(String.raw`\omega(Kx,Ky)=|K|\,\omega(x,y)`)}, so the symplectic maps are exactly those with ${texInline("|K|=1")}, including shears and rotations. In higher dimensions a symplectic matrix still has determinant 1, but ${texInline("|K|=1")} alone does not make ${texInline("K")} symplectic.`),
          ponder: {
            q: copy(`${texInline("P^4")} 中取辛基 ${texInline(String.raw`\varepsilon_1,\varepsilon_2,\varepsilon_{-1},\varepsilon_{-2}`)}，${texInline(String.raw`K=\operatorname{diag}(2,1,1,\tfrac12)`)}。${texInline("|K|=1")}，${texInline("K")} 是辛变换吗？`, `In ${texInline("P^4")}, use the symplectic basis ${texInline(String.raw`\varepsilon_1,\varepsilon_2,\varepsilon_{-1},\varepsilon_{-2}`)} and take ${texInline(String.raw`K=\operatorname{diag}(2,1,1,\tfrac12)`)}. We have ${texInline("|K|=1")}. Is ${texInline("K")} symplectic?`),
            a: copy(`不是。${texInline(String.raw`\omega(K\varepsilon_1,K\varepsilon_{-1})=\omega(2\varepsilon_1,\varepsilon_{-1})=2\ne1`)}。`, `No, because ${texInline(String.raw`\omega(K\varepsilon_1,K\varepsilon_{-1})=\omega(2\varepsilon_1,\varepsilon_{-1})=2\ne1`)}.`),
          },
        },
      ],
      pitfalls: [
        copy(`以为辛变换保持长度和角度。剪切保持 ${texInline(String.raw`\omega`)}，却改变长度与夹角。`, `Assuming symplectic maps preserve lengths and angles. A shear preserves ${texInline(String.raw`\omega`)} but can change both.`),
        copy(`把 ${texInline(String.raw`\omega`)} 当作内积。${texInline(String.raw`\omega(x,x)=0`)} 对一切 ${texInline("x")} 成立，它不衡量长度。`, `Treating ${texInline(String.raw`\omega`)} as an ordinary inner product. Since ${texInline(String.raw`\omega(x,x)=0`)} for every ${texInline("x")}, it does not measure length.`),
        copy(`以为高维时 ${texInline("|K|=1")} 就够了。辛变换的条件是 ${texInline("K^TJK=J")}。`, `Assuming ${texInline("|K|=1")} suffices in higher dimensions. The condition is ${texInline("K^TJK=J")}.`),
      ],
    },
    example: {
      title: copy("例题：哪个变换保持 ω", "Worked example: Which map preserves the form?"),
      question: copy(`平面上 ${texInline(String.raw`\omega(x,y)=x_1y_2-x_2y_1`)}。哪个矩阵 ${texInline("K")} 使 ${texInline(String.raw`\omega(Kx,Ky)=\omega(x,y)`)} 对一切 ${texInline("x,y")} 成立？`, `In the plane, ${texInline(String.raw`\omega(x,y)=x_1y_2-x_2y_1`)}. Which matrix ${texInline("K")} gives ${texInline(String.raw`\omega(Kx,Ky)=\omega(x,y)`)} for all ${texInline("x,y")}?`),
      choices: [
        { correct: true, text: texInline(String.raw`\begin{pmatrix}1&3\\0&1\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}2&0\\0&2\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}0&1\\1&0\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}2&0\\0&1\end{pmatrix}`) },
      ],
      steps: [
        copy(`${texInline(String.raw`\omega(x,y)=\det(x,y)`)}，所以 ${texInline(String.raw`\omega(Kx,Ky)=\det\big(K(x,y)\big)=|K|\,\omega(x,y)`)}。`, `Since ${texInline(String.raw`\omega(x,y)=\det(x,y)`)}, we get ${texInline(String.raw`\omega(Kx,Ky)=\det\big(K(x,y)\big)=|K|\,\omega(x,y)`)}.`),
        copy(`保持 ${texInline(String.raw`\omega`)} 当且仅当 ${texInline("|K|=1")}。`, `The map preserves ${texInline(String.raw`\omega`)} exactly when ${texInline("|K|=1")}.`),
        copy(`剪切 ${texInline(String.raw`\begin{pmatrix}1&3\\0&1\end{pmatrix}`)} 的行列式是 1。其余三个都不保持 ${texInline(String.raw`\omega`)}：${texInline(String.raw`\begin{pmatrix}2&0\\0&2\end{pmatrix}`)} 的行列式是 4，面积放大 4 倍；${texInline(String.raw`\begin{pmatrix}0&1\\1&0\end{pmatrix}`)} 的行列式是 ${texInline("-1")}，有向面积变号；${texInline(String.raw`\begin{pmatrix}2&0\\0&1\end{pmatrix}`)} 的行列式是 2，面积加倍。`, `The shear ${texInline(String.raw`\begin{pmatrix}1&3\\0&1\end{pmatrix}`)} has determinant 1. The other three do not preserve ${texInline(String.raw`\omega`)}: ${texInline(String.raw`\begin{pmatrix}2&0\\0&2\end{pmatrix}`)} has determinant 4 and quadruples the area; ${texInline(String.raw`\begin{pmatrix}0&1\\1&0\end{pmatrix}`)} has determinant ${texInline("-1")} and reverses orientation; ${texInline(String.raw`\begin{pmatrix}2&0\\0&1\end{pmatrix}`)} has determinant 2 and doubles the area.`),
        copy(`剪切把 ${texInline(String.raw`\varepsilon_{-1}`)} 送到 ${texInline("(3,1)")}，长度从 1 变成 ${texInline(String.raw`\sqrt{10}`)}，${texInline(String.raw`\omega`)} 仍不变。`, `The shear sends ${texInline(String.raw`\varepsilon_{-1}`)} to ${texInline("(3,1)")}. That vector changes in length from 1 to ${texInline(String.raw`\sqrt{10}`)}, while ${texInline(String.raw`\omega`)} stays the same.`),
      ],
    },
    quiz: [
      {
        question: copy("在特征不为 2 的数域上，为什么奇数维空间没有非退化的反对称双线性函数？", "Why is there no nondegenerate skew-symmetric bilinear form in odd dimension over a field of characteristic different from 2?"),
        answer: copy(`度量矩阵满足 ${texInline("A^T=-A")}，于是 ${texInline("|A|=|A^T|=(-1)^n|A|")}。${texInline("n")} 为奇数时 ${texInline("|A|=-|A|")}，只能 ${texInline("|A|=0")}。`, `The matrix satisfies ${texInline("A^T=-A")}, so ${texInline("|A|=|A^T|=(-1)^n|A|")}. If ${texInline("n")} is odd, ${texInline("|A|=-|A|")}, forcing ${texInline("|A|=0")}.`),
      },
      {
        question: copy(`${texInline(String.raw`\omega(y,x)`)} 与 ${texInline(String.raw`\omega(x,y)`)} 有什么关系？由此 ${texInline(String.raw`\omega(x,x)`)} 等于多少？`, `How are ${texInline(String.raw`\omega(y,x)`)} and ${texInline(String.raw`\omega(x,y)`)} related? What is ${texInline(String.raw`\omega(x,x)`)}?`),
        answer: copy(`${texInline(String.raw`\omega(y,x)=-\omega(x,y)`)}。取 ${texInline("y=x")} 得 ${texInline(String.raw`\omega(x,x)=-\omega(x,x)`)}，在特征不为 2 时，得到 ${texInline(String.raw`\omega(x,x)=0`)}。`, `We have ${texInline(String.raw`\omega(y,x)=-\omega(x,y)`)}. Setting ${texInline("y=x")} gives ${texInline(String.raw`\omega(x,x)=-\omega(x,x)`)}. Since the field has characteristic different from 2, ${texInline(String.raw`\omega(x,x)=0`)}.`),
      },
      {
        question: copy(`平面上保持 ${texInline(String.raw`\omega`)} 的线性变换一定保持面积吗？一定保持长度吗？`, `Does a linear map of the plane that preserves ${texInline(String.raw`\omega`)} also preserve ordinary area? Does it preserve lengths?`),
        answer: copy("一定保持有向面积，因而保持面积；不一定保持长度，例如剪切。", "It preserves signed area and hence ordinary area. It need not preserve lengths; a shear is an example."),
      },
    ],
    summary: [
      copy(`辛空间带有非退化的反对称双线性函数 ${texInline(String.raw`\omega`)}，维数为偶数，存在辛基使 ${texInline(String.raw`\omega`)} 的矩阵为 ${texInline("J")}。`, `A symplectic space has a nondegenerate alternating bilinear form ${texInline(String.raw`\omega`)} and even dimension. In a symplectic basis the matrix of ${texInline(String.raw`\omega`)} is ${texInline("J")}.`),
      copy(`平面上 ${texInline(String.raw`\omega(x,y)=x_1y_2-x_2y_1`)} 是有向面积，${texInline(String.raw`\omega(x,x)=0`)}。`, `In the plane, ${texInline(String.raw`\omega(x,y)=x_1y_2-x_2y_1`)} is the signed area and ${texInline(String.raw`\omega(x,x)=0`)}.`),
      copy(`辛变换保持 ${texInline(String.raw`\omega`)}，矩阵满足 ${texInline("K^TJK=J")}；平面上就是 ${texInline("|K|=1")}，长度和角度可以改变。`, `A symplectic transformation preserves ${texInline(String.raw`\omega`)} and satisfies ${texInline("K^TJK=J")}. In the plane this is equivalent to ${texInline("|K|=1")}. Lengths and angles can change.`),
    ],
  });
})();
