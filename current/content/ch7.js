registerAlgebraChapter({
  id: "ch7",
  icon: "7",
  title: "第七章 线性变换",
  subtitle: "矩阵背后的变换",
  summary:
    (window.LAI18n?.english ? "A linear transformation maps a vector space to itself and preserves linear combinations. In a chosen basis it has a matrix; a change of basis gives a similar matrix. This chapter looks for bases that simplify the matrix, using eigenvectors, invariant subspaces, Jordan form when available over the field, and the minimal polynomial." : "线性变换是线性空间到自身、保持线性组合的映射。取定一组基，它就记成一个矩阵；换一组基，矩阵换成相似的矩阵。本章寻找让矩阵最简单的基：特征向量给出对角形，不变子空间给出准对角形，特征向量不够时用若尔当形，最小多项式判断能否对角化。"),
  structureTitle: (window.LAI18n?.english ? "How the sections fit together" : "一条主线串起九个小节"),
  overviewCards: [
    { title: (window.LAI18n?.english ? "Transformations and matrices (§§1–3)" : "变换与矩阵（§1–§3）"), text: (window.LAI18n?.english ? "The images of a basis determine a linear transformation and give the columns of its matrix. A change of basis replaces that matrix by a similar one." : "线性变换由基的像决定，记成一个矩阵；换一组基，矩阵换成与它相似的矩阵。") },
    { title: (window.LAI18n?.english ? "Eigenvectors, image, and kernel (§§4–6)" : "特征向量（§4–§6）"), text: (window.LAI18n?.english ? "An eigenline maps into itself and can collapse to zero. A basis of eigenvectors gives a diagonal matrix. The image describes what the transformation can reach, and the kernel describes what it sends to zero." : "特征向量所在的直线只被伸缩；特征向量够组成一组基时可以对角化。值域与核记录保留和丢掉的方向。") },
    { title: (window.LAI18n?.english ? "Canonical forms (§§7–9)" : "更一般的标准形（§7–§9）"), text: (window.LAI18n?.english ? "Invariant subspaces can reveal block structure. When the minimal polynomial splits over the field, Jordan form handles cases with too few independent eigenvectors for diagonalization. Diagonalizability holds exactly when the minimal polynomial is a product of distinct linear factors over the field." : "不变子空间把矩阵化成准对角形；特征向量不够时用若尔当形；最小多项式是互素的一次因式之积时，恰好能对角化。") },
  ],
  sections: [
    { id: "linear-map-definition", number: "§1", title: "线性变换的定义", navTitle: "线性变换的定义" },
    { id: "linear-map-operations", number: "§2", title: "线性变换的运算", navTitle: "线性变换的运算" },
    { id: "matrix-of-linear-map", number: "§3", title: "线性变换的矩阵", navTitle: "线性变换的矩阵" },
    { id: "eigenvalues-eigenvectors", number: "§4", title: "特征值与特征向量", navTitle: "特征值与特征向量" },
    { id: "diagonal-matrices", number: "§5", title: "对角矩阵", navTitle: "对角矩阵" },
    { id: "image-and-kernel", number: "§6", title: "线性变换的值域与核", navTitle: "值域与核" },
    { id: "invariant-subspaces", number: "§7", title: "不变子空间", navTitle: "不变子空间" },
    { id: "jordan-form-introduction", number: "§8", title: "若尔当标准形简介", navTitle: "若尔当标准形" },
    { id: "minimal-polynomial", number: "§9", title: "最小多项式", navTitle: "最小多项式" },
  ],
});
