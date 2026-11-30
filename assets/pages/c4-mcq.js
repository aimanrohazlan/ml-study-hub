/* Chapter 4 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c4-mcq", {
 "items": [
  {
   "q": "Which model typically does NOT require feature scaling?",
   "o": [
    "KNN",
    "SVM",
    "Random forest",
    "Logistic regression with regularisation"
   ],
   "a": 2,
   "e": "Tree splits threshold one feature at a time, so magnitude doesn't matter."
  },
  {
   "q": "StandardScaler transforms a feature so that it has:",
   "o": [
    "Range [0,1]",
    "Mean 0 and standard deviation 1",
    "Median 0 and IQR 1",
    "All positive values"
   ],
   "a": 1,
   "e": "z = (x − μ)/σ."
  },
  {
   "q": "With MinMaxScaler, the maximum value of a feature becomes:",
   "o": [
    "0",
    "0.5",
    "1",
    "Its z-score"
   ],
   "a": 2,
   "e": "The max maps to 1 and the min to 0."
  },
  {
   "q": "Which scaler is least affected by outliers?",
   "o": [
    "MinMaxScaler",
    "StandardScaler",
    "RobustScaler",
    "None of them"
   ],
   "a": 2,
   "e": "It uses the median and IQR, which outliers don't affect."
  },
  {
   "q": "Views 1, 5, 25, 300, 1295, 19000 are min–max scaled. The value for 300 is about:",
   "o": [
    "0.016",
    "0.30",
    "0.5",
    "−0.44"
   ],
   "a": 0,
   "e": "(300 − 1)/(19000 − 1) ≈ 0.0157."
  },
  {
   "q": "The RobustScaler formula is:",
   "o": [
    "(x − mean)/std",
    "(x − min)/(max − min)",
    "(x − median)/IQR",
    "log(x)"
   ],
   "a": 2,
   "e": "IQR = Q3 − Q1."
  },
  {
   "q": "Choosing a subset of the ORIGINAL features without changing them is:",
   "o": [
    "Feature extraction",
    "Feature selection",
    "Feature engineering",
    "Feature scaling"
   ],
   "a": 1,
   "e": "Extraction (e.g. PCA) creates new combined features."
  },
  {
   "q": "Which is a FILTER method?",
   "o": [
    "RFE",
    "Random forest importance",
    "SelectKBest with chi²",
    "Forward selection"
   ],
   "a": 2,
   "e": "It scores features with a statistical test, independent of a model."
  },
  {
   "q": "Which is a WRAPPER method?",
   "o": [
    "VarianceThreshold",
    "Recursive Feature Elimination",
    "Mutual information",
    "Correlation threshold"
   ],
   "a": 1,
   "e": "RFE repeatedly trains models on shrinking feature subsets."
  },
  {
   "q": "Random forest feature importance used for selection is an example of:",
   "o": [
    "Filter",
    "Wrapper",
    "Embedded",
    "Extraction"
   ],
   "a": 2,
   "e": "Importance is computed as part of model training."
  },
  {
   "q": "CountVectorizer(min_df=0.1, max_df=0.85) ignores terms that appear in:",
   "o": [
    "More than 10% and fewer than 85% of documents",
    "Fewer than 10% or more than 85% of documents",
    "Exactly 10% of documents",
    "Only stopwords"
   ],
   "a": 1,
   "e": "It drops terms that are too rare or too common."
  },
  {
   "q": "VarianceThreshold is an unsupervised method because:",
   "o": [
    "It uses the target labels",
    "It only looks at each feature's variance, not the target",
    "It trains a model",
    "It uses clustering"
   ],
   "a": 1,
   "e": "Low-variance features carry little information."
  },
  {
   "q": "A binary feature that is 1 in half of the rows has variance:",
   "o": [
    "0.5",
    "0.25",
    "1",
    "0"
   ],
   "a": 1,
   "e": "p(1 − p) = 0.5 × 0.5 = 0.25, the maximum for a binary feature."
  },
  {
   "q": "On the breast cancer dataset, logistic regression with 15 chi²-selected features vs all 30 features:",
   "o": [
    "Was much worse",
    "Was slightly better (95.26% vs 95.09%)",
    "Could not be trained",
    "Had identical coefficients"
   ],
   "a": 1,
   "e": "Fewer, better features can improve accuracy."
  },
  {
   "q": "The main drawback of wrapper methods is:",
   "o": [
    "They ignore feature interactions",
    "They are computationally expensive",
    "They cannot be used for classification",
    "They need unlabelled data"
   ],
   "a": 1,
   "e": "They train many models."
  },
  {
   "q": "Fitting a scaler on the full dataset before the train/test split causes:",
   "o": [
    "Underfitting",
    "Data leakage",
    "The curse of dimensionality",
    "Feature hashing"
   ],
   "a": 1,
   "e": "Test-set statistics influence training. Use a Pipeline."
  },
  {
   "q": "The curse of dimensionality mainly leads to:",
   "o": [
    "Faster training",
    "Overfitting and sparse data",
    "Better generalisation",
    "Smaller models"
   ],
   "a": 1,
   "e": "More dimensions mean sparser data and more overfitting risk."
  },
  {
   "q": "RFE and chi² selected 15 features each and 8 were common. This shows:",
   "o": [
    "One method has a bug",
    "Different methods measure usefulness differently and can disagree",
    "Only 8 features matter",
    "Selection is random"
   ],
   "a": 1,
   "e": "Each method has its own criterion."
  }
 ]
});
