/* Chapter 4 lesson: Why scale, and which algorithms need it */
ML.page("c4-scaling", {
 "story": {
  "t": "Why income bullies age",
  "html": "<p>Two customers differ by RM2,000 in income and 30 years in age. Euclidean distance: √(2000² + 30²) ≈ 2000.2. Age barely registers, because the bigger numbers dominate. KNN, K-means, SVM and neural networks all suffer from this. Scaling puts every feature on a comparable range so each contributes on merit. Decision trees do not care: they split one feature at a time.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Some numeric features are <strong>unbounded</strong> (video view counts, web page hits). Using raw values biases models towards features with <strong>high magnitude</strong>.</p>"
  },
  {
   "t": "Distance dominance",
   "html": "<p>Two customers: (age 25, income 45,000) and (age 45, income 46,000). The Euclidean distance is $\\sqrt{20^2 + 1000^2} \\approx 1000.2$. Age contributes almost nothing, even though a 20-year age gap is large. After scaling, both features contribute fairly.</p>\n\n<div class=\"vs\">\n<div><h5>Scale-sensitive: scaling needed</h5><ul><li>KNN and K-means (distances)</li><li>SVM (margins / kernels)</li><li>Linear and logistic regression (especially with regularisation or gradient descent)</li><li>PCA (variance-based)</li><li>Neural networks (gradient descent)</li></ul></div>\n<div><h5>Scale-insensitive: works without</h5><ul><li>Decision trees</li><li>Random forests and other tree ensembles</li></ul><p class=\"small\">They split on thresholds of one feature at a time, so magnitude doesn't matter.</p></div>\n</div>\n<div class=\"callout tip\"><span class=\"ttl\">Lecture advice</span>Even though trees don't need it, it's still recommended to scale, especially if you want to try several algorithms on the same features.</div>"
  },
  {
   "t": "Video view count dataset",
   "html": "<p>Five or six videos with view counts from a handful to many thousands give values of very different magnitude. Let's scale them.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Distance- and gradient-based models need scaling; tree-based models do not.",
   "cfg": {
    "title": "Does this algorithm need feature scaling?",
    "cats": [
     "Needs scaling",
     "Scale-invariant"
    ],
    "items": [
     [
      "K-Nearest Neighbours",
      0,
      "Distance-based."
     ],
     [
      "K-means clustering",
      0,
      "Distance-based."
     ],
     [
      "Decision tree",
      1,
      "Splits one feature at a time on thresholds."
     ],
     [
      "Random forest",
      1,
      "An ensemble of trees."
     ],
     [
      "SVM with RBF kernel",
      0,
      "Margin and kernel use distances."
     ],
     [
      "Neural network trained by gradient descent",
      0,
      "Unscaled inputs slow and destabilise convergence."
     ],
     [
      "PCA",
      0,
      "Variance-based; large-scale features dominate the components."
     ],
     [
      "Naïve Bayes (categorical counts)",
      1,
      "Uses probabilities of values, not distances."
     ]
    ]
   }
  },
  {
   "vis": "knncalc",
   "cap": "Try rows \"A: 2000, 25, X / B: 2100, 60, Y / C: 4000, 26, Z\" with query 2050, 26: income decides everything until you scale.",
   "cfg": {
    "rows": "A: 2000, 25, Young\nB: 2100, 60, Senior\nC: 4000, 26, Young",
    "q": [
     2050,
     26
    ],
    "k": 1
   }
  }
 ],
 "scenarios": [
  {
   "q": "Video dataset: views (0–30M) and likes (0–2M).",
   "ask": "Problem without scaling?",
   "a": "In distance or gradient models, <strong>views dominate</strong> simply because of their magnitude. Standardise (or log, then standardise)."
  },
  {
   "q": "A random forest on unscaled income and age.",
   "ask": "Does scaling change it?",
   "a": "<strong>Essentially no</strong>: tree splits depend on thresholds within one feature, so monotonic scaling does not change them."
  },
  {
   "q": "A neural net converges slowly on raw features.",
   "ask": "Why might scaling help?",
   "a": "Comparable feature ranges make the loss surface better conditioned, so gradient descent converges faster and more stably."
  }
 ],
 "exam": [
  "Explain \"unbounded\" numeric features (no natural limit, e.g. views, income) and why they hurt distance and gradient models.",
  "List the algorithms that need scaling vs those that do not.",
  "Scaling is fitted on the training data only (avoid leakage)."
 ],
 "checks": [
  {
   "q": "A = (income 3000, age 20), B = (3100, 60). Euclidean distance unscaled? Which feature dominates?",
   "a": "√(100² + 40²) = √(10,000 + 1,600) = √11,600 = <strong>107.7</strong>. Income contributes 86% of the squared distance even though a 40-year age gap is more meaningful."
  }
 ]
});
