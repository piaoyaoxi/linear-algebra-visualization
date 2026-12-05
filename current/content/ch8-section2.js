(() => {
  const en = window.LAI18n?.english;
  defineChapter8Section("smith-form", {
    number: "§2",
    textbookSection: (en ? "Smith Normal Form of λ-Matrices" : "λ-矩阵在初等变换下的标准形"),
    title: (en ? "Smith Normal Form of λ-Matrices" : "λ-矩阵在初等变换下的标准形"),
    navTitle: (en ? "Smith Normal Form" : "λ-矩阵的标准形"),
    question: (en ? `How far can elementary operations simplify a ${texInline(String.raw`\lambda`)}-matrix?` : `初等变换能把 ${texInline(String.raw`\lambda`)}-矩阵化到多简单？`),
    goal: (en ? `Use the three elementary operations on ${texInline(String.raw`\lambda`)}-matrices and recognize equivalence. Apply division with remainder to put a ${texInline(String.raw`\lambda`)}-matrix into a diagonal form whose nonzero entries are monic and each divides the next.` : `掌握 ${texInline(String.raw`\lambda`)}-矩阵的三种初等变换与等价；会用带余除法把 ${texInline(String.raw`\lambda`)}-矩阵化成对角元首一、依次整除的标准形。`),
    tags: [(en ? "elementary operations" : "初等变换"), (en ? "equivalence" : "等价"), (en ? "division with remainder" : "带余除法"), (en ? "Smith normal form" : "标准形")],
    intro:
      (en ? `Elementary operations can reduce numerical matrices to diagonal form, and they can do the same for ${texInline(String.raw`\lambda`)}-matrices. Scaling is restricted to nonzero constants. Start with a nonzero entry of least degree in the upper-left corner. Use division with remainder to clear its row and column, moving any nonzero remainder to the corner as the new pivot. The lab lets you try these steps.` : `数字矩阵可以用初等变换化成对角形，${texInline(String.raw`\lambda`)}-矩阵也可以，只是倍乘只能乘非零常数。办法是把次数最低的元素放到左上角，用带余除法清掉同行同列；余式不为零，就让它当新的角元。下面亲手做一遍。`),
    concepts: [
      { label: (en ? "Elementary operations" : "初等变换"), text: (en ? `Swap rows, scale a row by a nonzero constant, or add ${texInline(String.raw`\varphi(\lambda)`)} times one row to another. The same operations apply to columns.` : `换行、乘非零常数、加上另一行的 ${texInline(String.raw`\varphi(\lambda)`)} 倍（列同样）`) },
      { label: (en ? "Smith normal form" : "标准形"), text: texInline(String.raw`\operatorname{diag}(d_1,\dots,d_r,0,\dots,0),\ d_i\mid d_{i+1}`) },
    ],
    textbook: { reference: (en ? "Higher Algebra (Peking University edition), Chapter 8, §2" : "北大版《高等代数》第八章 §2"), items: [(en ? "Elementary operations and elementary matrices" : "初等变换与初等矩阵"), (en ? "Equivalence of λ-matrices" : "λ-矩阵的等价"), (en ? "Reducing the degree of the pivot" : "降低左上角次数的引理"), (en ? "Smith normal form" : "标准形")] },
    interactive: { type: "slot", title: (en ? "Smith Form Workbench" : "标准形工作台") },
    theory: {
      blocks: [
        {
          title: (en ? "Elementary operations and equivalence" : "初等变换与等价"),
          tex: String.raw`B(\lambda)=P_1(\lambda)\cdots P_s(\lambda)\,A(\lambda)\,Q_1(\lambda)\cdots Q_t(\lambda)`,
          text: (en ? `There are three elementary row operations on a ${texInline(String.raw`\lambda`)}-matrix: interchange two rows ${texInline("[i,j]")}; scale a row by a nonzero constant ${texInline("c")}, written ${texInline("[i(c)]")}; or add to row ${texInline("i")} the multiple ${texInline(String.raw`\varphi(\lambda)`)} of row ${texInline("j")}, written ${texInline(String.raw`[i+j(\varphi)]`)}. Column operations are analogous, written ${texInline(String.raw`\{i,j\}`)}, ${texInline(String.raw`\{i(c)\}`)}, and ${texInline(String.raw`\{i+j(\varphi)\}`)}. Each operation is left or right multiplication by an invertible elementary ${texInline(String.raw`\lambda`)}-matrix. Matrices ${texInline(String.raw`A(\lambda)`)} and ${texInline(String.raw`B(\lambda)`)} are equivalent if one can be obtained from the other by elementary operations. In the displayed identity, ${texInline("P_i")} and ${texInline("Q_j")} are elementary matrices.` : `${texInline(String.raw`\lambda`)}-矩阵的初等变换有三种：交换两行 ${texInline("[i,j]")}；用非零常数 ${texInline("c")} 乘某一行 ${texInline("[i(c)]")}；把第 ${texInline("j")} 行的 ${texInline(String.raw`\varphi(\lambda)`)} 倍加到第 ${texInline("i")} 行 ${texInline(String.raw`[i+j(\varphi)]`)}。列变换相同，记作 ${texInline(String.raw`\{i,j\}`)}、${texInline(String.raw`\{i(c)\}`)}、${texInline(String.raw`\{i+j(\varphi)\}`)}。每种变换都是左乘或右乘一个初等 ${texInline(String.raw`\lambda`)}-矩阵，它们都可逆。${texInline(String.raw`A(\lambda)`)} 经若干次初等变换变成 ${texInline(String.raw`B(\lambda)`)}，就称两者等价，即上式成立，其中 ${texInline("P_i")}、${texInline("Q_j")} 是初等矩阵。`),
          ponder: {
            q: (en ? `Why is multiplying a row by ${texInline(String.raw`\lambda`)} not an elementary operation?` : `把一行乘以 ${texInline(String.raw`\lambda`)}，为什么不算初等变换？`),
            a: (en ? `An elementary operation must be reversible by elementary operations. Undoing a scaling by ${texInline(String.raw`\lambda`)} would require multiplying by ${texInline(String.raw`1/\lambda`)}, which is not a polynomial.` : `初等变换要能用初等变换撤回。撤回乘 ${texInline(String.raw`\lambda`)} 需要乘 ${texInline(String.raw`1/\lambda`)}，它不是多项式。`),
          },
        },
        {
          title: (en ? "Reduce the degree of the pivot" : "降低左上角的次数"),
          tex: en ? String.raw`\begin{gathered}a_{i1}(\lambda)=a_{11}(\lambda)q(\lambda)+r(\lambda),\\r\ne0,\ \deg r<\deg a_{11}\end{gathered}` : String.raw`a_{i1}(\lambda)=a_{11}(\lambda)q(\lambda)+r(\lambda),\quad r\ne0,\ \deg r<\deg a_{11}`,
          text: (en ? `Suppose ${texInline(String.raw`a_{11}(\lambda)\ne0`)} and some entry is not divisible by ${texInline("a_{11}")}. For an entry in the first column, subtract ${texInline(String.raw`q(\lambda)`)} times row 1 from row ${texInline("i")} to obtain a nonzero remainder ${texInline(String.raw`r(\lambda)`)}; swap it into the upper-left corner. Use column operations for an entry in the first row. If the pivot divides its row and column, clear both. An offending entry elsewhere can then be brought into the first row by adding its row to row 1. Whenever a nonzero remainder becomes the pivot, the degree falls strictly. This must end at a pivot that divides every remaining entry.` : `设 ${texInline(String.raw`a_{11}(\lambda)\ne0`)}，且某个元素不能被 ${texInline("a_{11}")} 整除。若它在第一列，从第 ${texInline("i")} 行减去第一行的 ${texInline(String.raw`q(\lambda)`)} 倍，余式 ${texInline(String.raw`r(\lambda)`)} 留在第一列，再换到左上角；在第一行时用列变换同样处理；如果角元已经整除第一行与第一列，先清掉其中的非角元；再把不能整除的元素所在的行加到第一行。每一轮左上角的次数都严格下降，所以有限步后角元整除所有元素，就能清掉第一行和第一列。`),
        },
        {
          title: (en ? "Smith normal form" : "标准形"),
          tex: en ? String.raw`\begin{gathered}A(\lambda)\simeq\operatorname{diag}\big(d_1(\lambda),\dots,d_r(\lambda),0,\dots,0\big),\\d_i(\lambda)\mid d_{i+1}(\lambda)\end{gathered}` : String.raw`A(\lambda)\simeq\operatorname{diag}\big(d_1(\lambda),\dots,d_r(\lambda),0,\dots,0\big),\qquad d_i(\lambda)\mid d_{i+1}(\lambda)`,
          text: (en ? `Every ${texInline(String.raw`\lambda`)}-matrix is equivalent to the diagonal form shown, where ${texInline("r")} is its rank. The nonzero entries ${texInline(String.raw`d_1(\lambda),\dots,d_r(\lambda)`)} are monic, and each divides the next. This is the Smith normal form of ${texInline(String.raw`A(\lambda)`)}. For a square matrix of full rank, ${texInline(String.raw`d_1(\lambda)\cdots d_n(\lambda)`)} and ${texInline(String.raw`|A(\lambda)|`)} differ only by a nonzero constant factor.` : `任意 ${texInline(String.raw`\lambda`)}-矩阵都与上面的对角形等价，其中 ${texInline("r")} 是它的秩，${texInline(String.raw`d_1(\lambda),\dots,d_r(\lambda)`)} 是首项系数为 1 的多项式，每一个整除下一个。这个矩阵称为 ${texInline(String.raw`A(\lambda)`)} 的标准形。方阵满秩时，${texInline(String.raw`d_1(\lambda)\cdots d_n(\lambda)`)} 与 ${texInline(String.raw`|A(\lambda)|`)} 只差一个非零常数因子。`),
          ponder: {
            q: (en ? `The matrix ${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1)`)} is already diagonal. Why is it not in Smith normal form?` : `${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1)`)} 已经是对角矩阵，为什么还不是标准形？`),
            a: (en ? `Because ${texInline(String.raw`\lambda`)} does not divide ${texInline(String.raw`\lambda+1`)}. Further elementary operations give ${texInline(String.raw`\operatorname{diag}(1,\lambda(\lambda+1))`)}.` : `${texInline(String.raw`\lambda`)} 不整除 ${texInline(String.raw`\lambda+1`)}。继续做初等变换得到 ${texInline(String.raw`\operatorname{diag}(1,\lambda(\lambda+1))`)}。`),
          },
        },
      ],
      pitfalls: [
        (en ? `Scaling a row by ${texInline(String.raw`\lambda`)} or another nonunit polynomial is not allowed. Scale only by a nonzero constant.` : `把某一行乘以 ${texInline(String.raw`\lambda`)} 或乘以多项式。倍乘只能乘非零常数。`),
        (en ? "A diagonal matrix may still need work. Check that the nonzero diagonal entries are monic and each divides the next." : "化成对角形就停下。还要检查对角元是否首一、是否依次整除。"),
        (en ? "Division will not clear a nonzero entry of lower degree than the pivot. Move that entry into the pivot position instead." : "不先降低角元次数就硬做除法。角元次数不是最低时，同行同列中次数更低的元素消不掉，先把它换到左上角。"),
      ],
    },
    example: {
      title: (en ? "Worked Example: Find Smith Normal Form" : "例题：化成标准形"),
      question: (en ? `What is the Smith normal form of ${texInline(String.raw`A(\lambda)=\begin{pmatrix}\lambda&1\\\lambda^2-1&\lambda+1\end{pmatrix}`)}?` : `${texInline(String.raw`A(\lambda)=\begin{pmatrix}\lambda&1\\\lambda^2-1&\lambda+1\end{pmatrix}`)} 的标准形是什么？`),
      choices: [
        { correct: true, text: texInline(String.raw`\begin{pmatrix}1&0\\0&\lambda+1\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}\lambda&0\\0&\lambda+1\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}1&0\\0&\lambda^2+\lambda\end{pmatrix}`) },
        { text: texInline(String.raw`\begin{pmatrix}1&0\\0&-\lambda-1\end{pmatrix}`) },
      ],
      steps: [
        (en ? `The 1 in the upper-right corner has the lowest degree. Swap the columns using ${texInline(String.raw`\{1,2\}`)} to place it in the upper-left corner: ${texInline(String.raw`\begin{pmatrix}1&\lambda\\\lambda+1&\lambda^2-1\end{pmatrix}`)}.` : `右上角的 1 次数最低。作 ${texInline(String.raw`\{1,2\}`)} 把它换到左上角：${texInline(String.raw`\begin{pmatrix}1&\lambda\\\lambda+1&\lambda^2-1\end{pmatrix}`)}。`),
        (en ? `Apply ${texInline(String.raw`[2+1(-\lambda-1)]`)}. The second row becomes ${texInline(String.raw`(0,\ \lambda^2-1-\lambda(\lambda+1))=(0,\ -\lambda-1)`)}.` : `作 ${texInline(String.raw`[2+1(-\lambda-1)]`)}：第二行变为 ${texInline(String.raw`(0,\ \lambda^2-1-\lambda(\lambda+1))=(0,\ -\lambda-1)`)}。`),
        (en ? `Apply ${texInline(String.raw`\{2+1(-\lambda)\}`)} to clear the upper-right entry, then ${texInline(String.raw`[2(-1)]`)} to make the second diagonal entry monic. This gives ${texInline(String.raw`\operatorname{diag}(1,\lambda+1)`)}.` : `作 ${texInline(String.raw`\{2+1(-\lambda)\}`)} 清掉右上角，再作 ${texInline(String.raw`[2(-1)]`)} 首一化，得 ${texInline(String.raw`\operatorname{diag}(1,\lambda+1)`)}。`),
        (en ? `Check the determinant: ${texInline(String.raw`|A(\lambda)|=\lambda(\lambda+1)-(\lambda^2-1)=\lambda+1`)} equals the product of the resulting diagonal entries. The determinant of ${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1)`)} is ${texInline(String.raw`\lambda(\lambda+1)`)}, and its entries fail the divisibility condition. An entry ${texInline(String.raw`\lambda^2+\lambda`)} gives the wrong determinant degree; ${texInline(String.raw`-\lambda-1`)} is not monic.` : `核对：${texInline(String.raw`|A(\lambda)|=\lambda(\lambda+1)-(\lambda^2-1)=\lambda+1`)}，与对角元之积一致。${texInline(String.raw`\operatorname{diag}(\lambda,\lambda+1)`)} 的行列式是 ${texInline(String.raw`\lambda(\lambda+1)`)}，也不满足整除；${texInline(String.raw`\lambda^2+\lambda`)} 使行列式次数不符；${texInline(String.raw`-\lambda-1`)} 不是首一的。`),
      ],
    },
    quiz: [
      {
        question: (en ? `If ${texInline(String.raw`A(\lambda)`)} has a nonzero constant entry, what is ${texInline(String.raw`d_1(\lambda)`)} in its Smith normal form?` : `${texInline(String.raw`A(\lambda)`)} 中某个元素是非零常数，它的标准形中 ${texInline(String.raw`d_1(\lambda)`)} 是什么？`),
        answer: (en ? `${texInline(String.raw`d_1(\lambda)=1`)}. Move the constant into the pivot position. It divides every entry, so we can clear its row and column and then scale it by its reciprocal.` : `${texInline(String.raw`d_1(\lambda)=1`)}。把这个常数换到左上角，它能整除一切元素，用它清掉同行同列后乘以它的倒数即可。`),
      },
      {
        question: (en ? `Do equivalent ${texInline(String.raw`\lambda`)}-matrices have equal rank?` : `两个 ${texInline(String.raw`\lambda`)}-矩阵等价，它们的秩相同吗？`),
        answer: (en ? `Yes. Elementary operations preserve the rank of a ${texInline(String.raw`\lambda`)}-matrix, which is the number of nonzero entries on the diagonal of its Smith normal form.` : `相同。初等变换不改变 ${texInline(String.raw`\lambda`)}-矩阵的秩，标准形中非零对角元的个数就是秩。`),
      },
      {
        question: (en ? `What is the Smith normal form of an invertible matrix of order ${texInline("n")} with entries in the polynomial ring in ${texInline(String.raw`\lambda`)}?` : `${texInline("n")} 阶 ${texInline(String.raw`\lambda`)}-矩阵可逆时，它的标准形是什么？`),
        answer: (en ? `The identity ${texInline("E")}. The product of the diagonal entries is a nonzero constant, so each monic diagonal entry is 1.` : `是单位矩阵 ${texInline("E")}。行列式是非零常数，对角元之积只能是常数，首一以后全是 1。`),
      },
    ],
    summary: [
      (en ? `Swap rows or columns, scale by a nonzero constant, or add ${texInline(String.raw`\varphi(\lambda)`)} times another row or column. Two ${texInline(String.raw`\lambda`)}-matrices related by these operations are equivalent.` : `初等变换：换行（列）、乘非零常数、加上另一行（列）的 ${texInline(String.raw`\varphi(\lambda)`)} 倍；能互相变换的 ${texInline(String.raw`\lambda`)}-矩阵称为等价。`),
      (en ? "Put a nonzero entry of lowest degree in the upper-left corner and divide with remainder. Each new pivot lowers the degree until the pivot divides all remaining entries." : "把次数最低的元素放到左上角做带余除法，角元次数逐轮下降，直到它整除一切元素。"),
      (en ? `Every ${texInline(String.raw`\lambda`)}-matrix is equivalent to a Smith normal form ${texInline(String.raw`\operatorname{diag}(d_1,\dots,d_r,0,\dots,0)`)}, with monic ${texInline("d_i")} satisfying ${texInline(String.raw`d_i\mid d_{i+1}`)}.` : `任意 ${texInline(String.raw`\lambda`)}-矩阵都等价于标准形 ${texInline(String.raw`\operatorname{diag}(d_1,\dots,d_r,0,\dots,0)`)}，${texInline("d_i")} 首一且 ${texInline(String.raw`d_i\mid d_{i+1}`)}。`),
    ],
  });
})();
