registerAlgebraChapter({
  id: "ch1",
  icon: "1",
  title: "第一章 多项式",
  subtitle: "数域 · 整除 · 分解 · 对称",
  summary:
    (window.LAI18n?.english ? "Choose a field for the coefficients and learn to treat a polynomial as an ordered sequence of coefficients. Use division with remainder and the Euclidean algorithm to study divisibility and greatest common divisors. Then explore irreducible and repeated factors, polynomial functions, and factorization over different fields before turning to multivariate and symmetric polynomials." : "先固定系数所在的数域，把一元多项式建立为有位置的形式对象；再用带余除法和欧几里得算法研究整除与最大公因式；随后进入不可约分解、重因式、多项式函数以及实复、有理系数分解；最后把一元结构推广到多元和对称多项式。"),
  structureTitle: (window.LAI18n?.english ? "How the sections fit together" : "一条主线串起十一个小节"),
  overviewCards: [
    { title: (window.LAI18n?.english ? "Fields and polynomials (§§1–2)" : "对象（§1–§2）"), text: (window.LAI18n?.english ? "Choose the coefficient field first. Two formal polynomials are equal exactly when all corresponding coefficients agree; a zero coefficient still has a place." : "先定数域，再把多项式看成按次数排好的系数序列：系数全部相同才相等，中间的 0 也占一位。") },
    { title: (window.LAI18n?.english ? "Divisibility and common factors (§§3–4)" : "整除与公因式（§3–§4）"), text: (window.LAI18n?.english ? "Division with remainder reduces the degree at each step. The Euclidean algorithm finds a greatest common divisor without factoring either polynomial." : "带余除法让余式次数一步步下降；辗转相除不用分解因式就能求出最大公因式。") },
    { title: (window.LAI18n?.english ? "Factorization and extensions (§§5–11)" : "分解与推广（§5–§11）"), text: (window.LAI18n?.english ? "Factorization into irreducibles is unique up to order and nonzero constant multiples. Study repeated factors, roots, and factorization over the complex, real, and rational numbers, then move to multivariate and symmetric polynomials." : "不可约分解在相差常数倍的意义下唯一；接着看重因式、根、复系数与实系数、有理系数的分解，最后推广到多元与对称多项式。") },
  ],
  sections: [
    { id: "number-fields", number: "§1", title: "数域", navTitle: "数域" },
    { id: "univariate-polynomials", number: "§2", title: "一元多项式", navTitle: "一元多项式" },
    { id: "polynomial-divisibility", number: "§3", title: "整除的概念", navTitle: "整除的概念" },
    { id: "gcd-polynomials", number: "§4", title: "最大公因式", navTitle: "最大公因式" },
    { id: "factorization-theorem", number: "§5", title: "因式分解定理", navTitle: "因式分解定理" },
    { id: "multiple-factors", number: "§6", title: "重因式", navTitle: "重因式" },
    { id: "polynomial-functions", number: "§7", title: "多项式函数", navTitle: "多项式函数" },
    { id: "complex-real-factorization", number: "§8", title: "复系数与实系数多项式的因式分解", navTitle: "实复因式分解" },
    { id: "rational-polynomials", number: "§9", title: "有理系数多项式", navTitle: "有理系数" },
    { id: "multivariate-polynomials", number: "§10", title: "多元多项式", navTitle: "多元多项式" },
    { id: "symmetric-polynomials", number: "§11", title: "对称多项式", navTitle: "对称多项式" },
  ],
});
