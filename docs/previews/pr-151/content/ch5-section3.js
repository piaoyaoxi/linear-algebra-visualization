(() => {
  const copy = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter5Section("quadratic-uniqueness", {
    englishExtras: { ponders: [{
 q: "A real quadratic form has rank 3, and its positive index exceeds its negative index by 1. What are its positive and negative indices of inertia?",
 a: `${texInline("p+q=3")} and ${texInline("p-q=1")}, so ${texInline("p=2")} and ${texInline("q=1")}.`,
}] },
    number: "§3",
    textbookSection: copy("唯一性", "Uniqueness"),
    title: copy("唯一性", "Uniqueness of Canonical Form"),
    navTitle: copy("唯一性", "Uniqueness"),
    question: copy("同一个二次型可以得到许多不同的标准形。为什么正平方项、负平方项和零项的数量却不能改变？", "One quadratic form can have many standard forms. Why do the numbers of positive, negative, and zero coefficients stay fixed?"),
    goal: copy("区分标准形与规范形；掌握正、负惯性指数、秩与符号差；理解惯性定理与实对称矩阵的合同分类。", "Distinguish standard form from canonical form. Compute the indices of inertia, rank, and signature difference, and use the law of inertia to classify real symmetric matrices up to congruence."),
    tags: [copy("惯性定理", "law of inertia"), copy("规范形", "canonical form"), copy("正负惯性指数", "indices of inertia"), copy("合同分类", "congruence classification")],
    intro:
      copy("标准形的具体系数可以缩放改变，但实二次型的正平方项个数与负平方项个数是合同不变量。这就是惯性定理：它把“形状类型”从具体数字中抽离出来，并给出实对称矩阵合同分类的完整标签。", "Scaling variables changes the sizes of the coefficients in standard form. Over the real numbers, the numbers of positive and negative coefficients stay fixed under congruence. This law of inertia gives a complete classification of real symmetric matrices of the same size."),
    videoPlan: {
      title: copy("系数在变，惯性锁定", "Coefficients change; inertia stays fixed"),
      duration: copy("约 2 分钟", "About 2 minutes"),
      scenes: [
        copy("同一二次型的两种标准形：系数不同，符号结构相同。", "Compare two standard forms with different coefficients but the same signs."),
        copy("可逆路径下 p、q 保持。", "Follow how p and q remain constant under invertible substitutions."),
        copy("det C=0 时停止合同演示。", "Make C singular to leave the setting in which the law of inertia applies."),
      ],
    },
    concepts: [
      {
        label: copy("复规范形", "Complex canonical form"),
        text: copy(`复数域上非零项可全部化为系数 1：${texInline("f=z_1^2+\\cdots+z_r^2")}，唯一信息是秩 ${texInline("r")}。`, `Over the complex numbers, scale each variable with a nonzero coefficient so that its coefficient becomes 1: ${texInline("f=z_1^2+\\cdots+z_r^2")}. In a fixed dimension, the rank ${texInline("r")} determines the canonical form.`),
      },
      {
        label: copy("实规范形", "Real canonical form"),
        text: copy(`${texInline("f=z_1^2+\\cdots+z_p^2-z_{p+1}^2-\\cdots-z_{p+q}^2")}，其中 ${texInline("p")}、${texInline("q")} 分别为正、负惯性指数。`, `${texInline("f=z_1^2+\\cdots+z_p^2-z_{p+1}^2-\\cdots-z_{p+q}^2")}, where ${texInline("p")} and ${texInline("q")} are the positive and negative indices of inertia, respectively.`),
      },
      {
        label: copy("惯性定理", "Sylvester’s law of inertia"),
        text: copy("实二次型经任意非退化实替换化为标准形后，正系数项个数与负系数项个数唯一确定。", "For a real quadratic form, every standard form obtained by an invertible real change of variables has the same numbers of positive and negative coefficients."),
      },
      {
        label: copy("计数器", "Invariants"),
        text: copy(`${texInline("\\operatorname{rank}=p+q")}，符号差 ${texInline("p-q")}；零项个数为 ${texInline("n-p-q")}。`, `The rank is ${texInline("p+q")}, the difference between the indices is ${texInline("p-q")}, and the number of zero coefficients is ${texInline("n-p-q")}.`),
      },
      {
        label: copy("合同分类", "Classification up to congruence"),
        text: copy("两个同阶实对称矩阵合同，当且仅当它们有相同的正、负惯性指数（等价地，相同实规范形）。", "Two real symmetric matrices of the same size are congruent exactly when they have the same positive and negative indices of inertia, or equivalently the same real canonical form."),
      },
    ],
    textbook: {
      reference: copy("北大版《高等代数》第五章", "Peking University edition of Advanced Algebra, Chapter 5"),
      page: "",
      items: [copy("标准形的唯一性", "Uniqueness of canonical form"), copy("复、实规范形", "Real and complex canonical forms"), copy("惯性定理", "Sylvester\u2019s law of inertia"), copy("合同分类", "Classification up to congruence")],
    },
    interactive: {
      type: "slot",
      title: copy("实验：惯性锁", "Experiment: Invariance of inertia"),
      description: copy(`固定对称矩阵 ${texInline("A")}，拖动剪切参数 ${texInline("h")} 观察 ${texInline("B=C^TAC")}；曲面和符号轮上向上、向下的方向换了位置，数量不变。`, `Keep the symmetric matrix ${texInline("A")} fixed and vary the shear parameter ${texInline("h")}. Compare ${texInline("B=C^TAC")} with the original surface. The principal axes may move, but the indices of inertia stay the same while the substitution is invertible.`),
      task: copy(`先猜一猜马鞍面能否被可逆替换变成碗，再拖动 ${texInline("h")}；最后让替换奇异，看定理前提何时失效。`, `Predict whether an invertible change of variables can turn a saddle into a bowl. Drag ${texInline("h")}, then make the substitution singular and see what changes.`),
    },
    example: {
      title: copy("例题：从标准形读惯性", "Worked example: Read the inertia from standard form"),
      question: copy(`设 ${texInline("f=3y_1^2-2y_2^2+7y_3^2")}。求秩、正惯性指数、负惯性指数、符号差，并写出实规范形。`, `Let ${texInline("f=3y_1^2-2y_2^2+7y_3^2")}. Find the rank, positive and negative indices of inertia, and signature difference. Write the real canonical form.`),
      choices: [
        {
          correct: true,
          text: copy(`秩 3；${texInline("p=2")}，${texInline("q=1")}；符号差 1；规范形 ${texInline("z_1^2+z_2^2-z_3^2")}。`, `Rank 3, with ${texInline("p=2")} and ${texInline("q=1")}. The signature difference is 1 and the canonical form is ${texInline("z_1^2+z_2^2-z_3^2")}.`),
        },
        {
          text: copy(`秩 3；${texInline("p=3")}，${texInline("q=0")}，因为绝对值都非零。`, `Rank 3, with ${texInline("p=3")} and ${texInline("q=0")}, because all three coefficients have nonzero absolute values.`),
        },
        {
          text: copy("秩 2；只统计不同的系数绝对值种类。", "Rank 2, because rank counts the number of distinct absolute values of the coefficients."),
        },
        {
          text: copy(`符号差等于三个系数之和 ${texInline("3-2+7")}。`, `The signature difference is the sum of the coefficients, ${texInline("3-2+7")}.`),
        },
      ],
      steps: [
        copy(`正系数两项，负系数一项，故 ${texInline("p=2")}，${texInline("q=1")}。`, `Two coefficients are positive and one is negative, so ${texInline("p=2")} and ${texInline("q=1")}.`),
        copy(`秩 ${texInline("=p+q=3")}；符号差 ${texInline("=p-q=1")}。`, `Rank ${texInline("=p+q=3")}; signature difference ${texInline("=p-q=1")}.`),
        copy(`实规范形把正项缩为 ${texInline("+1")}、负项缩为 ${texInline("-1")}：${texInline("z_1^2+z_2^2-z_3^2")}。`, `Normalize the positive coefficients to ${texInline("+1")} and the negative coefficient to ${texInline("-1")}, then reorder the variables: ${texInline("z_1^2+z_2^2-z_3^2")}.`),
        copy(`具体系数 3、2、7 可被缩放改变，但 ${texInline("(p,q)")} 不变。`, `Rescaling can change the magnitudes 3, 2, and 7, but ${texInline("(p,q)")} stays fixed.`),
      ],
    },
    quiz: [
      {
        question: copy("标准形唯一吗？规范形呢？", "Is standard form unique? What about canonical form?"),
        answer: copy(`标准形系数一般不唯一；实规范形在忽略变量次序时由 ${texInline("(p,q)")} 唯一确定。`, `The standard-form coefficients need not be unique. The real canonical form is determined by ${texInline("(p,q)")}, up to the order of the variables.`),
      },
      {
        question: copy("只用秩能否判断两个实对称矩阵合同？", "Is the rank alone enough to decide whether two real symmetric matrices are congruent?"),
        answer: copy("不能。还需正、负惯性指数分别相同。", "No. Their positive and negative indices of inertia must agree separately."),
      },
      {
        question: copy("复数域上二次型的合同不变量主要是什么？", "In a fixed dimension over the complex numbers, what invariant determines the congruence class of a quadratic form?"),
        answer: copy("秩。", "Its rank."),
      },
      {
        question: copy(`${texInline("p=1")}，${texInline("q=1")}，${texInline("n=2")} 的等高线典型形状是什么？`, `What do the level curves typically look like when ${texInline("p=1")}, ${texInline("q=1")}, and ${texInline("n=2")}?`),
        answer: copy("非零等高线是双曲线，零等高线是一对相交直线。二次型既可取正值，也可取负值。", "Nonzero levels give hyperbolas. The zero level is a pair of intersecting lines. The form takes both positive and negative values."),
      },
    ],
    summary: [
      copy("标准形系数可改，正、负、零项数量是真正的不变量。", "The standard-form coefficients can vary, but the numbers of positive, negative, and zero coefficients are invariant."),
      copy("实规范形由正、负惯性指数刻画；复规范形由秩刻画。", "The real canonical form is determined by the positive and negative indices of inertia; the complex canonical form is determined by rank in a fixed dimension."),
      copy(`惯性定理给出合同分类：同阶实对称矩阵合同 ${texInline("\\Leftrightarrow")} 相同 ${texInline("(p,q)")}。`, `Sylvester’s law classifies congruence: for real symmetric matrices of the same size, congruence ${texInline("\\Leftrightarrow")} equality of ${texInline("(p,q)")}.`),
      copy(`${texInline("p=n")} 时二次型在一切非零向量上取正值，这样的二次型称为正定的。`, `If ${texInline("p=n")}, the form is positive on every nonzero vector and is called positive definite.`),
    ],
    exercises: [
      copy("构造两个秩相同但不合同的 2 阶实对称矩阵。", "Construct two real symmetric 2 × 2 matrices with the same rank that are not congruent."),
      copy(`对含参数的二次型讨论 ${texInline("(p,q)")} 随参数如何变化。`, `Take a quadratic form with a parameter and determine how ${texInline("(p,q)")} depends on that parameter.`),
    ],
  });
})();
