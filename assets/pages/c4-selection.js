/* Chapter 4 lesson: Feature selection: why & the taxonomy */
ML.page("c4-selection", {
 "story": {
  "t": "More features, more problems",
  "html": "<p>A malware detector gets 50 numeric features from PDF files and starts to converge slowly and perform worse. Adding features is not free: with more dimensions, data becomes sparse, distances lose meaning, and models find spurious patterns. This is the <strong>curse of dimensionality</strong>. Feature selection keeps a useful subset of the original features; feature extraction (like PCA) builds new, fewer ones.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th></th><th>What it does</th><th>Example</th></tr>\n<tr><td><strong>Feature engineering</strong></td><td>Creates new features from raw data</td><td>Attack × Defense, date → month</td></tr>\n<tr><td><strong>Feature selection</strong></td><td>Chooses a <em>subset</em> of existing features. Originals are kept unchanged</td><td>Keep 15 of 30 features</td></tr>\n<tr><td><strong>Feature extraction</strong></td><td>Combines features into <em>new</em> lower-dimensional ones</td><td>PCA components</td></tr>\n</table></div>"
  },
  {
   "t": "The curse of dimensionality",
   "html": "<p>A large number of features leads to the curse of dimensionality: data becomes sparse in high-dimensional space, distances lose meaning, more data is needed, and models <strong>overfit</strong>. The goal is an <strong>optimal number of features</strong> that generalises well.</p>\n<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Benefit</span><p>Less overfitting and better generalisation</p></div>\n<div class=\"card\"><span class=\"tag\">Benefit</span><p>Faster training, less memory</p></div>\n<div class=\"card\"><span class=\"tag\">Benefit</span><p>Simpler, more interpretable models</p></div>\n<div class=\"card\"><span class=\"tag\">Benefit</span><p>Sometimes higher accuracy (removes noise)</p></div>\n</div>"
  },
  {
   "t": "Three families",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Family</th><th>How it selects</th><th>Examples</th><th>Trade-off</th></tr>\n<tr><td><strong>Filter</strong></td><td>Purely on metrics (correlation, mutual information, variance, statistical tests), <em>independent of any model</em></td><td>Thresholds, VarianceThreshold, SelectKBest (chi², ANOVA, MI)</td><td>Fast, but ignores feature interactions</td></tr>\n<tr><td><strong>Wrapper</strong></td><td>Recursively builds <em>many models</em> on feature subsets and keeps the best-performing subset</td><td>RFE, forward selection, backward elimination</td><td>Captures interactions, but expensive</td></tr>\n<tr><td><strong>Embedded</strong></td><td>Uses the model's own training to rank features by importance</td><td>Random forest / tree feature importance, L1 (Lasso)</td><td>Balanced: one model fit, aware of interactions</td></tr>\n</table></div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "The three families differ in when and how the model is involved.",
   "cfg": {
    "title": "Filter, wrapper or embedded?",
    "cats": [
     "Filter",
     "Wrapper",
     "Embedded"
    ],
    "items": [
     [
      "Drop features with variance below 0.01",
      0,
      "A statistic computed without any model."
     ],
     [
      "Chi-square test between each feature and the class",
      0,
      "A univariate statistic."
     ],
     [
      "Recursive Feature Elimination with an SVM",
      1,
      "Trains models repeatedly on subsets."
     ],
     [
      "Forward selection: add the best feature one at a time",
      1,
      "Search driven by model performance."
     ],
     [
      "Lasso (L1) shrinks some coefficients to exactly 0",
      2,
      "Selection happens during training."
     ],
     [
      "Random forest feature importances",
      2,
      "A by-product of training the model."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "Pick features using correlation with the target, before choosing a model.",
   "ask": "Which family?",
   "a": "<strong>Filter</strong>: fast and model-agnostic, but it ignores feature interactions."
  },
  {
   "q": "Your PDF-malware model needs uncorrelated, compact inputs.",
   "ask": "Selection or extraction?",
   "a": "<strong>Extraction (PCA)</strong> creates uncorrelated components that capture most of the variance. Selection would keep a subset of the original, possibly correlated, features."
  },
  {
   "q": "Interpretability is mandatory (regulator).",
   "ask": "Selection or extraction?",
   "a": "<strong>Selection</strong>: the kept features retain their original meaning; PCA components are mixtures and are hard to explain."
  }
 ],
 "exam": [
  "Feature selection vs extraction (Aug 2023, 4 marks): selection keeps a subset of the original features (filter, wrapper, embedded); extraction transforms them into new features (PCA, LDA, autoencoders). Selection keeps interpretability; extraction can capture more variance in fewer dimensions.",
  "Why reduce features: the curse of dimensionality, overfitting, training time, noise and redundancy, interpretability.",
  "Name the three families with one example each."
 ],
 "checks": [
  {
   "q": "Forward selection over 10 features, stopping after choosing 3. How many models are trained?",
   "a": "Step 1: 10; step 2: 9; step 3: 8 → <strong>27 models</strong> (plus cross-validation folds for each). Wrapper methods are expensive."
  },
  {
   "q": "you train 30 logistic regressions, each dropping the weakest feature, until 15 remain. Which family?",
   "a": "<p><strong>Wrapper</strong>. That's Recursive Feature Elimination.</p>"
  }
 ]
});
