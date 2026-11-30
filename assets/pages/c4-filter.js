/* Chapter 4 lesson: Filter methods */
ML.page("c4-filter", {
 "story": {
  "t": "Cheap tests before expensive models",
  "html": "<p>A feature that is 1 for 999 of 1,000 customers tells a model almost nothing. Filter methods catch features like that with quick statistics, before any model is trained: variance thresholds, document frequency for text, chi-square or ANOVA tests against the target. They are fast and model-agnostic, though they judge each feature alone.</p>"
 },
 "tabs": [
  {
   "t": "Filter 1: thresholding (text document frequency)",
   "html": "<pre><code>cv = CountVectorizer(min_df=0.1, max_df=0.85, max_features=2000)</code></pre>\n<p>Ignores terms in <strong>fewer than 10%</strong> of documents (too rare), ignores terms in <strong>more than 85%</strong> (too common to be informative), and caps the vocabulary at <strong>2000</strong> features.</p>"
  },
  {
   "t": "Filter 2: unsupervised variance (VarianceThreshold)",
   "html": "<p>A feature that barely varies carries little information. For one-hot Pokémon Generation columns Gen 1 … Gen 6, a binary feature's variance is $p(1-p)$:</p>\n<pre><code>from sklearn.feature_selection import VarianceThreshold\nvt = VarianceThreshold(threshold=.15)\nvt.fit(poke_gen)            # keeps columns whose variance > 0.15</code></pre>\n<p>Result: <strong>Gen 1, Gen 3 and Gen 5</strong> were selected out of the six. This needs no labels.</p>"
  },
  {
   "t": "Filter 3: supervised univariate statistics",
   "html": "<p>Score each feature against the target: <strong>chi-square</strong> (non-negative features vs classes), <strong>ANOVA F-test</strong>, <strong>mutual information</strong>. Then keep the top k.</p>\n<pre><code>from sklearn.feature_selection import SelectKBest, chi2\nskb = SelectKBest(score_func=chi2, k=15)\nX_sel = skb.fit_transform(X, y)        # Wisconsin breast cancer: 30 -> 15 features</code></pre>\n\n<div class=\"callout ex\"><span class=\"ttl\">Benchmark: Wisconsin Breast Cancer Diagnostic</span>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Model</th><th>Features</th><th class=\"num\">Accuracy</th></tr>\n<tr><td>Logistic regression</td><td>All 30</td><td class=\"num\">95.09%</td></tr>\n<tr><td>Logistic regression</td><td>Top 15 (chi²)</td><td class=\"num hl\">95.26%</td></tr></table></div>\nHalf the features gave slightly <strong>better</strong> accuracy, plus a simpler, faster model.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "variance",
   "cap": "A constant feature has variance 0 and is always dropped."
  }
 ],
 "scenarios": [
  {
   "q": "A word appears in 99% of documents.",
   "ask": "Keep it?",
   "a": "Probably drop it: <strong>very high document frequency</strong> means it does not discriminate (like a stop word). Very rare words are also often dropped."
  },
  {
   "q": "A binary feature is 1 for 95% of rows.",
   "ask": "Its variance?",
   "a": "p(1 − p) = 0.95 × 0.05 = <strong>0.0475</strong>. Low; dropped at a 0.05 threshold."
  },
  {
   "q": "You need features related to a categorical target.",
   "ask": "Which supervised filter?",
   "a": "<strong>Chi-square</strong> (for non-negative/count features) or the ANOVA F-test, with SelectKBest."
  }
 ],
 "exam": [
  "Filters: thresholding (document frequency), variance threshold (unsupervised), univariate statistics vs the target (supervised: chi², ANOVA F, mutual information).",
  "Merits: fast, scalable, model-independent. Demerits: they ignore interactions and redundancy between features.",
  "A binary feature's variance is p(1 − p)."
 ],
 "checks": [
  {
   "q": "Feature values [2, 2, 2, 2, 7]. Population variance? Kept at threshold 1?",
   "a": "Mean = 15/5 = 3. Squared deviations: 1, 1, 1, 1, 16 → sum 20. Variance = 20/5 = <strong>4</strong> > 1, so it is <strong>kept</strong>."
  },
  {
   "q": "a binary feature is 1 in 95% of rows. Variance? Kept at threshold 0.15?",
   "a": "<p>0.95 × 0.05 = 0.0475 &lt; 0.15, so it is <strong>removed</strong>. (Maximum binary variance is 0.25, at p = 0.5.)</p>"
  }
 ]
});
