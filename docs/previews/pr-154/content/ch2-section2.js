(() => {
  const p = (zh, en) => window.LAI18n?.english ? en : zh;
  defineChapter2Section("permutations", {
  englishExtras: { ponders: [{
    q: `Among the permutations of ${texInline("n")} elements, with ${texInline(String.raw`n\ge2`)}, how many are even and how many are odd?`,
    a: `There are ${texInline("n!/2")} of each. Swapping the first two entries gives a bijection between the even and odd permutations.`,
  }] },
    number: "§2",
    textbookSection: p("排列", "Permutations"),
    title: p("排列", "Permutations"),
    navTitle: p("排列", "Permutations"),
    question: p("行列式展开时，每行每列各取一个元素，为什么不同取法必须带上不同的正负号？", "When a determinant term takes one entry from each row and column, what determines its sign?"),
    goal: p("掌握排列、逆序对、逆序数与奇偶性；区分相邻交换、一般对换与移位，并把排列符号准确连接到行列式乘积项。", "Count inversions to find the parity of a permutation. Distinguish adjacent swaps, transpositions, and moves, then use the sign of a permutation to sign a determinant term."),
    tags: [p("排列", "Permutations"), p("逆序数", "Inversion count"), p("对换与奇偶性", "Transpositions and parity")],
    prerequisites: [
      p("能区分一个数在排列中的位置与它本身的数值。", "Distinguish a number’s position in a permutation from its value."),
      p("知道行列式中的一个合法乘积项要从每一行、每一列各取一个元素。", "Know that a determinant term takes exactly one entry from each row and each column."),
    ],
    objectives: [
      p("逐对列出逆序，并计算排列的逆序数。", "List all inverted pairs and count them."),
      p("由逆序数奇偶判断排列符号。", "Use the parity of the inversion count to find the sign."),
      p("解释一次对换为什么必然翻转排列奇偶性。", "Explain why a transposition always reverses parity."),
      p("区分一次对换与把一个数移过若干位置的移位。", "Distinguish swapping two entries from moving one entry across several positions."),
    ],
    checkpoints: [
      { label: p("先逐对比较", "Compare pairs"), text: p("只比较位置 i<j 的数值大小，完整列出逆序对，避免凭直觉猜奇偶。", "For each pair of positions i < j, check whether the earlier value is larger. List every inversion before deciding the parity.") },
      { label: p("再看交叉", "Look for crossings"), text: p("把排列画成上下两排连线，每个交叉恰好对应一个逆序。", "Draw the permutation as wires between two rows. Each crossing pair of wires represents one inversion.") },
      { label: p("最后研究交换", "Examine swaps"), text: p("相邻交换改变一个逆序；一般对换等价于奇数次相邻交换，因此也翻转符号。", "An adjacent swap changes the inversion count by one. A transposition is a product of an odd number of adjacent swaps, so it also reverses the sign.") },
    ],
    intro:
      p(`从第 1 行到第 ${texInline("n")} 行依次选取元素时，被选中的列指标组成一个排列。排列中的“交叉程度”由逆序数计量，奇偶性决定乘积项前面的符号 ${texInline("\\operatorname{sgn}(\\sigma)")}。`, `Choose one entry from each row, from row 1 through row ${texInline("n")}. The chosen column indices form a permutation. Count its inversions to measure how far the indices are out of order. The parity of that count determines the sign ${texInline("\\operatorname{sgn}(\\sigma)")} of the determinant term.`),
    concepts: [
      { label: p("排列", "Permutations"), text: p(`${texInline("1,2,\\ldots,n")} 的一个全排列可写成 ${texInline("\\sigma=(\\sigma(1),\\ldots,\\sigma(n))")}。`, `A permutation of ${texInline("1,2,\\ldots,n")} is written ${texInline("\\sigma=(\\sigma(1),\\ldots,\\sigma(n))")}.`) },
      { label: p("逆序对", "Inversion"), text: p(`排列中一对数前面的大于后面的，就称为一个逆序：位置 ${texInline("i<j")} 而 ${texInline("\\sigma(i)>\\sigma(j)")} 时，逆序记为数对 ${texInline("(\\sigma(i),\\sigma(j))")}。`, `An inversion is a pair of entries where the earlier one is larger. For ${texInline("i<j")} and ${texInline("\\sigma(i)>\\sigma(j)")}, the inversion is the pair of values ${texInline("(\\sigma(i),\\sigma(j))")}.`) },
      { label: p("逆序数", "Inversion count"), text: p(`${texInline("\\tau(\\sigma)")} 是全部逆序对的个数。`, `${texInline("\\tau(\\sigma)")} counts all inverted pairs.`) },
      { label: p("奇偶性", "Parity"), text: p("逆序数为偶数时称偶排列，为奇数时称奇排列。", "A permutation is even if its inversion count is even, and odd if its inversion count is odd.") },
      { label: p("排列符号", "Sign of a permutation"), text: p(`${texInline("\\operatorname{sgn}(\\sigma)=(-1)^{\\tau(\\sigma)}")}。`, `${texInline("\\operatorname{sgn}(\\sigma)=(-1)^{\\tau(\\sigma)}")}.`) },
      { label: p("相邻交换", "Adjacent swap"), text: p("交换相邻两项会使逆序数恰好改变 1。", "Swapping two adjacent entries increases or decreases the inversion count by exactly 1.") },
      { label: p("一般对换", "Transposition"), text: p("交换任意两个位置会使逆序数改变一个奇数，因此排列符号翻转。", "Swapping the entries at any two distinct positions changes the inversion count by an odd number, so the sign reverses.") },
    ],
    textbook: {
      reference: p("北大版《高等代数》第二章 §2", "Peking University edition of Advanced Algebra, Chapter 2 §2"),
      page: "",
      items: [p("排列", "Permutations"), p("逆序数", "Inversion count"), p("奇偶性", "Parity"), p("对换改变奇偶性", "Why a transposition reverses parity")],
    },
    interactive: {
      type: "slot",
      title: p("实验：排列奇偶实验室", "Explore permutation parity"),
      description: p("重排数字卡片，用逆序扫描器与连线图观察交叉，并比较对换与拖动移位。", "Rearrange the cards, scan for inversions, and see the crossings in the wiring diagram. Compare swapping two positions with dragging a card to a new position."),
      task: p("把 3142 还原为 1234，记录每一步逆序数与符号怎样变化。", "Sort 3142 into 1234 and track the inversion count and sign at each step."),
      prompts: [
        p("先扫描 3142 的全部位置对，确认三个逆序。", "Scan all pairs in 3142 and verify that there are three inversions."),
        p("查看连线图：每个交叉对应一个逆序对。", "Check the wiring diagram. Each crossing pair represents one inversion."),
        p("点击两张卡片做一次对换，观察符号必然翻转。", "Select two cards to transpose them. Watch the sign reverse."),
        p("用相邻交换步进器还原排列，比较步数与初始逆序数。", "Sort the permutation one adjacent swap at a time. Compare the number of steps with the starting inversion count."),
        p("拖动一张卡片跨越多个位置，判断它等价于多少次相邻交换。", "Drag one card across several positions. How many adjacent swaps does that move represent?"),
      ],
    },
    example: {
      title: p("例题：逆序数、符号与一次对换", "Inversions, sign, and a transposition"),
      question: p(`设 ${texInline("\\sigma=(3,1,4,2)")}。列出逆序对，求 ${texInline("\\tau(\\sigma)")} 与 ${texInline("\\operatorname{sgn}(\\sigma)")}；再交换最后两个位置，判断新排列的奇偶性。`, `Let ${texInline("\\sigma=(3,1,4,2)")}. List the inversions and find ${texInline("\\tau(\\sigma)")} and ${texInline("\\operatorname{sgn}(\\sigma)")}. Then swap the last two entries and determine the new parity.`),
      choices: [
        { correct: true, text: p(`逆序对为 ${texInline("(3,1)")}、${texInline("(3,2)")}、${texInline("(4,2)")}，${texInline("\\tau=3")}，符号为 −1；交换最后两个位置后变为偶排列。`, `The inversions are ${texInline("(3,1)")}, ${texInline("(3,2)")}, and ${texInline("(4,2)")}, so ${texInline("\\tau=3")} and the sign is −1. Swapping the last two entries makes the permutation even.`) },
        { text: p(`只有 ${texInline("(3,1)")} 一个逆序，${texInline("\\tau=1")}。`, `The only inversion is ${texInline("(3,1)")}, so ${texInline("\\tau=1")}.`) },
        { text: p(`${texInline("\\tau")} 等于排列中的最大数 4，因此符号为 +1。`, `The inversion count ${texInline("\\tau")} is the largest entry, 4, so the sign is +1.`) },
        { text: p("交换任意两个位置不会改变奇偶性。", "Swapping two entries leaves the parity unchanged.") },
      ],
      steps: [
        p("从左向右扫描：3 的右侧有 1、2 比它小；4 的右侧有 2 比它小。", "Scan from left to right: 1 and 2 are both smaller than 3 and lie to its right. The value 2 also lies to the right of 4 and is smaller than it."),
        p(`全部逆序对为 ${texInline("(3,1)")}、${texInline("(3,2)")}、${texInline("(4,2)")}，所以 ${texInline("\\tau=3")}。`, `The inversions are ${texInline("(3,1)")}, ${texInline("(3,2)")}, and ${texInline("(4,2)")}, so ${texInline("\\tau=3")}.`),
        p(`因此 ${texInline("\\operatorname{sgn}(\\sigma)=(-1)^3=-1")}。`, `Therefore ${texInline("\\operatorname{sgn}(\\sigma)=(-1)^3=-1")}.`),
        p(`交换最后两个位置得到 ${texInline("3124")}，逆序数变为 2；一次对换使奇偶性翻转。`, `Swapping the last two entries gives ${texInline("3124")}, which has two inversions. The transposition reverses parity.`),
      ],
    },
    quiz: [
      { question: p(`排列 ${texInline("231")} 的逆序数是多少？`, `How many inversions does ${texInline("231")} have?`), answer: p(`2，逆序对为 ${texInline("(2,1)")}、${texInline("(3,1)")}。`, `Two: ${texInline("(2,1)")} and ${texInline("(3,1)")}.`) },
      { question: p(`完全逆序 ${texInline("n\\ldots21")} 的逆序数是多少？`, `How many inversions does the reverse permutation ${texInline("n\\ldots21")} have?`), answer: p(`${texInline("\\binom{n}{2}=n(n-1)/2")}。`, `${texInline("\\binom{n}{2}=n(n-1)/2")}.`) },
      { question: p("交换任意两个不相邻位置，逆序数一定只改变 1 吗？", "Does swapping two nonadjacent entries always change the inversion count by exactly 1?"), answer: p("不一定；它会改变一个奇数，但符号一定翻转。", "No. The change is always odd, so the sign always reverses.") },
      { question: p(`乘积 ${texInline("a_{12}a_{23}a_{31}")} 对应哪个列指标排列？`, `Which permutation of column indices corresponds to ${texInline("a_{12}a_{23}a_{31}")}?`), answer: p(`${texInline("231")}。`, `${texInline("231")}.`) },
    ],
    summary: [
      p("排列记录每一行所选取的列。", "The permutation records the column chosen in each row."),
      p("逆序数的奇偶决定排列符号。", "The parity of the inversion count determines the sign of the permutation."),
      p("相邻交换使逆序数改变 1，一般对换使逆序数改变奇数，因此两者都会翻转符号。", "An adjacent swap changes the inversion count by 1. A transposition changes it by an odd number. Both reverse the sign."),
      p("把一个数移过若干位置相当于多次相邻交换，与一次对换不同。", "Moving an entry across several positions shifts the intervening entries. It is equivalent to one adjacent swap per position crossed."),
    ],
    bridge: p(`下一节把‘每行每列各取一次’与排列符号合并起来，写出 ${texInline("n")} 阶行列式的统一定义。`, `The next section combines the one-entry-per-row-and-column rule with the sign of a permutation to define the determinant of order ${texInline("n")}.`),
    exercises: [
      p("写出 3 阶全部 6 个排列及其符号。", "List all six permutations of three elements and give their signs."),
      p("把 4213 用相邻交换还原为 1234，并核对交换次数与初始逆序数。", "Sort 4213 into 1234 by swapping adjacent inverted pairs. Compare the number of swaps with the initial inversion count."),
    ],
  });
})();
