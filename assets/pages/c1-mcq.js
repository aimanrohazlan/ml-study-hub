/* Chapter 1 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c1-mcq", {
 "items": [
  {
   "q": "Which definition of machine learning is attributed to Arthur Samuel (1959)?",
   "o": [
    "Learning from experience E with respect to task T and measure P",
    "The field of study that gives computers the ability to learn without being explicitly programmed",
    "The process of extracting knowledge from databases",
    "Programming computers using IF-THEN rules"
   ],
   "a": 1,
   "e": "Samuel's is the general definition. The T-E-P version is Mitchell's (1997) engineering-oriented definition."
  },
  {
   "q": "In Mitchell's definition for a spam filter, the emails flagged by users are best described as:",
   "o": [
    "Task T",
    "Experience E",
    "Performance P",
    "The model"
   ],
   "a": 1,
   "e": "The data the algorithm learns from is the experience E. T is classifying spam, and P is something like accuracy."
  },
  {
   "q": "A model predicts the number of units a product will sell next month. This is:",
   "o": [
    "Classification",
    "Clustering",
    "Regression",
    "Anomaly detection"
   ],
   "a": 2,
   "e": "The output is a continuous numeric value, so it is regression."
  },
  {
   "q": "Which is NOT listed in the lecture as a situation where ML is great?",
   "o": [
    "Problems requiring long lists of hand-tuned rules",
    "Fluctuating environments",
    "Problems where an exact, simple formula is already known and works perfectly",
    "Getting insights from large amounts of data"
   ],
   "a": 2,
   "e": "If a simple exact rule already works, traditional programming is fine. The other three are the lecture's list."
  },
  {
   "q": "A system is trained on all available data, deployed, and does not learn while in production. This is:",
   "o": [
    "Online learning",
    "Batch (offline) learning",
    "Reinforcement learning",
    "Out-of-core learning"
   ],
   "a": 1,
   "e": "Batch learning trains on everything at once (offline), then only applies what it learned."
  },
  {
   "q": "Training on a dataset too large for main memory by loading parts and training step by step is called:",
   "o": [
    "Batch learning",
    "Instance-based learning",
    "Out-of-core learning",
    "Transfer learning"
   ],
   "a": 2,
   "e": "Out-of-core learning is an application of online learning algorithms."
  },
  {
   "q": "A spam filter that flags emails very similar to known spam emails, using a similarity measure, is an example of:",
   "o": [
    "Model-based learning",
    "Instance-based learning",
    "Reinforcement learning",
    "Batch learning"
   ],
   "a": 1,
   "e": "Instance-based learning learns examples by heart and generalises using a similarity measure."
  },
  {
   "q": "A model has 99% training accuracy but 60% test accuracy. The most likely problem is:",
   "o": [
    "Underfitting",
    "Overfitting",
    "Insufficient features",
    "Data is perfectly representative"
   ],
   "a": 1,
   "e": "Excellent on training data but poor generalisation is the definition of overfitting."
  },
  {
   "q": "Which is a valid fix for UNDERFITTING?",
   "o": [
    "Add stronger regularisation",
    "Select a more powerful model with more parameters",
    "Remove features",
    "Use a simpler linear model"
   ],
   "a": 1,
   "e": "Underfitting means the model is too simple. The other options make the model simpler or more constrained, which fixes overfitting instead."
  },
  {
   "q": "Which is a valid fix for OVERFITTING?",
   "o": [
    "Reduce the regularisation hyperparameter",
    "Use a higher-degree polynomial",
    "Gather more training data",
    "Add more irrelevant features"
   ],
   "a": 2,
   "e": "More data, a simpler or constrained model, and less noise all reduce overfitting."
  },
  {
   "q": "Combining existing features to produce a more useful one is called:",
   "o": [
    "Feature selection",
    "Feature extraction",
    "Data augmentation",
    "Data sampling"
   ],
   "a": 1,
   "e": "Feature extraction combines existing features (e.g. dimensionality reduction). Selection picks a subset of the existing features."
  },
  {
   "q": "Which is the FIRST phase of CRISP-DM?",
   "o": [
    "Data Understanding",
    "Business Understanding",
    "Sample",
    "Selection"
   ],
   "a": 1,
   "e": "CRISP-DM begins with Business Understanding. \"Sample\" begins SEMMA, and \"Selection\" begins KDD."
  },
  {
   "q": "Which framework is incorporated in SAS Enterprise Miner?",
   "o": [
    "KDD",
    "CRISP-DM",
    "SEMMA",
    "Agile"
   ],
   "a": 2,
   "e": "SEMMA (Sample, Explore, Modify, Model, Assess) was developed by SAS Institute."
  },
  {
   "q": "In KDD, real-world data that is \"incomplete, noisy and inconsistent\" is dealt with in which step?",
   "o": [
    "Selection",
    "Pre-processing",
    "Data Mining",
    "Interpretation"
   ],
   "a": 1,
   "e": "Pre-processing cleans missing values, noise/outliers and discrepancies."
  },
  {
   "q": "In SEMMA, univariate and multivariate analysis take place in which phase?",
   "o": [
    "Sample",
    "Explore",
    "Modify",
    "Assess"
   ],
   "a": 1,
   "e": "Explore studies each variable's distribution and the relationships between variables, using visualisation."
  },
  {
   "q": "Teaching a dog to fetch by giving treats for success is an analogy for:",
   "o": [
    "Supervised learning",
    "Unsupervised learning",
    "Reinforcement learning",
    "Batch learning"
   ],
   "a": 2,
   "e": "Reinforcement learning works through reward and punishment, learning by trial and error to maximise reward."
  },
  {
   "q": "Training data that does not include examples of some countries leads to a poor life-satisfaction model. This illustrates:",
   "o": [
    "Overfitting",
    "Non-representative training data",
    "Too much data",
    "Irrelevant features"
   ],
   "a": 1,
   "e": "Training data must represent the new cases you want to generalise to."
  },
  {
   "q": "Which statement about performance measure P is correct?",
   "o": [
    "It is evaluated only on training data",
    "It is qualitative",
    "It is evaluated on training data and on unseen validation/test data",
    "It is the same metric for every task"
   ],
   "a": 2,
   "e": "P is a quantitative metric computed for the specific task T, measured on both seen and unseen data."
  }
 ]
});
