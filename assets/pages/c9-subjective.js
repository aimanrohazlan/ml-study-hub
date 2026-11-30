/* Chapter 9 subjective questions with model answers (src = past paper source) */
ML.page("c9-subjective", {
 "items": [
  {
   "kind": "lecture",
   "src": "Lecture 11",
   "q": "Differentiate classification, regression and clustering models. For classification, distinguish binary, multi-class and multi-label problems with one example each.",
   "m": 8,
   "a": "<p><strong>Classification</strong> (supervised) predicts a discrete class label from labelled examples, e.g. pass or fail. <strong>Regression</strong> (supervised) predicts a continuous number, e.g. a final exam mark or house price. <strong>Clustering</strong> (unsupervised) discovers natural groups in unlabelled data, e.g. customer segments.</p><ul><li><strong>Binary</strong>: exactly two classes, one chosen. Spam vs not spam.</li><li><strong>Multi-class</strong>: more than two classes, exactly one chosen. Cat vs dog vs bird.</li><li><strong>Multi-label</strong>: several labels may apply to one sample. A news article tagged AI, Healthcare and Technology.</li></ul>"
  },
  {
   "kind": "lecture",
   "src": "Lecture 11",
   "q": "Explain the three stages of machine learning: representation, evaluation and optimisation.",
   "m": 6,
   "a": "<p><strong>Representation</strong>: express the problem formally and choose the model family, which fixes the hypothesis space of candidate functions (e.g. all straight lines for linear regression, all IF–THEN rule sets for trees).</p><p><strong>Evaluation</strong>: define an objective, loss or scoring function that gives each candidate a number, so candidates can be compared (e.g. MSE for regression, accuracy or F1 for classification, silhouette for clustering).</p><p><strong>Optimisation</strong>: search the hypothesis space for the candidate with the best objective value, e.g. least squares or gradient descent, or meta-heuristics such as genetic algorithms. The method depends on the representation and the evaluation function.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q1(a), May 2022 Q1(a)",
   "q": "For each set-up, state with justification whether it is good or problematic: (i) a team reports a low training error and claims their method is good; (ii) 98% accuracy on a binary task with 50 positive and 5,000 negative examples; (iii) split into train/test, chose parameters by cross-validation on the training data, built the model and reported test error; (iv) feature selection on the full data, then split, then reported the best test error over several model settings.",
   "m": 12,
   "a": "<p><strong>(i) Problematic.</strong> Training error measures fit to data the model has already seen; a very flexible model can memorise the training set (overfit) and still generalise badly. Performance must be reported on held-out validation or test data.</p><p><strong>(ii) Problematic.</strong> The classes are highly imbalanced: an all-negative classifier gets 5000/5050 = 99.0%, so 98% may detect almost none of the 50 positives. Report recall, precision and F1 (or PR-AUC) for the positive class, and consider resampling or class weights.</p><p><strong>(iii) Good.</strong> Hyperparameters were selected using only the training data (with CV), and the test set was used once for the final estimate, so the reported error is an unbiased estimate of generalisation.</p><p><strong>(iv) Problematic.</strong> There are two leaks. Feature selection used the full data, including the future test rows, so the selected features are tuned to the test set. And reporting the best test error over several settings is model selection on the test set. Both make the estimate optimistically biased. Do selection and tuning inside the training folds, then test once.</p>"
  },
  {
   "kind": "final",
   "src": "May 2022 Q1(a), May 2024 Q1(b)",
   "q": "Good or problematic? (i) all 1,000 labelled records used for training and a small subset of the same data used for testing; (ii) a clustering model validated with a confusion matrix; (iii) fewer variables and parameters used to avoid overfitting; (iv) early stopping used to avoid overfitting.",
   "m": 12,
   "a": "<p><strong>(i) Problematic.</strong> The test records were also training records, so they are not unseen; the score measures memorisation, not generalisation. Hold out a separate test set before training.</p><p><strong>(ii) Problematic.</strong> A confusion matrix needs true class labels and a fixed mapping between predicted and actual classes. Clustering is unsupervised and its cluster IDs are arbitrary. Use internal measures (silhouette, Calinski–Harabasz) or, if labels exist, homogeneity, completeness and V-measure.</p><p><strong>(iii) Good.</strong> Reducing model complexity lowers variance and the risk of overfitting (Occam's razor), and also cuts training cost. It must not go so far that the model underfits; validate the choice with CV.</p><p><strong>(iv) Good.</strong> Early stopping monitors validation loss and stops training when it starts to rise, before the network memorises noise in the training data.</p>"
  },
  {
   "kind": "final",
   "src": "April 2025 Q1(b)",
   "q": "Good or problematic? (i) a random train-test split for time-series data; (ii) data augmentation applied to the test set; (iii) a model trained on a highly imbalanced dataset without resampling or class weighting; (iv) a very large number of features used without feature selection or dimensionality reduction.",
   "m": 12,
   "a": "<p><strong>(i) Problematic.</strong> Shuffling mixes future observations into training, so the model is evaluated on the past using knowledge of the future (leakage), and the score is unrealistically high. Split chronologically, or use a time-series split / rolling-origin CV.</p><p><strong>(ii) Problematic.</strong> The test set must represent real, unseen data. Augmented test samples are artificial and may be easier or harder than reality, which distorts the estimate. Augment only the training data.</p><p><strong>(iii) Problematic.</strong> The loss is dominated by the majority class, so the model learns to predict it almost always, giving high accuracy but very low minority recall. Use oversampling (SMOTE), undersampling or class weights, and evaluate with recall, F1 and PR-AUC.</p><p><strong>(iv) Problematic.</strong> The curse of dimensionality: data becomes sparse in high-dimensional space, irrelevant and redundant features add noise, the model overfits, and training is slow. Apply filter, wrapper or embedded selection, or extraction such as PCA.</p>"
  },
  {
   "kind": "final",
   "src": "April 2025 Q1(a), May 2024 Q1(a), Sept 2023 Q1(a)",
   "q": "(a) Describe how bias and variance change as model complexity increases. (b) Very large neural networks often have low bias but high variance: list THREE techniques to address this. (c) Elaborate how underfitting and overfitting relate to bias and variance.",
   "m": 10,
   "a": "<p><strong>(a)</strong> As complexity increases, <strong>bias decreases</strong> (the model can represent more of the true pattern) and <strong>variance increases</strong> (the model becomes sensitive to the particular training sample). Total error = bias² + variance + noise is therefore U-shaped, with the best model at the minimum.</p><p><strong>(b)</strong> Any three: (1) regularisation such as L2 weight decay or <strong>dropout</strong>; (2) <strong>early stopping</strong> on validation loss; (3) <strong>more training data</strong> or data augmentation; (4) a smaller or simpler architecture or fewer features; (5) ensembles (bagging) or cross-validated model selection.</p><p><strong>(c)</strong> <strong>Underfitting</strong> = high bias, low variance. The model is too simple, so training and validation error are both high and close together; models trained on different samples agree but are consistently wrong. <strong>Overfitting</strong> = low bias, high variance. The model fits noise, so training error is very low but validation error is high (a large gap); models trained on different samples give very different predictions.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2023 Q1(a), May 2022 Q2(a)",
   "q": "Discuss these model effects with respect to bias and variance: (i) models trained on different samples from the same population all make similar, accurate predictions; (ii) they make distinctly different predictions on unseen data; (iii) they have lower accuracy but make similar, consistent predictions; (iv) high bias with high variance.",
   "m": 12,
   "a": "<p><strong>(i) Low bias, low variance</strong>: the ideal (tight cluster on the bullseye). The model captures the true pattern and is stable across samples, so it generalises well.</p><p><strong>(ii) Low bias, high variance</strong>: overfitting. On average the predictions are centred on the truth, but each model depends heavily on its own training sample (scattered around the bullseye). Remedy: regularisation, more data, a simpler model, bagging.</p><p><strong>(iii) High bias, low variance</strong>: underfitting. The predictions are consistent but systematically wrong (a tight cluster away from the bullseye) because the model is too simple. Remedy: a more complex model or better features.</p><p><strong>(iv) High bias, high variance</strong>: the worst case. The predictions are both off-centre and scattered: the wrong model family and unstable training, often with too little or noisy data.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q2(a), Sept 2022 Q2(a)",
   "q": "FIGURE Q1 shows training and validation error against model complexity. (i) Identify the two curves. (ii) Mark the underfit and overfit regions, with justification. (iii) Mark low/high bias and low/high variance regions.",
   "m": 11,
   "a": "<p><strong>(i)</strong> The curve that keeps falling towards zero as complexity grows is the <strong>training error</strong>. The U-shaped curve that falls and then rises again is the <strong>validation (test) error</strong>.</p><p><strong>(ii)</strong> <strong>Left of the validation minimum = underfit</strong>: both errors are high and close together, so the model is too simple. <strong>Right of the minimum = overfit</strong>: training error keeps falling while validation error rises, and the widening gap shows the model is memorising noise. The minimum of the validation curve is the best complexity.</p><p><strong>(iii)</strong> Left region: <strong>high bias, low variance</strong>. Right region: <strong>low bias, high variance</strong>. Bias falls and variance rises from left to right.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2023 Q5(c), May 2022 Q5(c)",
   "q": "TABLE Q5: confusion matrix (rows = actual, columns = predicted) for Horse [14, 5, 2], Zebra [1, 15, 5], Dog [1, 0, 20]. Determine (i) whether the test sample is balanced, (ii) the accuracy, (iii) THREE metrics generated from the matrix.",
   "m": 8,
   "a": "<p><strong>(i)</strong> Actual class totals (rows): Horse 14 + 5 + 2 = 21, Zebra 1 + 15 + 5 = 21, Dog 1 + 0 + 20 = 21. All equal → the test sample is <strong>balanced</strong>.</p><p><strong>(ii)</strong> Accuracy = diagonal/total = (14 + 15 + 20)/63 = 49/63 = <strong>77.78%</strong>.</p><p><strong>(iii)</strong> Column totals: Horse 16, Zebra 20, Dog 27.</p><ul><li><strong>Precision</strong> = TP/(TP+FP): Horse 14/16 = 87.5%, Zebra 15/20 = 75.0%, Dog 20/27 = 74.1%.</li><li><strong>Recall</strong> = TP/(TP+FN): Horse 14/21 = 66.7%, Zebra 15/21 = 71.4%, Dog 20/21 = 95.2%.</li><li><strong>F1</strong> = 2PR/(P+R): Horse 0.757, Zebra 0.732, Dog 0.833 (macro-F1 ≈ 0.774).</li></ul><p>Interpretation: horses are often mistaken for zebras, and zebras for dogs; dogs are recognised best.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q4(b)",
   "q": "MLX claims 99% accuracy on a binary task where one class is very rare (50 positive, 5,000 negative examples). (i) Discuss the reliability of the model. (ii) Propose and explain ONE additional metric.",
   "m": 7,
   "a": "<p><strong>(i)</strong> Not reliable as evidence. Positives are 50/5050 ≈ 1% of the data, so a trivial classifier that predicts \"negative\" for everything scores 5000/5050 = <strong>99.0%</strong> while detecting no positives. MLX's 99% is no better than this baseline; it may have found anywhere from 0 to all 50 positives. The test split may also contain very few positives (e.g. 10), so the estimate is unstable. Use a stratified split.</p><p><strong>(ii) Recall</strong> (sensitivity) = TP/(TP+FN): the fraction of actual positives detected. The all-negative baseline gets 0%, so recall immediately exposes a useless model. (Alternatives: precision, F1 = 2PR/(P+R), or PR-AUC.)</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2024 Q5(c)",
   "q": "Based on ROC curves (perfect classifier, better curves, random diagonal): (i) evaluate model performance for each curve; (ii) a medical test must detect a disease: develop a method using the ROC curve to maximise TPR while minimising FPR.",
   "m": 8,
   "a": "<p><strong>(i)</strong> <strong>Perfect classifier</strong>: rises vertically to TPR = 1 at FPR = 0, AUC = 1; it ranks every positive above every negative. <strong>Curves bowed towards the top-left (\"better\")</strong>: the closer to the corner, the more true positives per false positive and the higher the AUC (e.g. 0.8–0.95). <strong>Diagonal</strong>: random guessing, TPR = FPR, AUC = 0.5. Any curve below the diagonal is worse than random.</p><p><strong>(ii)</strong> (1) Score validation patients with the model and sweep the threshold from high to low, computing TPR = TP/(TP+FN) and FPR = FP/(FP+TN) at each value. (2) Plot the ROC curve and compute AUC to compare candidate models; keep the one with the highest AUC. (3) Choose the operating threshold: the point closest to (0, 1), or the one maximising Youden's J = TPR − FPR. For a disease screen, where false negatives are dangerous, set a minimum TPR (e.g. ≥ 0.95) and take the lowest FPR that meets it. (4) Confirm the threshold on a held-out test set and use a confirmatory second test to handle the false positives.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q2(b)",
   "q": "Discuss the difference between accuracy and Root Mean Square Error (RMSE) used by Netflix for model evaluation.",
   "m": 4,
   "a": "<p><strong>Accuracy</strong> is a <em>classification</em> metric: the proportion of predictions whose class label is exactly correct, (TP+TN)/N. It treats every error the same and needs discrete classes.</p><p><strong>RMSE</strong> = $\\sqrt{\\frac{1}{n}\\sum(y-\\hat{y})^2}$ is a <em>regression</em> metric: the typical size of a numeric prediction error, in the same units as the target (stars). Squaring penalises large errors more. Netflix predicted numeric star ratings, so RMSE (e.g. 0.8712) is appropriate. Lower RMSE is better, whereas higher accuracy is better. The prize's \"10% improvement in accuracy\" was really a 10% reduction in RMSE.</p>"
  },
  {
   "kind": "lecture",
   "src": "Lecture 11",
   "q": "Explain the silhouette coefficient and V-measure. Calculate the silhouette for a sample with a = 2, b = 5 and the V-measure for H = 0.9, C = 0.8.",
   "m": 6,
   "a": "<p><strong>Silhouette</strong> (internal, no labels needed): $s=(b-a)/\\max(a,b)$, where a = mean distance to the other points in the same cluster and b = lowest mean distance to the points of another cluster. It ranges from −1 (probably the wrong cluster) through 0 (on a boundary) to +1 (compact and well separated). For a = 2, b = 5: s = 3/5 = <strong>0.60</strong>.</p><p><strong>V-measure</strong> (external, needs true labels): the harmonic mean of homogeneity (each cluster holds one class) and completeness (each class sits in one cluster): V = 2HC/(H + C) = 2(0.9)(0.8)/1.7 = 1.44/1.7 = <strong>0.847</strong>.</p>"
  },
  {
   "kind": "lecture",
   "src": "Lecture 11",
   "q": "Actual values 2, 4, 6; predictions 3, 4, 5. Compute MAE, MSE, RMSE and R², and interpret R².",
   "m": 6,
   "a": "<p>Residuals: −1, 0, 1. MAE = (1 + 0 + 1)/3 = <strong>0.667</strong>. MSE = (1 + 0 + 1)/3 = <strong>0.667</strong>. RMSE = √0.667 = <strong>0.816</strong>.</p><p>ȳ = 4; SSE = 2; SST = (2−4)² + (4−4)² + (6−4)² = 8. R² = 1 − 2/8 = <strong>0.75</strong>: the model explains 75% of the variance in the target compared with always predicting the mean.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q4(a)",
   "q": "Explain, with sklearn.model_selection code, (i) hold-out cross-validation and (ii) k-fold cross-validation.",
   "m": 6,
   "a": "<p><strong>(i) Hold-out</strong>: split the data once into a training set and a test (or validation) set, e.g. 80/20; train on one, evaluate on the other. Fast, but the estimate depends on that single random split.</p><pre><code>from sklearn.model_selection import train_test_split\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)\nmodel.fit(X_tr, y_tr); print(model.score(X_te, y_te))</code></pre><p><strong>(ii) K-fold</strong>: split the data into k equal folds; train k models, each validated on a different fold and trained on the other k−1; report the mean (and standard deviation) of the k scores. Every sample is validated once, so the estimate is more reliable.</p><pre><code>from sklearn.model_selection import KFold, cross_val_score\ncv = KFold(n_splits=5, shuffle=True, random_state=42)\nscores = cross_val_score(model, X, y, cv=cv)\nprint(scores.mean(), scores.std())</code></pre>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q5, Sept 2022 Q5",
   "q": "(a) Identify ONE learning parameter of a neural network and discuss how (i) grid search and (ii) random search optimise it. (b) Discuss (i) leave-one-out and (ii) k-fold cross-validation. (c) Using Skater, explain why model interpretation matters in the pipeline.",
   "m": 20,
   "a": "<p><strong>(a)</strong> Hyperparameter: the <strong>learning rate</strong> (also epochs, batch size, hidden neurons). <strong>(i) Grid search</strong>: define a discrete set, e.g. {0.0001, 0.001, 0.01, 0.1}, optionally crossed with other hyperparameters (neurons {32, 64}); train and cross-validate every combination; choose the one with the best mean validation score. It is exhaustive and reproducible, but the cost grows exponentially with the number of hyperparameters, and values between grid points are never tried. <strong>(ii) Random search</strong>: define a distribution, e.g. log-uniform 10⁻⁴ to 10⁻¹, and evaluate a fixed budget of randomly sampled values (e.g. 20). It explores more distinct values per hyperparameter for the same cost and is usually more efficient when only some hyperparameters matter, but it does not guarantee the optimum.</p><p><strong>(b)(i) LOOCV</strong>: for n samples, train n models, each on n−1 samples, and validate on the single sample left out; average the n errors. It is almost unbiased and uses nearly all the data, but it is very expensive for large n and the estimate has high variance. Best for small datasets. <strong>(ii) K-fold</strong>: partition into k folds (5 or 10); train k models, each validating on one fold; average the scores. A good balance between bias, variance and cost. Use stratified k-fold for imbalanced classes.</p><p><strong>(c)</strong> Skater is a model-agnostic interpretation library. Globally it gives <strong>feature importance</strong> and <strong>partial dependence plots</strong> (how predictions change with a feature); locally it explains <strong>individual predictions</strong> (LIME-style) and can fit interpretable surrogate trees. In the pipeline this (1) builds stakeholder trust, (2) detects data leakage or spurious features, (3) checks fairness and bias, (4) satisfies regulatory \"right to explanation\" requirements, and (5) feeds back into feature engineering and model selection in the next CRISP-DM iteration.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2023 Q4(a), April 2025 Q4(a), May 2024 Q4(a)",
   "q": "A churn model (scikit-learn / TensorFlow / PyTorch) must be deployed as a real-time REST API that is reproducible, scalable, isolated and easy to deploy. Discuss how Docker containers (and Kubernetes) solve this.",
   "m": 5,
   "a": "<ul><li><strong>Reproducibility</strong>: a Dockerfile pins the base OS image, Python version and library versions, and copies in the model file and API code (Flask or FastAPI). The same image runs identically in development, testing and production, removing the \"works on my machine\" problem.</li><li><strong>Isolation</strong>: each container has its own file system and dependencies, so the model cannot conflict with other services, and resource limits stop one service starving another.</li><li><strong>Scalability</strong>: stateless containers can be replicated. <strong>Kubernetes</strong> orchestrates them, auto-scales the number of replicas at peak hours, load-balances requests and restarts failed containers (self-healing).</li><li><strong>Ease of deployment</strong>: images are versioned in a registry and deployed automatically through CI/CD; rolling updates and rollbacks make releasing a new model version safe.</li></ul>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q5(d), Sept 2023 Q3(b)(ii)",
   "q": "Explain how hyperparameter tuning and cross-validation improve the performance and generalisation of a model. Include ONE tuning technique and ONE cross-validation method relevant to the scenario.",
   "m": 5,
   "a": "<p>Hyperparameters (e.g. the number of LSTM units, learning rate, dropout, number of trees) control model capacity and learning, so poor choices cause underfitting or overfitting. <strong>Grid search</strong> evaluates every combination from a predefined grid (e.g. units {32, 64, 128} × learning rate {0.001, 0.01}). For each combination, <strong>k-fold cross-validation</strong> (k = 5) trains on k−1 folds and validates on the remaining fold, k times; the mean validation score estimates how well that setting generalises. Pick the best-scoring setting, retrain on all the training data and test once on held-out data. Because every setting is judged on data it was not trained on, tuning optimises generalisation rather than training fit. For sequential student or sales data, use a <strong>time-series split</strong> (expanding window) instead of shuffled folds so the model never trains on the future.</p>"
  }
 ]
});
