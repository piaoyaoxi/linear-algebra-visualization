(() => {
  const en = window.LAI18n?.english;
  defineChapter7Section("linear-map-operations", {
    number: "§2",
    textbookSection: en ? "Operations on Linear Transformations" : "线性变换的运算",
    title: en ? "Operations on Linear Transformations" : "线性变换的运算",
    navTitle: en ? "Operations on Linear Transformations" : "线性变换的运算",
    question: en ? "How do we add and compose linear transformations, or evaluate a polynomial at one?" : "线性变换怎样相加、相乘，怎样代入多项式？",
    goal: en ? "Add, scale, compose, and invert linear transformations. Evaluate a polynomial at a transformation and explain why composition is generally not commutative." : "掌握线性变换的和、数量乘法、乘积与逆变换，会把线性变换代入多项式；知道乘法一般不可交换。",
    tags: en ? ["sum", "composition", "inverse", "polynomial in a transformation"] : ["和", "乘积", "逆变换", `多项式 ${texInline(String.raw`f(\sigma)`)}`],
    intro:
      en ? `To add two linear transformations, apply both to the same vector and add their images. To compose them, apply one after the other. The product ${texInline(String.raw`\sigma\tau`)} applies ${texInline(String.raw`\tau`)} first, then ${texInline(String.raw`\sigma`)}. Reversing the order generally gives a different result. Repeated composition gives powers of ${texInline(String.raw`\sigma`)}, so we can evaluate polynomials at ${texInline(String.raw`\sigma`)}. We will use this to study eigenvalues and minimal polynomials.` : `两个线性变换可以对同一个向量分别作用后相加，也可以先后作用。乘积 ${texInline(String.raw`\sigma\tau`)} 表示先 ${texInline(String.raw`\tau`)} 后 ${texInline(String.raw`\sigma`)}，交换顺序一般得到不同的变换。同一个 ${texInline(String.raw`\sigma`)} 可以反复相乘，于是能代入多项式，这是后面研究特征值和最小多项式的工具。`,
    concepts: [
      { label: en ? "Composition" : "乘积", text: en ? `${texInline(String.raw`(\sigma\tau)(\alpha)=\sigma(\tau(\alpha))`)}: apply ${texInline(String.raw`\tau`)} first, then ${texInline(String.raw`\sigma`)}.` : `${texInline(String.raw`(\sigma\tau)(\alpha)=\sigma(\tau(\alpha))`)}，先 ${texInline(String.raw`\tau`)} 后 ${texInline(String.raw`\sigma`)}。` },
      { label: en ? "Polynomial" : "多项式", text: en ? `${texInline(String.raw`f(\sigma)=a_m\sigma^m+\cdots+a_1\sigma+a_0E`)}.` : `${texInline(String.raw`f(\sigma)=a_m\sigma^m+\cdots+a_1\sigma+a_0E`)}。` },
    ],
    textbook: en ? { reference: "Advanced Algebra (Peking University edition), Chapter 7, §2", items: ["Composition, addition, and scalar multiplication", "Inverse transformations", "Polynomials in a linear transformation"] } : { reference: "北大版《高等代数》第七章 §2", items: ["线性变换的乘法、加法与数量乘法", "逆变换", "线性变换的多项式"] },
    interactive: false,
    theory: {
      blocks: [
        {
          title: en ? "Addition, scalar multiplication, and composition" : "加法、数量乘法与乘法",
          tex: String.raw`(\sigma+\tau)(\alpha)=\sigma\alpha+\tau\alpha,\qquad (k\sigma)(\alpha)=k\,\sigma\alpha,\qquad (\sigma\tau)(\alpha)=\sigma(\tau\alpha)`,
          text: en ? `Each operation gives another linear transformation. Composition is associative and distributes over addition on both sides. The identity transformation ${texInline(String.raw`E`)} satisfies ${texInline(String.raw`E\sigma=\sigma E=\sigma`)}. Composition need not be commutative. All linear transformations on a fixed vector space form a vector space over ${texInline(String.raw`P`)} under addition and scalar multiplication.` : `三者仍是线性变换。乘法满足结合律和对加法的分配律，单位变换 ${texInline("E")} 满足 ${texInline(String.raw`E\sigma=\sigma E=\sigma`)}；乘法一般不满足交换律。全体线性变换在加法与数量乘法下构成数域 ${texInline("P")} 上的线性空间。`,
        },
        {
          title: en ? "Inverse transformations" : "逆变换",
          tex: String.raw`\sigma\tau=\tau\sigma=E\ \Longrightarrow\ \tau=\sigma^{-1},\qquad (\sigma\tau)^{-1}=\tau^{-1}\sigma^{-1}`,
          text: en ? `The inverse of an invertible linear transformation is linear. To undo ${texInline(String.raw`\tau`)} followed by ${texInline(String.raw`\sigma`)}, undo ${texInline(String.raw`\sigma`)} first. That is why the order reverses in the formula for the inverse of a product. In a finite-dimensional space, ${texInline(String.raw`\sigma\tau=E`)} alone implies ${texInline(String.raw`\tau\sigma=E`)}: it makes ${texInline(String.raw`\sigma`)} surjective and hence invertible.` : `可逆线性变换的逆仍是线性变换。撤销“先 ${texInline(String.raw`\tau`)} 后 ${texInline(String.raw`\sigma`)}”时要先撤销 ${texInline(String.raw`\sigma`)}，所以逆的顺序相反。有限维空间中，只要 ${texInline(String.raw`\sigma\tau=E`)} 一式成立，就有 ${texInline(String.raw`\tau\sigma=E`)}。`,
        },
        {
          title: en ? "Polynomials in a linear transformation" : "线性变换的多项式",
          tex: String.raw`h=f+g\Rightarrow h(\sigma)=f(\sigma)+g(\sigma),\qquad h=fg\Rightarrow h(\sigma)=f(\sigma)g(\sigma)`,
          text: en ? `For ${texInline(String.raw`m\ge1`)}, ${texInline(String.raw`\sigma^m`)} is the composition of ${texInline(String.raw`m`)} copies of ${texInline(String.raw`\sigma`)}; set ${texInline(String.raw`\sigma^0=E`)}. Since ${texInline(String.raw`\sigma^i\sigma^j=\sigma^{i+j}=\sigma^j\sigma^i`)}, any two polynomials in the same transformation commute: ${texInline(String.raw`f(\sigma)g(\sigma)=g(\sigma)f(\sigma)`)}.` : `${texInline(String.raw`\sigma^m`)} 是 ${texInline("m")} 个 ${texInline(String.raw`\sigma`)} 的乘积，${texInline(String.raw`\sigma^0=E`)}。因为 ${texInline(String.raw`\sigma^i\sigma^j=\sigma^{i+j}=\sigma^j\sigma^i`)}，同一个 ${texInline(String.raw`\sigma`)} 的两个多项式总可交换：${texInline(String.raw`f(\sigma)g(\sigma)=g(\sigma)f(\sigma)`)}。`,
        },
      ],
      pitfalls: [
        en ? `Applying ${texInline(String.raw`\sigma`)} first in ${texInline(String.raw`\sigma\tau`)}. Read ${texInline(String.raw`(\sigma\tau)(\alpha)=\sigma(\tau\alpha)`)} from the inside out: ${texInline(String.raw`\tau`)} acts first.` : `把 ${texInline(String.raw`\sigma\tau`)} 读成先 ${texInline(String.raw`\sigma`)} 后 ${texInline(String.raw`\tau`)}。${texInline(String.raw`\sigma\tau`)} 作用在 ${texInline(String.raw`\alpha`)} 上是 ${texInline(String.raw`\sigma(\tau\alpha)`)}，靠近 ${texInline(String.raw`\alpha`)} 的 ${texInline(String.raw`\tau`)} 先作用。`,
        en ? `Treating ${texInline(String.raw`\sigma+\tau`)} as two successive operations. Apply both transformations to the same ${texInline(String.raw`\alpha`)} and add the two images.` : `把 ${texInline(String.raw`\sigma+\tau`)} 当成两步。${texInline(String.raw`\sigma+\tau`)} 是对同一个 ${texInline(String.raw`\alpha`)} 分别作用，再把两个像相加。`,
        en ? `Keeping the factors in their original order when inverting ${texInline(String.raw`\sigma\tau`)}. For invertible ${texInline(String.raw`\sigma`)} and ${texInline(String.raw`\tau`)}, the inverse is ${texInline(String.raw`\tau^{-1}\sigma^{-1}`)}.` : `求 ${texInline(String.raw`(\sigma\tau)^{-1}`)} 时保持原来的顺序。正确的是 ${texInline(String.raw`\tau^{-1}\sigma^{-1}`)}。`,
      ],
    },
    example: {
      title: en ? "Example: Differentiation and multiplication by x" : "例题：求导与乘 x 不可交换",
      question: en ? `On ${texInline(String.raw`P[x]`)}, let ${texInline(String.raw`D`)} be differentiation and let ${texInline(String.raw`\sigma(f(x))=xf(x)`)}. What is ${texInline(String.raw`D\sigma-\sigma D`)}?` : `在 ${texInline(String.raw`P[x]`)} 中，${texInline("D")} 是求导，${texInline(String.raw`\sigma(f(x))=xf(x)`)}。${texInline(String.raw`D\sigma-\sigma D`)} 是什么变换？`,
      choices: [
        { correct: true, text: en ? `The identity transformation ${texInline(String.raw`E`)}.` : `单位变换 ${texInline("E")}。` },
        { text: en ? `The zero transformation, because differentiation and multiplication by ${texInline(String.raw`x`)} are both linear.` : `零变换，因为求导和乘 ${texInline("x")} 都是线性变换。` },
        { text: en ? `${texInline(String.raw`\sigma`)}, multiplication by ${texInline(String.raw`x`)}.` : `${texInline(String.raw`\sigma`)}，即乘 ${texInline("x")}。` },
        { text: en ? `${texInline(String.raw`D`)}, differentiation.` : `${texInline("D")}，即求导。` },
      ],
      steps: [
        en ? `Apply multiplication first, then the product rule: ${texInline(String.raw`(D\sigma)(f)=D(xf)=f+xf'`)}.` : `${texInline(String.raw`(D\sigma)(f)=D(xf)=f+xf'`)}。`,
        en ? `Apply differentiation first: ${texInline(String.raw`(\sigma D)(f)=\sigma(f')=xf'`)}.` : `${texInline(String.raw`(\sigma D)(f)=\sigma(f')=xf'`)}。`,
        en ? `Subtract: ${texInline(String.raw`(D\sigma-\sigma D)(f)=f`)} for every ${texInline(String.raw`f`)}. Therefore ${texInline(String.raw`D\sigma-\sigma D=E`)}.` : `相减：${texInline(String.raw`(D\sigma-\sigma D)(f)=f`)} 对一切 ${texInline("f")} 成立，所以 ${texInline(String.raw`D\sigma-\sigma D=E`)}。`,
        en ? `In particular, ${texInline(String.raw`D\sigma\ne\sigma D`)}. The order of composition matters even though both transformations are linear.` : `特别地 ${texInline(String.raw`D\sigma\ne\sigma D`)}：两个线性变换的乘积与顺序有关。`,
      ],
    },
    quiz: [
      {
        question: en ? `If ${texInline(String.raw`\sigma^2=\sigma`)}, what are ${texInline(String.raw`(E-\sigma)^2`)} and ${texInline(String.raw`\sigma(E-\sigma)`)}?` : `若 ${texInline(String.raw`\sigma^2=\sigma`)}，${texInline(String.raw`(E-\sigma)^2`)} 等于什么？${texInline(String.raw`\sigma(E-\sigma)`)} 呢？`,
        answer: en ? `${texInline(String.raw`(E-\sigma)^2=E-2\sigma+\sigma^2=E-\sigma`)} and ${texInline(String.raw`\sigma(E-\sigma)=\sigma-\sigma^2=0`)}.` : `${texInline(String.raw`(E-\sigma)^2=E-2\sigma+\sigma^2=E-\sigma`)}；${texInline(String.raw`\sigma(E-\sigma)=\sigma-\sigma^2=0`)}。`,
      },
      {
        question: en ? `On ${texInline(String.raw`P[x]`)}, let ${texInline(String.raw`J`)} integrate a polynomial from ${texInline(String.raw`0`)} to ${texInline(String.raw`x`)}. What are ${texInline(String.raw`DJ`)} and ${texInline(String.raw`JD`)}? Can two transformations in finite dimension behave this way?` : `在 ${texInline(String.raw`P[x]`)} 中，${texInline("J")} 是从 ${texInline("0")} 到 ${texInline("x")} 求积分。${texInline("DJ")} 与 ${texInline("JD")} 各是什么？这在有限维空间中可能发生吗？`,
        answer: en ? `${texInline(String.raw`DJ=E`)}, but ${texInline(String.raw`JD(f)=f-f(0)`)}, so ${texInline(String.raw`JD\ne E`)}. This cannot happen in finite dimension: ${texInline(String.raw`\sigma\tau=E`)} implies ${texInline(String.raw`\tau\sigma=E`)}.` : `${texInline("DJ=E")}，而 ${texInline("JD(f)=f-f(0)")}，不等于 ${texInline("E")}。有限维空间中不会发生：${texInline(String.raw`\sigma\tau=E`)} 时 ${texInline(String.raw`\tau\sigma=E`)} 也成立。`,
      },
      {
        question: en ? `Why does ${texInline(String.raw`f(\sigma)g(\sigma)=g(\sigma)f(\sigma)`)} always hold, even though two linear transformations ${texInline(String.raw`\sigma`)} and ${texInline(String.raw`\tau`)} need not commute?` : `为什么 ${texInline(String.raw`f(\sigma)g(\sigma)=g(\sigma)f(\sigma)`)} 总成立，而两个线性变换 ${texInline(String.raw`\sigma`)}、${texInline(String.raw`\tau`)} 一般不可交换？`,
        answer: en ? `Both ${texInline(String.raw`f(\sigma)`)} and ${texInline(String.raw`g(\sigma)`)} are linear combinations of powers of the same transformation. Its powers satisfy ${texInline(String.raw`\sigma^i\sigma^j=\sigma^{i+j}=\sigma^j\sigma^i`)}. Two arbitrary transformations need not satisfy such an identity.` : `${texInline(String.raw`f(\sigma)`)}、${texInline(String.raw`g(\sigma)`)} 都是同一个 ${texInline(String.raw`\sigma`)} 的幂的组合，${texInline(String.raw`\sigma^i\sigma^j=\sigma^{i+j}=\sigma^j\sigma^i`)}；两个不同的变换之间没有这样的关系。`,
      },
    ],
    summary: [
      en ? `To add, apply both transformations to the same vector and add the images. In ${texInline(String.raw`\sigma\tau`)}, apply ${texInline(String.raw`\tau`)} first. Composition is associative and generally noncommutative.` : `和是对同一向量分别作用再相加；乘积 ${texInline(String.raw`\sigma\tau`)} 是先 ${texInline(String.raw`\tau`)} 后 ${texInline(String.raw`\sigma`)}，满足结合律，一般不可交换。`,
      en ? `The inverse of an invertible linear transformation is linear. For invertible factors, ${texInline(String.raw`(\sigma\tau)^{-1}=\tau^{-1}\sigma^{-1}`)}.` : `可逆变换的逆仍是线性变换，${texInline(String.raw`(\sigma\tau)^{-1}=\tau^{-1}\sigma^{-1}`)}。`,
      en ? `${texInline(String.raw`f(\sigma)`)} is the polynomial ${texInline(String.raw`f`)} evaluated at ${texInline(String.raw`\sigma`)}. Any two polynomials in the same ${texInline(String.raw`\sigma`)} commute.` : `${texInline(String.raw`f(\sigma)`)} 把多项式代入线性变换，同一个 ${texInline(String.raw`\sigma`)} 的多项式彼此可交换。`,
    ],
  });
})();
