/* Chapter 9 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c9-mcq", {
 "items": [
  {
   "q": "A model that outputs \"AI, Healthcare, Technology\" for a single article is solving:",
   "o": [
    "Binary classification",
    "Multi-class classification",
    "Multi-label classification",
    "Clustering"
   ],
   "a": 2,
   "e": "Several labels can be true at once: multi-label."
  },
  {
   "q": "Which stage of learning defines the hypothesis space?",
   "o": [
    "Representation",
    "Evaluation",
    "Optimisation",
    "Deployment"
   ],
   "a": 0,
   "e": "Choosing the model family fixes the set of candidate functions."
  },
  {
   "q": "Gradient descent belongs to which stage?",
   "o": [
    "Representation",
    "Evaluation",
    "Optimisation",
    "Data preparation"
   ],
   "a": 2,
   "e": "It searches for parameters that minimise the loss."
  },
  {
   "q": "MSE of errors −10, 10, −15 is:",
   "o": [
    "11.67",
    "141.67",
    "35",
    "425"
   ],
   "a": 1,
   "e": "(100 + 100 + 225)/3 = 141.67."
  },
  {
   "q": "Which correctly avoids data leakage?",
   "o": [
    "Scale all data, then split",
    "Split, fit the scaler on train, transform test",
    "Select features on all data, then split",
    "Tune on the test set"
   ],
   "a": 1,
   "e": "Preprocessing must be fitted on training data only."
  },
  {
   "q": "Train accuracy 98%, validation 65% suggests:",
   "o": [
    "Underfitting",
    "Overfitting",
    "Good generalisation",
    "Data is balanced"
   ],
   "a": 1,
   "e": "A large gap between train and validation indicates high variance."
  },
  {
   "q": "Leave-one-out cross-validation is k-fold with:",
   "o": [
    "k = 2",
    "k = 10",
    "k = n",
    "k = 1"
   ],
   "a": 2,
   "e": "Each fold holds a single sample."
  },
  {
   "q": "As model complexity increases, typically:",
   "o": [
    "Bias ↑, variance ↓",
    "Bias ↓, variance ↑",
    "Both ↓",
    "Both ↑"
   ],
   "a": 1,
   "e": "More flexible models fit better (lower bias) but are more sample-sensitive (higher variance)."
  },
  {
   "q": "High bias, low variance corresponds to:",
   "o": [
    "Overfitting",
    "Underfitting",
    "The ideal model",
    "Random guessing"
   ],
   "a": 1,
   "e": "Consistent but systematically wrong."
  },
  {
   "q": "Which does NOT reduce overfitting in a large neural network?",
   "o": [
    "Dropout",
    "Early stopping",
    "More training data",
    "Adding more hidden layers"
   ],
   "a": 3,
   "e": "More layers increase capacity and variance."
  },
  {
   "q": "TP = 30, FN = 10, FP = 5, TN = 55. Precision =",
   "o": [
    "75%",
    "85%",
    "85.71%",
    "91.67%"
   ],
   "a": 2,
   "e": "30/35 = 85.71%."
  },
  {
   "q": "Same matrix: recall =",
   "o": [
    "75%",
    "80%",
    "85%",
    "85.71%"
   ],
   "a": 0,
   "e": "30/40 = 75%."
  },
  {
   "q": "Same matrix: F1 =",
   "o": [
    "77.5%",
    "80%",
    "82.5%",
    "85%"
   ],
   "a": 1,
   "e": "2(30)/(60 + 5 + 10) = 60/75 = 80%."
  },
  {
   "q": "Specificity is:",
   "o": [
    "TP/(TP+FN)",
    "TN/(TN+FP)",
    "TN/(TN+FN)",
    "TP/(TP+FP)"
   ],
   "a": 1,
   "e": "Recall for the negative class."
  },
  {
   "q": "Missing a cancer case is far worse than a false alarm. Prioritise:",
   "o": [
    "Precision",
    "Recall",
    "Specificity",
    "Accuracy"
   ],
   "a": 1,
   "e": "Recall minimises false negatives."
  },
  {
   "q": "Blocking a legitimate card payment is very costly. Prioritise:",
   "o": [
    "Precision",
    "Recall",
    "NPV",
    "MAPE"
   ],
   "a": 0,
   "e": "Precision minimises false positives."
  },
  {
   "q": "990 legitimate and 10 fraud transactions; the model predicts all legitimate. Accuracy and fraud recall?",
   "o": [
    "99%, 99%",
    "99%, 0%",
    "1%, 100%",
    "50%, 50%"
   ],
   "a": 1,
   "e": "The accuracy paradox on imbalanced data."
  },
  {
   "q": "An ROC curve plots:",
   "o": [
    "Precision vs recall",
    "TPR vs FPR",
    "Accuracy vs threshold",
    "Loss vs epochs"
   ],
   "a": 1,
   "e": "TPR on the y-axis, FPR on the x-axis."
  },
  {
   "q": "An AUC of 0.5 indicates:",
   "o": [
    "A perfect classifier",
    "Chance-level ranking",
    "An inverted classifier",
    "Perfect recall"
   ],
   "a": 1,
   "e": "The diagonal of a random classifier."
  },
  {
   "q": "For very rare positives, which curve is more informative?",
   "o": [
    "ROC",
    "Precision–recall",
    "Learning curve",
    "Elbow curve"
   ],
   "a": 1,
   "e": "PR curves reveal low precision that a small FPR hides."
  },
  {
   "q": "Building ROC points: 3 positives and 2 negatives. Each negative moves the point:",
   "o": [
    "Up 1/3",
    "Right 1/2",
    "Up 1/2",
    "Right 1/3"
   ],
   "a": 1,
   "e": "FPR increases by 1/N = 1/2."
  },
  {
   "q": "Homogeneity = 1 means:",
   "o": [
    "Each class is in one cluster",
    "Each cluster contains only one class",
    "K is optimal",
    "The silhouette is 1"
   ],
   "a": 1,
   "e": "Completeness is the reverse condition."
  },
  {
   "q": "V-measure is:",
   "o": [
    "(H + C)/2",
    "2HC/(H + C)",
    "H × C",
    "max(H, C)"
   ],
   "a": 1,
   "e": "The harmonic mean of homogeneity and completeness."
  },
  {
   "q": "Silhouette with a = 6, b = 3 is:",
   "o": [
    "+0.5",
    "−0.5",
    "0.333",
    "−1"
   ],
   "a": 1,
   "e": "(3 − 6)/6 = −0.5: the sample is probably in the wrong cluster."
  },
  {
   "q": "Which clustering metric needs NO true labels?",
   "o": [
    "Homogeneity",
    "V-measure",
    "Silhouette",
    "Completeness"
   ],
   "a": 2,
   "e": "Silhouette is an internal measure."
  },
  {
   "q": "A higher Calinski–Harabasz index means:",
   "o": [
    "Worse clusters",
    "More compact, better-separated clusters",
    "More clusters",
    "More noise"
   ],
   "a": 1,
   "e": "Between-cluster dispersion over within-cluster dispersion."
  },
  {
   "q": "Which metric is undefined when an actual value is 0?",
   "o": [
    "MAE",
    "RMSE",
    "MAPE",
    "R²"
   ],
   "a": 2,
   "e": "MAPE divides by y."
  },
  {
   "q": "R² < 0 on test data means:",
   "o": [
    "A perfect fit",
    "Worse than predicting the mean",
    "A calculation error",
    "Underfitting is impossible"
   ],
   "a": 1,
   "e": "SSE > SST."
  },
  {
   "q": "Actual 2, 4, 6; predicted 3, 4, 5. R² =",
   "o": [
    "0.25",
    "0.5",
    "0.75",
    "1"
   ],
   "a": 2,
   "e": "1 − 2/8."
  },
  {
   "q": "Which metric punishes large errors most?",
   "o": [
    "MAE",
    "MSE",
    "MAPE",
    "Median absolute error"
   ],
   "a": 1,
   "e": "Squaring magnifies big residuals."
  },
  {
   "q": "Grid search with 3 learning rates × 4 neuron counts and 5-fold CV needs how many fits (excluding the refit)?",
   "o": [
    "12",
    "20",
    "60",
    "35"
   ],
   "a": 2,
   "e": "12 combinations × 5 folds."
  },
  {
   "q": "The main advantage of random search over grid search is:",
   "o": [
    "It guarantees the optimum",
    "It explores more distinct values for the same budget",
    "It needs no cross-validation",
    "It is deterministic"
   ],
   "a": 1,
   "e": "Useful when only a few hyperparameters matter."
  },
  {
   "q": "Which is a hyperparameter, not a learned parameter?",
   "o": [
    "Regression coefficient",
    "Neural network weight",
    "Learning rate",
    "Tree split threshold learned in training"
   ],
   "a": 2,
   "e": "It is set before training."
  },
  {
   "q": "Docker mainly solves:",
   "o": [
    "Overfitting",
    "Environment inconsistency between dev and production",
    "Class imbalance",
    "Feature selection"
   ],
   "a": 1,
   "e": "Reproducible, isolated containers."
  },
  {
   "q": "Kubernetes adds which capability on top of Docker?",
   "o": [
    "Feature scaling",
    "Orchestration: auto-scaling, load balancing, self-healing",
    "Model interpretation",
    "Data labelling"
   ],
   "a": 1,
   "e": "It manages many containers across servers."
  },
  {
   "q": "Skater is used for:",
   "o": [
    "Data augmentation",
    "Model-agnostic interpretation",
    "Hyperparameter search",
    "Container deployment"
   ],
   "a": 1,
   "e": "Feature importance, PDPs and local explanations."
  },
  {
   "q": "Using a confusion matrix to validate K-means clusters is problematic because:",
   "o": [
    "K-means is too slow",
    "Cluster IDs are arbitrary and there are no true labels",
    "Confusion matrices need regression",
    "It is always 100%"
   ],
   "a": 1,
   "e": "Use internal measures instead."
  },
  {
   "q": "For time-series forecasting, the correct validation split is:",
   "o": [
    "Random shuffle",
    "Chronological (train past, test future)",
    "Leave-one-out with shuffling",
    "Stratified by month"
   ],
   "a": 1,
   "e": "Prevents future leakage."
  }
 ]
});
