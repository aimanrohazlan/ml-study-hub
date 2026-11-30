/* Chapter 5 lesson: Support Vector Machine (SVM) */
ML.page("c5-svm", {
 "story": {
  "t": "The widest street between two neighbourhoods",
  "html": "<p>Many lines can separate red points from blue points. SVM picks the one with the <strong>widest margin</strong>, the street with the most room on both sides. Only the points touching the kerb, the <strong>support vectors</strong>, decide where it runs. When no straight street exists, a kernel maps the data into a higher dimension where one does; a soft margin (parameter C) allows a few points to trespass.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">SVM can do classification or regression but is mostly used for <strong>classification</strong>. Each sample is a point in n-dimensional space (n = number of features). SVM finds the <strong>hyperplane</strong> that best separates the classes. In 2-D that's simply a line, the <strong>decision boundary</strong>.</p>\n\n<svg viewBox=\"0 0 420 220\" class=\"vis-svg\" role=\"img\" aria-label=\"SVM maximum margin diagram\" style=\"width:100%;max-width:520px;display:block;margin:10px auto\">\n<line x1=\"60\" y1=\"210\" x2=\"300\" y2=\"10\" stroke=\"currentColor\" stroke-width=\"2.5\" style=\"color:var(--c)\"/>\n<line x1=\"20\" y1=\"180\" x2=\"250\" y2=\"-10\" stroke=\"currentColor\" stroke-dasharray=\"6 5\" opacity=\".55\"/>\n<line x1=\"110\" y1=\"230\" x2=\"350\" y2=\"30\" stroke=\"currentColor\" stroke-dasharray=\"6 5\" opacity=\".55\"/>\n<g fill=\"#2563eb\"><circle cx=\"60\" cy=\"60\" r=\"7\"/><circle cx=\"95\" cy=\"40\" r=\"7\"/><circle cx=\"40\" cy=\"110\" r=\"7\"/><circle cx=\"120\" cy=\"80\" r=\"9\" stroke=\"#fbbf24\" stroke-width=\"3\"/><circle cx=\"70\" cy=\"140\" r=\"9\" stroke=\"#fbbf24\" stroke-width=\"3\"/></g>\n<g fill=\"#dc2626\"><rect x=\"290\" y=\"150\" width=\"13\" height=\"13\"/><rect x=\"330\" y=\"120\" width=\"13\" height=\"13\"/><rect x=\"350\" y=\"175\" width=\"13\" height=\"13\"/><rect x=\"215\" y=\"155\" width=\"15\" height=\"15\" stroke=\"#fbbf24\" stroke-width=\"3\"/><rect x=\"270\" y=\"105\" width=\"15\" height=\"15\" stroke=\"#fbbf24\" stroke-width=\"3\"/></g>\n<text x=\"300\" y=\"30\" font-size=\"12\" fill=\"currentColor\">hyperplane</text><text x=\"10\" y=\"200\" font-size=\"12\" fill=\"currentColor\">margin</text>\n<text x=\"150\" y=\"210\" font-size=\"11\" fill=\"currentColor\" opacity=\".7\">ringed points = support vectors</text>\n</svg>"
  },
  {
   "t": "Which hyperplane is best? Maximum margin",
   "html": "<p>The <strong>margin</strong> is the distance from the hyperplane to the nearest point of each class. SVM picks the hyperplane that <strong>maximises the margin</strong>. The nearest points that define it are the <strong>support vectors</strong>, and only they determine the boundary.</p>\n\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Scenario</th><th>Rule</th></tr>\n<tr><td>1. Three hyperplanes A, B, C, one separates well</td><td>Select the hyperplane that <strong>segregates the two classes better</strong> (B)</td></tr>\n<tr><td>2. All three separate well</td><td>Pick the one with the <strong>highest margin</strong> (C). It's more robust, and a low margin means a high chance of misclassification</td></tr>\n<tr><td>3. B has the higher margin but misclassifies a point; A classifies all correctly</td><td>SVM chooses <strong>accurate classification first</strong>, then maximises margin, so <strong>A</strong></td></tr>\n<tr><td>4. One star lies inside the circle region (outlier)</td><td>SVM <strong>ignores outliers</strong> and still finds the max-margin hyperplane (soft margin)</td></tr>\n<tr><td>5. Classes not linearly separable (e.g. a ring)</td><td>Use the <strong>kernel trick</strong>: add a feature like z = x² + y², where a plane separates them</td></tr>\n</table></div>"
  },
  {
   "t": "Soft margin: the C parameter",
   "html": "<div class=\"vs\">\n<div><h5>Large C</h5><p>Heavily penalises misclassification, giving a <strong>narrow margin</strong> that fits training data tightly. Risk: <strong>overfitting</strong>.</p></div>\n<div><h5>Small C</h5><p>Tolerates some misclassified or inside-margin points, giving a <strong>wider margin</strong> that is smoother. Risk: underfitting.</p></div>\n</div>"
  },
  {
   "t": "Kernels",
   "html": "<p>A kernel takes data as input and transforms it into the required form. Kernels return the <strong>inner product</strong> between two points in a (higher-dimensional) feature space without computing that space explicitly. Types: <strong>linear, polynomial, RBF (radial basis function), sigmoid</strong>. <strong>RBF is the most used</strong> because of its localised and finite response along the entire x-axis.</p>\n\n<div class=\"vs\">\n<div><h5>Pros</h5><ul><li>Works well with a <strong>clear margin</strong> of separation</li><li>Effective in <strong>high-dimensional</strong> spaces</li><li>Memory efficient: uses only the support vectors</li></ul></div>\n<div><h5>Cons</h5><ul><li>Poor on <strong>large datasets</strong> (long training time)</li><li>Poor with <strong>noisy</strong>, overlapping classes</li><li>Needs <strong>feature scaling</strong> (distance-based)</li></ul></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "svm",
   "cap": "Rotate the line yourself first, then press \"Find max margin\"."
  }
 ],
 "scenarios": [
  {
   "q": "Two well-separated groups of points.",
   "ask": "Which hyperplane does SVM choose?",
   "a": "The one that <strong>maximises the margin</strong>, equidistant from the nearest points (support vectors) of each class."
  },
  {
   "q": "Two classes overlap slightly, with a few points on the wrong side.",
   "ask": "What does SVM do?",
   "a": "A <strong>soft margin</strong>: allows some violations; a small C gives a wider margin and more tolerance, a large C gives a narrower margin and fewer errors."
  },
  {
   "q": "One class forms a ring around the other.",
   "ask": "Linear SVM?",
   "a": "<strong>No</strong> straight line works. Use a kernel (RBF or polynomial) to map to a higher dimension where the classes are separable."
  }
 ],
 "exam": [
  "May 2022 Q3(d), three data samples: (1) clearly separable → the max-margin linear hyperplane; (2) separable but close/noisy → soft margin with C; (3) one class surrounded by the other → kernel trick (RBF).",
  "Define hyperplane, margin, support vectors, kernel, C.",
  "SVM needs feature scaling."
 ],
 "checks": [
  {
   "q": "Hyperplane 2x₁ + x₂ − 4 = 0. Classify point (3, 1) and point (0, 1).",
   "a": "(3, 1): 6 + 1 − 4 = 3 > 0 → <strong>positive class</strong>. (0, 1): 0 + 1 − 4 = −3 < 0 → <strong>negative class</strong>."
  }
 ]
});
