<div align="center">

<p><a href="README.zh-CN.md">简体中文</a> · <strong>English</strong></p>

<h1>Linear Algebra, Visualized</h1>

<p><strong>An interactive companion to a university linear algebra course.</strong></p>

<p>Ten chapters · 73 lessons · 51 lessons with interactive experiments</p>

<p>
  <a href="https://piaoyaoxi.github.io/linear-algebra-visualization/"><strong>Open the live site</strong></a>
  · <a href="https://piaoyaoxi.github.io/linear-algebra-visualization/learn.html#ch1/number-fields">Start with Chapter 1</a>
  · <a href="#run-locally">Run locally</a>
</p>

</div>

<p align="center">
  <img src="docs/readme/home-en.jpg" alt="English preview of the home page, with three question cards beside a glass parallelepiped at sunset" width="100%">
  <br>
  <sub>English preview of the current design. The live course is in Chinese.</sub>
</p>

What happens to the whole plane when you multiply by a matrix? How can three planes lose their common line? What disappears when a matrix loses rank? This site lets you change the objects yourself and connect what you see to the algebra.

The course follows the ten-chapter structure of the Peking University textbook *Higher Algebra* (《高等代数》). Each lesson starts with a question. Where an experiment helps, make a prediction, change a parameter, and reveal the result. The definitions and theorems give you the language to explain what happened. Worked examples keep the question visible and reveal the solution when you interact. Short self-checks let you try the idea again.

## Inside a lesson

<p align="center">
  <img src="docs/readme/lab-matrix-composition-en.jpg" alt="English preview of the matrix multiplication experiment, comparing the grids produced by AB and BA" width="100%">
  <br>
  <sub>Chapter 4, Section 2. Apply a shear and a stretch in both orders to see why AB and BA can differ.</sub>
</p>

- **Follow the geometry of a calculation.** Watch row operations move planes while preserving their common solution set, or turn a vector to find directions that a linear map preserves.
- **Drag and rotate mathematical objects.** Move a vector into the span of two others, look along the line where two planes intersect, or change a quadratic form until its surface becomes a saddle.
- **See exact results where they matter.** The experiments use rational arithmetic to decide rank, consistency, and linear dependence. Readouts show fractions where practical.

The same experiments work on desktop and mobile. The site has light and dark themes, and locally bundled KaTeX renders the mathematics throughout the lessons and controls.

## Course outline

| Chapter | Lessons | What you can explore |
| --- | ---: | --- |
| 1. Polynomials | 11 | Follow the degrees of successive remainders in the Euclidean algorithm and see how repeated roots create a common factor of a polynomial and its derivative. |
| 2. Determinants | 8 | Connect determinants to signed area and volume, then explore inversions, cofactor expansion, Laplace expansion, and Cramer's rule. |
| 3. Systems of Linear Equations | 7 | Watch elimination preserve the solution set and see why a consistent solution set is a translate of the null space. |
| 4. Matrices | 7 | Compose transformations, work with inverses, and see how block and elementary matrices act. |
| 5. Quadratic Forms | 4 | Compare surfaces and level curves and see which features a change of variables preserves. |
| 6. Vector Spaces | 8 | Explore bases and coordinates, changes of basis, sums and intersections, direct sums, and isomorphisms. |
| 7. Linear Transformations | 9 | Find eigendirections and study diagonalization, kernels and images, invariant subspaces, Jordan form, and minimal polynomials. |
| 8. Polynomial Matrices | 7 | Follow the reduction of a polynomial matrix to Smith normal form and connect invariant factors and elementary divisors to Jordan form. |
| 9. Euclidean Spaces | 8 | Work with inner products, Gram–Schmidt orthogonalization, orthogonal transformations, the spectral theorem, and least squares. |
| 10. Bilinear Forms and Symplectic Spaces | 4 | Explore linear functionals, dual spaces, bilinear forms, and symplectic spaces. |

## Run locally

The site uses plain HTML, CSS, and JavaScript. You can serve it with Python 3.

```bash
git clone https://github.com/piaoyaoxi/linear-algebra-visualization.git
cd linear-algebra-visualization
python3 .github/scripts/serve.py 8765 current
```

Open [the home page](http://localhost:8765/) or [the lesson guide](http://localhost:8765/learn.html#guide).

To run the repository checks, use the Node version in [.nvmrc](.nvmrc). Start the test server and leave it running while you run the checks in another terminal.

```bash
npm ci
npx playwright install chromium
npm run serve
```

```bash
npm test
npm run audit
npm run smoke
```

The deployed site lives in `current/`. The static entry points are `index.html` and `learn.html`, `app.js` handles routing and course navigation, `content/` holds the lessons, and `visuals/` holds the experiments and shared rendering code. See [AGENTS.md](AGENTS.md), [TODO.md](TODO.md), and the [design specification](docs/design-spec.md) for project conventions.

## Acknowledgments

The chapter structure follows the Peking University textbook *Higher Algebra*. The explanations and examples draw on Gilbert Strang's *Introduction to Linear Algebra*, David C. Lay's *Linear Algebra and Its Applications*, Sheldon Axler's *Linear Algebra Done Right*, and 《线性代数不难》. The visual approach was inspired by 3Blue1Brown's *Essence of Linear Algebra*. The site's diagrams and animations were created for this project.

## Licensing

- **Original software** is available under the [MIT License](LICENSE). This covers the project's code, tests, and tools, including the code that generates the visualizations.
- **Original teaching material and artwork** are available under [CC BY-SA 4.0](CONTENT-LICENSE.md). Sharing, adaptation, and commercial use are permitted under the license terms, including attribution and share-alike for adaptations.
- **Third-party components and assets** retain their own terms. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md), which covers KaTeX, the bundled fonts, and the Playwright development dependency.

Mathematical facts, formulas, algorithms, methods, and the textbook's chapter titles and organization fall outside the project's licensing claims. The CC license covers the original logo artwork. Rights to the project name, trademarks, and other brand identifiers are reserved. Third-party media remain subject to their respective terms.
