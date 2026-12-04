/* Chapter 5: a task card under each lab's prediction box. */
(() => {
  const s4Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const s3Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const s2Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const s1Text = (zh, en) => window.LAI18n?.english ? en : zh;
  const tex = (source) => (window.texInline ? window.texInline(source) : source);
  const taskCopy = {
    "quadratic-matrix": [s1Text("看两根高度杆", "Compare the height markers"), (window.LAI18n?.english ? `Choose a substitution and see whether the markers reach the same height. Use ${tex("\\det C")} to check whether the substitution is invertible.` : `选一种替换，比较两根杆的顶端是否落在同一个水平面上；再看 ${tex("\\det C")} 判断是不是合同。`)],
    "quadratic-standard-form": [s2Text("先看俯视小图里椭圆的倾斜", "Watch how the ellipses are tilted"), s2Text("逐步配方，直到新变量下交叉项消失；看椭圆的轴怎样摆正，并核对行列式和秩。", "Complete the square one step at a time. Watch the ellipses line up with the new axes, then check the determinant and rank.")],
    "quadratic-uniqueness": [s3Text("先盯住向上、向下的方向", "Watch the positive and negative principal axes"), (window.LAI18n?.english ? `Make a prediction, then drag ${tex("h")} to compare the surfaces and sign wheels. Finally, make the substitution singular to see what can change.` : `猜好之后拖动剪切参数 ${tex("h")}，看曲面和符号轮怎样变；再让替换奇异，比较定理前提何时停止。`)],
    "positive-definite": [(window.LAI18n?.english ? `Drag ${tex("t")} to the right from 0` : `把 ${tex("t")} 从 0 往右拖`), s4Text("先看曲面和它底面的等高线，再用方向轮和主子式核对同一个边界。", "Compare the surface and its level curves. Then use the direction wheel and principal minors to check the boundary.")],
  };

  defineChapterEnhancer("ch5", (section, root) => {
    const lab = root?.querySelector(".qv-lab");
    if (!lab) return;
    lab.classList.add("ch5-lab");
    const copy = taskCopy[section?.id];
    // title → prediction → lab: the task card goes under the prediction box, never between
    const gate = lab.querySelector(".ch3l-predict")?.parentElement;
    const anchor = gate && gate.parentElement === lab ? gate : lab.querySelector(".qv-head");
    if (copy && anchor && !lab.querySelector(".ch5-task")) {
      anchor.insertAdjacentHTML(
        "afterend",
        `<div class="ch5-task qv-task"><span>1</span><div><strong>${copy[0]}</strong><p>${copy[1]}</p></div></div>`,
      );
    }
  });
})();
