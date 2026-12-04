const ch2s8 = (zh, en) => window.LAI18n?.english ? en : zh;

defineChapter2Section("laplace-and-product", {
  englishExtras: { ponders: [{
    q: `Can ${texInline(String.raw`\det(A^TA)`)} be negative for a real square matrix ${texInline("A")}?`,
    a: `No. By multiplicativity and invariance under transpose, ${texInline(String.raw`\det(A^TA)=\det(A^T)\det(A)=(\det A)^2\ge0`)}.`,
  }] },
  number: "§8",
  textbookSection: ch2s8("拉普拉斯（Laplace）定理·行列式的乘法规则", "Laplace Expansion and the Product Rule"),
  title: ch2s8("拉普拉斯（Laplace）定理·行列式的乘法规则", "Laplace Expansion and the Product Rule"),
  navTitle: ch2s8("Laplace 与乘法", "Laplace Expansion and Products"),
  question: ch2s8("怎样把单行展开推广为多个行的子式配对？连续两个线性变换的有向体积倍率为什么相乘？", "How can we expand a determinant using several rows at once? Why do signed volume factors multiply when linear maps are composed?"),
  goal: ch2s8(`理解固定 ${texInline("k")} 行后的子式—互补子式配对及其位置符号，区分广义 Laplace 展开与 §6；从几何和代数两个入口掌握 ${texInline("\\det(AB)=\\det(A)\\det(B)")}，并能推出逆矩阵、矩阵幂与相似不变性。`, `Fix ${texInline("k")} rows, pair each minor with its complementary minor, and determine the sign. Relate the generalized expansion to §6. Interpret and prove ${texInline("\\det(AB)=\\det(A)\\det(B)")}, then derive the rules for inverses, powers, and similarity.`),
  tags: [ch2s8("Laplace 定理", "Laplace's theorem"), ch2s8("互补子式", "Complementary minors"), ch2s8("乘法规则", "Multiplicativity")],
  prerequisites: [
    ch2s8("熟悉按一行或一列展开以及代数余子式的位置符号。", "Know cofactor expansion along a single row or column and the positional sign of a cofactor."),
    ch2s8("理解矩阵乘法 AB 表示先作用 B，再作用 A。", "Read AB as applying B first, then A."),
  ],
  objectives: [
    ch2s8("在固定 k 行后枚举所有 k 列组合，并找出对应互补行列集合。", "Fix k rows, enumerate the sets of k columns, and identify the complementary row and column sets."),
    ch2s8("写出广义 Laplace 展开的完整符号因子。", "Write the full sign factor in the generalized Laplace expansion."),
    ch2s8("说明 k=1 为什么退化为 §6 的按一行展开。", "Explain why k = 1 recovers the single-row expansion of §6."),
    ch2s8("用连续体积倍率解释 det(AB)=det(A)det(B)，并理解几何图像与代数证明的分工。", "Use successive volume factors to interpret det(AB) = det(A) det(B). Distinguish the geometric explanation from the algebraic proof."),
    ch2s8("由乘法规则推出 det(A⁻¹)、det(Aᵐ) 与相似矩阵行列式相同。", "Use multiplicativity to find det(A⁻¹) and det(Aᵐ), and to show that similar matrices have the same determinant."),
  ],
  checkpoints: [
    { label: ch2s8("先做子式配对", "Pair complementary minors"), text: ch2s8("固定 k 行，选择 k 列形成子式；未选行列形成互补子式，并由行列指标和决定符号。定理概念中的例子列出了固定前两行时的全部六项。", "Fix k rows and choose k columns to form a minor. The unselected rows and columns form its complementary minor. The index sums determine the sign. The example lists all six terms for the first two rows of a 4×4 matrix.") },
    { label: ch2s8("再看两阶段变换", "Follow both transformations"), text: ch2s8("单位图形先经过 B，再从 B 的真实结果继续经过 A；倍率依次相乘。", "Apply B to the unit shape, then apply A to the resulting shape. The signed scale factors multiply.") },
    { label: ch2s8("最后回到证明", "Return to the proof"), text: ch2s8("多重线性展开 AB 的各列，重复列项消失，剩余排列项分离成 det(A)det(B)。", "Expand the columns of AB by multilinearity. Terms with repeated columns vanish, and the remaining permutation sum is det(A) det(B).") },
  ],
  intro:
    ch2s8(`按一行展开时每次固定一个元素；拉普拉斯定理同时选择若干行与同样数量的列，得到一个子式，再与互补部分配对求和。另一条主线来自矩阵乘法：先做 ${texInline("B")}，再做 ${texInline("A")}，体积倍率依次相乘，因此复合矩阵 ${texInline("AB")} 的行列式等于两个倍率的乘积。所以行列式既能递归拆解，也在复合下保持乘法结构。`, `A single-row expansion groups terms by one entry at a time. Laplace’s theorem groups them by a minor formed from several rows and the same number of columns, then pairs it with the complementary minor. Another property concerns composition: first apply ${texInline("B")}, then ${texInline("A")}. Their signed volume factors multiply, so the determinant of ${texInline("AB")} is the product of the determinants.`),
  videoPlan: {
    title: ch2s8("两次变换的有向体积倍率", "Signed volume under two transformations"),
    duration: ch2s8("约 2 分钟", "About 2 minutes"),
    scenes: [
      ch2s8("单位图形先经过 B，显示第一阶段倍率。", "Apply B to the unit shape and display the first scale factor."),
      ch2s8("保持 B 后的图形作为第二阶段起点，再经过 A。", "Use B's output as the input to A."),
      ch2s8("同步对照 det(B)、det(A)det(B) 与 det(AB)。", "Compare det(B), det(A) det(B), and det(AB)."),
      ch2s8("加入一次镜像、两次镜像与含零因子的边界。", "Try one reflection, two reflections, and a zero determinant factor."),
      ch2s8("把几何图像压缩为多重线性与排列求和的代数证明路线。", "Connect the geometric picture to the algebraic proof using multilinearity and permutations."),
    ],
  },
  concepts: [
    { label: ch2s8("k 阶子式", "Minor of order k"), text: ch2s8("选定 k 行和 k 列交叉得到的 k 阶行列式。", "The determinant of the submatrix formed by the chosen k rows and k columns.") },
    { label: ch2s8("互补子式", "Complementary minor"), text: ch2s8("删去所选行与列后，剩余位置形成的 (n−k) 阶子式。", "The minor of order n−k formed by deleting the selected rows and columns.") },
    { label: ch2s8("位置符号", "Positional sign"), text: ch2s8(`若行指标集为 ${texInline("I")}、列指标集为 ${texInline("J")}，符号为 ${texInline("(-1)^{\\sum I+\\sum J}")}。`, `For row index set ${texInline("I")} and column index set ${texInline("J")}, the sign is ${texInline("(-1)^{\\sum I+\\sum J}")}.`) },
    { label: ch2s8("Laplace 展开", "Laplace expansion"), text: ch2s8("固定 k 行，对全部 k 列组合，将子式与带符号的互补子式配对求和。", "Fix k rows. For each set of k columns, multiply the corresponding minor by its signed complementary minor and sum.") },
    { label: "k=1", text: ch2s8("退化为 §6 的按一行展开。", "For k = 1, this is the single-row expansion from §6.") },
    { label: ch2s8("乘法规则", "Multiplicativity"), text: ch2s8(`${texInline("\\det(AB)=\\det(A)\\det(B)")}。`, `${texInline("\\det(AB)=\\det(A)\\det(B)")} for square matrices of the same order.`) },
    { label: ch2s8("零因子", "Zero factor"), text: ch2s8("任一阶段行列式为 0，复合后的行列式也为 0；已经丢失的维度无法在后续线性变换中恢复。", "If either factor has determinant zero, so does the product. A later linear map cannot recover dimension already lost.") },
    { label: ch2s8("推论", "Consequences"), text: ch2s8(`${texInline("\\det(A^{-1})=1/\\det(A)")}、${texInline("\\det(A^m)=\\det(A)^m")}，相似矩阵行列式相同。`, `For invertible A, ${texInline("\\det(A^{-1})=1/\\det(A)")}. For positive integers m, ${texInline("\\det(A^m)=\\det(A)^m")}. Similar matrices have the same determinant.`) },
  ],
  textbook: {
    reference: ch2s8("北大版《高等代数》第二章 §8", "Advanced Algebra (Peking University edition), Chapter 2 §8"),
    page: "",
    items: [ch2s8("广义 Laplace 定理", "Generalized Laplace expansion"), ch2s8("子式与互补子式", "Minors and complementary minors"), ch2s8("行列式乘法规则", "Multiplicativity of the determinant"), ch2s8("逆、幂与相似不变性", "Inverses, powers, and similarity invariance")],
  },
  interactive: {
    type: "slot",
    title: ch2s8("实验：两次变换，面积倍率相乘", "Lab: Area factors multiply"),
    description: ch2s8("单位正方形先经过 B，再从 B 的结果出发经过 A；面积块显示倍率怎样相乘。", "Apply B to the unit square, then apply A to the result. The area tiles show how the factors multiply."),
  },
  example: {
    title: ch2s8("例题：乘法规则与三个推论", "Worked example: Products, powers, and inverses"),
    question: ch2s8(`已知 ${texInline("\\det(A)=-2")}，${texInline("\\det(B)=3")}。求 ${texInline("\\det(AB)")}、${texInline("\\det(BA)")}、${texInline("\\det(A^{-1})")} 与 ${texInline("\\det(A^2B)")}。`, `Suppose ${texInline("\\det(A)=-2")} and ${texInline("\\det(B)=3")}. Find ${texInline("\\det(AB)")}, ${texInline("\\det(BA)")}, ${texInline("\\det(A^{-1})")}, and ${texInline("\\det(A^2B)")}.`),
    choices: [
      { correct: true, text: ch2s8(`${texInline("\\det(AB)=\\det(BA)=-6")}，${texInline("\\det(A^{-1})=-1/2")}，${texInline("\\det(A^2B)=12")}。`, `${texInline("\\det(AB)=\\det(BA)=-6")}, ${texInline("\\det(A^{-1})=-1/2")}, and ${texInline("\\det(A^2B)=12")}.`) },
      { text: ch2s8(`${texInline("\\det(AB)=1")}，因为复合后要归一化。`, `${texInline("\\det(AB)=1")} because the composition must be normalized.`) },
      { text: ch2s8(`${texInline("\\det(AB)\\ne\\det(BA)")}，因为矩阵乘法通常不可交换。`, `${texInline("\\det(AB)\\ne\\det(BA)")} because matrix multiplication is generally not commutative.`) },
      { text: ch2s8(`${texInline("\\det(A)")} 为负，所以 ${texInline("A")} 不可逆。`, `${texInline("\\det(A)")} is negative, so ${texInline("A")} is not invertible.`) },
    ],
    steps: [
      ch2s8(`乘法规则给出 ${texInline("\\det(AB)=(-2)\\cdot3=-6")}，同理 ${texInline("\\det(BA)=3\\cdot(-2)=-6")}。`, `Multiplicativity gives ${texInline("\\det(AB)=(-2)\\cdot3=-6")} and ${texInline("\\det(BA)=3\\cdot(-2)=-6")}.`),
      ch2s8(`因为 ${texInline("\\det(A)\\ne0")}，${texInline("A")} 可逆且 ${texInline("\\det(A^{-1})=1/(-2)=-1/2")}。`, `Since ${texInline("\\det(A)\\ne0")}, ${texInline("A")} is invertible and ${texInline("\\det(A^{-1})=1/(-2)=-1/2")}.`),
      ch2s8(`先算 ${texInline("\\det(A^2)=(-2)^2=4")}，再乘 ${texInline("\\det(B)=3")}，得到 12。`, `First compute ${texInline("\\det(A^2)=(-2)^2=4")}. Multiply by ${texInline("\\det(B)=3")} to obtain 12.`),
      ch2s8("几何上，一次方向翻转与三倍正缩放复合，最终体积倍率为 6，定向翻转。", "Geometrically, B triples volume and preserves orientation. Then A doubles volume and reverses orientation. The composition scales volume by 6 and reverses orientation."),
      ch2s8(`${texInline("AB")} 与 ${texInline("BA")} 虽通常不是同一矩阵，但两者的行列式都化为同一组标量因子的乘积。`, `Although ${texInline("AB")} and ${texInline("BA")} need not be the same matrix, their determinants are products of the same scalar factors.`),
    ],
  },
  quiz: [
    { question: ch2s8(`固定 ${texInline("4\\times4")} 的两行做 Laplace 展开，需要遍历多少个两列组合？`, `For a Laplace expansion along two fixed rows of a ${texInline("4\\times4")} matrix, how many two-column sets are there?`), answer: ch2s8(`${texInline("\\binom42=6")} 个。`, `${texInline("\\binom42=6")} sets.`) },
    { question: ch2s8("广义 Laplace 展开的位置符号由什么决定？", "What determines the positional sign in the generalized Laplace expansion?"), answer: ch2s8("由所选行指标之和与所选列指标之和的奇偶性决定。", "The parity of the sum of all selected row indices and column indices.") },
    { question: ch2s8(`${texInline("AB")} 与 ${texInline("BA")} 通常不同，为什么它们的行列式仍相等？`, `Why are the determinants of ${texInline("AB")} and ${texInline("BA")} equal even when the products differ?`), answer: ch2s8(`两者都等于 ${texInline("\\det(A)\\det(B)")}，标量乘法可交换。`, `Both equal ${texInline("\\det(A)\\det(B)")} because scalar multiplication commutes.`) },
    { question: ch2s8(`若 ${texInline("\\det(B)=0")}，${texInline("\\det(AB)")} 等于多少？`, `If ${texInline("\\det(B)=0")}, what is ${texInline("\\det(AB)")}?`), answer: ch2s8("0。", "0.") },
  ],
  summary: [
    ch2s8("广义 Laplace 展开把单元素展开推广为子式与互补子式的配对。", "The generalized Laplace expansion pairs minors with complementary minors, extending single-entry cofactor expansion."),
    ch2s8(`位置符号由所选行列指标之和的奇偶性决定，${texInline("k=1")} 时回到按一行展开。`, `The positional sign comes from the parity of the total index sum. When ${texInline("k=1")}, this is the single-row expansion.`),
    ch2s8("乘法规则说明复合变换的有向体积倍率相乘。", "Signed volume factors multiply when linear maps are composed."),
    ch2s8("几何图像解释为什么公式合理，多重线性与排列求和给出代数证明。", "Geometry gives an interpretation; multilinearity and a permutation sum give the algebraic proof."),
    ch2s8("可逆矩阵、矩阵幂与相似不变量等结论都可由乘法规则快速推出。", "Multiplicativity gives formulas for determinants of inverses and powers and proves similarity invariance."),
  ],
  bridge: ch2s8(`全章主线至此闭合：从二维有向面积出发，经排列与 ${texInline("n")} 阶定义，进入性质、计算、展开和方程组，最后在子式分解与矩阵复合中看到行列式的完整结构。`, `We began with signed area in the plane and used permutations to define the determinant of order ${texInline("n")}. From there we developed calculation rules, expansions, and applications to linear systems. Complementary minors and matrix composition bring those ideas together.`),
  exercises: [
    ch2s8("在 4×4 中固定前两行，写出六个列组合及各自的互补列。", "In a 4×4 matrix, fix the first two rows. List the six pairs of columns and their complementary pairs."),
    ch2s8("用乘法规则证明 det(A)=0 时 AB 与 BA 都是奇异矩阵。", "Use multiplicativity to show that AB and BA are singular if det(A) = 0."),
  ],
});