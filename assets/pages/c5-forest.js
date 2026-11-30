/* Chapter 5 lesson: Random forest (ensemble learning) */
ML.page("c5-forest", {
 "story": {
  "t": "Ask a hundred slightly different experts",
  "html": "<p>One decision tree is a single opinionated expert: it is quick to overreact to quirks in its data. A random forest trains hundreds of trees, each on a <strong>bootstrap sample</strong> of the rows and a random subset of features at each split, then takes a <strong>vote</strong> (or an average for regression). The individual errors cancel out, variance drops, and accuracy rises. This idea (bagging + feature randomness) is what Netflix's 107-model ensemble and a dengue forecaster both rely on.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\"><strong>Ensemble learning</strong> combines different algorithms, or the same algorithm several times, into a more powerful model. A <strong>random forest</strong> combines many <strong>decision trees</strong>, hence \"forest\". It works for both classification and regression.</p>"
  },
  {
   "t": "Algorithm",
   "html": "<ol class=\"steps\">\n<li>Pick N random records from the dataset (a bootstrap sample, drawn with replacement).</li>\n<li>Build a decision tree on these N records.</li>\n<li>Choose the number of trees and repeat steps 1–2.</li>\n<li><strong>Regression</strong>: each tree predicts Y, and the final value is the <strong>average</strong>. <strong>Classification</strong>: each tree predicts a class, and the final answer is the <strong>majority vote</strong>.</li>\n</ol>"
  },
  {
   "t": "Where is the \"randomness\"?",
   "html": "<p>So that the trees don't all learn the same thing, RF uses two tricks:</p>\n<div class=\"two\">\n<div class=\"card\"><h5>1. Bootstrap sampling (bagging)</h5><p>Each tree trains on a different random sample of <strong>rows</strong>.</p></div>\n<div class=\"card\"><h5>2. Random feature subsets</h5><p>At each split, only a random subset of <strong>features</strong> is considered.</p></div>\n</div>\n<div class=\"callout ex\"><span class=\"ttl\">Voting example</span>Five trees predict: Yes, No, Yes, Yes, No. Majority = <strong>Yes</strong> (3–2).</div>\n\n<div class=\"vs\">\n<div><h5>Pros</h5><ul><li>Much less overfitting than a single tree (averaging reduces variance)</li><li>High accuracy, robust to noise and outliers</li><li>Gives <strong>feature importance</strong> (used for embedded selection)</li><li>No scaling needed</li></ul></div>\n<div><h5>Cons</h5><ul><li>Slower to train and predict (many trees)</li><li>Less interpretable than one tree (\"black box\")</li><li>Larger memory footprint</li></ul></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "forest",
   "cap": "Rows that never appear in a tree's bootstrap sample are its out-of-bag rows: free validation data."
  }
 ],
 "scenarios": [
  {
   "q": "Dengue forecasting with weather, case counts and social-media mentions.",
   "ask": "Explain how a random forest makes a prediction.",
   "a": "Each tree is trained on a bootstrap sample with random feature subsets. For a new week, every tree predicts the demand (e.g. beds needed). The forest <strong>averages</strong> the trees (regression), or takes the majority vote for \"outbreak yes/no\"."
  },
  {
   "q": "Nine trees vote: 6 \"Outbreak\", 3 \"Normal\".",
   "ask": "Forest prediction?",
   "a": "<strong>Outbreak</strong> (majority 6/9 = 67%)."
  },
  {
   "q": "The forest is accurate but managers want to know why.",
   "ask": "Improve interpretability?",
   "a": "<strong>Feature importance</strong> (or permutation importance), partial dependence plots, SHAP/Skater explanations, or a surrogate shallow tree."
  }
 ],
 "exam": [
  "Algorithm: bootstrap n rows with replacement → grow a tree with random feature subsets at each split → repeat T times → vote or average.",
  "Factors affecting ensemble performance (April 2026): number of trees, diversity/correlation between trees, depth and leaf size, max features, data quality/imbalance, feature engineering.",
  "Ensemble types: bagging (random forest), boosting (sequential, fixing errors), stacking/blending (Netflix). Evaluate with RMSE/MAE for regression; accuracy/F1 for classification."
 ],
 "checks": [
  {
   "q": "A bootstrap sample of n = 10 rows is drawn. Roughly what fraction of rows is out-of-bag on average?",
   "a": "(1 − 1/n)ⁿ = 0.9¹⁰ ≈ <strong>0.349</strong>, so about 35% (tending to 1/e ≈ 36.8% for large n)."
  }
 ]
});
