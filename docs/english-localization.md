# English localization and review

The English site is a companion to the Peking University textbook *Higher Algebra*. Use natural English mathematical exposition, with short, active prompts and control labels. Keep chapter and section order, URL hashes, progress keys, mathematical conventions, and local KaTeX. Translate all render states, not only the page that first loads. Use a source-level locale choice; do not replace Chinese text after a lab has rendered. Keep Chinese available. In tests and previews use `?lang=en` before the fragment; do not change the production default until whole-site review passes.

## Terminology and mathematical conventions

- 数域: **field of numbers** when the text means a subfield of `C`; **field** in general. Preserve the notation `P`. 线性空间: **vector space**. 线性映射: **linear map**. Use **linear transformation** when this course specifically means an endomorphism (V → V).
- 基础解系: **basis of the solution space**. 值域 / 核: **image / kernel**. 特征值 / 特征向量 / 特征子空间: **eigenvalue / eigenvector / eigenspace**. 特征多项式: **characteristic polynomial**. 哈密顿–凯莱定理: **Cayley–Hamilton theorem**.
- 合同 (matrices): **congruence**. 相似: **similarity**. 代数余子式: **cofactor**; preserve its local notation. Preserve identity matrix `E`, zero matrix `O`, and the textbook's Jordan blocks with ones on the subdiagonal. Preserve the order of matrices in change-of-basis identities.
- Check field and dimension assumptions, quantifiers, forward/reverse implications, zero cases, example arithmetic, the correct option and each distractor. Separate the equation for a fixed nonzero vector from the condition for existence of *some* nonzero solution. A zero eigenvalue is allowed although the zero vector is never an eigenvector.

## Per-section checklist

- Check introduction, concepts, theory, worked example, self-check, summary and cross-references.
- Inspect pre- and post-prediction states, alternate presets, hints, disabled controls, error states, answer reveal and keyboard/ARIA text. Include plot axes, SVG text, Canvas labels, legends and readouts. Keep predictive feedback gated as in Chinese.
- Verify no console/page errors, KaTeX errors, clipped buttons or annotations, or page-width overflow. Check desktop and 375–390 px; test clicks, drags, option selection and language switching. Record exact commands and distinguish browser emulation from real iPhone Safari. Do not mark incomplete or unrun tests as passed.

## Repeatable browser checks

Start the repository's static server with `npm run serve`. On a combined checkout, run `node tests/english-shell-browser.mjs` and `ENGLISH_CHAPTER=7 node tests/english-route-check.mjs`. Omit the chapter selector for the whole English course once all chapters have landed. These checks supplement the existing site audit and section-specific interaction tests.
