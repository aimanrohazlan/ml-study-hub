/* Chapter 3 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c3-mcq", {
 "items": [
  {
   "q": "Feature engineering is described in CRISP-DM terms as:",
   "o": [
    "A one-time task done before modelling",
    "Highly iterative",
    "Only needed for images",
    "Part of deployment"
   ],
   "a": 1,
   "e": "You revisit the feature set after evaluation and tuning."
  },
  {
   "q": "Converting song listen_count into \"listened: 1 / not listened: 0\" is:",
   "o": [
    "Rounding",
    "Binarisation",
    "Binning",
    "Log transform"
   ],
   "a": 1,
   "e": "Binarisation turns counts into presence/absence."
  },
  {
   "q": "PolynomialFeatures(degree=2) on features a and b (no bias) produces how many features?",
   "o": [
    "3",
    "4",
    "5",
    "6"
   ],
   "a": 2,
   "e": "a, b, a², ab, b², which is 5."
  },
  {
   "q": "Binning ages using floor(age/10) is an example of:",
   "o": [
    "Quantile binning",
    "Fixed-width binning",
    "Feature hashing",
    "Box-Cox"
   ],
   "a": 1,
   "e": "Bins of equal width (decades)."
  },
  {
   "q": "The main problem with fixed-width binning on skewed data is:",
   "o": [
    "It is too slow",
    "Some bins become very dense and others sparse or empty",
    "It creates negative values",
    "It needs labels"
   ],
   "a": 1,
   "e": "Quantile binning fixes this with equal-count bins."
  },
  {
   "q": "Log and Box-Cox transforms are mainly used to:",
   "o": [
    "Encode categories",
    "Reduce right skew and stabilise variance",
    "Create interaction terms",
    "Detect edges"
   ],
   "a": 1,
   "e": "They belong to the power transform family and make data more normal-like."
  },
  {
   "q": "Which is an ordinal categorical variable?",
   "o": [
    "Country",
    "Movie genre",
    "Clothing size",
    "Weather season"
   ],
   "a": 2,
   "e": "Sizes have a meaningful order (S < M < L). The others are nominal."
  },
  {
   "q": "Why is there no generic function to transform ordinal features?",
   "o": [
    "Ordinal features are numeric already",
    "Each ordinal variable has its own specific ordering logic",
    "scikit-learn does not support them",
    "They must be one-hot encoded"
   ],
   "a": 1,
   "e": "You write a custom mapping dict, e.g. Gen 1 → 1, Gen 2 → 2."
  },
  {
   "q": "For a feature with m categories, dummy coding produces:",
   "o": [
    "m columns",
    "m − 1 columns with the reference as all 0s",
    "m − 1 columns with the reference as all −1s",
    "A fixed k columns"
   ],
   "a": 1,
   "e": "Effect coding uses −1s for the reference. One-hot uses m columns."
  },
  {
   "q": "Effect coding differs from dummy coding because:",
   "o": [
    "It uses m + 1 columns",
    "The reference category is represented by −1s instead of 0s",
    "It is only for ordinal data",
    "It uses hashing"
   ],
   "a": 1,
   "e": "Otherwise it is the same as dummy coding."
  },
  {
   "q": "Which encoding is best for a high-cardinality nominal feature (e.g. millions of IDs)?",
   "o": [
    "One-hot encoding",
    "Label encoding",
    "Feature hashing",
    "Effect coding"
   ],
   "a": 2,
   "e": "Hashing maps to a fixed number of buckets, k."
  },
  {
   "q": "When encoding new (unseen) data, you should:",
   "o": [
    "fit_transform a new encoder on it",
    "Use transform() with the encoder fitted on training data",
    "Skip encoding",
    "Use label encoding instead"
   ],
   "a": 1,
   "e": "This keeps the mapping and columns consistent and avoids leakage and crashes."
  },
  {
   "q": "Why is it called \"Bag\" of Words?",
   "o": [
    "It stores words in a database",
    "It ignores word order, syntax and semantics",
    "It only counts stopwords",
    "It uses neural networks"
   ],
   "a": 1,
   "e": "Only term frequencies are kept."
  },
  {
   "q": "Which captures negation like \"not good\" as a single feature?",
   "o": [
    "Unigram BoW",
    "Bigrams (n-grams)",
    "Stopword removal",
    "Stemming"
   ],
   "a": 1,
   "e": "Bigrams keep contiguous pairs of words."
  },
  {
   "q": "In TF-IDF, a term appearing in every document gets:",
   "o": [
    "Very high weight",
    "IDF = log(N/N) = 0, so low weight",
    "Weight equal to its frequency",
    "A negative weight"
   ],
   "a": 1,
   "e": "Ubiquitous words are penalised."
  },
  {
   "q": "Cosine similarity of 1 between two document vectors means:",
   "o": [
    "They are at 90°",
    "They have the same orientation (very similar)",
    "They share no words",
    "They are of different lengths"
   ],
   "a": 1,
   "e": "cos 0° = 1."
  },
  {
   "q": "LDA (Latent Dirichlet Allocation) is used for:",
   "o": [
    "Image edge detection",
    "Topic modelling",
    "Feature scaling",
    "Classification of labelled data"
   ],
   "a": 1,
   "e": "Each document is a mixture of topics, and each topic is a weighted set of words."
  },
  {
   "q": "word2vec embeddings place \"king\" and \"queen\" close together because:",
   "o": [
    "They have similar spelling",
    "They are used in similar contexts",
    "They are both nouns",
    "They have the same TF-IDF"
   ],
   "a": 1,
   "e": "The vectors are learned from context."
  },
  {
   "q": "The Epoch representation of a timestamp is:",
   "o": [
    "Days since 1 January year 1",
    "Seconds since 1 January 1970 (UTC)",
    "Hours since midnight",
    "Weeks since the start of the year"
   ],
   "a": 1,
   "e": "The Gregorian ordinal counts days from 1 January year 1."
  },
  {
   "q": "A colour image of 64 × 64 pixels is stored as an array of shape:",
   "o": [
    "(64, 64)",
    "(64, 64, 3)",
    "(3, 64)",
    "(4096,)"
   ],
   "a": 1,
   "e": "(m, n, c) with three RGB channels."
  },
  {
   "q": "In the grayscale formula Y = 0.2125R + 0.7154G + 0.0721B, which channel contributes most?",
   "o": [
    "Red",
    "Green",
    "Blue",
    "All equally"
   ],
   "a": 1,
   "e": "Green has weight 0.7154."
  },
  {
   "q": "HOG (Histogram of Oriented Gradients) is extensively used for:",
   "o": [
    "Text classification",
    "Object detection",
    "Time-zone conversion",
    "Topic modelling"
   ],
   "a": 1,
   "e": "It is a classical computer-vision feature."
  },
  {
   "q": "In VBOW, the \"visual words\" are obtained by:",
   "o": [
    "Manually labelling images",
    "Clustering local feature descriptors (e.g. SURF)",
    "Converting to grayscale",
    "Applying TF-IDF to filenames"
   ],
   "a": 1,
   "e": "Each cluster of similar descriptors is a visual word."
  }
 ]
});
