/* Chapter 4 lesson: Wrapper & embedded methods, pipelines */
ML.page("c4-wrapper", {
 "story": {
  "t": "Let the model vote on its own features",
  "html": "<p>Recursive Feature Elimination trains a model, throws away the weakest feature, and repeats, like a coach cutting the weakest player each round until the right squad remains. It finds features that work <em>together</em>, at the cost of many training runs. Embedded methods such as Lasso and tree importances do the selection inside a single training run. Either way, wrap the selection in a pipeline so it is fitted on training data only.</p>"
 },
 "tabs": [
  {
   "t": "Wrapper: Recursive Feature Elimination (RFE)",
   "html": "<ol class=\"steps\"><li>Fit a model estimator (e.g. logistic regression) on all features.</li><li>Rank features by the model's coefficients/importance.</li><li>Eliminate the lowest-scored feature(s).</li><li>Repeat until the requested number of features remains.</li></ol>\n<pre><code>from sklearn.feature_selection import RFE\nrfe = RFE(estimator=LogisticRegression(), n_features_to_select=15, step=1)\nrfe.fit(X, y);  rfe.support_   # boolean mask of selected features</code></pre>\n<p>In the lecture, <strong>8 of 15</strong> features were common to RFE and chi². Different methods <strong>disagree</strong> because they measure usefulness differently.</p>"
  },
  {
   "t": "Embedded: model-based selection",
   "html": "<p>Tree-based models (decision trees, <strong>random forests</strong>) compute feature importance <em>while training</em>. Rank features, then keep the top n with a threshold.</p>\n<pre><code>rf = RandomForestClassifier(n_estimators=100).fit(X, y)\ntop10 = np.argsort(rf.feature_importances_)[::-1][:10]</code></pre>"
  },
  {
   "t": "Preventing data leakage with pipelines",
   "html": "<p>Scaling and selection must be <strong>fitted on training data only</strong>. If you select features using the whole dataset and then cross-validate, the test folds have already influenced the selection, which inflates scores.</p>\n<pre><code>from sklearn.pipeline import Pipeline\npipe = Pipeline([\n    (\"scale\",  StandardScaler()),\n    (\"select\", SelectKBest(f_classif, k=15)),   # ANOVA F; chi2 would fail on negative scaled values\n    (\"model\",  LogisticRegression())\n])\npipe.fit(X_train, y_train)          # every step fitted on train only\npipe.score(X_test, y_test)          # test only transformed</code></pre>"
  },
  {
   "t": "Scaling vs selection",
   "html": "<div class=\"vs\">\n<div><h5>Scaling</h5><p>Changes the <strong>values</strong> of features. Keeps all features.</p></div>\n<div><h5>Selection</h5><p>Changes <strong>which</strong> features exist. Values unchanged.</p></div>\n</div>\n\n<div class=\"callout trap\"><span class=\"ttl\">Mistakes to avoid</span><ul><li>Fitting the scaler or selector on the full dataset before splitting (leakage).</li><li>Using min–max scaling when there are strong outliers.</li><li>Using chi² on negative values (it needs non-negative features).</li><li>Assuming different selection methods will agree.</li><li>Removing features purely statistically without domain sense.</li></ul></div>"
  }
 ],
 "widgets": [
  {
   "vis": "sequence",
   "cap": "RFE in order. In code, put it inside a Pipeline so CV re-runs it within each fold.",
   "cfg": {
    "title": "Order the RFE procedure",
    "steps": [
     "Train the model on all current features",
     "Rank features by importance (coefficients or importances)",
     "Remove the least important feature(s)",
     "Repeat until the desired number of features remains",
     "Evaluate the selected subset with cross-validation"
    ],
    "explain": "Train → rank → eliminate → repeat → validate."
   }
  }
 ],
 "scenarios": [
  {
   "q": "A team runs RFE on the full dataset, then cross-validates the model.",
   "ask": "Problem?",
   "a": "<strong>Leakage</strong>: selection saw the validation folds. Put RFE inside a <code>Pipeline</code> so it is refitted within each training fold."
  },
  {
   "q": "You have 10,000 features and limited compute.",
   "ask": "Wrapper or filter first?",
   "a": "Use a <strong>filter</strong> to cut down to a few hundred cheaply, then an embedded or wrapper method on the remainder."
  },
  {
   "q": "Lasso sets 12 of 30 coefficients to zero.",
   "ask": "What happened?",
   "a": "<strong>Embedded selection</strong>: L1 regularisation removed 12 features during training."
  }
 ],
 "exam": [
  "Wrapper: search subsets using model performance (forward, backward, RFE). Accurate, but expensive and can overfit the selection.",
  "Embedded: selection as part of training (Lasso, tree importances). A good middle ground.",
  "Pipelines prevent leakage: scaler → selector → model, all fitted inside each CV fold."
 ],
 "checks": [
  {
   "q": "Backward elimination starting from 6 features, stopping at 4. How many models are trained in the elimination steps?",
   "a": "Step 1: try removing each of 6 → 6 models; step 2: each of 5 → 5 models. Total <strong>11</strong> (plus the initial full model, so 12)."
  }
 ]
});
