(() => {
  const t = (source) => texInline(source);
  const reference = "北大版《高等代数》第九章";
  const lab = (title) => ({ type: "slot", title });

  const sections = [
    (() => {
      const tr = (zh, en) => window.LAI18n?.english ? en : zh;
      return {
        id: "inner-product-geometry",
        number: "§1",
        textbookSection: tr("定义与基本性质", "Definition and Basic Properties"),
        title: tr("定义与基本性质", "Definition and Basic Properties"),
        navTitle: tr("定义与基本性质", "Definition and Basic Properties"),
        question: tr("线性空间里的“长度”和“垂直”从哪里来？换一个内积，它们会怎样变？", "What determines length and perpendicularity in a vector space? What changes when you choose a different inner product?"),
        goal: tr("理解欧氏空间的定义与度量矩阵；会用内积计算长度、夹角，判断正交；知道换内积会改变正交关系。", "Define a Euclidean space and its metric matrix. Use the inner product to compute lengths and angles and test orthogonality. See how a different inner product can change which vectors are orthogonal."),
        tags: [tr("内积", "Inner product"), tr("度量矩阵", "Metric matrix"), tr("长度与夹角", "Lengths and angles"), tr("柯西–布涅柯夫斯基不等式", "Cauchy–Schwarz Inequality")],
        intro:
          tr("线性空间只规定了加法和数乘，长度与角度要另外给出。欧氏空间是带有内积的实线性空间，内积对称、线性、正定；长度、夹角和正交都由它算出。换一个内积，单位圆变成椭圆，正交方向也跟着变。", "A vector space gives you addition and scalar multiplication; lengths and angles require more structure. A Euclidean space is a real vector space equipped with an inner product, a symmetric positive-definite bilinear form. It determines length, angle, and orthogonality. In the plane, changing the inner product can turn the unit circle into an ellipse and alter the orthogonal directions."),
        concepts: [
          { label: tr("欧氏空间", "Euclidean space"), text: tr(`实线性空间 ${t("V")} 上取定一个对称、线性、正定的二元实函数 ${t("(\\alpha,\\beta)")}。`, `Equip the real vector space ${t("V")} with a symmetric positive-definite bilinear form ${t("(\\alpha,\\beta)")}, called an inner product.`) },
          { label: tr("度量矩阵", "Metric matrix"), text: tr(`${t("G=((\\varepsilon_i,\\varepsilon_j))")}，${t("(\\alpha,\\beta)=X^TGY")}。`, `The metric matrix is ${t("G=((\\varepsilon_i,\\varepsilon_j))")}. In coordinates, ${t("(\\alpha,\\beta)=X^TGY")}.`) },
        ],
        textbook: { reference: tr(reference, "Higher Algebra (Peking University edition), Chapter 9"), items: [tr("欧几里得空间的定义", "Definition of Euclidean space"), tr("长度、夹角与正交", "Length, angle, and orthogonality"), tr("度量矩阵", "Metric matrix")] },
        interactive: lab(tr("度量矩阵 G 决定什么叫“垂直”", "How the Metric Matrix Determines Orthogonality")),
        theory: {
          blocks: [
            {
              title: tr("欧氏空间与度量矩阵", "Euclidean Spaces and Metric Matrices"),
              tex: String.raw`(\alpha,\beta)=X^TGY,\qquad G=\big((\varepsilon_i,\varepsilon_j)\big)`,
              text: tr(`内积满足 ${t("(\\alpha,\\beta)=(\\beta,\\alpha)")}、对第一个变量线性、${t("(\\alpha,\\alpha)\\ge0")} 且只在 ${t("\\alpha=0")} 时为 0。取定基后，内积完全由度量矩阵 ${t("G")} 决定，${t("G")} 是正定矩阵；反过来，任一正定矩阵都给出一个内积。换基 ${t("(\\eta_1,\\dots,\\eta_n)=(\\varepsilon_1,\\dots,\\varepsilon_n)C")} 时，新的度量矩阵是 ${t("C^TGC")}，与 ${t("G")} 合同。`, `An inner product satisfies ${t("(\\alpha,\\beta)=(\\beta,\\alpha)")}, is linear in its first argument, and has ${t("(\\alpha,\\alpha)\\ge0")}, with equality exactly when ${t("\\alpha=0")}. Symmetry also gives linearity in the second argument. After fixing a basis, the inner product is determined by the symmetric positive-definite metric matrix ${t("G")}. Conversely, every such ${t("G")} defines an inner product in that basis. With a change of basis ${t("(\\eta_1,\\dots,\\eta_n)=(\\varepsilon_1,\\dots,\\varepsilon_n)C")}, the new metric matrix is ${t("C^TGC")}, congruent to ${t("G")}.`),
            },
            {
              title: tr("柯西–布涅柯夫斯基不等式", "Cauchy–Schwarz Inequality"),
              tex: String.raw`|(\alpha,\beta)|\le|\alpha|\,|\beta|`,
              text: tr(`等号成立当且仅当 ${t(String.raw`\alpha`)}、${t(String.raw`\beta`)} 线性相关。它保证 ${t("\\cos\\langle\\alpha,\\beta\\rangle=\\frac{(\\alpha,\\beta)}{|\\alpha||\\beta|}")} 落在 ${t("[-1,1]")} 里，于是非零向量的夹角有意义。`, `Equality holds if and only if ${t(String.raw`\alpha`)} and ${t(String.raw`\beta`)} are linearly dependent. For two nonzero vectors the inequality puts ${t("\\cos\\langle\\alpha,\\beta\\rangle=\\frac{(\\alpha,\\beta)}{|\\alpha||\\beta|}")} in ${t("[-1,1]")}, so the angle is well-defined.`),
            },
            {
              title: tr("正交与勾股定理", "Orthogonality and the Pythagorean Theorem"),
              text: tr(`${t("(\\alpha,\\beta)=0")} 时称 ${t(String.raw`\alpha`)} 与 ${t(String.raw`\beta`)} 正交，此时 ${t("|\\alpha+\\beta|^2=|\\alpha|^2+|\\beta|^2")}。零向量与每个向量正交。`, `If ${t("(\\alpha,\\beta)=0")}, then ${t(String.raw`\alpha`)} and ${t(String.raw`\beta`)} are orthogonal, and ${t("|\\alpha+\\beta|^2=|\\alpha|^2+|\\beta|^2")}. The zero vector is orthogonal to every vector.`),
            },
          ],
          pitfalls: [
            tr("默认“点积为 0 才叫正交”。换了内积，正交要用新的内积判断。", "Do not test orthogonality with the ordinary dot product unless that is the chosen inner product."),
            tr(`只验证对称性和线性，漏掉正定性：要对一切 ${t(String.raw`\alpha\ne0`)} 都有 ${t(String.raw`(\alpha,\alpha)>0`)}。`, `Do not stop at symmetry and linearity: for every ${t(String.raw`\alpha\ne0`)}, positive definiteness requires ${t(String.raw`(\alpha,\alpha)>0`)}.`),
            tr("给零向量算夹角。零向量与任何向量正交，但夹角只对非零向量定义。", "The zero vector is orthogonal to every vector, but the angle is defined only for two nonzero vectors."),
          ],
        },
        example: {
          title: tr("例题：在新内积下找正交的单位向量", "Worked Example: Find Unit Vectors Orthogonal under a New Inner Product"),
          question: tr(`在 ${t("\\mathbb R^2")} 中取度量矩阵 ${t("G=\\begin{bmatrix}2&1\\\\1&1\\end{bmatrix}")}，即 ${t("(\\alpha,\\beta)=2a_1b_1+a_1b_2+a_2b_1+a_2b_2")}。求与 ${t("\\alpha=(1,0)")} 正交的单位向量。`, `On ${t("\\mathbb R^2")}, take the metric matrix ${t("G=\\begin{bmatrix}2&1\\\\1&1\\end{bmatrix}")}, so that ${t("(\\alpha,\\beta)=2a_1b_1+a_1b_2+a_2b_1+a_2b_2")}. Find the unit vectors orthogonal to ${t("\\alpha=(1,0)")}.`),
          choices: [
            { correct: true, text: t("\\pm\\tfrac{1}{\\sqrt2}(1,-2)") },
            { text: t("\\pm(0,1)") },
            { text: t("\\pm\\tfrac{1}{\\sqrt5}(1,-2)") },
            { text: t("\\pm(1,-2)") },
          ],
          steps: [
            tr(`${t("(\\alpha,\\beta)=(1,0)G\\beta=2b_1+b_2")}，正交要求 ${t("b_2=-2b_1")}，所以 ${t("\\beta=k(1,-2)")}。`, `Since ${t("(\\alpha,\\beta)=(1,0)G\\beta=2b_1+b_2")}, orthogonality requires ${t("b_2=-2b_1")}. Therefore ${t("\\beta=k(1,-2)")}.`),
            tr(`${t("(\\beta,\\beta)=k^2\\,(1,-2)G(1,-2)^T=k^2\\cdot2")}。`, `The squared norm is ${t("(\\beta,\\beta)=k^2\\,(1,-2)G(1,-2)^T=k^2\\cdot2")}.`),
            tr(`令它等于 1，得 ${t("k=\\pm\\tfrac1{\\sqrt2}")}。`, `Setting the squared norm to 1 gives ${t("k=\\pm\\tfrac1{\\sqrt2}")}.`),
            tr(`${t("(0,1)")} 与 ${t(String.raw`\alpha`)} 的普通点积为 0，但 ${t("(\\alpha,(0,1))=1")}；${t("\\tfrac1{\\sqrt5}")} 是按普通长度单位化的结果，在这个内积下长度为 ${t("\\sqrt{2/5}")}。`, `The ordinary dot product of ${t("(0,1)")} and ${t(String.raw`\alpha`)} is zero, but ${t("(\\alpha,(0,1))=1")}. The scale factor ${t("\\tfrac1{\\sqrt5}")} normalizes the vector in the ordinary dot product; in this inner product it gives length ${t("\\sqrt{2/5}")}.`),
          ],
        },
        quiz: [
          {
            question: tr(`${t("(\\alpha,\\beta)=a_1b_1-a_2b_2")} 能作为 ${t("\\mathbb R^2")} 上的内积吗？`, `Can ${t("(\\alpha,\\beta)=a_1b_1-a_2b_2")} define an inner product on ${t("\\mathbb R^2")}?`),
            answer: tr(`不能。它对称、线性，但 ${t(String.raw`\alpha=(0,1)`)} 时 ${t(String.raw`(\alpha,\alpha)=-1<0`)}，正定性不成立。`, `No. The form is symmetric and bilinear, but for ${t(String.raw`\alpha=(0,1)`)} we have ${t(String.raw`(\alpha,\alpha)=-1<0`)}, so it is not positive definite.`),
          },
          {
            question: tr(`在某个欧氏空间里 ${t("|\\alpha|=|\\beta|=1")}，并且 ${t("(\\alpha,\\beta)=1")}。${t(String.raw`\alpha`)} 与 ${t(String.raw`\beta`)} 有什么关系？`, `In a Euclidean space, suppose ${t("|\\alpha|=|\\beta|=1")} and ${t("(\\alpha,\\beta)=1")}. How are ${t(String.raw`\alpha`)} and ${t(String.raw`\beta`)} related?`),
            answer: tr(`柯西–布涅柯夫斯基不等式取等号，${t(String.raw`\alpha`)}、${t(String.raw`\beta`)} 线性相关，${t(String.raw`\beta=k\alpha`)}；再由 ${t(String.raw`(\alpha,\beta)=k=1`)} 得 ${t(String.raw`\beta=\alpha`)}。`, `Equality holds in Cauchy–Schwarz, so ${t(String.raw`\alpha`)} and ${t(String.raw`\beta`)} are linearly dependent and ${t(String.raw`\beta=k\alpha`)}. Since ${t(String.raw`(\alpha,\beta)=k=1`)}, we conclude ${t(String.raw`\beta=\alpha`)}.`),
          },
          {
            question: tr(`两组基下的度量矩阵 ${t("G")} 与 ${t("B")} 有什么关系？它们的行列式一定相等吗？`, `How are the metric matrices ${t("G")} and ${t("B")} in two different bases related? Must their determinants agree?`),
            answer: tr(`${t("B=C^TGC")}，${t("C")} 是过渡矩阵，二者合同。${t(String.raw`\det B=(\det C)^2\cdot\det G`)}，一般不相等，但符号相同（都为正）。`, `The matrices are congruent: ${t("B=C^TGC")}, where ${t("C")} is the change-of-basis matrix from new coordinates to old coordinates. Since ${t(String.raw`\det B=(\det C)^2\cdot\det G`)}, the determinants need not agree, but both are positive.`),
          },
          {
            question: tr(`实验里换成 ${t(String.raw`G=\operatorname{diag}(1,4)`)} 以后，${t("u=(1,1)")} 与 ${t("v=(1,-1)")} 在屏幕上看起来垂直。它们正交吗？`, `With ${t(String.raw`G=\operatorname{diag}(1,4)`)} in the lab, ${t("u=(1,1)")} and ${t("v=(1,-1)")} look perpendicular on the screen. Are they orthogonal for this inner product?`),
            answer: tr(`不正交，${t("(u,v)=1-4=-3")}。屏幕上的直角是按普通点积看的；这个空间的正交要用 ${t("G")} 计算，与 ${t("u")} 正交的方向是 ${t("(4,-1)")}。`, `No: ${t("(u,v)=1-4=-3")}. The right angle on the screen comes from the ordinary dot product. To test orthogonality here, use ${t("G")}. One orthogonal direction to ${t("u")} is ${t("(4,-1)")}.`),
          },
        ],
        summary: [
          tr("欧氏空间 = 实线性空间 + 内积（对称、线性、正定）；长度、夹角、正交都由内积算出。", "A Euclidean space is a real vector space with an inner product. This symmetric positive-definite bilinear form determines length, angle, and orthogonality."),
          tr(`取定基后 ${t(String.raw`(\alpha,\beta)=X^TGY`)}，度量矩阵 ${t("G")} 正定；换基时变成合同的 ${t("C^TGC")}。`, `In a fixed basis, ${t(String.raw`(\alpha,\beta)=X^TGY`)}, with symmetric positive-definite metric matrix ${t("G")}. Under a change of basis the congruent matrix is ${t("C^TGC")}.`),
          tr("换一个内积，单位圆变成椭圆，正交方向也随之改变。", "Changing the inner product can change the unit circle into an ellipse and alter the orthogonal directions."),
        ],
      };
    })(),
    (() => {
      const tr = (zh, en) => window.LAI18n?.english ? en : zh;
      return {
        id: "orthonormal-bases",
        number: "§2",
        textbookSection: tr("标准正交基", "Orthonormal Bases"),
        title: tr("标准正交基", "Orthonormal Bases"),
        navTitle: tr("标准正交基", "Orthonormal Bases"),
        question: tr("怎样把任意一组基改造成标准正交基？第三个向量要减掉什么？", "How do you turn an arbitrary basis into an orthonormal basis? What should you subtract from the third vector?"),
        goal: tr("理解标准正交基下坐标就是内积；掌握施密特正交化，看清每一步减去的投影；知道标准正交基之间的过渡矩阵是正交矩阵。", "Read coordinates as inner products in an orthonormal basis. Use Gram–Schmidt orthogonalization to see what projection is subtracted at each step. Recognize that the change-of-basis matrix between orthonormal bases is orthogonal."),
        tags: [tr("标准正交基", "Orthonormal Bases"), tr("施密特正交化", "Gram–Schmidt Orthogonalization"), tr("投影", "Projection"), tr("正交矩阵", "Orthogonal matrix")],
        intro:
          tr("在标准正交基下，度量矩阵是单位矩阵，坐标就是内积。施密特正交化把任意一组基逐个改造成这样的基：每一步减去新向量在已造好的子空间上的投影，剩下的部分与前面全部正交，再单位化。", "In an orthonormal basis, the metric matrix is the identity and each coordinate is an inner product with a basis vector. Gram–Schmidt constructs such a basis one vector at a time. Subtract the projection onto the span already constructed, leaving a vector orthogonal to every previous one, then normalize it."),
        concepts: [
          { label: tr("标准正交基", "Orthonormal basis"), text: tr(`${t("(\\varepsilon_i,\\varepsilon_j)=\\delta_{ij}")}，此时 ${t("\\alpha=\\sum(\\alpha,\\varepsilon_i)\\varepsilon_i")}。`, `The basis is orthonormal when ${t("(\\varepsilon_i,\\varepsilon_j)=\\delta_{ij}")}. In that case, ${t("\\alpha=\\sum(\\alpha,\\varepsilon_i)\\varepsilon_i")}.`) },
          { label: tr("施密特正交化", "Gram–Schmidt Orthogonalization"), text: tr("逐个减去在前面向量所张子空间上的投影，再单位化。", "At each step, subtract the projection onto the span of the earlier vectors and normalize the nonzero remainder.") },
        ],
        textbook: { reference: tr(reference, "Higher Algebra (Peking University edition), Chapter 9"), items: [tr("正交向量组", "Orthogonal sets"), tr("标准正交基与坐标", "Orthonormal bases and coordinates"), tr("施密特正交化", "Gram–Schmidt Orthogonalization"), tr("正交矩阵", "Orthogonal matrix")] },
        interactive: lab(tr("施密特正交化的第三步：减去平面上的投影", "Gram–Schmidt Step 3: Subtract the Projection onto the Plane")),
        theory: {
          blocks: [
            {
              title: tr("标准正交基下的坐标与内积", "Coordinates and Inner Products in an Orthonormal Basis"),
              tex: String.raw`\alpha=\sum_{i=1}^n(\alpha,\varepsilon_i)\,\varepsilon_i,\qquad (\alpha,\beta)=x_1y_1+\cdots+x_ny_n`,
              text: tr("坐标不用解方程，直接取内积；内积也变成坐标的普通点积。正交向量组中的非零向量线性无关。", "Find each coordinate by taking an inner product with the corresponding basis vector, without solving a system. The inner product of two vectors is the ordinary dot product of their coordinate lists. Any set of mutually orthogonal nonzero vectors is linearly independent."),
            },
            {
              title: tr("施密特正交化", "Gram–Schmidt Orthogonalization"),
              tex: String.raw`\beta_k=\alpha_k-\sum_{j<k}\frac{(\alpha_k,\beta_j)}{(\beta_j,\beta_j)}\beta_j,\qquad \eta_k=\frac{\beta_k}{|\beta_k|}`,
              text: tr(`减去的和式是 ${t("\\alpha_k")} 在 ${t("\\operatorname{span}\\{\\beta_1,\\dots,\\beta_{k-1}\\}")} 上的投影；正因为 ${t("\\beta_j")} 两两正交，它才能逐项相加。每一步都有 ${t("\\operatorname{span}\\{\\beta_1,\\dots,\\beta_k\\}=\\operatorname{span}\\{\\alpha_1,\\dots,\\alpha_k\\}")}。`, `Start with a linearly independent list. The sum is the projection of ${t("\\alpha_k")} onto ${t("\\operatorname{span}\\{\\beta_1,\\dots,\\beta_{k-1}\\}")}. It is a sum of individual projections because the vectors ${t("\\beta_j")} are mutually orthogonal. Each step preserves the span: ${t("\\operatorname{span}\\{\\beta_1,\\dots,\\beta_k\\}=\\operatorname{span}\\{\\alpha_1,\\dots,\\alpha_k\\}")}.`),
            },
            {
              title: tr("标准正交基之间的过渡矩阵", "Change of Basis Between Orthonormal Bases"),
              text: tr(`若 ${t("\\varepsilon_1,\\dots,\\varepsilon_n")} 与 ${t("\\eta_1,\\dots,\\eta_n")} 都是标准正交基，${t("(\\eta_1,\\dots,\\eta_n)=(\\varepsilon_1,\\dots,\\varepsilon_n)T")}，则 ${t("T^TT=E")}，${t("T")} 是正交矩阵。`, `If ${t("\\varepsilon_1,\\dots,\\varepsilon_n")} and ${t("\\eta_1,\\dots,\\eta_n")} are orthonormal bases and ${t("(\\eta_1,\\dots,\\eta_n)=(\\varepsilon_1,\\dots,\\varepsilon_n)T")}, then ${t("T^TT=E")}. Thus ${t("T")} is an orthogonal matrix.`),
            },
          ],
          pitfalls: [
            tr(`用原向量 ${t(String.raw`\alpha_1`)}、${t(String.raw`\alpha_2`)} 代替 ${t(String.raw`\beta_1`)}、${t(String.raw`\beta_2`)} 求投影。${t(String.raw`\alpha_1`)}、${t(String.raw`\alpha_2`)} 不正交时，逐项相加会多减。`, `Do not substitute ${t(String.raw`\alpha_1`)} and ${t(String.raw`\alpha_2`)} for ${t(String.raw`\beta_1`)} and ${t(String.raw`\beta_2`)} in the projection formula. If ${t(String.raw`\alpha_1`)} and ${t(String.raw`\alpha_2`)} are not orthogonal, adding the two separate projections need not give the projection onto their span.`),
            tr("忘记最后单位化，得到的只是正交基。", "Do not skip normalization: the resulting basis is orthogonal, but its vectors need not have unit length."),
            tr(`${t(String.raw`\beta_k=0`)} 时继续往下算。这说明 ${t(String.raw`\alpha_k`)} 可由前面的向量线性表出，原向量组线性相关。`, `If ${t(String.raw`\beta_k=0`)}, then ${t(String.raw`\alpha_k`)} already lies in the span of the earlier vectors. The original list is linearly dependent, so this remainder cannot be normalized.`),
          ],
        },
        example: {
          title: tr("例题：第三个向量的正交化", "Worked Example: Orthogonalize the Third Vector"),
          question: tr(`对 ${t("\\alpha_1=(1,1,1)")}，${t("\\alpha_2=(0,1,1)")}，${t("\\alpha_3=(0,0,1)")} 作施密特正交化。单位化之前的 ${t("\\beta_3")} 是多少？`, `Using the standard dot product, apply Gram–Schmidt to ${t("\\alpha_1=(1,1,1)")}, ${t("\\alpha_2=(0,1,1)")}, and ${t("\\alpha_3=(0,0,1)")}. Find ${t("\\beta_3")} before normalization.`),
          choices: [
            { correct: true, text: t("\\beta_3=(0,-\\tfrac12,\\tfrac12)") },
            { text: t("\\beta_3=(-\\tfrac13,-\\tfrac56,\\tfrac16)") },
            { text: t("\\beta_3=(-\\tfrac13,-\\tfrac13,\\tfrac23)") },
            { text: tr(`${t("\\beta_3=(0,0,1)")}，它已经与前两个向量正交`, `${t("\\beta_3=(0,0,1)")}; it is already orthogonal to both preceding vectors.`) },
          ],
          steps: [
            tr(`${t("\\beta_1=(1,1,1)")}；${t("\\beta_2=\\alpha_2-\\tfrac23\\beta_1=(-\\tfrac23,\\tfrac13,\\tfrac13)")}。`, `First, ${t("\\beta_1=(1,1,1)")}. Then ${t("\\beta_2=\\alpha_2-\\tfrac23\\beta_1=(-\\tfrac23,\\tfrac13,\\tfrac13)")}.`),
            tr(`${t("(\\alpha_3,\\beta_1)=1,\\ (\\beta_1,\\beta_1)=3")}；${t("(\\alpha_3,\\beta_2)=\\tfrac13,\\ (\\beta_2,\\beta_2)=\\tfrac23")}。`, `The inner products and squared norms are ${t("(\\alpha_3,\\beta_1)=1,\\ (\\beta_1,\\beta_1)=3")} and ${t("(\\alpha_3,\\beta_2)=\\tfrac13,\\ (\\beta_2,\\beta_2)=\\tfrac23")}.`),
            tr(`${t("\\beta_3=\\alpha_3-\\tfrac13\\beta_1-\\tfrac12\\beta_2=(0,-\\tfrac12,\\tfrac12)")}，检验 ${t("(\\beta_3,\\beta_1)=(\\beta_3,\\beta_2)=0")}。`, `Subtract the two projections: ${t("\\beta_3=\\alpha_3-\\tfrac13\\beta_1-\\tfrac12\\beta_2=(0,-\\tfrac12,\\tfrac12)")}. Check that ${t("(\\beta_3,\\beta_1)=(\\beta_3,\\beta_2)=0")}.`),
            tr(`${t("(-\\tfrac13,-\\tfrac56,\\tfrac16)")} 是直接用 ${t("\\alpha_1,\\alpha_2")} 求投影的结果，${t("(-\\tfrac13,-\\tfrac13,\\tfrac23)")} 只减了 ${t("\\beta_1")} 方向；单位化得 ${t("\\eta_3=\\tfrac1{\\sqrt2}(0,-1,1)")}。`, `The vector ${t("(-\\tfrac13,-\\tfrac56,\\tfrac16)")} results from subtracting the separate projections onto the original vectors ${t("\\alpha_1,\\alpha_2")}. The vector ${t("(-\\tfrac13,-\\tfrac13,\\tfrac23)")} results from subtracting only the projection onto ${t("\\beta_1")}. Normalizing the correct remainder gives ${t("\\eta_3=\\tfrac1{\\sqrt2}(0,-1,1)")}.`),
          ],
        },
        quiz: [
          {
            question: tr(`把 ${t(String.raw`\alpha_1`)} 换成 ${t(String.raw`2\alpha_1`)} 再做施密特正交化，最后的标准正交基会变吗？`, `If you replace ${t(String.raw`\alpha_1`)} with ${t(String.raw`2\alpha_1`)} and repeat Gram–Schmidt, does the final orthonormal basis change?`),
            answer: tr(`不变。${t(String.raw`\beta_1`)} 变成 2 倍，但投影 ${t(String.raw`\tfrac{(\alpha_k,\beta_1)}{(\beta_1,\beta_1)}\beta_1`)} 不变，单位化后的 ${t(String.raw`\eta_1`)} 也不变。`, `No. The vector ${t(String.raw`\beta_1`)} doubles, but the projection ${t(String.raw`\tfrac{(\alpha_k,\beta_1)}{(\beta_1,\beta_1)}\beta_1`)} is unchanged, as is the normalized vector ${t(String.raw`\eta_1`)}. The later steps therefore produce the same vectors.`),
          },
          {
            question: tr(`交换 ${t(String.raw`\alpha_1`)}、${t(String.raw`\alpha_2`)} 的顺序，${t(String.raw`\eta_1`)} 一般会变吗？${t(String.raw`\operatorname{span}\{\eta_1,\eta_2\}`)} 呢？`, `If you swap ${t(String.raw`\alpha_1`)} and ${t(String.raw`\alpha_2`)}, does ${t(String.raw`\eta_1`)} usually change? What about ${t(String.raw`\operatorname{span}\{\eta_1,\eta_2\}`)}?`),
            answer: tr(`${t(String.raw`\eta_1`)} 变成 ${t(String.raw`\alpha_2`)} 的方向，一般会变；${t(String.raw`\operatorname{span}\{\eta_1,\eta_2\}=\operatorname{span}\{\alpha_1,\alpha_2\}`)} 不变。`, `The new ${t(String.raw`\eta_1`)} points in the direction of ${t(String.raw`\alpha_2`)}, so it usually changes. The span is still ${t(String.raw`\operatorname{span}\{\eta_1,\eta_2\}=\operatorname{span}\{\alpha_1,\alpha_2\}`)}.`),
          },
          {
            question: tr(`实验中“沿平面看”时，${t(String.raw`\beta_3`)} 与 ${t(String.raw`\operatorname{span}\{\beta_1,\beta_2\}`)} 是什么关系？为什么第三步不能分别减去在 ${t(String.raw`\alpha_1`)}、${t(String.raw`\alpha_2`)} 上的投影？`, `In the edge-on view, what is the relationship between ${t(String.raw`\beta_3`)} and ${t(String.raw`\operatorname{span}\{\beta_1,\beta_2\}`)}? Why can you not simply subtract the two projections onto ${t(String.raw`\alpha_1`)} and ${t(String.raw`\alpha_2`)}?`),
            answer: tr(`${t(String.raw`\beta_3`)} 垂直于整个平面。${t(String.raw`\alpha_1`)}、${t(String.raw`\alpha_2`)} 不正交，两个投影有重叠部分，相加会多减，剩下的向量与 ${t(String.raw`\alpha_1`)} 不正交。`, `The vector ${t(String.raw`\beta_3`)} is orthogonal to the whole plane. Since ${t(String.raw`\alpha_1`)} and ${t(String.raw`\alpha_2`)} are not orthogonal, their individual projections do not add up to the plane projection in this example: the resulting remainder is not orthogonal to ${t(String.raw`\alpha_1`)}.`),
          },
        ],
        summary: [
          tr("标准正交基下，坐标就是内积，度量矩阵是单位矩阵。", "In an orthonormal basis, the coordinates are inner products with the basis vectors, and the metric matrix is the identity."),
          tr(`施密特正交化：第 ${t("k")} 步减去 ${t(String.raw`\alpha_k`)} 在前 ${t("k-1")} 个向量所张子空间上的投影，再单位化。`, `At step ${t("k")} of Gram–Schmidt, subtract the projection of ${t(String.raw`\alpha_k`)} onto the span of the previous ${t("k-1")} vectors, then normalize the remainder.`),
          tr(`投影能逐项相加，靠的是 ${t(String.raw`\beta_1,\dots,\beta_{k-1}`)} 两两正交。`, `The individual projections add because ${t(String.raw`\beta_1,\dots,\beta_{k-1}`)} are mutually orthogonal.`),
        ],
      };
    })(),
    (() => {
      const tr = (zh, en) => window.LAI18n?.english ? en : zh;
      return {
        id: "euclidean-isomorphism",
        number: "§3",
        textbookSection: tr("同构", "Isomorphisms of Euclidean Spaces"),
        title: tr("同构", "Isomorphisms of Euclidean Spaces"),
        navTitle: tr("同构", "Isomorphisms of Euclidean Spaces"),
        question: tr(`两个欧氏空间什么时候可以看成同一个？为什么每个 ${t("n")} 维欧氏空间都同构于 ${t(String.raw`\mathbb R^n`)}？`, `When can two Euclidean spaces be regarded as the same? Why is every ${t("n")}-dimensional Euclidean space isomorphic to ${t(String.raw`\mathbb R^n`)} with its standard dot product?`),
        goal: tr(`理解欧氏空间同构要保持内积；知道坐标映射保持内积当且仅当所取的基标准正交；掌握“同构 ${t(String.raw`\Leftrightarrow`)} 维数相同”。`, `Understand why an isomorphism of Euclidean spaces must preserve inner products. Know that the coordinate map into a standard dot-product space preserves inner products exactly when the basis is orthonormal, and that finite-dimensional Euclidean spaces are isomorphic ${t(String.raw`\Leftrightarrow`)} they have the same dimension.`),
        tags: [tr("同构", "Isomorphisms of Euclidean Spaces"), tr("坐标映射", "Coordinate map"), tr("度量矩阵", "Metric matrix"), tr("标准正交基", "Orthonormal basis")],
        intro:
          tr(`欧氏空间的同构是保持加法、数乘与内积的双射。取一组基，把向量映成坐标，得到 ${t("V")} 到 ${t(String.raw`\mathbb R^n`)} 的线性同构；它是否保持内积，看这组基的度量矩阵是不是单位矩阵。`, `An isomorphism of Euclidean spaces is a bijection that preserves addition, scalar multiplication, and inner products. Taking coordinates in any basis defines a vector-space isomorphism from ${t("V")} to ${t(String.raw`\mathbb R^n`)}. With the standard dot product on the target, it preserves inner products exactly when the metric matrix in that basis is the identity.`),
        concepts: [
          { label: tr("同构", "Isomorphisms of Euclidean Spaces"), text: tr(`双射 ${t(String.raw`\sigma`)} 满足 ${t("\\sigma(\\alpha+\\beta)=\\sigma\\alpha+\\sigma\\beta")}，${t("\\sigma(k\\alpha)=k\\sigma\\alpha")}，${t("(\\sigma\\alpha,\\sigma\\beta)=(\\alpha,\\beta)")}。`, `A bijection ${t(String.raw`\sigma`)} is an isomorphism of Euclidean spaces if ${t("\\sigma(\\alpha+\\beta)=\\sigma\\alpha+\\sigma\\beta")}, ${t("\\sigma(k\\alpha)=k\\sigma\\alpha")}, and ${t("(\\sigma\\alpha,\\sigma\\beta)=(\\alpha,\\beta)")} for all vectors and scalars of the indicated types.`) },
        ],
        textbook: { reference: tr(reference, "Higher Algebra (Peking University edition), Chapter 9"), items: [tr("欧氏空间同构的定义", "Definition of an isomorphism of Euclidean spaces"), tr("同构与维数", "Isomorphism and dimension")] },
        interactive: lab(tr("坐标映射把 V 的单位圆送到哪里", "What Does the Coordinate Map Do to the Unit Circle in V?")),
        theory: {
          blocks: [
            {
              title: tr("坐标映射何时保持内积", "When Does the Coordinate Map Preserve Inner Products?"),
              tex: String.raw`(\alpha,\beta)=X^TBY,\qquad (\sigma\alpha,\sigma\beta)=X^TY`,
              text: tr(`${t("B")} 是基 ${t("f_1,\\dots,f_n")} 的度量矩阵。两式对一切 ${t("X")}、${t("Y")} 相等 ${t(String.raw`\Leftrightarrow`)} ${t("B=E")} ${t(String.raw`\Leftrightarrow`)} ${t("f_1,\\dots,f_n")} 是标准正交基。`, `The matrix ${t("B")} is the metric matrix of the basis ${t("f_1,\\dots,f_n")}. The two expressions agree for every pair of coordinate columns ${t("X")} and ${t("Y")} ${t(String.raw`\Leftrightarrow`)} ${t("B=E")} ${t(String.raw`\Leftrightarrow`)} ${t("f_1,\\dots,f_n")} is an orthonormal basis.`),
            },
            {
              title: tr("同构 ⇔ 维数相同", "Isomorphic Exactly When Dimensions Agree"),
              text: tr(`每个 ${t("n")} 维欧氏空间都有标准正交基，用它作坐标就得到到 ${t("\\mathbb R^n")} 的同构。同构满足反身性、对称性和传递性，所以两个有限维欧氏空间同构当且仅当维数相同。`, `Every ${t("n")}-dimensional Euclidean space has an orthonormal basis. The corresponding coordinate map is an isomorphism with ${t("\\mathbb R^n")} equipped with the standard dot product. Thus any two Euclidean spaces of the same finite dimension are isomorphic by composing one coordinate map with the inverse of the other. Conversely, a linear bijection preserves dimension.`),
            },
          ],
          pitfalls: [
            tr("只验证线性和双射。线性同构可以改变长度和夹角。", "Linearity and bijectivity do not suffice. A vector-space isomorphism can change lengths and angles."),
            tr(`用“看起来垂直”判断基是否标准正交。${t("V")} 里的长度和角度要用 ${t("V")} 自己的内积计算。`, `Do not decide whether a basis is orthonormal by how it looks in the diagram. Compute lengths and angles in ${t("V")} using the inner product of ${t("V")}.`),
          ],
        },
        example: {
          title: tr("例题：选一组基，使坐标映射保持内积", "Worked Example: Choose a Basis That Makes the Coordinate Map Preserve Inner Products"),
          question: tr(`${t("V")} 是 ${t("\\mathbb R^2")} 配上度量矩阵 ${t("G=\\begin{bmatrix}2&1\\\\1&1\\end{bmatrix}")} 的欧氏空间。用哪一组基作坐标，得到的坐标映射 ${t("V\\to\\mathbb R^2")}（普通点积）是同构？`, `Let ${t("V")} be ${t("\\mathbb R^2")} with metric matrix ${t("G=\\begin{bmatrix}2&1\\\\1&1\\end{bmatrix}")}. Which choice of basis makes the coordinate map ${t("V\\to\\mathbb R^2")} an isomorphism when the target uses the standard dot product?`),
          choices: [
            { correct: true, text: t("f_1=(0,1),\\ f_2=(1,-1)") },
            { text: t("f_1=(1,0),\\ f_2=(0,1)") },
            { text: t("f_1=(1,0),\\ f_2=(-1,2)") },
            { text: t("f_1=(1,1),\\ f_2=(1,-1)") },
          ],
          steps: [
            tr(`坐标映射保持内积 ${t(String.raw`\Leftrightarrow`)} 这组基的度量矩阵 ${t("B=C^TGC=E")}。`, `The coordinate map preserves inner products ${t(String.raw`\Leftrightarrow`)} the metric matrix of the chosen basis is ${t("B=C^TGC=E")}, where the columns of C are the basis vectors in standard coordinates.`),
            tr(`${t("f_1=(0,1),\\ f_2=(1,-1)")}：${t("(f_1,f_1)=1,\\ (f_2,f_2)=1,\\ (f_1,f_2)=0")}，${t("B=E")}。`, `For ${t("f_1=(0,1),\\ f_2=(1,-1)")}, we have ${t("(f_1,f_1)=1,\\ (f_2,f_2)=1,\\ (f_1,f_2)=0")}. Hence ${t("B=E")}.`),
            tr(`标准基：${t("(\\varepsilon_1,\\varepsilon_1)=2")}；${t("f_1=(1,0),\\ f_2=(-1,2)")} 正交但 ${t("B=2E")}，长度都是 ${t("\\sqrt2")}；${t("f_1=(1,1),\\ f_2=(1,-1)")} 按点积垂直，但 ${t("(f_1,f_2)=1")}。`, `In the standard basis, ${t("(\\varepsilon_1,\\varepsilon_1)=2")}. The pair ${t("f_1=(1,0),\\ f_2=(-1,2)")} is orthogonal, but ${t("B=2E")}, so the lengths of both vectors are ${t("\\sqrt2")}. The pair ${t("f_1=(1,1),\\ f_2=(1,-1)")} is perpendicular under the standard dot product, but in the chosen inner product ${t("(f_1,f_2)=1")}.`),
          ],
        },
        quiz: [
          {
            question: tr("线性同构一定保持长度吗？", "Does a vector-space isomorphism necessarily preserve length?"),
            answer: tr(`不一定。${t(String.raw`\mathbb R^2`)} 上 ${t(String.raw`\sigma(x_1,x_2)=(2x_1,x_2)`)} 是线性同构，却把 ${t("(1,0)")} 变成长度为 2 的向量。`, `No. On ${t(String.raw`\mathbb R^2`)} with the standard dot product, ${t(String.raw`\sigma(x_1,x_2)=(2x_1,x_2)`)} is a linear bijection, but it sends ${t("(1,0)")} to a vector of length 2.`),
          },
          {
            question: tr(`${t(String.raw`\sigma`)} 是线性双射并且保持每个向量的长度，它一定保持内积吗？`, `Suppose ${t(String.raw`\sigma`)} is a linear bijection preserving the length of every vector. Must it preserve inner products?`),
            answer: tr(`一定。${t(String.raw`(\alpha,\beta)=\tfrac12(|\alpha+\beta|^2-|\alpha|^2-|\beta|^2)`)}，右边只用到长度。`, `Yes, by the real polarization identity ${t(String.raw`(\alpha,\beta)=\tfrac12(|\alpha+\beta|^2-|\alpha|^2-|\beta|^2)`)}. The right-hand side depends only on lengths, and linearity preserves the sum inside the first norm.`),
          },
          {
            question: tr(`${t(String.raw`\mathbb R^3`)}（普通点积）与次数小于 3 的实多项式空间（内积 ${t(String.raw`(f,g)=\int_0^1f(x)g(x)\,dx`)}）同构吗？`, `Is ${t(String.raw`\mathbb R^3`)} with the ordinary dot product isomorphic to the real polynomials of degree less than 3 with inner product ${t(String.raw`(f,g)=\int_0^1f(x)g(x)\,dx`)}?`),
            answer: tr(`同构：两者都是 3 维欧氏空间。对 ${t(String.raw`1,\ x,\ x^2`)} 做施密特正交化得到标准正交基，用它作坐标即可。`, `Yes. Both are three-dimensional Euclidean spaces. Apply Gram–Schmidt to ${t(String.raw`1,\ x,\ x^2`)} to obtain an orthonormal basis of the polynomial space, then take coordinates in that basis.`),
          },
          {
            question: tr(`实验中 ${t("f_1")}、${t("f_2")} 按 ${t("G")} 正交，但长度都是 ${t(String.raw`\sqrt2`)}。${t(String.raw`\sigma`)} 把 ${t("V")} 的单位椭圆送到什么？`, `In the lab, ${t("f_1")} and ${t("f_2")} are orthogonal for the inner product given by ${t("G")}, with both lengths equal to ${t(String.raw`\sqrt2`)}. Where does ${t(String.raw`\sigma`)} send the unit ellipse of ${t("V")}?`),
            answer: tr(`${t("B=2E")}，像是 ${t(String.raw`\{y:\ 2y^Ty=1\}`)}，即半径 ${t(String.raw`1/\sqrt2`)} 的圆：形状对了，大小差一个倍数，${t(String.raw`\sigma`)} 仍不保持内积。`, `Since ${t("B=2E")}, the image is ${t(String.raw`\{y:\ 2y^Ty=1\}`)}, the circle of radius ${t(String.raw`1/\sqrt2`)}. It is a circle, but not the unit circle, so ${t(String.raw`\sigma`)} does not preserve inner products.`),
          },
        ],
        summary: [
          tr("欧氏空间的同构 = 线性双射 + 保持内积。", "An isomorphism of Euclidean spaces is an inner-product-preserving linear bijection."),
          tr(`坐标映射保持内积 ${t(String.raw`\Leftrightarrow`)} 所取基的度量矩阵为 ${t("E")} ${t(String.raw`\Leftrightarrow`)} 基标准正交。`, `The coordinate map preserves inner products ${t(String.raw`\Leftrightarrow`)} the metric matrix of the chosen basis is ${t("E")} ${t(String.raw`\Leftrightarrow`)} the basis is orthonormal.`),
          tr(`有限维欧氏空间同构 ${t(String.raw`\Leftrightarrow`)} 维数相同；每个 ${t("n")} 维欧氏空间都同构于 ${t(String.raw`\mathbb R^n`)}。`, `Finite-dimensional Euclidean spaces are isomorphic ${t(String.raw`\Leftrightarrow`)} they have the same dimension. Every ${t("n")}-dimensional Euclidean space is isomorphic to ${t(String.raw`\mathbb R^n`)} with the standard dot product.`),
        ],
      };
    })(),
    (() => {
      const tr = (zh, en) => window.LAI18n?.english ? en : zh;
      return {
        id: "orthogonal-transformations",
        number: "§4",
        textbookSection: tr("正交变换", "Orthogonal Transformations"),
        title: tr("正交变换", "Orthogonal Transformations"),
        navTitle: tr("正交变换", "Orthogonal Transformations"),
        question: tr("一个线性变换怎样才算只“搬动”图形，不改变它的形状和大小？", "When does a linear transformation move a figure without changing its shape or size?"),
        goal: tr(`理解正交变换的四个等价条件；会用 ${t("Q^TQ=E")} 精确判断；区分第一类（平面上是旋转）与第二类（平面上是反射），知道 ${t(String.raw`\det=\pm1`)} 只是必要条件。`, `Learn four equivalent tests for orthogonal transformations, including the exact matrix test ${t("Q^TQ=E")}. Distinguish orientation-preserving transformations (rotations in the plane) from orientation-reversing ones (reflections in the plane). The condition ${t(String.raw`\det=\pm1`)} is necessary, but not sufficient.`),
        tags: [tr("正交变换", "Orthogonal Transformations"), tr("正交矩阵", "Orthogonal matrix"), tr("旋转", "Rotation"), tr("镜面反射", "Reflection")],
        intro:
          tr(`正交变换保持内积，于是长度、夹角和距离都不变，单位圆仍是单位圆。在标准正交基下，它的矩阵 ${t("Q")} 满足 ${t("Q^TQ=E")}。行列式只能是 ${t(String.raw`\pm1`)}，但行列式为 ${t(String.raw`\pm1`)} 的矩阵不一定正交。`, `An orthogonal transformation preserves inner products and therefore lengths, angles, and distances. It maps the unit sphere onto itself. In an orthonormal basis its matrix ${t("Q")} satisfies ${t("Q^TQ=E")}. The determinant is ${t(String.raw`\pm1`)}, but a matrix with determinant ${t(String.raw`\pm1`)} need not be orthogonal.`),
        concepts: [
          { label: tr("正交变换", "Orthogonal Transformations"), text: tr(`${t("(\\mathcal A\\alpha,\\mathcal A\\beta)=(\\alpha,\\beta)")}。`, `The transformation preserves inner products for every pair of vectors: ${t("(\\mathcal A\\alpha,\\mathcal A\\beta)=(\\alpha,\\beta)")}.`) },
          { label: tr("正交矩阵", "Orthogonal matrix"), text: tr(`${t("Q^TQ=E")}，即 ${t("Q^{-1}=Q^T")}。`, `The columns are orthonormal: ${t("Q^TQ=E")}, equivalently ${t("Q^{-1}=Q^T")}.`) },
        ],
        textbook: { reference: tr(reference, "Higher Algebra (Peking University edition), Chapter 9"), items: [tr("正交变换的定义与等价条件", "Definition and equivalent conditions for orthogonal transformations"), tr("第一类与第二类正交变换", "Orientation-preserving and orientation-reversing orthogonal transformations"), tr("镜面反射", "Reflection")] },
        interactive: lab(tr("保持全部长度与夹角的线性变换", "Linear Transformations That Preserve Lengths and Angles")),
        theory: {
          blocks: [
            {
              title: tr("四个等价条件", "Four Equivalent Conditions"),
              tex: String.raw`(\mathcal A\alpha,\mathcal A\beta)=(\alpha,\beta)\iff|\mathcal A\alpha|=|\alpha|\iff Q^TQ=E`,
              text: tr(`对欧氏空间 ${t("V")} 的线性变换 ${t(String.raw`\mathcal A`)}，下列条件等价：${t(String.raw`\mathcal A`)} 是正交变换；${t(String.raw`\mathcal A`)} 保持向量长度；${t(String.raw`\mathcal A`)} 把标准正交基变成标准正交基；${t(String.raw`\mathcal A`)} 在任一组标准正交基下的矩阵 ${t("Q")} 是正交矩阵。核心计算是 ${t("|Qx|^2=x^TQ^TQx=x^Tx")}。`, `For a linear transformation ${t(String.raw`\mathcal A`)} of a finite-dimensional Euclidean space ${t("V")}, the following are equivalent: ${t(String.raw`\mathcal A`)} is orthogonal; ${t(String.raw`\mathcal A`)} preserves all vector lengths; ${t(String.raw`\mathcal A`)} sends an orthonormal basis to an orthonormal basis; and ${t(String.raw`\mathcal A`)} has an orthogonal matrix ${t("Q")} in an orthonormal basis. The key calculation is ${t("|Qx|^2=x^TQ^TQx=x^Tx")}. If the condition holds in one orthonormal basis, it holds in every orthonormal basis.`),
            },
            {
              title: tr("第一类与第二类", "Orientation-Preserving and Orientation-Reversing Transformations"),
              text: tr(`正交矩阵的行列式为 ${t(String.raw`\pm1`)}。${t("\\det Q=1")} 的称为第一类（旋转），${t("\\det Q=-1")} 的称为第二类。镜面反射 ${t("\\mathcal A\\xi=\\xi-2(\\eta,\\xi)\\eta")}（${t("|\\eta|=1")}）是第二类，矩阵为 ${t("E-2\\eta\\eta^T")}。`, `An orthogonal matrix has determinant ${t(String.raw`\pm1`)}. If ${t("\\det Q=1")}, it is of the first kind and preserves orientation; if ${t("\\det Q=-1")}, it is of the second kind and reverses orientation. In the plane these are rotations and reflections, respectively. Reflection in the hyperplane normal to a unit vector is given by ${t("\\mathcal A\\xi=\\xi-2(\\eta,\\xi)\\eta")} with ${t("|\\eta|=1")}. In orthonormal coordinates the matrix is ${t("E-2\\eta\\eta^T")}.`),
            },
          ],
          pitfalls: [
            tr(`以为 ${t(String.raw`\det=\pm1`)} 就正交。${t(String.raw`\operatorname{diag}(2,\tfrac12)`)} 的行列式为 1，却把 ${t(String.raw`\varepsilon_1`)} 拉长一倍。`, `A determinant of ${t(String.raw`\det=\pm1`)} alone does not establish orthogonality. The matrix ${t(String.raw`\operatorname{diag}(2,\tfrac12)`)} has determinant 1, yet doubles the length of ${t(String.raw`\varepsilon_1`)}.`),
            tr("以为正交矩阵的列只要两两正交。每一列还必须是单位向量。", "Mutual orthogonality of the columns is not enough. Each column must also have unit length."),
            tr("在非标准正交基下读矩阵。正交变换在一般基下的矩阵不一定是正交矩阵。", "Check the basis before applying the matrix test. An orthogonal transformation need not be represented by an orthogonal matrix in a non-orthonormal basis."),
          ],
        },
        example: {
          title: tr("例题：判断正交矩阵及其类型", "Worked Example: Test Orthogonality and Classify the Matrix"),
          question: tr(`判断 ${t("Q=\\tfrac13\\begin{bmatrix}2&-1&2\\\\2&2&-1\\\\-1&2&2\\end{bmatrix}")} 是否为正交矩阵；若是，它属于第几类？`, `Is ${t("Q=\\tfrac13\\begin{bmatrix}2&-1&2\\\\2&2&-1\\\\-1&2&2\\end{bmatrix}")} an orthogonal matrix? If so, does it preserve or reverse orientation?`),
          choices: [
            { correct: true, text: tr(`是正交矩阵，${t(String.raw`\det Q=1`)}，第一类（旋转）`, `Orthogonal, with ${t(String.raw`\det Q=1`)}: orientation-preserving (a rotation)`) },
            { text: tr(`是正交矩阵，${t(String.raw`\det Q=-1`)}，第二类`, `Orthogonal, with ${t(String.raw`\det Q=-1`)}: orientation-reversing`) },
            { text: tr(`不是正交矩阵，因为 ${t("Q")} 不对称`, `Not orthogonal because ${t("Q")} is not symmetric`) },
            { text: tr(`不是正交矩阵，因为 ${t("Q")} 有负元素`, `Not orthogonal because ${t("Q")} has negative entries`) },
          ],
          steps: [
            tr(`每一列的长度平方都是 ${t("\\tfrac{4+4+1}{9}=1")}。`, `Each column has squared length ${t("\\tfrac{4+4+1}{9}=1")}.`),
            tr(`任意两列的内积为 0，例如 ${t("\\tfrac{(2)(-1)+(2)(2)+(-1)(2)}{9}=0")}，所以 ${t("Q^TQ=E")}。`, `The three pairs of distinct columns have inner product zero. For example, ${t("\\tfrac{(2)(-1)+(2)(2)+(-1)(2)}{9}=0")}. Thus ${t("Q^TQ=E")}.`),
            tr(`${t("\\det\\begin{bmatrix}2&-1&2\\\\2&2&-1\\\\-1&2&2\\end{bmatrix}=27")}，${t("\\det Q=\\tfrac{27}{27}=1")}，第一类。正交矩阵不必对称，也可以有负元素。`, `The unscaled matrix has ${t("\\det\\begin{bmatrix}2&-1&2\\\\2&2&-1\\\\-1&2&2\\end{bmatrix}=27")}, so ${t("\\det Q=\\tfrac{27}{27}=1")} and the transformation preserves orientation. An orthogonal matrix need not be symmetric and may have negative entries.`),
          ],
        },
        quiz: [
          {
            question: tr(`${t(String.raw`\mathcal A`)} 把标准正交基 ${t(String.raw`\varepsilon_1,\varepsilon_2`)} 变成 ${t(String.raw`\varepsilon_2,\varepsilon_1`)}。${t(String.raw`\mathcal A`)} 是正交变换吗？属于哪一类？`, `Suppose ${t(String.raw`\mathcal A`)} sends the orthonormal basis ${t(String.raw`\varepsilon_1,\varepsilon_2`)} to ${t(String.raw`\varepsilon_2,\varepsilon_1`)}, in that order. Is ${t(String.raw`\mathcal A`)} orthogonal? If so, what type is it?`),
            answer: tr(`是。矩阵 ${t(String.raw`\begin{bmatrix}0&1\\1&0\end{bmatrix}`)} 满足 ${t("Q^TQ=E")}，${t(String.raw`\det=-1`)}，第二类：关于直线 ${t("x_1=x_2")} 的反射。`, `Yes. Its matrix ${t(String.raw`\begin{bmatrix}0&1\\1&0\end{bmatrix}`)} satisfies ${t("Q^TQ=E")} and has ${t(String.raw`\det=-1`)}, so it reverses orientation: it is reflection in the line ${t("x_1=x_2")}.`),
          },
          {
            question: tr("两个第二类正交变换的乘积属于哪一类？", "What type of orthogonal transformation results from composing two orientation-reversing ones?"),
            answer: tr(`乘积仍是正交变换，行列式 ${t("(-1)(-1)=1")}，属于第一类。例如两次反射合成一个旋转。`, `The composition is still orthogonal and its determinant is ${t("(-1)(-1)=1")}, so it preserves orientation. In the plane, for example, composing two reflections gives a rotation.`),
          },
          {
            question: tr(`实验中 ${t(String.raw`\operatorname{diag}(2,\tfrac12)`)} 把单位圆变成什么？为什么面积不变却不是正交变换？`, `What does ${t(String.raw`\operatorname{diag}(2,\tfrac12)`)} do to the unit circle in the lab? Why is the map not orthogonal even though it preserves area?`),
            answer: tr(`变成半轴为 2 和 ${t(String.raw`\tfrac12`)} 的椭圆，面积仍是 ${t(String.raw`\pi`)}；但 ${t(String.raw`\varepsilon_1`)} 的长度变成 2，长度没有保持。`, `The image is an ellipse with semiaxes 2 and ${t(String.raw`\tfrac12`)}, so its area is still ${t(String.raw`\pi`)}. But the image of ${t(String.raw`\varepsilon_1`)} has length 2 instead of 1.`),
          },
        ],
        summary: [
          tr(`正交变换：保持内积 ${t(String.raw`\Leftrightarrow`)} 保持长度 ${t(String.raw`\Leftrightarrow`)} 标准正交基变成标准正交基 ${t(String.raw`\Leftrightarrow`)} 矩阵满足 ${t("Q^TQ=E")}。`, `For a linear transformation, preserving inner products ${t(String.raw`\Leftrightarrow`)} preserving all lengths ${t(String.raw`\Leftrightarrow`)} sending an orthonormal basis to an orthonormal basis ${t(String.raw`\Leftrightarrow`)} having a matrix satisfying ${t("Q^TQ=E")} in an orthonormal basis.`),
          tr(`${t(String.raw`\det Q=1`)} 为第一类（旋转），${t(String.raw`\det Q=-1`)} 为第二类（含一次反射）。`, `The case ${t(String.raw`\det Q=1`)} preserves orientation (a rotation in the plane); the case ${t(String.raw`\det Q=-1`)} reverses orientation (a reflection in the plane).`),
          tr(`${t(String.raw`\det=\pm1`)} 只是必要条件。`, `The condition ${t(String.raw`\det=\pm1`)} is necessary but not sufficient.`),
        ],
      };
    })(),
    (() => {
      const tr = (zh, en) => window.LAI18n?.english ? en : zh;
      return {
        id: "orthogonal-subspaces",
        number: "§5",
        textbookSection: tr("子空间", "Subspaces"),
        title: tr("子空间与正交补", "Subspaces and Orthogonal Complements"),
        navTitle: tr("子空间", "Subspaces"),
        question: tr(`与子空间 ${t("W")} 垂直的向量组成什么？为什么每个向量都能唯一地拆成 ${t("W")} 内与 ${t("W")} 外垂直的两部分？`, `Which vectors are orthogonal to an entire subspace ${t("W")}? Why does every vector split uniquely into a component in ${t("W")} and a component orthogonal to ${t("W")}?`),
        goal: tr(`理解子空间的正交与正交补；会把正交补写成齐次方程组的解空间；掌握 ${t(String.raw`V=W\oplus W^\perp`)} 与内射影。`, `Understand orthogonal subspaces and orthogonal complements. Describe the orthogonal complement as the solution space of a homogeneous linear system, and use ${t(String.raw`V=W\oplus W^\perp`)} to understand orthogonal projection.`),
        tags: [tr("正交补", "Orthogonal complement"), tr("正交分解", "Orthogonal decomposition"), tr("内射影", "Orthogonal projection"), tr("直和", "Direct sum")],
        intro:
          tr(`与子空间 ${t("W")} 中每个向量都正交的向量组成 ${t("W")} 的正交补 ${t(String.raw`W^\perp`)}。在 ${t(String.raw`\mathbb R^3`)} 中，平面的正交补是它的法线，直线的正交补是与它垂直的平面。${t(String.raw`W^\perp`)} 正是一个齐次线性方程组的解空间，并且 ${t(String.raw`V=W\oplus W^\perp`)}。`, `The vectors orthogonal to every vector of a subspace ${t("W")} form the orthogonal complement of ${t("W")}, denoted by ${t(String.raw`W^\perp`)}. In ${t(String.raw`\mathbb R^3`)} with the standard dot product, the complement of a plane through the origin is its normal line, and the complement of a line through the origin is its perpendicular plane. The subspace ${t(String.raw`W^\perp`)} is the solution space of a homogeneous linear system, and in a finite-dimensional Euclidean space ${t(String.raw`V=W\oplus W^\perp`)}.`),
        concepts: [
          { label: tr("正交补", "Orthogonal complement"), text: tr(`${t("W^\\perp=\\{\\alpha\\in V:(\\alpha,\\beta)=0,\\ \\forall\\beta\\in W\\}")}。`, `${t("W^\\perp=\\{\\alpha\\in V:(\\alpha,\\beta)=0,\\ \\forall\\beta\\in W\\}")}.`) },
          { label: tr("内射影", "Orthogonal projection"), text: tr(`${t("\\alpha=\\alpha_1+\\alpha_2")}，${t("\\alpha_1\\in W,\\ \\alpha_2\\in W^\\perp")}，${t("\\alpha_1")} 称为 ${t(String.raw`\alpha`)} 在 ${t("W")} 上的内射影。`, `Write ${t("\\alpha=\\alpha_1+\\alpha_2")} with ${t("\\alpha_1\\in W,\\ \\alpha_2\\in W^\\perp")}. The component ${t("\\alpha_1")} is the orthogonal projection of ${t(String.raw`\alpha`)} onto ${t("W")}.`) },
        ],
        textbook: { reference: tr(reference, "Higher Algebra (Peking University edition), Chapter 9"), items: [tr("子空间的正交", "Orthogonality of subspaces"), tr("正交补", "Orthogonal complement"), tr("正交分解与内射影", "Orthogonal decomposition and projection")] },
        interactive: lab(tr("W 与它的正交补 W⊥", "W and Its Orthogonal Complement")),
        theory: {
          blocks: [
            {
              title: tr("正交补是一个解空间", "The Orthogonal Complement as a Solution Space"),
              tex: String.raw`W=\operatorname{span}\{w_1,\dots,w_s\}\ \Longrightarrow\ W^\perp=\{X:\ w_1^TX=0,\ \dots,\ w_s^TX=0\}`,
              text: tr(`只要与 ${t("W")} 的一组生成元都正交，就与整个 ${t("W")} 正交。特别地，对实矩阵 ${t("A")}，齐次方程组 ${t("AX=0")} 的解空间是 ${t("A")} 的行向量所张子空间的正交补。`, `It suffices to be orthogonal to a spanning set of ${t("W")}, because every vector in ${t("W")} is a linear combination of that set. The coordinate equations above use orthonormal coordinates. In particular, for a real matrix ${t("A")}, the solution space of ${t("AX=0")} is the orthogonal complement of the row space of ${t("A")} under the standard dot product.`),
            },
            {
              title: tr("正交分解", "Orthogonal decomposition"),
              tex: String.raw`V=W\oplus W^\perp,\qquad \dim W+\dim W^\perp=n,\qquad (W^\perp)^\perp=W`,
              text: tr(`每个 ${t(String.raw`\alpha`)} 唯一地写成 ${t("\\alpha_1+\\alpha_2")}，${t("\\alpha_1\\in W")}，${t("\\alpha_2\\in W^\\perp")}。若 ${t("\\varepsilon_1,\\dots,\\varepsilon_m")} 是 ${t("W")} 的标准正交基，则 ${t("\\alpha_1=\\sum(\\alpha,\\varepsilon_i)\\varepsilon_i")}。两两正交的子空间之和一定是直和。`, `In a finite-dimensional Euclidean space, every vector ${t(String.raw`\alpha`)} has a unique decomposition ${t("\\alpha_1+\\alpha_2")} with ${t("\\alpha_1\\in W")} and ${t("\\alpha_2\\in W^\\perp")}. If ${t("\\varepsilon_1,\\dots,\\varepsilon_m")} is an orthonormal basis of ${t("W")}, then ${t("\\alpha_1=\\sum(\\alpha,\\varepsilon_i)\\varepsilon_i")}. The sum of pairwise orthogonal subspaces is a direct sum.`),
            },
          ],
          pitfalls: [
            tr(`只验证与 ${t("W")} 中某一个向量正交。要与 ${t("W")} 的全部生成元正交。`, `Do not test orthogonality against just one vector of ${t("W")} unless it spans ${t("W")}; test it against a whole spanning set.`),
            tr(`把正交补与补集混淆：${t(String.raw`W^\perp`)} 是子空间，它与 ${t("W")} 只相交于零向量。`, `Do not confuse the orthogonal complement with the set complement. The set ${t(String.raw`W^\perp`)} is a subspace, and its intersection with ${t("W")} is the zero subspace.`),
            tr(`把正交补当成任意一个补子空间。当 ${t(String.raw`0<\dim W<n`)} 时，${t("W")} 的补子空间有无穷多个，正交补只有一个。`, `A complementary subspace need not be the orthogonal complement. If ${t(String.raw`0<\dim W<n`)}, the subspace ${t("W")} has infinitely many complements over the reals, but exactly one orthogonal complement.`),
          ],
        },
        example: {
          title: tr("例题：求正交补的一组基", "Worked Example: Find a Basis of an Orthogonal Complement"),
          question: tr(`在 ${t("\\mathbb R^4")} 中，${t("W=\\operatorname{span}\\{(1,1,0,0),(0,1,1,0)\\}")}。求 ${t("W^\\perp")} 的一组基。`, `In ${t("\\mathbb R^4")} with the standard dot product, let ${t("W=\\operatorname{span}\\{(1,1,0,0),(0,1,1,0)\\}")}. Find a basis of ${t("W^\\perp")}.`),
          choices: [
            { correct: true, text: t("(1,-1,1,0),\\ (0,0,0,1)") },
            { text: t("(1,-1,1,0)") },
            { text: t("(1,-1,0,0),\\ (0,1,-1,0)") },
            { text: t("(0,0,1,0),\\ (0,0,0,1)") },
          ],
          steps: [
            tr(`${t("X\\in W^\\perp")} ${t(String.raw`\Leftrightarrow`)} ${t("x_1+x_2=0")} 且 ${t("x_2+x_3=0")}。`, `The membership condition is ${t("X\\in W^\\perp")} ${t(String.raw`\Leftrightarrow`)} ${t("x_1+x_2=0")} and ${t("x_2+x_3=0")}.`),
            tr(`自由未知量取 ${t("x_3,x_4")}：基础解系为 ${t("(1,-1,1,0),\\ (0,0,0,1)")}。`, `Take ${t("x_3,x_4")} as free variables. The solution space has basis ${t("(1,-1,1,0),\\ (0,0,0,1)")}.`),
            tr(`维数检验：${t("\\dim W+\\dim W^\\perp=2+2=4")}。${t("(1,-1,0,0)")} 与 ${t("(0,1,1,0)")} 的内积为 ${t("-1")}；${t("(0,0,1,0)")} 与 ${t("(0,1,1,0)")} 的内积为 1。`, `The dimension check is ${t("\\dim W+\\dim W^\\perp=2+2=4")}. As for the distractors, ${t("(1,-1,0,0)")} has inner product ${t("-1")} with ${t("(0,1,1,0)")}, while ${t("(0,0,1,0)")} has inner product 1 with ${t("(0,1,1,0)")}.`),
          ],
        },
        quiz: [
          {
            question: tr(`${t(String.raw`\mathbb R^3`)} 中 ${t("W")} 是直线 ${t("x_1=x_2=x_3")}。${t(String.raw`W^\perp`)} 是什么？`, `In ${t(String.raw`\mathbb R^3`)} with the standard dot product, let ${t("W")} be the line ${t("x_1=x_2=x_3")}. What is ${t(String.raw`W^\perp`)}?`),
            answer: tr(`${t(String.raw`W=\operatorname{span}\{(1,1,1)\}`)}，${t(String.raw`W^\perp`)} 是平面 ${t("x_1+x_2+x_3=0")}。`, `Since ${t(String.raw`W=\operatorname{span}\{(1,1,1)\}`)}, its orthogonal complement ${t(String.raw`W^\perp`)} is the plane ${t("x_1+x_2+x_3=0")}.`),
          },
          {
            question: tr(`${t(String.raw`\alpha`)} 在 ${t("W")} 上的内射影为 0，说明什么？内射影等于 ${t(String.raw`\alpha`)} 本身呢？`, `What does it mean if the orthogonal projection of ${t(String.raw`\alpha`)} onto ${t("W")} is zero? What if it equals ${t(String.raw`\alpha`)} itself?`),
            answer: tr(`前者说明 ${t(String.raw`\alpha\in W^\perp`)}；后者说明 ${t(String.raw`\alpha\in W`)}。`, `In the first case ${t(String.raw`\alpha\in W^\perp`)}; in the second ${t(String.raw`\alpha\in W`)}.`),
          },
          {
            question: tr(`设 ${t("A")} 是 ${t(String.raw`m\times n`)} 实矩阵。为什么 ${t("AX=0")} 的解空间维数是 ${t(String.raw`n-\operatorname{rank}A`)}？用正交补来解释。`, `Let ${t("A")} be a real ${t(String.raw`m\times n`)} matrix. Use orthogonal complements to explain why the solution space of ${t("AX=0")} has dimension ${t(String.raw`n-\operatorname{rank}A`)}.`),
            answer: tr(`解空间是 ${t("A")} 的行空间在 ${t(String.raw`\mathbb R^n`)} 中的正交补，行空间维数为 ${t(String.raw`\operatorname{rank}A`)}，两者维数之和为 ${t("n")}。`, `The solution space is the orthogonal complement of the row space of ${t("A")} in ${t(String.raw`\mathbb R^n`)}. The row space has dimension ${t(String.raw`\operatorname{rank}A`)}, and the two dimensions add to ${t("n")}.`),
          },
          {
            question: tr(`实验里把 ${t("w_1")} 拖到与 ${t("w_2")} 共线，${t(String.raw`W^\perp`)} 会怎样？`, `In the lab, drag ${t("w_1")} until it is collinear with the nonzero vector ${t("w_2")}. What happens to ${t(String.raw`W^\perp`)}?`),
            answer: tr(`${t("W")} 退化成一条直线，${t(String.raw`W^\perp`)} 变成一个平面，维数仍满足 ${t("1+2=3")}。`, `The subspace ${t("W")} becomes a line, and ${t(String.raw`W^\perp`)} becomes a plane. Their dimensions still add to 3: ${t("1+2=3")}.`),
          },
        ],
        summary: [
          tr(`${t(String.raw`W^\perp`)} 由与 ${t("W")} 的生成元都正交的向量组成，是一个齐次线性方程组的解空间。`, `The vectors in ${t(String.raw`W^\perp`)} are precisely those orthogonal to a spanning set of ${t("W")}; they solve a homogeneous system of linear equations.`),
          tr(`${t(String.raw`V=W\oplus W^\perp`)}，${t(String.raw`\dim W+\dim W^\perp=n`)}；${t(String.raw`\alpha`)} 唯一地写成 ${t(String.raw`\alpha_1+\alpha_2`)}，${t(String.raw`\alpha_1`)} 是内射影。`, `In an n-dimensional Euclidean space, ${t(String.raw`V=W\oplus W^\perp`)} and ${t(String.raw`\dim W+\dim W^\perp=n`)}. Every vector ${t(String.raw`\alpha`)} has a unique decomposition ${t(String.raw`\alpha_1+\alpha_2`)}; the first component ${t(String.raw`\alpha_1`)} is its orthogonal projection onto W.`),
          tr(`§7 会用到：内射影 ${t(String.raw`\alpha_1`)} 是 ${t("W")} 中离 ${t(String.raw`\alpha`)} 最近的向量。`, `In §7 we use the fact that the orthogonal projection ${t(String.raw`\alpha_1`)} is the closest point of ${t("W")} to ${t(String.raw`\alpha`)}.`),
        ],
      };
    })(),
    window.LAI18n?.english ? {
      id: "symmetric-canonical-form",
      number: "§6",
      textbookSection: "Orthogonal Diagonalization of Real Symmetric Matrices",
      title: "Orthogonal Diagonalization of Real Symmetric Matrices",
      navTitle: "Symmetric Matrices",
      question: "Why can every real symmetric matrix be diagonalized by an orthogonal matrix? What does this look like geometrically?",
      goal: `Explain why eigenvalues are real and eigenspaces for distinct eigenvalues are orthogonal. Construct an orthogonal matrix ${t("T")} for which ${t("T^TAT")} is diagonal, and interpret ${t(String.raw`A=T\Lambda T^T`)} geometrically.`,
      tags: ["real symmetric matrices", "self-adjoint operators", "orthogonal matrices", "principal axes"],
      intro: `A real symmetric matrix has an orthonormal basis of eigenvectors. Put those vectors in the columns of ${t("T")} to make ${t("T^TAT")} diagonal. In two dimensions, an invertible symmetric matrix sends the unit circle to an ellipse whose axes can be chosen along the eigenvectors. Singular cases can collapse the ellipse to a segment or a point.`,
      concepts: [
        { label: "Self-adjoint operator", text: `An operator satisfying ${t("(\\mathcal A\\alpha,\\beta)=(\\alpha,\\mathcal A\\beta)")}. Its matrix in a real orthonormal basis is symmetric.` },
        { label: "Diagonal form", text: `There is an orthogonal matrix ${t("T")} such that ${t("T^TAT=T^{-1}AT=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)")}.` },
      ],
      textbook: { reference: "Higher Algebra (Peking University edition), Chapter 9", items: ["Eigenvalues of real symmetric matrices", "Self-adjoint operators", "Orthogonal diagonalization", "Principal axes"] },
      interactive: lab("A = TΛTᵀ: Change axes, scale, change back"),
      theory: {
        blocks: [
          {
            title: "Distinct eigenspaces are orthogonal",
            tex: String.raw`\lambda(\alpha,\beta)=(\mathcal A\alpha,\beta)=(\alpha,\mathcal A\beta)=\mu(\alpha,\beta)\ \Longrightarrow\ (\lambda-\mu)(\alpha,\beta)=0`,
            text: `Thus ${t("\\lambda\\ne\\mu")} implies ${t("(\\alpha,\\beta)=0")}. To see why the eigenvalues are real, take a nonzero complex eigenvector ${t("z")}. Since ${t("A")} is real symmetric, ${t("\\bar z^T Az")} equals its own conjugate. It also equals ${t("\\lambda\\bar z^Tz")}, where ${t("\\bar z^Tz>0")}. Hence ${t("\\lambda")} is real and a real eigenvector can be chosen.`,
          },
          {
            title: "Orthogonal diagonalization",
            tex: String.raw`T^TAT=\operatorname{diag}(\lambda_1,\dots,\lambda_n),\qquad A=T\Lambda T^T`,
            text: `The orthogonal complement of a real eigenvector is invariant under a symmetric operator. Applying the same argument on that complement yields a full orthonormal eigenbasis by induction. In computation, find each eigenspace by solving the corresponding homogeneous system. Apply Gram–Schmidt within each eigenspace and normalize the vectors before using them as the columns of ${t("T")}.`,
          },
        ],
        pitfalls: [
          "An arbitrary basis for a repeated eigenspace need not be orthogonal. Apply Gram–Schmidt within that eigenspace.",
          "Diagonalizable does not mean orthogonally diagonalizable. Over the reals, orthogonal diagonalization requires symmetry.",
          `Orthogonal columns must also have unit length for ${t(String.raw`T^{-1}=T^T`)}.`,
        ],
      },
      example: {
        title: "Worked example: Diagonalize with an orthogonal matrix",
        question: `Let ${t("A=\\begin{bmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{bmatrix}")}. Which ${t("T")} is orthogonal and makes ${t("T^TAT")} diagonal?`,
        choices: [
          { correct: true, text: `Columns: ${t("\\tfrac1{\\sqrt3}(1,1,1),\\allowbreak\\ \\tfrac1{\\sqrt2}(1,-1,0),\\allowbreak\\ \\tfrac1{\\sqrt6}(1,1,-2)")}` },
          { text: `Columns: ${t("\\tfrac1{\\sqrt3}(1,1,1),\\allowbreak\\ \\tfrac1{\\sqrt2}(1,-1,0),\\allowbreak\\ \\tfrac1{\\sqrt2}(1,0,-1)")}` },
          { text: `Columns: ${t("(1,1,1),\\ (1,-1,0),\\ (1,1,-2)")}` },
          { text: `${t("T=E")}, because ${t("A")} is already symmetric.` },
        ],
        steps: [
          `The characteristic polynomial is ${t("|\\lambda E-\\nobreak A|=(\\lambda-\\nobreak 2)(\\lambda+\\nobreak 1)^2")}. The eigenvalues are ${t(String.raw`2,\ -1,\ -1`)}.`,
          `An eigenvector for 2 is ${t("(1,1,1)")}. The eigenspace for ${t("-1")} is the plane ${t("x_1+\\nobreak x_2+\\nobreak x_3=0")}, which has basis ${t("(1,-1,0),(1,0,-1)")}.`,
          `Those two vectors are not orthogonal. Gram–Schmidt replaces the second by ${t("(1,0,-1)-\\tfrac12(1,-1,0)=\\tfrac12(1,1,-2)")}.`,
          `Normalize the three vectors to get the stated columns. Then ${t("T^TAT=\\operatorname{diag}(2,-1,-1)")}. The alternative third column ${t("\\tfrac1{\\sqrt2}(1,0,-1)")} has inner product ${t(String.raw`\tfrac12`)} with the second column; the unnormalized choice has non-unit columns.`,
        ],
      },
      quiz: [
        { question: `A real symmetric ${t("3\\times3")} matrix has eigenvalues ${t(String.raw`1,\ 1,\ 4`)} and eigenvector ${t("(1,1,1)")} for 4. What is the eigenspace for 1?`, answer: `It is the plane ${t("x_1+\\nobreak x_2+\\nobreak x_3=0")}. The eigenspace for 1 is two-dimensional and orthogonal to ${t("(1,1,1)")}.` },
        { question: `Can ${t(String.raw`A=\begin{bmatrix}2&1\\0&1\end{bmatrix}`)} be diagonalized by an orthogonal matrix?`, answer: `No. If ${t(String.raw`T^TAT=\Lambda`)}, then ${t(String.raw`A=T\Lambda T^T`)} is symmetric, but this matrix is not. Its eigenvector directions ${t("(1,0)")} and ${t("(1,-1)")} meet at ${t(String.raw`45^\circ`)}.` },
        { question: "In the lab's symmetric presets, what determines the principal axes and semiaxis lengths of the ellipse?", answer: `The eigenvector lines give principal axes and ${t(String.raw`|\lambda_i|`)} gives each semiaxis length. A negative eigenvalue also reverses the direction of its eigenvectors.` },
      ],
      summary: [
        "Real symmetric matrices have real eigenvalues and orthogonal eigenspaces for distinct eigenvalues.",
        `For an orthonormal eigenbasis stored in ${t("T")}, ${t(String.raw`T^TAT=\operatorname{diag}(\lambda_1,\dots,\lambda_n)`)}. Within a repeated eigenspace, use Gram–Schmidt to obtain orthonormal columns.`,
        `${t(String.raw`A=T\Lambda T^T`)}: change to the eigenbasis, scale along the coordinate axes, and change back.`,
      ],
    } : {
      id: "symmetric-canonical-form",
      number: "§6",
      textbookSection: "实对称矩阵的标准形",
      title: "实对称矩阵的标准形",
      navTitle: "实对称矩阵的标准形",
      question: "为什么实对称矩阵总能用正交矩阵化成对角形？这在图上是什么意思？",
      goal: `理解实对称矩阵特征值为实数、不同特征值的特征向量正交；会求正交矩阵 ${t("T")} 使 ${t("T^TAT")} 为对角形；看懂 ${t(String.raw`A=T\Lambda T^T`)} 的几何意义。`,
      tags: ["实对称矩阵", "对称变换", "正交矩阵", "主轴"],
      intro:
        `实对称矩阵的特征值都是实数，属于不同特征值的特征向量互相正交，于是可取标准正交的特征向量作正交矩阵 ${t("T")}，使 ${t("T^TAT")} 为对角矩阵。在图上，${t("A")} 把单位圆变成椭圆，主轴正是特征方向。`,
      concepts: [
        { label: "对称变换", text: `${t("(\\mathcal A\\alpha,\\beta)=(\\alpha,\\mathcal A\\beta)")}，在标准正交基下的矩阵是实对称矩阵。` },
        { label: "标准形", text: `存在正交矩阵 ${t("T")}，${t("T^TAT=T^{-1}AT=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)")}。` },
      ],
      textbook: { reference, items: ["实对称矩阵的特征值", "对称变换", "正交矩阵化实对称矩阵为对角形", "主轴问题"] },
      interactive: lab("A = TΛTᵀ：转过去、伸缩、转回来"),
      theory: {
        blocks: [
          {
            title: "不同特征值的特征向量正交",
            tex: String.raw`\lambda(\alpha,\beta)=(\mathcal A\alpha,\beta)=(\alpha,\mathcal A\beta)=\mu(\alpha,\beta)\ \Longrightarrow\ (\lambda-\mu)(\alpha,\beta)=0`,
            text: `${t("\\lambda\\ne\\mu")} 时 ${t("(\\alpha,\\beta)=0")}。证明只用到对称性 ${t("(\\mathcal A\\alpha,\\beta)=(\\alpha,\\mathcal A\\beta)")}；实对称矩阵的特征值都是实数，所以这些特征向量都可以取实的。`,
          },
          {
            title: "正交相似于对角矩阵",
            tex: String.raw`T^TAT=\operatorname{diag}(\lambda_1,\dots,\lambda_n),\qquad A=T\Lambda T^T`,
            text: `求法：解特征方程得全部特征值；对每个特征值求齐次方程组的基础解系，并在这个特征子空间内施密特正交化；全部单位化后作为 ${t("T")} 的列。`,
          },
        ],
        pitfalls: [
          "重特征值的特征子空间里，基础解系不一定正交，要先做施密特正交化。",
          "以为可对角化的矩阵都能用正交矩阵对角化。非对称矩阵的特征向量一般不正交。",
          `${t("T")} 的列忘记单位化，此时 ${t(String.raw`T^{-1}\ne T^T`)}。`,
        ],
      },
      example: {
        title: "例题：用正交矩阵对角化",
        question: `${t("A=\\begin{bmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{bmatrix}")}。下列哪个 ${t("T")} 是正交矩阵并使 ${t("T^TAT")} 为对角形？`,
        choices: [
          { correct: true, text: `${t("T")} 的列为 ${t("\\tfrac1{\\sqrt3}(1,1,1),\\allowbreak\\ \\tfrac1{\\sqrt2}(1,-1,0),\\allowbreak\\ \\tfrac1{\\sqrt6}(1,1,-2)")}` },
          { text: `${t("T")} 的列为 ${t("\\tfrac1{\\sqrt3}(1,1,1),\\allowbreak\\ \\tfrac1{\\sqrt2}(1,-1,0),\\allowbreak\\ \\tfrac1{\\sqrt2}(1,0,-1)")}` },
          { text: `${t("T")} 的列为 ${t("(1,1,1),\\ (1,-1,0),\\ (1,1,-2)")}` },
          { text: `${t("T=E")}，因为 ${t("A")} 已经对称` },
        ],
        steps: [
          `${t("|\\lambda E-A|=(\\lambda-2)(\\lambda+1)^2")}，特征值 ${t(String.raw`2,\ -1,\ -1`)}。`,
          `属于 2 的特征向量 ${t("(1,1,1)")}；属于 ${t("-1")} 的特征子空间是平面 ${t("x_1+x_2+x_3=0")}，基础解系 ${t("(1,-1,0),(1,0,-1)")}。`,
          `这两个向量不正交，施密特正交化：${t("(1,0,-1)-\\tfrac12(1,-1,0)=\\tfrac12(1,1,-2)")}。`,
          `单位化后得到上面的三列，${t("T^TAT=\\operatorname{diag}(2,-1,-1)")}。若第三列取 ${t("\\tfrac1{\\sqrt2}(1,0,-1)")}，它与第二列的内积为 ${t(String.raw`\tfrac12`)}；不单位化时各列不是单位向量。`,
        ],
      },
      quiz: [
        {
          question: `3 阶实对称矩阵 ${t("A")} 的特征值为 ${t(String.raw`1,\ 1,\ 4`)}，属于 4 的特征向量是 ${t("(1,1,1)")}。属于 1 的特征子空间是什么？`,
          answer: `与 ${t("(1,1,1)")} 正交的全体向量，即平面 ${t("x_1+x_2+x_3=0")}。`,
        },
        {
          question: `${t(String.raw`A=\begin{bmatrix}2&1\\0&1\end{bmatrix}`)} 有两个不同特征值。能否找到正交矩阵 ${t("T")} 使 ${t("T^TAT")} 为对角形？`,
          answer: `不能。若 ${t(String.raw`T^TAT=\Lambda`)}，则 ${t(String.raw`A=T\Lambda T^T`)} 是对称矩阵，矛盾。它的特征向量 ${t("(1,0)")} 与 ${t("(1,-1)")} 夹 ${t(String.raw`45^\circ`)}。`,
        },
        {
          question: `实验中 ${t("A")} 把单位圆变成椭圆。椭圆的半轴长和方向由什么决定？`,
          answer: `方向是特征向量，半轴长是特征值的绝对值 ${t(String.raw`|\lambda_i|`)}；负特征值让对应方向反向。`,
        },
      ],
      summary: [
        "实对称矩阵：特征值为实数，不同特征值的特征向量正交。",
        `存在正交矩阵 ${t("T")} 使 ${t(String.raw`T^TAT=\operatorname{diag}(\lambda_1,\dots,\lambda_n)`)}；重特征值的特征子空间内要施密特正交化。`,
        `${t(String.raw`A=T\Lambda T^T`)}：转到特征方向、沿轴伸缩、再转回；单位圆的像是以特征方向为主轴的椭圆。`,
      ],
    },
    (window.LAI18n?.english ? {
      id: "least-squares-distance",
      number: "§7",
      textbookSection: "Distance to a Subspace and Least Squares",
      title: "Distance to a Subspace and Least Squares",
      navTitle: "Distance and Least Squares",
      question: `When ${t("Ax=b")} has no exact solution, how do we find the closest fit? Why does it satisfy ${t("A^TAx=A^Tb")}?`,
      goal: `Use an orthogonal projection to measure distance to a subspace. Interpret the least-squares fit as the projection of ${t("b")} onto the column space, and use the normal equations to fit a line.`,
      tags: ["Distance", "Least squares", "Normal equations", "Line fitting"],
      intro:
        `As ${t("x")} varies, ${t("Ax")} ranges over the column space ${t("W")} of ${t("A")}. If the system is inconsistent, ${t("b")} is outside ${t("W")}. The closest vector to ${t("b")} in ${t("W")} is its orthogonal projection. The residual ${t("b-Ax")} is then orthogonal to every column of ${t("A")}, giving ${t("A^TAx=A^Tb")}.`,
      concepts: [
        { label: "Distance", text: `${t("d(\\alpha,\\beta)=|\\alpha-\\beta|")}. The distance from ${t("\\alpha")} to ${t("W")} is ${t("|\\alpha-\\alpha_1|")}, where ${t("\\alpha_1")} is its orthogonal projection onto ${t("W")}.` },
        { label: "Least-squares solution", text: `A vector ${t("x")} minimizes ${t("|b-Ax|^2")} exactly when it satisfies ${t("A^TAx=A^Tb")}.` },
      ],
      textbook: { reference: "Higher Algebra (Peking University edition), Chapter 9", items: ["Distance from a vector to a subspace", "Least squares and the normal equations"] },
      interactive: lab("The Closest Fit: Projection and Line Fitting"),
      theory: {
        blocks: [
          {
            title: "The perpendicular gives the shortest distance",
            tex: String.raw`|\alpha-\gamma|^2=|\alpha-\beta|^2+|\beta-\gamma|^2`,
            text: `Let ${t("\\beta,\\gamma\\in W")} and ${t("\\alpha-\\beta\\perp W")}. By the Pythagorean theorem, the closest vector in ${t("W")} to ${t("\\alpha")} is ${t("\\beta")}, its orthogonal projection. Any other choice adds the positive term ${t("|\\beta-\\gamma|^2")} to the squared distance.`,
          },
          {
            title: "The normal equations",
            tex: String.raw`A^T(b-A\hat x)=0\iff A^TA\hat x=A^Tb`,
            text: `These equations say that the residual is orthogonal to every column of ${t("A")}. They always have a solution. When the columns of ${t("A")} are linearly independent, ${t("A^TA")} is invertible and the unique solution is ${t("\\hat x=(A^TA)^{-1}A^Tb")}.`,
          },
          {
            title: "Fitting a line",
            text: `To fit ${t("y=C+Dt")} to ${t("(t_1,b_1),\\dots,(t_m,b_m)")}, use a matrix ${t("A")} with columns ${t("(1,\\dots,1)")} and ${t("(t_1,\\dots,t_m)")}. The residual is orthogonal to both columns, so ${t("\\sum e_i=0")} and ${t("\\sum t_ie_i=0")}.`,
          },
        ],
        pitfalls: [
          `Trying to minimize every residual separately. Least squares minimizes their sum of squares ${t("|b-Ax|^2")}.`,
          `Projecting ${t("b")} onto the row space. The vectors ${t("Ax")} are combinations of columns, so the relevant subspace is the column space.`,
          `Assuming the normal equations could be inconsistent. They always have a solution, but it is not unique if the columns of ${t("A")} are linearly dependent.`,
        ],
      },
      example: {
        title: "Worked Example: A Least-Squares Line",
        question: `Which line ${t("y=C+Dt")} gives the least-squares fit to ${t("(0,1),(1,2),(2,6)")}?`,
        choices: [
          { correct: true, text: t("y=\\tfrac12+\\tfrac52t") },
          { text: t("y=1+\\tfrac52t") },
          { text: t("y=3") },
          { text: t("y=1+t") },
        ],
        steps: [
          `Set ${t("A=\\begin{bmatrix}1&0\\\\1&1\\\\1&2\\end{bmatrix}")} and ${t("b=(1,2,6)")}. Then ${t("A^TA=\\begin{bmatrix}3&3\\\\3&5\\end{bmatrix}")} and ${t("A^Tb=(9,14)")}.`,
          `Solving ${t("3C+3D=9")} and ${t("3C+5D=14")} gives ${t("D=\\tfrac52")} and ${t("C=\\tfrac12")}.`,
          `The residual is ${t("e=b-A\\hat x=(\\tfrac12,-1,\\tfrac12)")}. Both ${t("\\sum e_i=0")} and ${t("\\sum t_ie_i=0")} hold, so the residual is orthogonal to both columns.`,
          `The line ${t("y=1+\\tfrac52t")} passes through the first and last points, but its squared residual sum ${t("\\tfrac94")} exceeds the minimum ${t("|e|^2=\\tfrac32")}.`,
        ],
      },
      quiz: [
        {
          question: `What are the least-squares solutions when ${t("b")} already lies in the column space of ${t("A")}?`,
          answer: `They are exactly the solutions of ${t("Ax=b")}; the residual is zero.`,
        },
        {
          question: `If the columns of ${t("A")} are linearly dependent, is the least-squares solution unique? What about ${t(String.raw`A\hat x`)}?`,
          answer: `The solutions can differ by any vector in the null space of ${t("A")}. The fitted vector ${t(String.raw`A\hat x`)} is unique: it is the orthogonal projection of ${t("b")} onto the column space.`,
        },
        {
          question: "Why do the residuals of the fitted line add up to zero?",
          answer: `The residual is orthogonal to the first column of ${t("A")}, namely ${t(String.raw`(1,\dots,1)`)}. Their dot product is ${t(String.raw`\sum e_i=0`)}.`,
        },
        {
          question: `In the lab, why do ${t("b")} and ${t("p")} appear to coincide in “View along ${t("e")}”?`,
          answer: `The residual ${t("e=b-p")} is normal to the column-space plane. Looking along that normal, ${t("b")} and its projection ${t("p")} appear at the same point.`,
        },
      ],
      summary: [
        `The distance from ${t("\\alpha")} to ${t("W")} is ${t("|\\alpha-\\alpha_1|")}, where ${t("\\alpha_1")} is its orthogonal projection onto ${t("W")}.`,
        `A least-squares residual ${t(String.raw`b-A\hat x`)} is orthogonal to every column of ${t("A")}; equivalently, ${t(String.raw`A^TA\hat x=A^Tb`)}.`,
        `Fitting a line projects the data vector ${t("b")} onto the span of ${t(String.raw`(1,\dots,1)`)} and ${t(String.raw`(t_1,\dots,t_m)`)}.`,
      ],
    } : {
      id: "least-squares-distance",
      number: "§7",
      textbookSection: "向量到子空间的距离·最小二乘法",
      title: "向量到子空间的距离·最小二乘法",
      navTitle: "距离与最小二乘",
      question: `方程组 ${t("Ax=b")} 无解时，怎样找“最接近”的解？为什么它满足 ${t("A^TAx=A^Tb")}？`,
      goal: `理解向量到子空间的距离由垂线给出；把最小二乘解看成 ${t("b")} 在列空间上的内射影；会用正规方程拟合直线。`,
      tags: ["距离", "最小二乘法", "正规方程", "拟合直线"],
      intro:
        `${t("Ax")} 走遍 ${t("A")} 的列空间 ${t("W")}。方程组无解，说明 ${t("b")} 不在 ${t("W")} 里；离 ${t("b")} 最近的 ${t("Ax")} 是 ${t("b")} 在 ${t("W")} 上的内射影，误差 ${t("b-Ax")} 垂直于 ${t("A")} 的每一列，写出来就是 ${t("A^TAx=A^Tb")}。`,
      concepts: [
        { label: "距离", text: `${t("d(\\alpha,\\beta)=|\\alpha-\\beta|")}；${t(String.raw`\alpha`)} 到 ${t("W")} 的距离是 ${t("|\\alpha-\\alpha_1|")}，${t("\\alpha_1")} 为内射影。` },
        { label: "最小二乘解", text: `使 ${t("|b-Ax|^2")} 最小的 ${t("x")}，满足 ${t("A^TAx=A^Tb")}。` },
      ],
      textbook: { reference, items: ["向量到子空间的距离", "最小二乘法与正规方程"] },
      interactive: lab("离 b 最近的 Ax：投影与拟合直线是同一件事"),
      theory: {
        blocks: [
          {
            title: "垂线最短",
            tex: String.raw`|\alpha-\gamma|^2=|\alpha-\beta|^2+|\beta-\gamma|^2`,
            text: `设 ${t("\\beta,\\gamma\\in W")}，${t("\\alpha-\\beta\\perp W")}。由勾股定理，${t("W")} 中离 ${t(String.raw`\alpha`)} 最近的向量就是使 ${t("\\alpha-\\beta\\perp W")} 的 ${t(String.raw`\beta`)}，也就是 ${t(String.raw`\alpha`)} 在 ${t("W")} 上的内射影；其他点都多出 ${t("|\\beta-\\gamma|^2")}。`,
          },
          {
            title: "正规方程",
            tex: String.raw`A^T(b-A\hat x)=0\iff A^TA\hat x=A^Tb`,
            text: `误差与 ${t("A")} 的每一列正交，合起来就是正规方程。它总有解；${t("A")} 的列线性无关时 ${t("A^TA")} 可逆，${t("\\hat x=(A^TA)^{-1}A^Tb")} 唯一。`,
          },
          {
            title: "拟合直线",
            text: `用 ${t("y=C+Dt")} 拟合 ${t("(t_1,b_1),\\dots,(t_m,b_m)")}：${t("A")} 的两列是 ${t("(1,\\dots,1)")} 与 ${t("(t_1,\\dots,t_m)")}。误差与这两列正交，即 ${t("\\sum e_i=0")}，${t("\\sum t_ie_i=0")}。`,
          },
        ],
        pitfalls: [
          `以为最小二乘让每个残差都最小。最小的是残差平方和 ${t("|b-Ax|^2")}。`,
          `把 ${t("b")} 投影到 ${t("A")} 的行空间。${t("Ax")} 是列的组合，要投影到列空间。`,
          `以为正规方程可能无解。它总有解，${t("A")} 的列线性相关时解不唯一。`,
        ],
      },
      example: {
        title: "例题：最小二乘直线",
        question: `用直线 ${t("y=C+Dt")} 拟合三个数据点 ${t("(0,1),(1,2),(2,6)")}。最小二乘直线是哪一条？`,
        choices: [
          { correct: true, text: t("y=\\tfrac12+\\tfrac52t") },
          { text: t("y=1+\\tfrac52t") },
          { text: t("y=3") },
          { text: t("y=1+t") },
        ],
        steps: [
          `${t("A=\\begin{bmatrix}1&0\\\\1&1\\\\1&2\\end{bmatrix},\\ b=(1,2,6)")}；${t("A^TA=\\begin{bmatrix}3&3\\\\3&5\\end{bmatrix},\\ A^Tb=(9,14)")}。`,
          `解 ${t("3C+3D=9,\\ 3C+5D=14")}，得 ${t("D=\\tfrac52,\\ C=\\tfrac12")}。`,
          `误差 ${t("e=b-A\\hat x=(\\tfrac12,-1,\\tfrac12)")}：${t("\\sum e_i=0,\\ \\sum t_ie_i=0")}，与两列都正交。`,
          `${t("y=1+\\tfrac52t")} 穿过首尾两点，残差平方和为 ${t("\\tfrac94")}，大于最小值 ${t("|e|^2=\\tfrac32")}。`,
        ],
      },
      quiz: [
        {
          question: `${t("b")} 已经在 ${t("A")} 的列空间里，最小二乘解是什么？`,
          answer: `就是 ${t("Ax=b")} 的精确解，误差为 0。`,
        },
        {
          question: `${t("A")} 的列线性相关时，最小二乘解唯一吗？投影 ${t(String.raw`A\hat x`)} 呢？`,
          answer: `${t(String.raw`\hat x`)} 不唯一，相差 ${t("AX=0")} 的解；${t(String.raw`A\hat x`)} 唯一，它是 ${t("b")} 在列空间上的内射影。`,
        },
        {
          question: "拟合直线时，为什么残差之和一定为 0？",
          answer: `误差垂直于 ${t("A")} 的第一列 ${t(String.raw`(1,\dots,1)`)}，这正是 ${t(String.raw`\sum e_i=0`)}。`,
        },
        {
          question: `实验中点“沿 ${t("e")} 的方向看”，为什么 ${t("b")} 与 ${t("p")} 重合？`,
          answer: `${t("e=b-p")} 垂直于列空间平面，是平面的法向；沿法向看，${t("b")} 与它的垂足 ${t("p")} 落在同一点。`,
        },
      ],
      summary: [
        `${t(String.raw`\alpha`)} 到子空间 ${t("W")} 的距离 ${t(String.raw`=|\alpha-\alpha_1|`)}，${t(String.raw`\alpha_1`)} 是 ${t(String.raw`\alpha`)} 在 ${t("W")} 上的内射影。`,
        `最小二乘：${t(String.raw`b-A\hat x`)} 与 ${t("A")} 的每一列正交 ${t(String.raw`\Leftrightarrow`)} ${t(String.raw`A^TA\hat x=A^Tb`)}。`,
        `拟合直线就是把数据向量 ${t("b")} 投影到由 ${t(String.raw`(1,\dots,1)`)} 和 ${t(String.raw`(t_1,\dots,t_m)`)} 张成的平面上。`,
      ],
    }),
    (window.LAI18n?.english ? {
      id: "unitary-spaces",
      number: "＊§8",
      textbookSection: "Introduction to Unitary Spaces",
      title: "Introduction to Unitary Spaces",
      navTitle: "Unitary Spaces",
      question: "How should we define an inner product on a complex vector space so that squared lengths are nonnegative real numbers?",
      goal: "Define a complex inner product and compare it with a real inner product. Recognize unitary and Hermitian matrices.",
      tags: ["Unitary spaces", "Complex conjugation", "Unitary matrices", "Hermitian matrices"],
      intro:
        `Copying the real dot product ${t(String.raw`\sum a_i b_i`)} would give the nonzero vector ${t("(1,i)")} a squared length of ${t("1+i^2=0")}. Instead, conjugate the coordinates of the second vector: ${t(String.raw`(\alpha,\beta)=\sum a_i\bar b_i`)}. Its value on a vector paired with itself is ${t(String.raw`\sum|a_i|^2\ge0`)}, with equality only for the zero vector. A complex vector space equipped with a complex inner product is called a unitary space.`,
      concepts: [
        { label: "Complex inner product", text: `In ${t("\\mathbb C^n")}, the standard inner product is ${t("(\\alpha,\\beta)=a_1\\bar b_1+\\cdots+a_n\\bar b_n")}.` },
        { label: "Unitary matrix", text: `A square matrix ${t("A")} is unitary if ${t("\\bar A^TA=E")}.` },
      ],
      textbook: { reference: "Higher Algebra (Peking University edition), Chapter 9", items: ["Complex inner products", "Unitary and Hermitian matrices"] },
      theory: {
        figure: "conjugate",
        blocks: [
          {
            title: "The complex inner product",
            tex: String.raw`(\beta,\alpha)=\overline{(\alpha,\beta)},\qquad (k\alpha,\beta)=k(\alpha,\beta),\qquad (\alpha,k\beta)=\bar k(\alpha,\beta)`,
            text: `This course takes the inner product to be linear in its first argument and conjugate-linear in its second. Swapping the arguments conjugates the value. The number ${t("(\\alpha,\\alpha)")} is nonnegative and real, and is zero exactly when ${t("\\alpha=0")}. Length, orthogonality, orthonormal bases, and the Gram–Schmidt process extend to this setting.`,
          },
          {
            title: "Unitary and Hermitian matrices",
            text: `Use the conjugate transpose in place of the transpose. A change-of-basis matrix between orthonormal bases satisfies ${t("\\bar U^TU=E")} and is unitary. A matrix is Hermitian if ${t("\\bar A^T=A")}. A Hermitian matrix has real eigenvalues and a unitary matrix ${t("U")} makes ${t("U^{-1}AU")} real and diagonal. When the matrix entries are real, unitary matrices are orthogonal and Hermitian matrices are symmetric.`,
          },
        ],
        pitfalls: [
          `Omitting conjugation: the expression ${t(String.raw`\sum a_i b_i`)} assigns the nonzero vector ${t("(1,i)")} a squared length of zero.`,
          `Pulling a scalar out of the second argument without conjugating it: ${t(String.raw`(\alpha,k\beta)=\bar k(\alpha,\beta)`)}.`,
          `Confusing a complex symmetric matrix (${t("A^T=A")}) with a Hermitian matrix. The matrix ${t(String.raw`\begin{bmatrix}1&i\\i&1\end{bmatrix}`)} is symmetric, but its eigenvalues are ${t(String.raw`1\pm i`)}.`,
        ],
      },
      example: {
        title: "Worked Example: Testing Whether a Matrix Is Unitary",
        question: `Is ${t("U=\\tfrac1{\\sqrt2}\\begin{bmatrix}1&i\\\\i&1\\end{bmatrix}")} unitary?`,
        choices: [
          { correct: true, text: `Yes. ${t("\\bar U^TU=E")}.` },
          { text: `No, because ${t("U^TU\\ne E")}.` },
          { text: "No, because some entries are not real." },
          { text: `Yes, because ${t("U")} is Hermitian.` },
        ],
        steps: [
          `First take the conjugate transpose: ${t("\\bar U^T=\\tfrac1{\\sqrt2}\\begin{bmatrix}1&-i\\\\-i&1\\end{bmatrix}")}.`,
          `Multiply: ${t("\\bar U^TU=\\tfrac12\\begin{bmatrix}1-i^2&i-i\\\\-i+i&-i^2+1\\end{bmatrix}=E")}. Thus ${t("U")} is unitary.`,
          `The ordinary transpose gives ${t("U^TU=\\begin{bmatrix}0&i\\\\i&0\\end{bmatrix}")}, but the unitary test uses the conjugate transpose. Also, ${t("\\bar U^T\\ne U")}, so ${t("U")} is not Hermitian.`,
        ],
      },
      quiz: [
        {
          question: `What squared length does ${t(String.raw`\alpha=(1,i)`)} give without conjugation? What does the complex inner product give?`,
          answer: `Without conjugation, the result is ${t("1+i^2=0")}. With conjugation, ${t(String.raw`1\cdot1+i\cdot\bar i=2`)}, so the length is ${t(String.raw`|\alpha|=\sqrt2`)}.`,
        },
        {
          question: "Why are the eigenvalues of a Hermitian matrix real?",
          answer: `Suppose ${t(String.raw`A\alpha=\lambda\alpha`)} with ${t(String.raw`\alpha\ne0`)}. Since ${t("A")} is Hermitian, ${t(String.raw`\lambda(\alpha,\alpha)=(A\alpha,\alpha)=(\alpha,A\alpha)=\bar\lambda(\alpha,\alpha)`)}. As ${t(String.raw`(\alpha,\alpha)>0`)}, it follows that ${t(String.raw`\lambda=\bar\lambda`)}.`,
        },
        {
          question: "For matrices with real entries, what do unitary and Hermitian mean?",
          answer: "Orthogonal and symmetric, respectively.",
        },
      ],
      summary: [
        `The standard complex inner product ${t(String.raw`(\alpha,\beta)=\sum a_i\bar b_i`)} is linear in the first argument, conjugate-linear in the second, and positive definite.`,
        `In place of the transpose, use the conjugate transpose: ${t(String.raw`\bar U^TU=E`)} for a unitary matrix and ${t(String.raw`\bar A^T=A`)} for a Hermitian matrix.`,
        "Hermitian matrices have real eigenvalues and can be diagonalized by a unitary change of basis, the complex counterpart of the real symmetric case.",
      ],
    } : {
      id: "unitary-spaces",
      number: "＊§8",
      textbookSection: "酉空间介绍",
      title: "酉空间介绍",
      navTitle: "酉空间介绍",
      question: "复数域上怎样定义内积，才能让长度仍然是非负实数？",
      goal: "了解酉空间的内积及其与欧氏空间的差别；认识酉矩阵和埃尔米特矩阵。",
      tags: ["酉空间", "共轭", "酉矩阵", "埃尔米特矩阵"],
      intro:
        `复向量若照搬 ${t(String.raw`\sum a_ib_i`)}，${t("(1,i)")} 与自身的乘积是 ${t("1+i^2=0")}。把第二个向量取共轭，${t(String.raw`(\alpha,\beta)=\sum a_i\bar b_i`)}，自身内积就成了 ${t(String.raw`\sum|a_i|^2\ge0`)}。带这种内积的复线性空间叫酉空间。`,
      concepts: [
        { label: "酉空间内积", text: `${t("\\mathbb C^n")} 中 ${t("(\\alpha,\\beta)=a_1\\bar b_1+\\cdots+a_n\\bar b_n")}。` },
        { label: "酉矩阵", text: `${t("\\bar A^TA=E")}。` },
      ],
      textbook: { reference, items: ["酉空间的内积", "酉矩阵与埃尔米特矩阵"] },
      theory: {
        figure: "conjugate",
        blocks: [
          {
            title: "酉空间的内积",
            tex: String.raw`(\beta,\alpha)=\overline{(\alpha,\beta)},\qquad (k\alpha,\beta)=k(\alpha,\beta),\qquad (\alpha,k\beta)=\bar k(\alpha,\beta)`,
            text: `内积对第一个变量线性，交换次序要取共轭，并且 ${t("(\\alpha,\\alpha)")} 是非负实数，只在 ${t("\\alpha=0")} 时为 0。长度、正交、标准正交基与施密特正交化都照样定义。`,
          },
          {
            title: "酉矩阵与埃尔米特矩阵",
            text: `转置换成共轭转置：标准正交基之间的过渡矩阵满足 ${t("\\bar U^TU=E")}，称为酉矩阵；${t("\\bar A^T=A")} 的矩阵称为埃尔米特矩阵。埃尔米特矩阵的特征值都是实数，并且存在酉矩阵 ${t("U")} 使 ${t("U^{-1}AU")} 为实对角矩阵。实数矩阵中，它们分别就是正交矩阵与实对称矩阵。`,
          },
        ],
        pitfalls: [
          `忘记共轭：${t(String.raw`\sum a_ib_i`)} 会让非零向量 ${t("(1,i)")} 的“长度平方”为 0。`,
          `从第二个位置提出常数时忘记取共轭：${t(String.raw`(\alpha,k\beta)=\bar k(\alpha,\beta)`)}。`,
          `把复对称矩阵（${t("A^T=A")}）当成埃尔米特矩阵。${t(String.raw`\begin{bmatrix}1&i\\i&1\end{bmatrix}`)} 对称，特征值却是 ${t(String.raw`1\pm i`)}。`,
        ],
      },
      example: {
        title: "例题：判断酉矩阵",
        question: `${t("U=\\tfrac1{\\sqrt2}\\begin{bmatrix}1&i\\\\i&1\\end{bmatrix}")} 是酉矩阵吗？`,
        choices: [
          { correct: true, text: `是，${t("\\bar U^TU=E")}` },
          { text: `不是，因为 ${t("U^TU\\ne E")}` },
          { text: "不是，因为元素不全是实数" },
          { text: `是，因为 ${t("U")} 是埃尔米特矩阵` },
        ],
        steps: [
          `${t("\\bar U^T=\\tfrac1{\\sqrt2}\\begin{bmatrix}1&-i\\\\-i&1\\end{bmatrix}")}。`,
          `${t("\\bar U^TU=\\tfrac12\\begin{bmatrix}1-i^2&i-i\\\\-i+i&-i^2+1\\end{bmatrix}=E")}，所以 ${t("U")} 是酉矩阵。`,
          `${t("U^TU=\\begin{bmatrix}0&i\\\\i&0\\end{bmatrix}")} 不是判别酉矩阵的式子；${t("\\bar U^T\\ne U")}，${t("U")} 也不是埃尔米特矩阵。`,
        ],
      },
      quiz: [
        {
          question: `若不取共轭，${t(String.raw`\alpha=(1,i)`)} 的“长度平方”是多少？取共轭后呢？`,
          answer: `不取共轭得 ${t("1+i^2=0")}，非零向量长度为 0；取共轭得 ${t(String.raw`1\cdot1+i\cdot\bar i=2`)}，${t(String.raw`|\alpha|=\sqrt2`)}。`,
        },
        {
          question: "为什么埃尔米特矩阵的特征值是实数？",
          answer: `设 ${t(String.raw`A\alpha=\lambda\alpha`)}，${t(String.raw`\alpha\ne0`)}。${t(String.raw`\lambda(\alpha,\alpha)=(A\alpha,\alpha)=(\alpha,A\alpha)=\bar\lambda(\alpha,\alpha)`)}，而 ${t(String.raw`(\alpha,\alpha)>0`)}，所以 ${t(String.raw`\lambda=\bar\lambda`)}。`,
        },
        {
          question: "实数矩阵看作复矩阵时，酉矩阵、埃尔米特矩阵分别是什么？",
          answer: "分别是正交矩阵和实对称矩阵。",
        },
      ],
      summary: [
        `酉空间内积 ${t(String.raw`(\alpha,\beta)=\sum a_i\bar b_i`)}：对第一个变量线性，交换次序取共轭，${t(String.raw`(\alpha,\alpha)\ge0`)}。`,
        `转置换成共轭转置：酉矩阵满足 ${t(String.raw`\bar U^TU=E`)}，埃尔米特矩阵满足 ${t(String.raw`\bar A^T=A`)}。`,
        "埃尔米特矩阵特征值为实数，可用酉矩阵对角化，这是实对称矩阵结论的复数版本。",
      ],
    }),
  ];

  registerAlgebraChapter({
    id: "ch9",
    icon: "9",
    title: "第九章 欧几里得空间",
    subtitle: "内积、正交与投影",
    summary:
      (window.LAI18n?.english ? "Equip a real vector space with an inner product to define length, angle, and orthogonality. Orthonormal coordinates turn the inner product into the usual dot product. Study inner-product isomorphisms, orthogonal transformations, orthogonal complements and projections, orthogonal diagonalization of real symmetric matrices, least squares, and the complex analogue: unitary spaces." : "在实线性空间上加一个内积，就有了长度、夹角与正交。本章先用标准正交基把内积变成普通点积，再讨论保持内积的同构与正交变换；正交补与内射影给出垂线，实对称矩阵在正交坐标下化成对角形，最小二乘法把无解方程组变成投影问题，最后简介复数域上的酉空间。"),
    structureTitle: (window.LAI18n?.english ? "How the sections fit together" : "一条主线串起八个小节"),
    overviewCards: [
      { title: (window.LAI18n?.english ? "Inner products and orthonormal bases (§§1–3)" : "内积与标准正交基（§1–§3）"), text: (window.LAI18n?.english ? "An inner product determines length, angles, and orthogonality. Gram–Schmidt produces an orthonormal basis from any given basis. In those coordinates the inner product is a dot product." : "内积给出长度、夹角与正交；施密特正交化把任意一组基改造成标准正交基，在它下面内积就是坐标的点积。") },
      { title: (window.LAI18n?.english ? "Orthogonal transformations and complements (§§4–5)" : "正交变换与正交补（§4–§5）"), text: (window.LAI18n?.english ? "Orthogonal transformations preserve inner products, so they preserve shape and size. In the finite-dimensional setting, each vector splits uniquely into a component in a subspace and one in its orthogonal complement." : "正交变换保持内积，不改变图形的形状和大小；每个向量都能唯一地分成子空间里的部分与垂直于它的部分。") },
      { title: (window.LAI18n?.english ? "Diagonalization and projection (§§6–8)" : "对角化与投影（§6–§8）"), text: (window.LAI18n?.english ? "An orthogonal change of basis diagonalizes a real symmetric matrix. A least-squares solution makes Ax the orthogonal projection of b onto the column space. Unitary spaces extend inner products to the complex field." : `实对称矩阵可以用正交矩阵化成对角形；最小二乘解就是把 ${texInline(String.raw`b`)} 投影到列空间。最后在复数域上介绍酉空间。`) },
    ],
    sections,
  });
})();
