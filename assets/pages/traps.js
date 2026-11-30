/* Common confusions: t, a [name, text], b [name, text], r (rule), ch */
ML.page("traps", {
 "items": [
  {
   "t": "Overfitting vs underfitting",
   "a": [
    "Overfitting",
    "Great on training, poor on test. Too complex. Fix: simplify/regularise, more data, less noise."
   ],
   "b": [
    "Underfitting",
    "Poor on training and test. Too simple. Fix: a more powerful model, better features, less regularisation."
   ],
   "r": "More data cures overfitting, not underfitting.",
   "ch": 1
  },
  {
   "t": "Batch vs online learning",
   "a": [
    "Batch (offline)",
    "Trains on all data at once, then only applies what it learned."
   ],
   "b": [
    "Online",
    "Learns incrementally from instances or mini-batches, on the fly. Out-of-core learning for huge data."
   ],
   "r": "\"Offline\" means batch. It doesn't mean \"without internet\".",
   "ch": 1
  },
  {
   "t": "Instance-based vs model-based",
   "a": [
    "Instance-based",
    "\"Which examples look like this?\" Memorise + similarity (KNN)."
   ],
   "b": [
    "Model-based",
    "\"What relationship can I learn?\" Build a model (linear regression)."
   ],
   "r": "KNN is the textbook instance-based learner.",
   "ch": 1
  },
  {
   "t": "KDD vs CRISP-DM vs SEMMA",
   "a": [
    "CRISP-DM",
    "Starts with Business Understanding, ends with Deployment."
   ],
   "b": [
    "SEMMA / KDD",
    "SEMMA starts with Sample (SAS tool). KDD starts with Selection, ends with Interpretation."
   ],
   "r": "Only CRISP-DM has explicit business and deployment phases.",
   "ch": 1
  },
  {
   "t": "dropna vs fillna",
   "a": [
    "dropna()",
    "Removes the whole row/column with missing values."
   ],
   "b": [
    "fillna()",
    "Replaces the missing value (mean/median/constant)."
   ],
   "r": "Use the median, not the mean, when outliers exist.",
   "ch": 2
  },
  {
   "t": "map vs apply vs applymap",
   "a": [
    "map / applymap",
    "Element-wise: map on a Series, applymap on a DataFrame."
   ],
   "b": [
    "apply",
    "Works on whole rows/columns along an axis."
   ],
   "r": "map = Series only.",
   "ch": 2
  },
  {
   "t": "Label encoding vs one-hot",
   "a": [
    "Label",
    "One integer column. Implies a false order for nominal data."
   ],
   "b": [
    "One-hot",
    "m binary columns. No order. Best for nominal data."
   ],
   "r": "Ordinal data can use ordered integers. Nominal data needs one-hot.",
   "ch": 2
  },
  {
   "t": "Stemming vs lemmatisation",
   "a": [
    "Stemming",
    "Heuristic chopping to a root (may not be a real word)."
   ],
   "b": [
    "Lemmatisation",
    "Uses grammar and vocabulary rules to get the dictionary form."
   ],
   "r": "Lemmatisation is more accurate but slower.",
   "ch": 2
  },
  {
   "t": "Dummy vs effect coding",
   "a": [
    "Dummy",
    "m−1 columns. Reference category = all 0s."
   ],
   "b": [
    "Effect",
    "m−1 columns. Reference category = all −1s."
   ],
   "r": "One-hot = m columns. Hashing = fixed k.",
   "ch": 3
  },
  {
   "t": "Nominal vs ordinal",
   "a": [
    "Nominal",
    "No order: genre, country, season."
   ],
   "b": [
    "Ordinal",
    "Order matters: size, education level, Generation."
   ],
   "r": "There is no generic function for ordinal mapping; you write a custom dict.",
   "ch": 3
  },
  {
   "t": "Fixed-width vs quantile binning",
   "a": [
    "Fixed-width",
    "Equal-width ranges (decades). Can give empty bins on skewed data."
   ],
   "b": [
    "Quantile",
    "Equal-count bins from the distribution (pd.qcut)."
   ],
   "r": "Skewed data calls for quantile binning.",
   "ch": 3
  },
  {
   "t": "BoW vs TF-IDF vs embeddings",
   "a": [
    "BoW / TF-IDF",
    "Sparse counts. TF-IDF down-weights common words. No semantics."
   ],
   "b": [
    "Embeddings (word2vec)",
    "Dense vectors learned from context. Similar words are close."
   ],
   "r": "An IDF of 0 means the word appears in every document.",
   "ch": 3
  },
  {
   "t": "Feature selection vs extraction",
   "a": [
    "Selection",
    "Keeps a subset of the original features, unchanged."
   ],
   "b": [
    "Extraction",
    "Builds new combined features (PCA, ICA, t-SNE)."
   ],
   "r": "PCA is extraction, not selection.",
   "ch": 4
  },
  {
   "t": "Filter vs wrapper vs embedded",
   "a": [
    "Filter",
    "Statistics only (variance, chi², correlation). Fast and model-free."
   ],
   "b": [
    "Wrapper / embedded",
    "Wrapper trains many models (RFE). Embedded gets importance from training (random forest)."
   ],
   "r": "RFE = wrapper. Random forest importance = embedded.",
   "ch": 4
  },
  {
   "t": "Min–max vs standard vs robust",
   "a": [
    "Min–max / standard",
    "[0,1] or mean 0, std 1. Both are pulled by outliers."
   ],
   "b": [
    "Robust",
    "Median/IQR, so outliers don't distort the scale of the other values."
   ],
   "r": "Trees don't need scaling. KNN and SVM do.",
   "ch": 4
  },
  {
   "t": "Linear vs logistic regression",
   "a": [
    "Linear",
    "Predicts a continuous value. A straight line."
   ],
   "b": [
    "Logistic",
    "Predicts a class probability via the sigmoid. It is a classifier."
   ],
   "r": "Despite its name, logistic regression is classification.",
   "ch": 5
  },
  {
   "t": "Multiple vs polynomial regression",
   "a": [
    "Multiple",
    "Several different input variables (volume, weight)."
   ],
   "b": [
    "Polynomial",
    "One variable raised to several powers (x, x², x³)."
   ],
   "r": "Both are solved with linear least squares.",
   "ch": 5
  },
  {
   "t": "Gini score vs Gini impurity",
   "a": [
    "Σp² (lecture \"Gini\")",
    "Higher is purer, so choose the HIGHEST."
   ],
   "b": [
    "1 − Σp² (impurity)",
    "Lower is purer, so choose the LOWEST."
   ],
   "r": "State which one you use. The piano example picks Gender either way.",
   "ch": 5
  },
  {
   "t": "SVM C parameter",
   "a": [
    "Large C",
    "Narrow margin, few training errors, overfitting risk."
   ],
   "b": [
    "Small C",
    "Wide margin, tolerates errors, smoother boundary."
   ],
   "r": "SVM classifies correctly FIRST, then maximises the margin.",
   "ch": 5
  },
  {
   "t": "Bagging (random forest) vs a single tree",
   "a": [
    "Single tree",
    "Interpretable but high variance, so it overfits."
   ],
   "b": [
    "Random forest",
    "Bootstrap + random features, then vote/average. Lower variance."
   ],
   "r": "Classification votes. Regression averages.",
   "ch": 5
  },
  {
   "t": "KNN: lazy & non-parametric",
   "a": [
    "Lazy",
    "No training work, so prediction is slow and costly."
   ],
   "b": [
    "Non-parametric",
    "No assumption about the data distribution."
   ],
   "r": "\"Lazy\" refers to WHEN computation happens, not to quality.",
   "ch": 5
  },
  {
   "t": "K-means vs KNN",
   "a": [
    "K-means",
    "Unsupervised clustering. k = number of clusters."
   ],
   "b": [
    "KNN",
    "Supervised classification. k = number of neighbours."
   ],
   "r": "Same letter k, completely different algorithms.",
   "ch": 6
  },
  {
   "t": "Agglomerative vs divisive",
   "a": [
    "Agglomerative",
    "Bottom-up: each point alone, then merge the closest."
   ],
   "b": [
    "Divisive",
    "Top-down: one cluster, then split."
   ],
   "r": "Agglomerative = \"additive\".",
   "ch": 6
  },
  {
   "t": "Confidence vs lift",
   "a": [
    "Confidence",
    "P(B | A). Can be high just because B is popular."
   ],
   "b": [
    "Lift",
    "Confidence ÷ supp(B). Corrects for B's popularity."
   ],
   "r": "Lift = 1 means no association.",
   "ch": 6
  },
  {
   "t": "PCA vs ICA",
   "a": [
    "PCA",
    "Uncorrelated components, ordered by variance."
   ],
   "b": [
    "ICA",
    "Statistically independent components (separating signals)."
   ],
   "r": "Independent is stronger than uncorrelated.",
   "ch": 6
  },
  {
   "t": "t-SNE vs UMAP",
   "a": [
    "t-SNE",
    "Great for visualisation. Slow, loses large-scale structure."
   ],
   "b": [
    "UMAP",
    "Faster, keeps more global structure, scales to large data."
   ],
   "r": "Both are non-linear.",
   "ch": 6
  },
  {
   "t": "Exploration vs exploitation",
   "a": [
    "Exploration",
    "Try random/new actions to discover."
   ],
   "b": [
    "Exploitation",
    "Take the best known action (argmax Q)."
   ],
   "r": "ε-greedy: ε = probability of exploring.",
   "ch": 7
  },
  {
   "t": "α vs γ in Q-learning",
   "a": [
    "α: learning rate",
    "How much each update overrides the old Q."
   ],
   "b": [
    "γ: discount factor",
    "How much future rewards matter. γ = 0 is greedy."
   ],
   "r": "Don't swap them in the update formula.",
   "ch": 7
  },
  {
   "t": "Q-table vs reward table P",
   "a": [
    "Reward table P",
    "Immediate rewards from the environment, fixed."
   ],
   "b": [
    "Q-table",
    "Learned long-term values, updated by training."
   ],
   "r": "Same shape (500×6 in Taxi), different purpose.",
   "ch": 7
  },
  {
   "t": "RNN vs LSTM",
   "a": [
    "RNN",
    "One hidden state. Vanishing gradients on long sequences."
   ],
   "b": [
    "LSTM",
    "Cell state + gates (forget/input/output). Mitigates vanishing gradients."
   ],
   "r": "LSTMs mitigate the problem. They don't eliminate it.",
   "ch": 8
  },
  {
   "t": "LSTM cell state vs hidden state",
   "a": [
    "Cell state c",
    "Long-term memory, changed by the forget and input gates."
   ],
   "b": [
    "Hidden state h",
    "Exposed working output = o ⊙ tanh(c)."
   ],
   "r": "The output gate does NOT modify c.",
   "ch": 8
  },
  {
   "t": "VALID vs SAME padding",
   "a": [
    "VALID",
    "No padding, so the output shrinks (5×5 → 3×3)."
   ],
   "b": [
    "SAME",
    "Zero border keeps the size (5×5 padded to 7×7 → 5×5)."
   ],
   "r": "Use ⌊(W − F + 2P)/S⌋ + 1.",
   "ch": 8
  },
  {
   "t": "Max vs average pooling",
   "a": [
    "Max",
    "Keeps the strongest activation and suppresses noise."
   ],
   "b": [
    "Average",
    "Keeps the mean response."
   ],
   "r": "Pooling has NO learnable weights.",
   "ch": 8
  },
  {
   "t": "Sigmoid vs softmax",
   "a": [
    "Sigmoid",
    "One probability (binary). Also LSTM gates."
   ],
   "b": [
    "Softmax",
    "A probability distribution over many classes, summing to 1."
   ],
   "r": "MNIST and CIFAR-10 use a 10-unit softmax output.",
   "ch": 8
  },
  {
   "ch": 9,
   "t": "Precision vs recall",
   "a": [
    "Precision",
    "Of everything flagged positive, how much really is (TP/(TP+FP))."
   ],
   "b": [
    "Recall",
    "Of all real positives, how many were found (TP/(TP+FN))."
   ],
   "r": "False alarms costly → precision. Misses costly → recall."
  },
  {
   "ch": 9,
   "t": "Validation set vs test set",
   "a": [
    "Validation",
    "Used repeatedly to tune hyperparameters and choose models."
   ],
   "b": [
    "Test",
    "Used once at the end for an unbiased estimate."
   ],
   "r": "Never tune on the test set."
  },
  {
   "ch": 9,
   "t": "Homogeneity vs completeness",
   "a": [
    "Homogeneity",
    "Each cluster contains only one class."
   ],
   "b": [
    "Completeness",
    "Each class sits within one cluster."
   ],
   "r": "One point per cluster is perfectly homogeneous; one giant cluster is perfectly complete. V needs both."
  },
  {
   "ch": 9,
   "t": "Accuracy vs RMSE",
   "a": [
    "Accuracy",
    "Classification: fraction of exactly correct labels."
   ],
   "b": [
    "RMSE",
    "Regression: typical numeric error in the target's units."
   ],
   "r": "Match the metric to the output type."
  },
  {
   "ch": 9,
   "t": "Parameter vs hyperparameter",
   "a": [
    "Parameter",
    "Learned from data (weights, coefficients)."
   ],
   "b": [
    "Hyperparameter",
    "Set before training (learning rate, k, depth)."
   ],
   "r": "Grid and random search tune hyperparameters."
  },
  {
   "ch": 9,
   "t": "Grid search vs random search",
   "a": [
    "Grid",
    "Every combination of listed values; exhaustive, expensive."
   ],
   "b": [
    "Random",
    "A fixed budget of sampled combinations; more distinct values tried."
   ],
   "r": "Many hyperparameters and limited compute → random."
  },
  {
   "ch": 9,
   "t": "High bias vs high variance",
   "a": [
    "High bias",
    "Underfit: train and val both poor, small gap."
   ],
   "b": [
    "High variance",
    "Overfit: train great, val poor, big gap."
   ],
   "r": "Read the gap between the curves."
  },
  {
   "ch": 9,
   "t": "Docker vs Kubernetes",
   "a": [
    "Docker",
    "Packages the model and dependencies into a reproducible, isolated container."
   ],
   "b": [
    "Kubernetes",
    "Orchestrates many containers: scaling, load balancing, self-healing."
   ],
   "r": "Docker = package; Kubernetes = run at scale."
  }
 ]
});
