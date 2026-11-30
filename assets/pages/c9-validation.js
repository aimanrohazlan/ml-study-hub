/* Chapter 9 lesson: Validation, cross-validation & bias–variance */
ML.page("c9-validation", {
 "story": {
  "t": "The student who memorised the past paper",
  "html": "<p>A student memorises last year's answers word for word and scores 100% on them, then 40% on the real exam. That is a model with <strong>low training error but high variance</strong>. Another student only learns \"the answer is usually C\": consistent, but consistently wrong, which is <strong>high bias</strong>. Validation sets and cross-validation are how we catch both before the exam.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Evaluation asks whether a model is useful <strong>beyond its training examples</strong>. It is what makes the ML cycle iterative: it tells you whether to keep improving, which model to deploy, which hyperparameters to keep and whether a new feature adds value.</p>\n<ol class=\"steps\"><li>Compare candidate models</li><li>Detect overfitting &amp; underfitting</li><li>Tune hyperparameters</li><li>Measure the effect of feature choices</li><li>Decide whether to deploy</li></ol>"
  },
  {
   "t": "Train, validation and test sets",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Set</th><th>Purpose</th><th class=\"num\">Example share</th></tr>\n<tr><td>Training</td><td>Learn the model parameters</td><td class=\"num\">65%</td></tr>\n<tr><td>Validation</td><td>Choose / tune models and hyperparameters</td><td class=\"num\">15%</td></tr>\n<tr><td>Test</td><td>Final <strong>unbiased</strong> check, touched once</td><td class=\"num\">20%</td></tr></table></div>\n<p>65/15/20 is illustrative; ratios depend on data size and task. The rule that never changes: <strong>keep the test set independent of every modelling decision</strong>.</p>"
  },
  {
   "t": "Hold-out, k-fold and leave-one-out",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Hold-out</span><p>One split into train and test (e.g. 80/20). Fast, but the score depends on which rows land in the test set. <code>train_test_split(X, y, test_size=0.2, random_state=42)</code></p></div>\n<div class=\"card\"><span class=\"tag\">K-fold</span><p>Split into k folds. Train k times, each time validating on a different fold; <strong>average the k scores</strong>. Every row is validated once. <code>cross_val_score(model, X, y, cv=KFold(n_splits=5, shuffle=True))</code></p></div>\n<div class=\"card\"><span class=\"tag\">Leave-one-out (LOOCV)</span><p>k = n: each run validates on a single row. Uses nearly all data for training and is almost unbiased, but needs n fits, so it is expensive. <code>LeaveOneOut()</code></p></div>\n</div>\n<p>Variants: <strong>stratified k-fold</strong> keeps class proportions in every fold (use for imbalanced classes); <strong>time-series split</strong> always validates on data <em>after</em> the training period (never shuffle temporal data).</p>"
  },
  {
   "t": "Diagnosing fit from train vs validation scores",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Scenario</th><th class=\"num\">Train</th><th class=\"num\">Validation</th><th>Interpretation</th></tr>\n<tr><td>A</td><td class=\"num\">98%</td><td class=\"num\">65%</td><td><strong>Overfitting</strong>: memorised training data, large gap</td></tr>\n<tr><td>B</td><td class=\"num\">65%</td><td class=\"num\">63%</td><td><strong>Underfitting</strong>: too simple, both low</td></tr>\n<tr><td>C</td><td class=\"num\">91%</td><td class=\"num\">89%</td><td><strong>Promising generalisation</strong></td></tr></table></div>\n<p>Confirm with learning curves, cross-validation and error analysis. Even a model that does well on test data needs <strong>monitoring after deployment</strong>.</p>"
  },
  {
   "t": "The bias–variance trade-off",
   "html": "<p>Expected error = <strong>bias²</strong> + <strong>variance</strong> + irreducible noise.</p>\n<div class=\"vs\">\n<div><h5>Bias</h5><p>Error from wrong or over-simple assumptions. High bias → the model misses the pattern → <strong>underfitting</strong>. Models trained on different samples agree with each other but are consistently wrong.</p></div>\n<div><h5>Variance</h5><p>Error from sensitivity to the particular training sample. High variance → the model fits noise → <strong>overfitting</strong>. Models trained on different samples give very different predictions.</p></div>\n</div>\n<p>As <strong>complexity rises</strong>, bias falls and variance rises. Training error falls steadily; validation error is <strong>U-shaped</strong>. The best model sits at the bottom of the U.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Combination</th><th>What you see (dartboard)</th></tr>\n<tr><td>Low bias, low variance</td><td>Tight cluster on the bullseye: the ideal</td></tr>\n<tr><td>Low bias, high variance</td><td>Centred on the bullseye but scattered: overfitting</td></tr>\n<tr><td>High bias, low variance</td><td>Tight cluster away from the bullseye: underfitting, consistent but wrong</td></tr>\n<tr><td>High bias, high variance</td><td>Scattered and off-centre: the worst case</td></tr></table></div>\n<p><strong>Reducing variance</strong> (e.g. a very large neural network): more training data, regularisation (L1/L2), dropout, early stopping, data augmentation, fewer features or a simpler architecture, ensembles (bagging), cross-validation for model selection. <strong>Reducing bias</strong>: a more complex model, better features, less regularisation, train longer.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "biasvar",
   "cap": "This is the \"Model Learning Output\" figure from the Jan 2022 and Sept 2022 finals. Label the regions exactly like this."
  },
  {
   "vis": "kfold",
   "cap": "Hold-out, k-fold and LOOCV are asked as code-plus-explanation questions."
  }
 ],
 "scenarios": [
  {
   "q": "A neural network scores 95% on a small training set but 40% on the test set.",
   "ask": "Underfitting, overfitting or overtraining?",
   "a": "<strong>Overfitting</strong> (high variance): it memorised the small training set. Fix with more data or augmentation, regularisation, dropout, early stopping or a smaller network."
  },
  {
   "q": "A linear regression with 30 inputs predicts house prices; training AND test accuracy are both low.",
   "ask": "Diagnose it.",
   "a": "<strong>Underfitting</strong> (high bias): the linear model is too simple for the relationship. Try polynomial or interaction features, or a more flexible model such as a forest."
  },
  {
   "q": "Training loss keeps falling over many epochs, but test loss starts rising after epoch 40.",
   "ask": "What is happening and what do you do?",
   "a": "<strong>Overtraining / overfitting</strong> after epoch 40. Use <strong>early stopping</strong> at the epoch with the lowest validation loss."
  }
 ],
 "exam": [
  "Draw the two curves: training error falls steadily; validation error is U-shaped. Left = underfit (high bias, low variance); right = overfit (low bias, high variance).",
  "For \"very large networks have low bias but high variance, give THREE techniques\": regularisation (L2 / dropout), early stopping, more data or augmentation (also ensembles, a simpler architecture).",
  "k-fold: k models, each fold validates once, report the mean. LOOCV is k = n. Write <code>KFold(n_splits=5)</code> and <code>cross_val_score</code> when code is asked for."
 ],
 "checks": [
  {
   "q": "5-fold CV gives validation accuracies 0.82, 0.85, 0.80, 0.84, 0.79. What do you report, and how many rows are in each validation fold if n = 500?",
   "a": "Mean = (0.82 + 0.85 + 0.80 + 0.84 + 0.79)/5 = 4.10/5 = <strong>0.82</strong> (spread about ±0.02). Each fold has 500/5 = <strong>100</strong> rows; each model trains on 400."
  }
 ]
});
