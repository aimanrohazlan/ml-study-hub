/* Chapter 6 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c6-mcq", {
 "items": [
  {
   "q": "The key difference between supervised and unsupervised learning is:",
   "o": [
    "The amount of data",
    "Unsupervised learning has no pre-existing labels",
    "Unsupervised learning needs rewards",
    "Supervised learning cannot use numbers"
   ],
   "a": 1,
   "e": "Unsupervised learning finds structure in x alone."
  },
  {
   "q": "Which is NOT a typical unsupervised task?",
   "o": [
    "Clustering",
    "Association rule mining",
    "Dimensionality reduction",
    "Predicting house prices from labelled sales"
   ],
   "a": 3,
   "e": "That is supervised regression."
  },
  {
   "q": "K-means is an example of which kind of algorithm?",
   "o": [
    "Reinforcement",
    "Expectation–Maximisation",
    "Gradient boosting",
    "Bayesian"
   ],
   "a": 1,
   "e": "E-step assigns points, M-step updates centroids."
  },
  {
   "q": "In K-means, a centroid is updated to:",
   "o": [
    "The median point",
    "The arithmetic mean of the points in its cluster",
    "A random point",
    "The farthest point"
   ],
   "a": 1,
   "e": "Centroid = average position."
  },
  {
   "q": "Which is a limitation of K-means?",
   "o": [
    "It produces a dendrogram",
    "k must be specified in advance",
    "It cannot use Euclidean distance",
    "It needs labels"
   ],
   "a": 1,
   "e": "Also: sensitivity to outliers and non-globular shapes."
  },
  {
   "q": "K-means performs poorly on:",
   "o": [
    "Spherical clusters of similar size",
    "Clusters of different densities and non-globular shapes",
    "Scaled data",
    "Two-dimensional data"
   ],
   "a": 1,
   "e": "It assumes roughly spherical, similar-sized clusters."
  },
  {
   "q": "Outliers affect K-means because:",
   "o": [
    "They are ignored",
    "They pull the mean-based centroids away",
    "They change k",
    "They create new features"
   ],
   "a": 1,
   "e": "The mean is not robust."
  },
  {
   "q": "Agglomerative hierarchical clustering starts with:",
   "o": [
    "All points in one cluster",
    "Each point as its own cluster",
    "k random centroids",
    "A decision tree"
   ],
   "a": 1,
   "e": "Bottom-up: it merges the closest clusters."
  },
  {
   "q": "Divisive hierarchical clustering:",
   "o": [
    "Merges clusters bottom-up",
    "Starts with one cluster and splits it top-down",
    "Requires labels",
    "Is the same as K-means"
   ],
   "a": 1,
   "e": "It is the opposite of agglomerative."
  },
  {
   "q": "In a dendrogram, the number of clusters is chosen by:",
   "o": [
    "Counting leaves",
    "Cutting horizontally and counting the vertical lines crossed",
    "Measuring the root height",
    "Choosing k randomly"
   ],
   "a": 1,
   "e": "The height of a merge shows the distance at which clusters joined."
  },
  {
   "q": "Support of an itemset X is:",
   "o": [
    "Transactions containing X / total transactions",
    "supp(A∪B)/supp(A)",
    "conf/supp(B)",
    "The number of items in X"
   ],
   "a": 0,
   "e": "How frequently the itemset appears."
  },
  {
   "q": "Confidence of the rule A → B is:",
   "o": [
    "supp(A)/supp(B)",
    "supp(A∪B)/supp(A)",
    "supp(B)/supp(A∪B)",
    "supp(A) × supp(B)"
   ],
   "a": 1,
   "e": "The fraction of A-transactions that also contain B."
  },
  {
   "q": "A lift of 1 indicates:",
   "o": [
    "Strong positive association",
    "A and B are independent",
    "Negative association",
    "Confidence of 100%"
   ],
   "a": 1,
   "e": "Lift > 1 is positive and < 1 is negative."
  },
  {
   "q": "4 of 10 baskets contain {bread}, and 3 contain {bread, butter}. Confidence of bread → butter:",
   "o": [
    "0.3",
    "0.4",
    "0.75",
    "1.33"
   ],
   "a": 2,
   "e": "0.3/0.4 = 0.75."
  },
  {
   "q": "Confidence of A → B is 0.8 and supp(B) = 0.4. Lift =",
   "o": [
    "0.32",
    "0.5",
    "2.0",
    "1.2"
   ],
   "a": 2,
   "e": "0.8/0.4 = 2: buying A doubles the likelihood of B."
  },
  {
   "q": "The Apriori algorithm relies on the property that:",
   "o": [
    "All itemsets are frequent",
    "Every subset of a frequent itemset is also frequent",
    "Lift is always above 1",
    "Transactions are sorted"
   ],
   "a": 1,
   "e": "This lets it prune candidate itemsets."
  },
  {
   "q": "A variable with the same value in every row should be removed by the:",
   "o": [
    "High correlation filter",
    "Low variance filter",
    "Forward selection",
    "t-SNE"
   ],
   "a": 1,
   "e": "Zero variance means no information."
  },
  {
   "q": "Two variables with correlation 0.95. The high correlation filter suggests:",
   "o": [
    "Keep both",
    "Drop one of them",
    "Drop both",
    "Multiply them"
   ],
   "a": 1,
   "e": "They carry similar information."
  },
  {
   "q": "Backward feature elimination starts with:",
   "o": [
    "No features",
    "All n features and removes the least useful, one at a time",
    "A random half of the features",
    "PCA components"
   ],
   "a": 1,
   "e": "Forward selection starts with single features."
  },
  {
   "q": "The first principal component:",
   "o": [
    "Explains the least variance",
    "Explains the maximum variance in the data",
    "Is always the first original feature",
    "Is correlated with PC2"
   ],
   "a": 1,
   "e": "Later PCs are uncorrelated with earlier ones."
  },
  {
   "q": "Principal components are:",
   "o": [
    "A subset of the original features",
    "Linear combinations of the original variables",
    "Cluster centroids",
    "Association rules"
   ],
   "a": 1,
   "e": "PCA is extraction, not selection."
  },
  {
   "q": "PCA finds ______ components, while ICA finds ______ components.",
   "o": [
    "independent; uncorrelated",
    "uncorrelated; independent",
    "correlated; dependent",
    "non-linear; linear"
   ],
   "a": 1,
   "e": "Independence is a stronger condition than being uncorrelated."
  },
  {
   "q": "ISOMAP is most appropriate when:",
   "o": [
    "Data lies on a non-linear manifold",
    "Data is perfectly linear",
    "There are labels",
    "You need association rules"
   ],
   "a": 0,
   "e": "For example, data on a sphere or a swiss roll."
  },
  {
   "q": "Compared with t-SNE, UMAP:",
   "o": [
    "Is slower and loses global structure",
    "Preserves more global structure and runs faster",
    "Only works on 2-D data",
    "Requires labels"
   ],
   "a": 1,
   "e": "UMAP scales well to large datasets."
  },
  {
   "q": "With p = 100 variables, the number of pairwise scatter plots is:",
   "o": [
    "100",
    "4,950",
    "10,000",
    "200"
   ],
   "a": 1,
   "e": "p(p − 1)/2 = 4,950 (the slide rounds this to about 5,000)."
  }
 ]
});
