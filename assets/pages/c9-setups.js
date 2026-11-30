/* Chapter 9 lesson: Good or problematic? Judging experimental setups */
ML.page("c9-setups", {
 "story": {
  "t": "The examiner's favourite trap",
  "html": "<p>\"A project team reports 99% accuracy and claims success.\" It sounds good, but with 50 positive and 5,000 negative examples, a model that <em>always says negative</em> scores 5000/5050 = 99.0% and detects nothing. Every past final has some version of this question. The skill being tested is spotting the hidden flaw: leakage, the wrong metric, the wrong data, or the wrong validation method.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Almost every past final opens with \"For each description, state with justification whether the experimental set-up is <strong>good or problematic</strong>\". The marks come from naming the principle and the consequence, not just the verdict.</p>\n<div class=\"callout key\"><span class=\"ttl\">Answer template (3 marks)</span><p><strong>Verdict</strong> (good / problematic) → <strong>principle</strong> it follows or breaks → <strong>consequence</strong> and the <strong>fix</strong>.</p></div>"
  },
  {
   "t": "Problematic set-ups",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Set-up</th><th>Why it is problematic</th><th>Fix</th></tr>\n<tr><td>Reports high training accuracy / low training error and claims the method is good</td><td>Training performance says nothing about generalisation; the model may have overfitted (memorised).</td><td>Report validation / test performance or cross-validation.</td></tr>\n<tr><td>Tested on a subset of the same records used for training</td><td>Test data is not unseen, so the score is optimistic (data leakage).</td><td>Hold out a separate test set before training.</td></tr>\n<tr><td>98–99% accuracy with 50 positives and 5,000 negatives</td><td>Predicting \"negative\" every time already scores 5000/5050 = 99.0%. Accuracy hides the rare class.</td><td>Report precision, recall, F1, PR-AUC; use resampling or class weights.</td></tr>\n<tr><td>Feature selection on the <em>full</em> data, then split, then report the <em>best</em> test error over many settings</td><td>Two leaks: the test set influenced feature selection, and choosing the best of many test runs tunes on the test set.</td><td>Split first; do selection and tuning inside the training folds; test once.</td></tr>\n<tr><td>Confusion matrix used to validate a <em>clustering</em> result</td><td>Clustering has no true labels; cluster IDs are arbitrary, so a confusion matrix is meaningless.</td><td>Silhouette / Calinski–Harabasz; homogeneity, completeness, V-measure if labels exist.</td></tr>\n<tr><td>Random train-test split on time-series data</td><td>Future data leaks into training; the model \"sees the future\".</td><td>Chronological split / time-series cross-validation.</td></tr>\n<tr><td>Data augmentation applied to the test set</td><td>The test set must reflect real data; augmented test images inflate or distort the score.</td><td>Augment the training data only.</td></tr>\n<tr><td>Highly imbalanced data with no resampling or class weighting</td><td>The model learns to favour the majority class; minority recall collapses.</td><td>SMOTE / undersampling / class weights + recall-based metrics.</td></tr>\n<tr><td>Very many features with no selection or dimensionality reduction</td><td>Curse of dimensionality: sparse data, overfitting, slow training.</td><td>Filter / wrapper / embedded selection, or PCA.</td></tr>\n<tr><td>Min-max scaler on a highly chaotic dataset with outliers</td><td>Min and max are set by the outliers, so normal values get squashed into a tiny range.</td><td>Robust scaler (median and IQR) or standardisation.</td></tr></table></div>"
  },
  {
   "t": "Good set-ups",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Set-up</th><th>Why it is good</th></tr>\n<tr><td>Split into train and test; tune parameters with cross-validation on the training data; build the model with those parameters; report error on test data once</td><td>Textbook practice: the test set stays untouched, so its error is an unbiased estimate.</td></tr>\n<tr><td>Fewer variables and parameters to avoid overfitting</td><td>Simpler models have lower variance (Occam's razor). Good, as long as it does not cause underfitting.</td></tr>\n<tr><td>Early stopping to avoid overfitting</td><td>Stops training when validation loss starts rising, before the network memorises noise.</td></tr>\n<tr><td>Data augmentation on image training data</td><td>Creates more varied training examples, which reduces <em>overfitting</em>. (If the claim is that it fixes <em>underfitting</em>, that is problematic: underfitting needs a more capable model.)</td></tr>\n<tr><td>Docker containers to package the model before deployment</td><td>Reproducible, isolated environment: \"works on my machine\" becomes \"works everywhere\".</td></tr></table></div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "These are the actual set-ups from the 2022–2025 finals. Justify each verdict out loud before checking.",
   "cfg": {
    "title": "Good or problematic?",
    "sub": "Decide, then read the justification.",
    "cats": [
     "Good",
     "Problematic"
    ],
    "items": [
     [
      "Reports a high training accuracy and claims the method is good",
      1,
      "Training accuracy does not measure generalisation; it may be overfitting."
     ],
     [
      "Used all 1,000 labelled records for training, then a small subset of them to test",
      1,
      "The test data is not unseen; the score is optimistic."
     ],
     [
      "Split train/test, tuned parameters with CV on the training data, reported test error once",
      0,
      "Textbook practice; the test set stayed independent."
     ],
     [
      "Feature selection on the full data, then split, then reported the best test error over several settings",
      1,
      "Leakage twice: selection saw the test data, and the best-of-many test result is tuning on the test set."
     ],
     [
      "Validated a clustering model using a confusion matrix",
      1,
      "Clustering has no true labels; use silhouette or CH."
     ],
     [
      "Used fewer variables and parameters to avoid overfitting",
      0,
      "A simpler model lowers variance (watch for underfitting)."
     ],
     [
      "Random train-test split on time-series data",
      1,
      "Future information leaks into training; split chronologically."
     ],
     [
      "Applied data augmentation to the test set",
      1,
      "The test set must represent real data; augment training data only."
     ],
     [
      "Early stopping to avoid overfitting",
      0,
      "Stops before the network memorises noise."
     ],
     [
      "Min-max scaler on a highly chaotic dataset with outliers",
      1,
      "Outliers set min and max and squash everything else; use a robust scaler."
     ],
     [
      "Docker containers to package the model before deployment",
      0,
      "Reproducible, isolated, portable environment."
     ],
     [
      "Data augmentation on image data to avoid UNDERfitting",
      1,
      "Augmentation fights overfitting; underfitting needs a more capable model or better features."
     ]
    ]
   }
  },
  {
   "vis": "cmatrix",
   "cap": "Check the \"99% accuracy\" trap: TP 0, FN 50, FP 0, TN 5000 gives 99.0% accuracy and 0% recall.",
   "cfg": {
    "tp": 0,
    "fn": 50,
    "fp": 0,
    "tn": 5000
   }
  }
 ],
 "scenarios": [
  {
   "q": "A team trains on a highly imbalanced fraud dataset (1% fraud) with no resampling or class weights.",
   "ask": "Good or problematic?",
   "a": "<strong>Problematic</strong>: the model is pushed towards always predicting \"not fraud\", so minority recall collapses while accuracy looks high. Use SMOTE or undersampling, or class weights, and evaluate with recall, F1 or PR-AUC."
  },
  {
   "q": "A team uses 2,000 features for 500 samples without selection or reduction.",
   "ask": "Good or problematic?",
   "a": "<strong>Problematic</strong>: the curse of dimensionality makes the data sparse, so the model overfits and trains slowly. Apply filter or wrapper selection, or PCA."
  },
  {
   "q": "MLX reports 99% accuracy with 50 positives and 5,000 negatives.",
   "ask": "Propose ONE better metric.",
   "a": "<strong>Recall</strong> (or F1) for the positive class: TP/(TP+FN) shows how many of the 50 rare positives were found. A trivial all-negative model scores 0% recall."
  }
 ],
 "exam": [
  "Structure each answer as verdict + principle + consequence/fix. Each part is worth about one mark.",
  "Know the baseline: with 50 positives and 5,000 negatives, an all-negative model scores 5000/5050 = 99.0%.",
  "The usual culprits are: training-only evaluation, test leakage, the wrong metric for imbalance, a confusion matrix for clustering, shuffling time series, augmenting the test set."
 ],
 "checks": [
  {
   "q": "A disease affects 2% of 10,000 patients. A model predicts \"healthy\" for everyone. Give its accuracy and recall.",
   "a": "Positives = 200, negatives = 9,800. TN = 9,800, FN = 200, TP = 0. Accuracy = 9,800/10,000 = <strong>98%</strong>; recall = 0/200 = <strong>0%</strong>. The set-up is problematic if accuracy is the only metric reported."
  }
 ]
});
