/* Chapter 5 lesson: Comparing the algorithms */
ML.page("c5-compare", {
 "story": {
  "t": "No free lunch",
  "html": "<p>No single algorithm wins everywhere. Need to explain every decision to a regulator? A tree. Thousands of text features and little time? Naïve Bayes. A small, clean dataset with a clear margin? SVM. Messy tabular data and accuracy above all? A random forest. Images or sequences? Neural networks. Exam questions often describe a scenario and ask you to choose and justify an algorithm, so know each one's strengths and weaknesses.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Algorithm</th><th>Type</th><th>Key idea</th><th>Needs scaling?</th><th>Interpretable?</th><th>Main weakness</th></tr>\n<tr><td>Linear regression</td><td>Regression</td><td>Best-fit line, least squares</td><td>Helps</td><td>High</td><td>Only linear relationships</td></tr>\n<tr><td>Logistic regression</td><td>Classification</td><td>Sigmoid probability</td><td>Yes</td><td>High</td><td>Linear decision boundary</td></tr>\n<tr><td>Decision tree</td><td>Both</td><td>IF–THEN splits (Gini)</td><td>No</td><td>Very high</td><td>Overfits, unstable</td></tr>\n<tr><td>Random forest</td><td>Both</td><td>Many trees + vote/average</td><td>No</td><td>Medium</td><td>Slow, less interpretable</td></tr>\n<tr><td>SVM</td><td>Mostly classification</td><td>Maximum-margin hyperplane, kernels</td><td>Yes</td><td>Low–medium</td><td>Slow on big or noisy data</td></tr>\n<tr><td>Naïve Bayes</td><td>Classification</td><td>Bayes + independence</td><td>No</td><td>Medium</td><td>Independence assumption</td></tr>\n<tr><td>KNN</td><td>Both</td><td>Majority of k nearest</td><td><strong>Yes</strong></td><td>Medium</td><td>Slow prediction, curse of dimensionality</td></tr>\n<tr><td>ANN</td><td>Both</td><td>Layers of neurons, backprop</td><td>Yes</td><td>Low</td><td>Data-hungry, black box</td></tr>\n</table></div>"
  },
  {
   "t": "Which algorithm should I use?",
   "html": "<ul>\n<li>Need to <strong>explain decisions</strong> → decision tree or logistic regression.</li>\n<li>Tabular data, want strong accuracy with little tuning → <strong>random forest</strong>.</li>\n<li>Text / spam with many features → <strong>Naïve Bayes</strong> (fast baseline) or linear SVM.</li>\n<li>Small dataset, clear margin, high dimensions → <strong>SVM</strong>.</li>\n<li>Small dataset, simple similarity logic → <strong>KNN</strong> (scale first!).</li>\n<li>Images, audio, complex non-linear patterns, lots of data → <strong>neural networks</strong>.</li>\n</ul>"
  },
  {
   "t": "Practical scikit-learn workflow",
   "html": "<pre><code>from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.metrics import accuracy_score, confusion_matrix\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nscaler = StandardScaler().fit(X_train)                 # fit on TRAIN only\nmodel  = KNeighborsClassifier(n_neighbors=5).fit(scaler.transform(X_train), y_train)\ny_pred = model.predict(scaler.transform(X_test))\nprint(accuracy_score(y_test, y_pred)); print(confusion_matrix(y_test, y_pred))</code></pre>\n<p>Every sklearn model follows the same pattern: <code>fit(X, y)</code> → <code>predict(X_new)</code> → evaluate.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Pick the most defensible choice; the justification is where the marks are.",
   "cfg": {
    "title": "Which algorithm fits best?",
    "cats": [
     "Decision tree",
     "Random forest",
     "SVM",
     "Naïve Bayes",
     "KNN",
     "Neural network"
    ],
    "items": [
     [
      "Loan decisions must be explained as rules",
      0,
      "Interpretable IF–THEN paths."
     ],
     [
      "Spam filtering on thousands of word counts, real-time",
      3,
      "Fast and good with high-dimensional text."
     ],
     [
      "Messy tabular data, high accuracy, little tuning",
      1,
      "A robust ensemble that reduces variance."
     ],
     [
      "Small dataset with a clear margin between two classes",
      2,
      "Maximum-margin classifier."
     ],
     [
      "Recommend items similar to the ones a user liked, small data",
      4,
      "Similarity-based and lazy."
     ],
     [
      "Classify number plates from camera images",
      5,
      "A CNN learns the visual features."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "Dengue outbreak prediction from mixed weather, case and text data; health officials want accuracy and some explanation.",
   "ask": "Choose and justify.",
   "a": "A <strong>random forest</strong> (or gradient boosting): handles mixed features and non-linearity, resists overfitting, and gives feature importances for explanation."
  },
  {
   "q": "A 50-row dataset with 2 features.",
   "ask": "Neural network?",
   "a": "Unwise: far too little data, so it would overfit. Prefer logistic regression, KNN, SVM or a shallow tree."
  },
  {
   "q": "A model must update instantly as new labelled emails arrive.",
   "ask": "Which is easiest?",
   "a": "<strong>Naïve Bayes</strong> (update the counts incrementally) or KNN (just add points)."
  }
 ],
 "exam": [
  "Practical scikit-learn workflow: split → (scale) → fit → predict → evaluate → tune with GridSearchCV.",
  "For \"advantages and disadvantages\", give one of each, specific to the scenario.",
  "Algorithms that need scaling: KNN, SVM, neural networks. Those that do not: trees, forests, Naïve Bayes."
 ],
 "checks": [
  {
   "q": "Three models score cross-validated F1 of 0.81 (tree), 0.88 (forest) and 0.86 (SVM), and the forest takes 10× longer to predict. Which do you deploy for a real-time API with a strict latency limit?",
   "a": "If the forest meets the latency limit, choose it (best F1). If not, the <strong>SVM</strong> (0.86) is the better trade-off. Model choice weighs accuracy against business constraints."
  }
 ]
});
