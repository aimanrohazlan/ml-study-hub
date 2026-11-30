/* Chapter 4 subjective questions with model answers (src = past paper source) */
ML.page("c4-subjective", {
 "items": [
  {
   "q": "Why is feature scaling important? Name TWO algorithms that require it and ONE that does not, with reasons.",
   "m": 5,
   "a": "<p>Raw features can be unbounded and of very different magnitudes (e.g. view counts vs ratings). Scale-sensitive models become biased towards high-magnitude features, which then dominate distances, gradients or coefficients.</p><p><strong>Require scaling</strong>: <em>KNN</em>, because it uses Euclidean distance and large-scale features dominate. <em>SVM</em>, because margin and kernel computations depend on distances (also logistic regression, K-means, PCA, neural networks).</p><p><strong>Does not require it</strong>: <em>decision tree / random forest</em>, because each split thresholds one feature at a time, so rescaling a feature doesn't change which split is best.</p>"
  },
  {
   "q": "Compare StandardScaler, MinMaxScaler and RobustScaler: formula, output and when to use each.",
   "m": 6,
   "a": "<ul><li><strong>StandardScaler</strong>: $z=(x-\\mu)/\\sigma$. Mean 0, std 1, unbounded. Use for roughly normal data and for algorithms assuming centred data (SVM, logistic regression, PCA).</li><li><strong>MinMaxScaler</strong>: $(x-\\min)/(\\max-\\min)$. Range [0,1]. Use when bounded inputs are needed and there are no extreme outliers. An outlier squashes the other values towards 0.</li><li><strong>RobustScaler</strong>: $(x-\\text{median})/\\text{IQR}$. Centred on the median, and outliers don't affect the scale. Use when the data contains significant outliers.</li></ul>"
  },
  {
   "q": "Distinguish filter, wrapper and embedded feature selection methods, giving one example of each.",
   "m": 6,
   "a": "<p><strong>Filter</strong> methods select features using statistical metrics (correlation, variance, chi², mutual information) independently of any model. They are fast but ignore interactions. Example: SelectKBest with chi², or VarianceThreshold.</p><p><strong>Wrapper</strong> methods recursively build many models on feature subsets and keep the subset giving the best model. They capture interactions but are computationally expensive. Example: Recursive Feature Elimination (RFE).</p><p><strong>Embedded</strong> methods use the model's own training to rank features by importance, combining the benefits of both. Example: random forest feature importance.</p>"
  },
  {
   "q": "Explain the curse of dimensionality and how feature selection helps.",
   "m": 4,
   "a": "<p>As the number of features grows, the feature space becomes exponentially larger and the data becomes sparse. Much more data is needed to cover the space, distances become less meaningful, and models tend to overfit by memorising noise in irrelevant dimensions.</p><p>Feature selection keeps an optimal subset of informative features. This reduces overfitting, improves generalisation, speeds up training and makes models easier to interpret. In the lecture, 15 of 30 features gave slightly higher accuracy (95.26% vs 95.09%).</p>"
  },
  {
   "q": "Describe how Recursive Feature Elimination (RFE) works.",
   "m": 4,
   "a": "<p>RFE is a wrapper method. (1) Train an estimator such as logistic regression on all features. (2) Rank features by importance (coefficient magnitude or feature importance). (3) Remove the lowest-ranked feature(s), with the step size controlling how many. (4) Retrain on the remaining features and repeat until the requested number (e.g. 15) remains. <code>support_</code> shows which features were kept.</p>"
  },
  {
   "q": "How can a pipeline prevent data leakage during scaling and feature selection?",
   "m": 4,
   "a": "<p>Leakage occurs if the scaler or selector is fitted on the full dataset (including test data) before splitting or cross-validation. The test data then influences the scaling parameters or the chosen features, and scores are inflated.</p><p>An sklearn <code>Pipeline</code> chains the steps (scaler → selector → model). Calling <code>fit</code> on training data fits every step only on that data. On test data or each CV fold, the pipeline only <em>transforms</em> with the learned parameters, so no test information leaks in.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q2(b)/Q3(b), May 2022 Q2(b), Sept 2023 Q2(c)",
   "q": "Some numeric attributes may be completely unbounded. Discuss THREE feature-scaling methods, with merits and demerits, that can solve the problem.",
   "m": 9,
   "a": "<p><strong>1. Min-max scaling</strong>: $x'=(x-\\min)/(\\max-\\min)$ maps values to [0, 1]. <em>Merits</em>: bounded, keeps the shape of the distribution, good for pixel data and neural nets. <em>Demerits</em>: very sensitive to outliers (one extreme value squashes the others), and new values outside the training range fall outside [0, 1].</p><p><strong>2. Standardisation (z-score)</strong>: $z=(x-\\mu)/\\sigma$ gives mean 0 and SD 1. <em>Merits</em>: suits algorithms that assume centred data (SVM, logistic regression, PCA, gradient descent); less distorted by outliers than min-max. <em>Demerits</em>: unbounded output, and the mean and SD are still affected by outliers; it does not fix skew.</p><p><strong>3. Robust scaling</strong>: $x'=(x-\\text{median})/\\text{IQR}$. <em>Merits</em>: uses the median and IQR, so it is resistant to outliers and suits chaotic, heavy-tailed data. <em>Demerits</em>: no fixed output range, and outliers remain extreme values (just not influential on the scale).</p><p>(A log transform before scaling also tames unbounded, right-skewed features.) Always fit the scaler on training data only.</p>"
  },
  {
   "kind": "test",
   "src": "Test 2 Q11",
   "q": "Feature values 20, 30, 40, 50, 60; new x = 45; training mean 40, SD 14.14. (a) Min-max scaled value in [0, 1]. (b) Z-score. (c) A better method with extreme outliers.",
   "m": 5,
   "a": "<p><strong>(a)</strong> $x'=\\frac{45-20}{60-20}=\\frac{25}{40}=\\mathbf{0.625}$</p><p><strong>(b)</strong> $z=\\frac{45-40}{14.14}=\\frac{5}{14.14}=\\mathbf{0.354}$</p><p><strong>(c)</strong> <strong>Robust scaling</strong>, (x − median)/IQR, because the median and IQR are not dragged by extreme outliers (min-max and the mean/SD are).</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q1(c)",
   "q": "Differentiate between feature selection and feature extraction.",
   "m": 4,
   "a": "<p><strong>Feature selection</strong> chooses a <em>subset</em> of the original features and discards the rest (filter: variance or chi²; wrapper: RFE, forward/backward; embedded: Lasso, tree importance). The kept features keep their original meaning, so the model stays interpretable.</p><p><strong>Feature extraction</strong> <em>transforms</em> the original features into a smaller set of <em>new</em> features (PCA, ICA, LDA, autoencoders, t-SNE). The new features are combinations (e.g. principal components), are often uncorrelated, and can capture more information in fewer dimensions, but they are harder to interpret.</p><p>Both reduce dimensionality, overfitting and training time.</p>"
  }
 ]
});
