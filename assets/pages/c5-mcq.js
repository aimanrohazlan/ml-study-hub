/* Chapter 5 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c5-mcq", {
 "items": [
  {
   "q": "Supervised learning is so called because:",
   "o": [
    "A human watches the training",
    "The desired output labels are known during training",
    "It needs a GPU",
    "It uses rewards"
   ],
   "a": 1,
   "e": "The model learns from samples paired with known responses."
  },
  {
   "q": "Predicting whether a tumour is malignant or benign is:",
   "o": [
    "Regression",
    "Classification",
    "Clustering",
    "Reinforcement learning"
   ],
   "a": 1,
   "e": "Discrete classes."
  },
  {
   "q": "In Y = mX + c, m represents:",
   "o": [
    "The intercept",
    "The slope",
    "The residual",
    "The error"
   ],
   "a": 1,
   "e": "c is the intercept."
  },
  {
   "q": "Ordinary least squares chooses the line that minimises:",
   "o": [
    "The sum of residuals",
    "The sum of squared residuals",
    "The largest residual",
    "The number of points"
   ],
   "a": 1,
   "e": "Squaring makes errors positive and penalises big errors."
  },
  {
   "q": "Model ŷ = 5x + 40. A student studies 6 hours and scores 74. The residual is:",
   "o": [
    "−4",
    "+4",
    "70",
    "34"
   ],
   "a": 1,
   "e": "ŷ = 70, and the residual = actual − predicted = 74 − 70 = 4."
  },
  {
   "q": "Predicting CO₂ from both engine volume and car weight is:",
   "o": [
    "Polynomial regression",
    "Multiple regression",
    "Logistic regression",
    "Simple linear regression"
   ],
   "a": 1,
   "e": "More than one independent variable."
  },
  {
   "q": "A very high-degree polynomial regression fitted to noisy data typically:",
   "o": [
    "Underfits",
    "Overfits",
    "Becomes logistic",
    "Has zero variance"
   ],
   "a": 1,
   "e": "It follows the noise and generalises poorly."
  },
  {
   "q": "Logistic regression is used for:",
   "o": [
    "Predicting continuous values",
    "Binary classification by estimating probability",
    "Clustering",
    "Dimensionality reduction"
   ],
   "a": 1,
   "e": "Despite its name, it is a classifier."
  },
  {
   "q": "The sigmoid function σ(0) equals:",
   "o": [
    "0",
    "0.5",
    "1",
    "e"
   ],
   "a": 1,
   "e": "1/(1+e⁰) = 1/2."
  },
  {
   "q": "In a decision tree, class labels are found at:",
   "o": [
    "The root node",
    "Branch nodes",
    "Leaf nodes",
    "Edges"
   ],
   "a": 2,
   "e": "Leaves assign classes by majority vote."
  },
  {
   "q": "Using Gini IMPURITY (1 − Σp²), the best split is the one with:",
   "o": [
    "The highest impurity",
    "The lowest weighted impurity",
    "The most branches",
    "The most samples"
   ],
   "a": 1,
   "e": "Lower impurity means more homogeneous sub-nodes."
  },
  {
   "q": "A node with 50% Yes and 50% No has Gini impurity:",
   "o": [
    "0",
    "0.25",
    "0.5",
    "1"
   ],
   "a": 2,
   "e": "1 − (0.25 + 0.25) = 0.5, the maximum for two classes."
  },
  {
   "q": "An advantage of decision trees mentioned in the lecture is:",
   "o": [
    "They never overfit",
    "No need to create dummy variables",
    "They require feature scaling",
    "They are always the most accurate"
   ],
   "a": 1,
   "e": "Trees can split directly on categories."
  },
  {
   "q": "A random forest classifier makes its final prediction by:",
   "o": [
    "Averaging the tree depths",
    "A majority vote of the trees",
    "Choosing the first tree",
    "Multiplying probabilities"
   ],
   "a": 1,
   "e": "Regression uses the average of the trees' predictions."
  },
  {
   "q": "Which is NOT a source of randomness in random forest?",
   "o": [
    "Bootstrap samples of rows",
    "Random subset of features at each split",
    "Random class labels",
    "Both A and B are sources"
   ],
   "a": 2,
   "e": "Labels are never randomised."
  },
  {
   "q": "In SVM, the support vectors are:",
   "o": [
    "All training points",
    "The points nearest to the hyperplane that define the margin",
    "Outliers removed from data",
    "The kernel parameters"
   ],
   "a": 1,
   "e": "Only these points determine the boundary."
  },
  {
   "q": "If hyperplane B has a larger margin but misclassifies a point, while A classifies all correctly, SVM chooses:",
   "o": [
    "B",
    "A",
    "Neither",
    "Both"
   ],
   "a": 1,
   "e": "SVM prioritises correct classification before maximising the margin."
  },
  {
   "q": "A large value of the SVM parameter C leads to:",
   "o": [
    "A wider margin, more tolerance of errors",
    "A narrower margin, fewer training errors, overfitting risk",
    "No margin",
    "A linear kernel only"
   ],
   "a": 1,
   "e": "A large C penalises misclassification heavily."
  },
  {
   "q": "The most commonly used SVM kernel is:",
   "o": [
    "Linear",
    "Polynomial",
    "RBF (radial basis function)",
    "Sigmoid"
   ],
   "a": 2,
   "e": "Chosen for its localised, finite response."
  },
  {
   "q": "An SVM disadvantage is:",
   "o": [
    "It fails in high dimensions",
    "It is slow on large datasets and poor with noisy, overlapping classes",
    "It uses all training points in its decision",
    "It cannot classify"
   ],
   "a": 1,
   "e": "It is effective in high dimensions and memory efficient."
  },
  {
   "q": "Naïve Bayes is \"naïve\" because it assumes:",
   "o": [
    "All classes are equally likely",
    "Features are independent given the class",
    "Data is normally distributed",
    "There are only two classes"
   ],
   "a": 1,
   "e": "Class-conditional independence."
  },
  {
   "q": "In Bayes' theorem, P(c) is the:",
   "o": [
    "Posterior",
    "Likelihood",
    "Prior",
    "Evidence"
   ],
   "a": 2,
   "e": "P(c|x) is the posterior, P(x|c) the likelihood, and P(x) the evidence."
  },
  {
   "q": "The zero-frequency problem in Naïve Bayes is solved by:",
   "o": [
    "Removing the feature",
    "Laplace (add-one) smoothing",
    "Feature scaling",
    "Using more classes"
   ],
   "a": 1,
   "e": "Adding one to every count avoids zero probabilities."
  },
  {
   "q": "KNN is called a lazy learner because:",
   "o": [
    "It is slow to train",
    "It builds no model during training and does the work at prediction time",
    "It uses few features",
    "It ignores distance"
   ],
   "a": 1,
   "e": "Training is fast, and testing is slow and costly."
  },
  {
   "q": "For a 2-class KNN problem, k is usually chosen to be:",
   "o": [
    "Even",
    "Odd, to avoid ties",
    "Always 1",
    "Equal to the number of features"
   ],
   "a": 1,
   "e": "An odd k prevents tied votes."
  },
  {
   "q": "Euclidean distance between (1, 2) and (4, 6) is:",
   "o": [
    "3",
    "4",
    "5",
    "7"
   ],
   "a": 2,
   "e": "√(3² + 4²) = 5."
  },
  {
   "q": "KNN neighbours vote: Yes, Yes, No (k = 3). Prediction:",
   "o": [
    "No",
    "Yes",
    "Tie",
    "Cannot tell"
   ],
   "a": 1,
   "e": "Majority vote 2–1."
  },
  {
   "q": "A neural network with multiple hidden layers is called:",
   "o": [
    "A perceptron",
    "A deep neural network",
    "A random forest",
    "A support vector machine"
   ],
   "a": 1,
   "e": "Training DNNs is called deep learning."
  },
  {
   "q": "In the perceptron learning rule, if a training instance is classified correctly:",
   "o": [
    "The weights are reset",
    "The weights do not change",
    "The learning rate doubles",
    "The bias is removed"
   ],
   "a": 1,
   "e": "Weights are adjusted only when the prediction is wrong."
  },
  {
   "q": "Each full cycle of forward and backward phases over the training data in backpropagation is called:",
   "o": [
    "A batch",
    "An epoch",
    "A kernel",
    "A layer"
   ],
   "a": 1,
   "e": "Training repeats epochs until a stopping criterion is met."
  },
  {
   "q": "Why can a single perceptron not learn XOR?",
   "o": [
    "XOR has too many inputs",
    "XOR is not linearly separable",
    "XOR needs regression",
    "Perceptrons cannot use binary inputs"
   ],
   "a": 1,
   "e": "One linear boundary cannot separate XOR's classes. A hidden layer is needed."
  },
  {
   "q": "Without non-linear activation functions, a deep network:",
   "o": [
    "Becomes more powerful",
    "Collapses into a single linear transformation",
    "Cannot be trained",
    "Becomes a decision tree"
   ],
   "a": 1,
   "e": "A composition of linear functions is linear."
  },
  {
   "q": "\"Overtraining\" in neural networks means:",
   "o": [
    "Test accuracy keeps rising forever",
    "Test/held-out accuracy rises, then falls, a kind of overfitting",
    "The network has too few weights",
    "Training data is too small"
   ],
   "a": 1,
   "e": "Use early stopping and validation monitoring."
  }
 ]
});
