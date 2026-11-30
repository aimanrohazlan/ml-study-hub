/* Generated table of contents. Page content lives in assets/pages/ and loads on demand. */
ML.chapters = [
 {
  "id": 1,
  "title": "Introduction to Machine Learning",
  "short": "Intro to ML",
  "lecture": "Lecture 1",
  "color": "#0284c7",
  "blurb": "Definitions, T-E-P, types of learning, the main challenges and the KDD / CRISP-DM / SEMMA frameworks.",
  "outcomes": [
   "Describe and explain what machine learning is",
   "Identify what machine learning can do and the types of learning",
   "Evaluate the types of machine learning frameworks (KDD, CRISP-DM, SEMMA)"
  ],
  "topics": [
   {
    "id": "what",
    "title": "What machine learning is"
   },
   {
    "id": "tasks",
    "title": "ML tasks & when to use ML"
   },
   {
    "id": "types",
    "title": "Types of learning systems"
   },
   {
    "id": "challenges",
    "title": "Main challenges: data & fit"
   },
   {
    "id": "frameworks",
    "title": "KDD, CRISP-DM & SEMMA"
   }
  ],
  "nSubj": 13,
  "nMcq": 18
 },
 {
  "id": 2,
  "title": "Machine Learning Pipeline",
  "short": "ML Pipeline",
  "lecture": "Lecture 2",
  "color": "#65a30d",
  "blurb": "CRISP-DM vs the technical pipeline, data formats, pandas inspection, cleaning, missing values, encoding, scaling, groupby and charts.",
  "outcomes": [
   "Explain CRISP-DM and the ML pipeline",
   "Identify common ML data formats and sources",
   "Perform basic pandas data inspection; clean missing values and duplicates",
   "Apply categorical encoding and feature scaling; implement basic transformations",
   "Summarise data using grouping functions and select appropriate visualisations"
  ],
  "topics": [
   {
    "id": "pipeline",
    "title": "CRISP-DM vs the ML pipeline"
   },
   {
    "id": "sources",
    "title": "Data formats, sources & types"
   },
   {
    "id": "inspect",
    "title": "Inspecting & wrangling with pandas"
   },
   {
    "id": "missing",
    "title": "Missing values & duplicates"
   },
   {
    "id": "encode",
    "title": "Encoding categories & scaling"
   },
   {
    "id": "summarise",
    "title": "Text, groupby & visualisation"
   }
  ],
  "nSubj": 13,
  "nMcq": 20
 },
 {
  "id": 3,
  "title": "Feature Engineering",
  "short": "Feature Engineering",
  "lecture": "Lectures 3–4",
  "color": "#4f46e5",
  "blurb": "Numeric transforms and binning, categorical encodings, text vectors (BoW, TF-IDF, embeddings), temporal and image features.",
  "outcomes": [
   "Explain why feature engineering is an iterative necessity",
   "Apply transformations and binning to numeric data",
   "Encode categorical variables without introducing false magnitude",
   "Extract numerical vectors from raw text",
   "Derive structured features from dates and times",
   "Understand how images become numerical matrices"
  ],
  "topics": [
   {
    "id": "why",
    "title": "What & why of feature engineering"
   },
   {
    "id": "numeric",
    "title": "Numeric features: transforms & binning"
   },
   {
    "id": "categorical",
    "title": "Categorical encodings"
   },
   {
    "id": "text",
    "title": "Text features: BoW, TF-IDF & embeddings"
   },
   {
    "id": "temporal",
    "title": "Temporal (date & time) features"
   },
   {
    "id": "image",
    "title": "Image features"
   }
  ],
  "nSubj": 15,
  "nMcq": 23
 },
 {
  "id": 4,
  "title": "Feature Scaling & Selection",
  "short": "Scaling & Selection",
  "lecture": "Lecture 5",
  "color": "#e11d48",
  "blurb": "Standard, min–max and robust scaling; filter, wrapper and embedded feature selection; pipelines that prevent leakage.",
  "outcomes": [
   "Explain why feature scaling matters and which algorithms need it",
   "Apply standard, min–max and robust scaling and interpret the results",
   "Distinguish feature selection, engineering and extraction",
   "Apply filter, wrapper and embedded feature-selection methods",
   "Prevent data leakage using pipelines"
  ],
  "topics": [
   {
    "id": "scaling",
    "title": "Why scale, and which algorithms need it"
   },
   {
    "id": "scalers",
    "title": "Standard, min–max & robust scalers"
   },
   {
    "id": "selection",
    "title": "Feature selection: why & the taxonomy"
   },
   {
    "id": "filter",
    "title": "Filter methods"
   },
   {
    "id": "wrapper",
    "title": "Wrapper & embedded methods, pipelines"
   }
  ],
  "nSubj": 9,
  "nMcq": 18
 },
 {
  "id": 5,
  "title": "Supervised Learning",
  "short": "Supervised Learning",
  "lecture": "Lectures 6–7",
  "color": "#0d9488",
  "blurb": "Regression (linear, polynomial, multiple, logistic), decision trees & Gini, random forest, SVM, Naïve Bayes, KNN and neural networks.",
  "outcomes": [
   "Explain supervised learning and distinguish classification from regression",
   "Apply linear, polynomial, multiple and logistic regression",
   "Build decision trees using the Gini index; explain random forests",
   "Explain SVM hyperplanes, margins, soft margins and kernels",
   "Classify with Naïve Bayes and KNN by hand",
   "Describe artificial neural networks, activation and backpropagation"
  ],
  "topics": [
   {
    "id": "intro",
    "title": "What supervised learning is"
   },
   {
    "id": "regression",
    "title": "Regression models"
   },
   {
    "id": "trees",
    "title": "Decision trees & the Gini index"
   },
   {
    "id": "forest",
    "title": "Random forest (ensemble learning)"
   },
   {
    "id": "svm",
    "title": "Support Vector Machine (SVM)"
   },
   {
    "id": "bayes",
    "title": "Naïve Bayes"
   },
   {
    "id": "knn",
    "title": "K-Nearest Neighbours (KNN)"
   },
   {
    "id": "ann",
    "title": "Artificial Neural Networks"
   },
   {
    "id": "compare",
    "title": "Comparing the algorithms"
   }
  ],
  "nSubj": 22,
  "nMcq": 33
 },
 {
  "id": 6,
  "title": "Unsupervised Learning",
  "short": "Unsupervised Learning",
  "lecture": "Lecture 8",
  "color": "#7c3aed",
  "blurb": "K-means and hierarchical clustering, association rules (support, confidence, lift), and dimensionality reduction from filters to PCA, t-SNE and UMAP.",
  "outcomes": [
   "Explain unsupervised learning and how its pipeline differs from supervised learning",
   "Apply K-means and hierarchical clustering; read a dendrogram",
   "Compute support, confidence and lift for association rules",
   "Select appropriate dimensionality-reduction techniques (selection vs extraction)"
  ],
  "topics": [
   {
    "id": "intro",
    "title": "What unsupervised learning is"
   },
   {
    "id": "kmeans",
    "title": "Clustering & K-means"
   },
   {
    "id": "hierarchical",
    "title": "Hierarchical clustering & dendrograms"
   },
   {
    "id": "association",
    "title": "Association rule mining"
   },
   {
    "id": "dimred",
    "title": "Dimensionality reduction: selection methods"
   },
   {
    "id": "pca",
    "title": "PCA, ICA, t-SNE & UMAP"
   }
  ],
  "nSubj": 17,
  "nMcq": 25
 },
 {
  "id": 7,
  "title": "Reinforcement Learning",
  "short": "Reinforcement Learning",
  "lecture": "Lecture 9",
  "color": "#d97706",
  "blurb": "Agents, environments, states, actions and rewards; policies, exploration vs exploitation; Q-learning, the Bellman equation and the Taxi-v3 case study.",
  "outcomes": [
   "Explain reinforcement learning and how it differs from supervised and unsupervised learning",
   "Identify the agent, environment, state, action, reward, policy and episode in a scenario",
   "Explain exploration vs exploitation and the ε-greedy strategy",
   "Apply the Bellman / Q-learning update equation numerically",
   "Describe the Q-table and the Taxi-v3 environment (states, actions, rewards)"
  ],
  "topics": [
   {
    "id": "fundamentals",
    "title": "RL fundamentals"
   },
   {
    "id": "policy",
    "title": "Policies, exploration & ε-greedy"
   },
   {
    "id": "qlearning",
    "title": "Q-learning & the Bellman equation"
   },
   {
    "id": "qtable",
    "title": "The Q-table"
   },
   {
    "id": "taxi",
    "title": "Case study: Taxi-v3 self-driving cab"
   }
  ],
  "nSubj": 14,
  "nMcq": 22
 },
 {
  "id": 8,
  "title": "Deep Learning",
  "short": "Deep Learning",
  "lecture": "Lecture 10",
  "color": "#db2777",
  "blurb": "How networks learn, RNNs, LSTM gates and equations, sequence windows and tensors, CNN convolution, stride, padding, pooling, and the classic architectures.",
  "outcomes": [
   "Explain deep learning and compare it with traditional ML",
   "Describe RNNs, their hidden state and their limitations",
   "Explain LSTM gates, the cell state and equations; compute a scalar LSTM step",
   "Prepare sequences with sliding windows and 3-D input tensors",
   "Calculate CNN output sizes, parameters, pooling and flattening",
   "Apply concepts to MNIST and CIFAR-10"
  ],
  "topics": [
   {
    "id": "foundations",
    "title": "Deep learning foundations"
   },
   {
    "id": "rnn",
    "title": "Recurrent Neural Networks (RNN)"
   },
   {
    "id": "lstm",
    "title": "Long Short-Term Memory (LSTM)"
   },
   {
    "id": "sequences",
    "title": "Preparing sequences: windows & tensors"
   },
   {
    "id": "cnn",
    "title": "CNNs: convolution, stride & padding"
   },
   {
    "id": "pooling",
    "title": "Pooling, ReLU, flatten & softmax"
   },
   {
    "id": "architectures",
    "title": "CNN architectures, MNIST & CIFAR-10"
   }
  ],
  "nSubj": 17,
  "nMcq": 35
 },
 {
  "id": 9,
  "title": "Model Building and Evaluation",
  "short": "Model Building & Evaluation",
  "lecture": "Lecture 11",
  "color": "#0d9488",
  "blurb": "What a model is, the three stages of learning, train/validation/test and cross-validation, bias–variance, and the metrics for classification, regression and clustering. Plus tuning and deployment from past finals.",
  "outcomes": [
   "Explain the ML pipeline: CRISP-DM, data preparation, evaluation and deployment",
   "Differentiate classification, regression and clustering models and choose the right one",
   "Describe the three stages of learning: representation, evaluation and optimisation",
   "Calculate and interpret the correct evaluation metrics for each task type"
  ],
  "topics": [
   {
    "id": "building",
    "title": "What a model is & the three task types"
   },
   {
    "id": "stages",
    "title": "Representation, evaluation & optimisation"
   },
   {
    "id": "validation",
    "title": "Validation, cross-validation & bias–variance"
   },
   {
    "id": "setups",
    "title": "Good or problematic? Judging experimental setups"
   },
   {
    "id": "classmetrics",
    "title": "Confusion matrix & classification metrics"
   },
   {
    "id": "roc",
    "title": "ROC curves, AUC & precision–recall"
   },
   {
    "id": "clustereval",
    "title": "Evaluating clustering models"
   },
   {
    "id": "regmetrics",
    "title": "Evaluating regression models"
   },
   {
    "id": "tuning",
    "title": "Tuning, interpretation & deployment"
   }
  ],
  "nSubj": 18,
  "nMcq": 38
 }
];
