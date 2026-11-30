/* Formula sheet: n (name), tex, w (when to use), ch */
ML.page("formulas", {
 "items": [
  {
   "ch": 2,
   "n": "Min–max scaling",
   "tex": "x'=\\frac{x-x_{min}}{x_{max}-x_{min}}",
   "w": "Range [0,1]. Sensitive to outliers."
  },
  {
   "ch": 2,
   "n": "Z-score (standardisation)",
   "tex": "z=\\frac{x-\\mu}{\\sigma}",
   "w": "Mean 0, std 1."
  },
  {
   "ch": 4,
   "n": "Robust scaling",
   "tex": "x'=\\frac{x-\\text{median}}{Q_3-Q_1}",
   "w": "Not affected by outliers."
  },
  {
   "ch": 3,
   "n": "Log transform",
   "tex": "y=\\log_b(x)",
   "w": "Reduces right skew. Needs x > 0."
  },
  {
   "ch": 3,
   "n": "Box-Cox transform",
   "tex": "y=\\begin{cases}\\frac{x^\\lambda-1}{\\lambda}&\\lambda\\neq0\\\\ \\ln x&\\lambda=0\\end{cases}",
   "w": "Generalised power transform. x > 0."
  },
  {
   "ch": 3,
   "n": "TF-IDF",
   "tex": "\\text{tfidf}(t,d)=\\text{tf}(t,d)\\cdot\\log\\frac{N}{\\text{df}(t)}",
   "w": "Penalises words found in every document."
  },
  {
   "ch": 3,
   "n": "Cosine similarity",
   "tex": "\\cos\\theta=\\frac{\\mathbf a\\cdot\\mathbf b}{\\lVert\\mathbf a\\rVert\\lVert\\mathbf b\\rVert}",
   "w": "1 = same direction, 0 = unrelated."
  },
  {
   "ch": 3,
   "n": "Grayscale luminance",
   "tex": "Y=0.2125R+0.7154G+0.0721B",
   "w": "Converts RGB to a single intensity channel."
  },
  {
   "ch": 3,
   "n": "Polynomial features (deg 2)",
   "tex": "(a,b)\\rightarrow(a,\\,b,\\,a^2,\\,ab,\\,b^2)",
   "w": "Interaction and power terms."
  },
  {
   "ch": 4,
   "n": "Binary feature variance",
   "tex": "\\text{Var}=p(1-p)",
   "w": "Maximum 0.25 at p = 0.5. Used by VarianceThreshold."
  },
  {
   "ch": 5,
   "n": "Linear regression",
   "tex": "\\hat y=mX+c",
   "w": "m = slope, c = intercept."
  },
  {
   "ch": 5,
   "n": "Least squares (SSE)",
   "tex": "\\text{SSE}=\\sum_i(y_i-\\hat y_i)^2",
   "w": "OLS minimises the squared residuals."
  },
  {
   "ch": 5,
   "n": "Multiple regression",
   "tex": "\\hat y=b_0+b_1x_1+b_2x_2+\\dots",
   "w": "Several independent variables."
  },
  {
   "ch": 5,
   "n": "Polynomial regression",
   "tex": "\\hat y=b_0+b_1x+b_2x^2+\\dots+b_nx^n",
   "w": "A curve with one variable."
  },
  {
   "ch": 5,
   "n": "Sigmoid (logistic)",
   "tex": "\\sigma(z)=\\frac{1}{1+e^{-z}}",
   "w": "Maps to (0,1). σ(0) = 0.5."
  },
  {
   "ch": 5,
   "n": "Gini impurity",
   "tex": "G=1-\\sum_k p_k^2",
   "w": "Lower is purer. The lecture's \"Gini score\" is Σp²."
  },
  {
   "ch": 5,
   "n": "Weighted Gini of a split",
   "tex": "G_{split}=\\sum_j\\frac{n_j}{n}G_j",
   "w": "Weight each child by its size."
  },
  {
   "ch": 5,
   "n": "Bayes' theorem",
   "tex": "P(c\\mid x)=\\frac{P(x\\mid c)P(c)}{P(x)}",
   "w": "Posterior = likelihood × prior / evidence."
  },
  {
   "ch": 5,
   "n": "Naïve Bayes decision",
   "tex": "P(c\\mid X)\\propto P(c)\\prod_i P(x_i\\mid c)",
   "w": "Pick the class with the largest value."
  },
  {
   "ch": 5,
   "n": "Laplace smoothing",
   "tex": "P(x_i\\mid c)=\\frac{\\text{count}+1}{n_c+k}",
   "w": "Fixes the zero-frequency problem."
  },
  {
   "ch": 5,
   "n": "Euclidean distance",
   "tex": "d(p,q)=\\sqrt{\\sum_i(p_i-q_i)^2}",
   "w": "KNN and K-means."
  },
  {
   "ch": 6,
   "n": "Manhattan distance",
   "tex": "d(p,q)=\\sum_i|p_i-q_i|",
   "w": "An alternative distance measure."
  },
  {
   "ch": 5,
   "n": "Neuron",
   "tex": "z=\\sum_i w_ix_i+b,\\quad a=f(z)",
   "w": "Weighted sum + bias, then activation."
  },
  {
   "ch": 5,
   "n": "Perceptron update",
   "tex": "w\\leftarrow w+\\eta\\,(y^{*}-y)\\,x",
   "w": "No change if the prediction is correct."
  },
  {
   "ch": 6,
   "n": "Support",
   "tex": "\\text{supp}(X)=\\frac{\\#\\{T\\ni X\\}}{N}",
   "w": "How often the itemset appears."
  },
  {
   "ch": 6,
   "n": "Confidence",
   "tex": "\\text{conf}(A\\Rightarrow B)=\\frac{\\text{supp}(A\\cup B)}{\\text{supp}(A)}",
   "w": "Fraction of A-baskets that also contain B."
  },
  {
   "ch": 6,
   "n": "Lift",
   "tex": "\\text{lift}(A\\Rightarrow B)=\\frac{\\text{conf}(A\\Rightarrow B)}{\\text{supp}(B)}",
   "w": ">1 positive, =1 independent, <1 negative."
  },
  {
   "ch": 6,
   "n": "Number of pairwise plots",
   "tex": "\\frac{p(p-1)}{2}",
   "w": "p = 100 gives 4,950."
  },
  {
   "ch": 7,
   "n": "Bellman optimality",
   "tex": "Q^*(s,a)=r+\\gamma\\max_{a'}Q^*(s',a')",
   "w": "Value = immediate reward + discounted best future value."
  },
  {
   "ch": 7,
   "n": "Q-learning update",
   "tex": "Q(s,a)\\leftarrow Q(s,a)+\\alpha\\big[r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)\\big]",
   "w": "α = learning rate, γ = discount."
  },
  {
   "ch": 7,
   "n": "Q-update (alternative form)",
   "tex": "Q\\leftarrow(1-\\alpha)Q+\\alpha\\,(r+\\gamma\\max_{a'}Q(s',a'))",
   "w": "As written in the Taxi-v3 slides."
  },
  {
   "ch": 7,
   "n": "ε-greedy",
   "tex": "a=\\begin{cases}\\text{random}&p=\\varepsilon\\\\ \\arg\\max_aQ(s,a)&p=1-\\varepsilon\\end{cases}",
   "w": "Balances exploration and exploitation."
  },
  {
   "ch": 7,
   "n": "Taxi-v3 state count",
   "tex": "5\\times5\\times5\\times4=500",
   "w": "Positions × passenger locations × destinations."
  },
  {
   "ch": 7,
   "n": "Taxi state encoding",
   "tex": "((r\\cdot5+c)\\cdot5+p)\\cdot4+d",
   "w": "(3,1,2,0) gives 328."
  },
  {
   "ch": 8,
   "n": "Gradient descent update",
   "tex": "W_{new}=W_{old}-\\eta\\frac{\\partial L}{\\partial W}",
   "w": "η = learning rate."
  },
  {
   "ch": 8,
   "n": "tanh",
   "tex": "\\tanh(x)=\\frac{e^x-e^{-x}}{e^x+e^{-x}}",
   "w": "Range (−1, 1)."
  },
  {
   "ch": 8,
   "n": "ReLU",
   "tex": "\\text{ReLU}(x)=\\max(0,x)",
   "w": "Range [0, ∞)."
  },
  {
   "ch": 8,
   "n": "RNN hidden state",
   "tex": "h_t=\\tanh(W_xx_t+W_hh_{t-1}+b)",
   "w": "Weights are shared across time."
  },
  {
   "ch": 8,
   "n": "LSTM forget gate",
   "tex": "f_t=\\sigma(W_fx_t+U_fh_{t-1}+b_f)",
   "w": "How much old memory to keep."
  },
  {
   "ch": 8,
   "n": "LSTM input gate & candidate",
   "tex": "i_t=\\sigma(\\cdot),\\ \\ \\tilde c_t=\\tanh(W_cx_t+U_ch_{t-1}+b_c)",
   "w": "What new content to write."
  },
  {
   "ch": 8,
   "n": "LSTM cell update",
   "tex": "c_t=f_t\\odot c_{t-1}+i_t\\odot\\tilde c_t",
   "w": "The additive update helps gradients flow."
  },
  {
   "ch": 8,
   "n": "LSTM hidden state",
   "tex": "h_t=o_t\\odot\\tanh(c_t)",
   "w": "The output gate doesn't change c."
  },
  {
   "ch": 8,
   "n": "Conv output size",
   "tex": "O=\\left\\lfloor\\frac{W-F+2P}{S}\\right\\rfloor+1",
   "w": "W input, F filter, P padding, S stride."
  },
  {
   "ch": 8,
   "n": "Conv layer parameters",
   "tex": "(F\\cdot F\\cdot C_{in}+1)\\cdot K",
   "w": "32 filters of 3×3×3 gives 896."
  },
  {
   "ch": 8,
   "n": "Dense layer parameters",
   "tex": "n_{in}\\cdot n_{out}+n_{out}",
   "w": "3072 × 100 + 100 = 307,300."
  },
  {
   "ch": 8,
   "n": "Softmax",
   "tex": "\\text{softmax}(z_i)=\\frac{e^{z_i}}{\\sum_je^{z_j}}",
   "w": "Probabilities that sum to 1."
  },
  {
   "ch": 8,
   "n": "MAE / RMSE",
   "tex": "\\tfrac1n\\sum|y-\\hat y|\\ \\ ,\\ \\ \\sqrt{\\tfrac1n\\sum(y-\\hat y)^2}",
   "w": "Forecast error metrics."
  },
  {
   "ch": 9,
   "n": "Accuracy",
   "tex": "\\text{Acc}=\\frac{TP+TN}{TP+TN+FP+FN}",
   "w": "Overall correctness; only trustworthy when classes are balanced."
  },
  {
   "ch": 9,
   "n": "Precision",
   "tex": "P=\\frac{TP}{TP+FP}",
   "w": "Reliability of positive predictions; prioritise when false positives are costly."
  },
  {
   "ch": 9,
   "n": "Recall / sensitivity / TPR",
   "tex": "R=\\frac{TP}{TP+FN}",
   "w": "Coverage of actual positives; prioritise when false negatives are costly."
  },
  {
   "ch": 9,
   "n": "F1 score",
   "tex": "F_1=\\frac{2PR}{P+R}=\\frac{2TP}{2TP+FP+FN}",
   "w": "Harmonic mean of precision and recall."
  },
  {
   "ch": 9,
   "n": "Specificity and NPV",
   "tex": "\\text{Spec}=\\frac{TN}{TN+FP}\\quad \\text{NPV}=\\frac{TN}{TN+FN}",
   "w": "Negative-class recall; reliability of negative predictions."
  },
  {
   "ch": 9,
   "n": "False positive rate",
   "tex": "FPR=\\frac{FP}{FP+TN}=1-\\text{Spec}",
   "w": "x-axis of the ROC curve."
  },
  {
   "ch": 9,
   "n": "Silhouette coefficient",
   "tex": "s(i)=\\frac{b(i)-a(i)}{\\max\\{a(i),b(i)\\}}",
   "w": "Internal cluster validation, −1 to +1."
  },
  {
   "ch": 9,
   "n": "V-measure",
   "tex": "V=\\frac{2HC}{H+C}",
   "w": "External cluster validation: harmonic mean of homogeneity and completeness."
  },
  {
   "ch": 9,
   "n": "Calinski–Harabasz",
   "tex": "CH=\\frac{\\operatorname{Tr}(B)/(k-1)}{\\operatorname{Tr}(W)/(N-k)}",
   "w": "Between- vs within-cluster dispersion; higher is better."
  },
  {
   "ch": 9,
   "n": "MAE and MAPE",
   "tex": "MAE=\\tfrac1n\\sum|y-\\hat y|\\quad MAPE=\\tfrac{100\\%}{n}\\sum\\left|\\tfrac{y-\\hat y}{y}\\right|",
   "w": "Average absolute error; percentage error (undefined if y = 0)."
  },
  {
   "ch": 9,
   "n": "MSE and RMSE",
   "tex": "MSE=\\tfrac1n\\sum(y-\\hat y)^2\\quad RMSE=\\sqrt{MSE}",
   "w": "Squared error; punishes big misses; RMSE back in the original units."
  },
  {
   "ch": 9,
   "n": "Coefficient of determination",
   "tex": "R^2=1-\\frac{\\sum(y-\\hat y)^2}{\\sum(y-\\bar y)^2}",
   "w": "Variance explained versus predicting the mean."
  },
  {
   "ch": 9,
   "n": "Bias–variance decomposition",
   "tex": "E[(y-\\hat f)^2]=\\text{Bias}^2+\\text{Variance}+\\sigma^2",
   "w": "Why validation error is U-shaped in complexity."
  }
 ]
});
