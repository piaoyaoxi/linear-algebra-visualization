registerAlgebraChapter({
  id: "ch10",
  icon: "10",
  title: "第十章 双线性函数与辛空间",
  subtitle: "把向量读成数",
  summary:
    (window.LAI18n?.english ? "A linear functional assigns a scalar to a vector. In the plane its level sets form parallel lines when the functional is nonzero. Linear functionals form the dual space, and a dual basis reads off coordinates. A bilinear form takes two vectors and is represented by a matrix once a basis is chosen. A symplectic form is a nondegenerate alternating bilinear form; signed area gives a planar example." : `线性函数把一个向量读成一个数，在平面上画出来是一族平行的等值线。全体线性函数组成对偶空间，对偶基就是读坐标的工具。双线性函数同时读两个向量，取定基后写成 ${texInline("X^TAY")}，换基时度量矩阵变成合同的矩阵。辛空间带有非退化的反对称双线性函数，在平面上就是有向面积。`),
  structureTitle: (window.LAI18n?.english ? "How the sections fit together" : "一条主线串起四个小节"),
  overviewCards: [
    { title: (window.LAI18n?.english ? "Linear functionals and duality (§§1–2)" : "线性函数与对偶（§1–§2）"), text: (window.LAI18n?.english ? "A linear functional maps a vector to a scalar. All linear functionals on a space form its dual; the dual basis reads off the individual coordinates." : "线性函数把向量读成一个数；全体线性函数组成对偶空间，对偶基逐个读出坐标。") },
    { title: (window.LAI18n?.english ? "Bilinear forms (§3)" : "双线性函数（§3）"), text: (window.LAI18n?.english ? "A bilinear form is linear in each of its two vector arguments separately. In coordinates it is XᵀAY, and a change of basis changes A by congruence." : `双线性函数同时读两个向量，取定基后写成 ${texInline(String.raw`X^TAY`)}；换基时度量矩阵变成合同的矩阵。`) },
    { title: (window.LAI18n?.english ? "Symplectic spaces (§4)" : "辛空间（§4）"), text: (window.LAI18n?.english ? "Signed area on the plane is a nondegenerate alternating bilinear form. Every finite-dimensional symplectic space has a symplectic basis." : "非退化的反对称双线性函数在平面上就是有向面积；辛空间总有一组辛正交基。") },
  ],
  sections: [
    { id: "linear-functional", number: "§1", title: "线性函数", navTitle: "线性函数" },
    { id: "dual-space", number: "§2", title: "对偶空间", navTitle: "对偶空间" },
    { id: "bilinear-form", number: "§3", title: "双线性函数", navTitle: "双线性函数" },
    { id: "symplectic-space", number: "＊§4", title: "辛空间", navTitle: "辛空间" },
  ],
});
