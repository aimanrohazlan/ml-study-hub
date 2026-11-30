/* Chapter 5 subjective questions with model answers (src = past paper source) */
ML.page("c5-subjective", {
 "items": [
  {
   "q": "Differentiate classification and regression, giving TWO examples of each.",
   "m": 4,
   "a": "<p><strong>Classification</strong> predicts categorical class labels, which are discrete and unordered. Examples: spam vs not-spam email, and whether a tumour is malignant or benign.</p><p><strong>Regression</strong> predicts continuous numeric values. Examples: house price, and tomorrow's temperature or electricity demand.</p>"
  },
  {
   "q": "Using the Gini index, determine the best split for the \"students playing piano\" data: Gender (Female 10: 0.2 play/0.8 not; Male 20: 0.65/0.35), Plays other instrument (Yes 12: 0.42/0.58; No 18: 0.56/0.44), Class (8th 14: 0.43/0.57; 9th 16: 0.56/0.44).",
   "m": 8,
   "a": "<p>Using the Gini score Σp² (higher = purer):</p><ul><li>Gender: Female 0.2²+0.8² = 0.68; Male 0.65²+0.35² = 0.545. Weighted = (10/30)(0.68)+(20/30)(0.545) = <strong>0.59</strong>.</li><li>Other instrument: Yes 0.42²+0.58² ≈ 0.51; No 0.56²+0.44² ≈ 0.51. Weighted ≈ <strong>0.51</strong>.</li><li>Class: 8th ≈ 0.51; 9th ≈ 0.51. Weighted ≈ <strong>0.51</strong>.</li></ul><p>Gender has the highest Gini score, which equals the lowest Gini impurity (1 − 0.59 = 0.41 vs 0.49). Its sub-nodes are the most homogeneous, so the tree <strong>splits on Gender</strong>.</p>"
  },
  {
   "q": "Explain how a random forest makes predictions and where its randomness comes from. Why does it overfit less than a single decision tree?",
   "m": 6,
   "a": "<p><strong>Steps</strong>: (1) pick N random records with replacement (bootstrap); (2) build a decision tree on them; (3) repeat for the chosen number of trees; (4) for a new record, every tree predicts. Classification uses the <strong>majority vote</strong>, and regression uses the <strong>average</strong>.</p><p><strong>Randomness</strong>: (i) each tree sees a different bootstrap sample of rows; (ii) at each split, only a random subset of features is considered. The trees are therefore diverse and their errors less correlated.</p><p><strong>Less overfitting</strong>: a single deep tree has high variance and memorises noise. Averaging or voting over many decorrelated trees cancels individual errors, which reduces variance without much increase in bias.</p>"
  },
  {
   "q": "Explain the concepts of hyperplane, margin and support vectors in SVM. How does SVM handle data that is not linearly separable?",
   "m": 6,
   "a": "<p>The <strong>hyperplane</strong> is the decision boundary separating the classes (a line in 2-D, a plane in 3-D). The <strong>margin</strong> is the distance between the hyperplane and the nearest data points of each class. SVM chooses the hyperplane that <strong>maximises</strong> this margin for robustness. The <strong>support vectors</strong> are those nearest points, and only they define the hyperplane.</p><p><strong>Non-separable data</strong>: (1) a <em>soft margin</em> (parameter C) allows some points to be misclassified or inside the margin, ignoring outliers; (2) the <em>kernel trick</em> implicitly maps data to a higher-dimensional space where a linear separator exists (e.g. adding z = x²+y² for ring-shaped data), using kernels such as polynomial or RBF, which return inner products in that space.</p>"
  },
  {
   "q": "Using Naïve Bayes and the given counts, classify X = (Sunny, Cool, High, Weak, Weekend, Promotion=Yes). P(Yes)=6/10, P(No)=4/10. Likelihoods for Yes: 1/6, 3/6, 2/6, 3/6, 3/6, 4/6; for No: 3/4, 1/4, 3/4, 2/4, 2/4, 2/4.",
   "m": 8,
   "a": "<p><strong>Step 1, priors</strong>: P(Yes) = 0.6, P(No) = 0.4.</p><p><strong>Step 2, likelihoods</strong>: as given in the question.</p><p><strong>Step 3, posteriors</strong> (ignoring P(X), which is common to both):</p><p>P(Yes|X) ∝ (1/6)(3/6)(2/6)(3/6)(3/6)(4/6)(0.6) = 216/46656 × 0.6 ≈ <strong>0.00278</strong>.</p><p>P(No|X) ∝ (3/4)(1/4)(3/4)(2/4)(2/4)(2/4)(0.4) ≈ <strong>0.00703</strong>.</p><p>Since 0.00703 &gt; 0.00278, classify <strong>Buy = No</strong>. (Normalised, P(No|X) ≈ 0.72.)</p>"
  },
  {
   "q": "Why is Naïve Bayes called \"naïve\"? What is the zero-frequency problem and how is it solved?",
   "m": 4,
   "a": "<p>It is naïve because it assumes <strong>class-conditional independence</strong>: each predictor's effect on the class is independent of the other predictors, which is rarely true in practice.</p><p><strong>Zero-frequency problem</strong>: if a feature value never occurs with a class in training, its likelihood is 0, so the whole product of likelihoods (the posterior) becomes 0 regardless of the other evidence. <strong>Solution</strong>: Laplace (add-one) smoothing, which adds 1 to every count so that no probability is exactly zero.</p>"
  },
  {
   "q": "Describe the KNN algorithm. Why is it called a lazy, non-parametric learner, and why must features be scaled?",
   "m": 6,
   "a": "<p><strong>Algorithm</strong>: choose k; compute the distance (e.g. Euclidean $\\sqrt{\\sum(p_i-q_i)^2}$) from the new point to all training points; select the k nearest; assign the majority class (or the average for regression).</p><p><strong>Lazy</strong>: it builds no model during training. All training data is kept and used at prediction time, so training is fast and testing is slow and memory-costly. <strong>Non-parametric</strong>: it makes no assumption about the data distribution, and the structure comes from the data.</p><p><strong>Scaling</strong>: because KNN relies on distances, features with large ranges (e.g. income) dominate small-range features (e.g. age). Standardising puts all features on an equal footing.</p>"
  },
  {
   "q": "Explain the backpropagation algorithm, including the terms epoch, forward phase and backward phase.",
   "m": 6,
   "a": "<p>Backpropagation trains a neural network. Because the network has no a priori knowledge, the <strong>weights are initialised randomly</strong>. The algorithm then iterates through many cycles. Each full cycle over the training data is an <strong>epoch</strong>, and it continues until a stopping criterion is met (e.g. a target error or a maximum number of epochs).</p><p>Each epoch has: (1) a <strong>forward phase</strong>, where neurons are activated in sequence from the input layer to the output layer, applying each neuron's weights and activation function to produce an output; and (2) a <strong>backward phase</strong>, where the output is compared with the true target, the error is propagated backwards through the network, and the weights are adjusted (gradient descent) to reduce future error.</p>"
  },
  {
   "q": "Why can a single-layer perceptron not solve XOR? Show how a network with one hidden layer solves it.",
   "m": 6,
   "a": "<p>XOR outputs 1 for (0,1) and (1,0) and 0 for (0,0) and (1,1). These points are <strong>not linearly separable</strong>: no single straight line separates the 1s from the 0s, and a single perceptron can only draw one linear boundary.</p><p>With a hidden layer (step activation): h₁ = step(x₁ + x₂ − 0.5) computes OR, h₂ = step(x₁ + x₂ − 1.5) computes AND, and y = step(h₁ − h₂ − 0.5) outputs 1 only when OR is true and AND is false. Checking: (0,0) → 0, (0,1) → 1, (1,0) → 1, (1,1) → 0. The hidden layer creates new features in which the problem becomes linearly separable.</p>"
  },
  {
   "kind": "test",
   "src": "Test 2 Q12",
   "q": "KNN Pass/Fail with P1 (1, 2) Fail, P2 (4, 4) Pass, P3 (2, 3) Fail, P4 (6, 5) Pass, P5 (3, 5) Pass. Predict X = (3, 3) with k = 3 and Euclidean distance: (a) the distances, (b) the three nearest, (c) the majority vote.",
   "m": 5,
   "a": "<p><strong>(a)</strong> d(P1) = √((1−3)² + (2−3)²) = √5 = <strong>2.236</strong>; d(P2) = √(1 + 1) = <strong>1.414</strong>; d(P3) = √(1 + 0) = <strong>1.000</strong>; d(P4) = √(9 + 4) = <strong>3.606</strong>; d(P5) = √(0 + 4) = <strong>2.000</strong>.</p><p><strong>(b)</strong> P3 (1.000, Fail), P2 (1.414, Pass), P5 (2.000, Pass).</p><p><strong>(c)</strong> Pass 2, Fail 1 → <strong>Pass</strong>.</p>"
  },
  {
   "kind": "test",
   "src": "Test 2 Q13",
   "q": "Naïve Bayes: Buy = Yes (6 customers: Promotion = Yes 5, Weekend = Yes 4); Buy = No (4: Promotion 1, Weekend 3). Classify Promotion = Yes, Weekend = Yes: (a) priors, (b) unnormalised posteriors, (c) predicted class.",
   "m": 5,
   "a": "<p><strong>(a)</strong> P(Yes) = 6/10 = <strong>0.600</strong>; P(No) = 4/10 = <strong>0.400</strong>.</p><p><strong>(b)</strong> Score(Yes) = 0.6 × (5/6) × (4/6) = 0.6 × 0.833 × 0.667 = <strong>0.333</strong>. Score(No) = 0.4 × (1/4) × (3/4) = <strong>0.075</strong>.</p><p><strong>(c)</strong> 0.333 &gt; 0.075 → <strong>Buy = Yes</strong> (normalised 0.333/0.408 = 81.6%).</p>"
  },
  {
   "kind": "test",
   "src": "Test 2 Q14",
   "q": "Decision tree root split: A = (5, 1) | (1, 3); B = (4, 1) | (2, 3) as (Pass, Fail). (a) Weighted Gini of A. (b) Weighted Gini of B. (c) The preferred split, with justification.",
   "m": 5,
   "a": "<p><strong>(a)</strong> Left: 1 − (5/6)² − (1/6)² = 1 − 0.694 − 0.028 = 0.278. Right: 1 − (1/4)² − (3/4)² = 1 − 0.0625 − 0.5625 = 0.375. Weighted = (6/10)(0.278) + (4/10)(0.375) = 0.167 + 0.150 = <strong>0.317</strong>.</p><p><strong>(b)</strong> Left: 1 − (4/5)² − (1/5)² = 0.320. Right: 1 − (2/5)² − (3/5)² = 0.480. Weighted = 0.5(0.320) + 0.5(0.480) = <strong>0.400</strong>.</p><p><strong>(c)</strong> <strong>Split A</strong>: its lower weighted Gini (0.317 &lt; 0.400) means purer child nodes, so it separates Pass and Fail better.</p>"
  },
  {
   "kind": "final",
   "src": "May 2024 Q3",
   "q": "Golf dataset (14 days): Outlook Rainy → Yes 2 / No 3; Overcast → Yes 4 / No 0; Sunny → Yes 3 / No 2; Play: Yes 9, No 5. (i) Frequency table for Outlook. (ii) Likelihood table. (iii) Posterior probability for each outlook. (iv) ONE advantage and ONE disadvantage.",
   "m": 20,
   "a": "<p><strong>(i) Frequency table</strong></p><div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Outlook</th><th class=\"num\">Yes</th><th class=\"num\">No</th><th class=\"num\">Total</th></tr><tr><td>Rainy</td><td class=\"num\">2</td><td class=\"num\">3</td><td class=\"num\">5</td></tr><tr><td>Overcast</td><td class=\"num\">4</td><td class=\"num\">0</td><td class=\"num\">4</td></tr><tr><td>Sunny</td><td class=\"num\">3</td><td class=\"num\">2</td><td class=\"num\">5</td></tr><tr><td>Total</td><td class=\"num\">9</td><td class=\"num\">5</td><td class=\"num\">14</td></tr></table></div><p><strong>(ii) Likelihood table</strong>: P(Rainy|Yes) = 2/9, P(Rainy|No) = 3/5; P(Overcast|Yes) = 4/9, P(Overcast|No) = 0/5; P(Sunny|Yes) = 3/9, P(Sunny|No) = 2/5. Priors P(Yes) = 9/14 = 0.643, P(No) = 5/14 = 0.357. Evidence P(Rainy) = 5/14, P(Overcast) = 4/14, P(Sunny) = 5/14.</p><p><strong>(iii) Posteriors</strong> $P(c\\mid x)=P(x\\mid c)P(c)/P(x)$:</p><ul><li>Rainy: P(Yes|Rainy) = (2/9)(9/14)/(5/14) = 2/5 = <strong>0.40</strong>; P(No|Rainy) = (3/5)(5/14)/(5/14) = <strong>0.60</strong> → No.</li><li>Overcast: P(Yes|Overcast) = (4/9)(9/14)/(4/14) = <strong>1.00</strong>; P(No|Overcast) = <strong>0</strong> → Yes (a zero likelihood; Laplace smoothing would avoid exact 0).</li><li>Sunny: P(Yes|Sunny) = (3/9)(9/14)/(5/14) = 3/5 = <strong>0.60</strong>; P(No|Sunny) = <strong>0.40</strong> → Yes.</li></ul><p><strong>(iv)</strong> Advantage: simple and fast, works well with small data and many features. Disadvantage: assumes features are independent given the class (rarely true), and the zero-frequency problem (Overcast/No = 0) needs smoothing.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2024 Q3(c)",
   "q": "Using the classic weather table (Outlook, Temperature, Humidity, Wind; Play Yes 9, No 5), (i) describe the operation of Naïve Bayes and apply it to classify Today = (Sunny, Cool, High, Windy = True); (ii) give TWO scenarios where NB performs well and one where it struggles.",
   "m": 11,
   "a": "<p><strong>(i)</strong> NB applies Bayes' theorem with class-conditional independence: $P(c\\mid X)\\propto P(c)\\prod_i P(x_i\\mid c)$. Build frequency and likelihood tables per feature, multiply the likelihoods by the prior for each class, and choose the largest. From the table: P(Sunny|Yes) = 2/9, P(Cool|Yes) = 3/9, P(High|Yes) = 3/9, P(True|Yes) = 3/9; P(Sunny|No) = 3/5, P(Cool|No) = 1/5, P(High|No) = 4/5, P(True|No) = 3/5.</p><p>Yes: (9/14)(2/9)(3/9)(3/9)(3/9) = 0.643 × 0.00823 = <strong>0.00529</strong>. No: (5/14)(3/5)(1/5)(4/5)(3/5) = 0.357 × 0.0576 = <strong>0.02057</strong>. Normalised P(No|X) = 0.02057/0.02586 = 79.5% → <strong>Play = No</strong>.</p><p><strong>(ii) Performs well</strong>: (1) text classification and spam filtering, where there are many word features and the speed is valuable; (2) small datasets or real-time prediction (e.g. a quick sentiment tagger or a medical triage first pass). <strong>Struggles</strong>: when features are strongly correlated (e.g. temperature and humidity, or duplicated features), because the independence assumption double-counts evidence; also with unseen feature values (zero frequency) and when well-calibrated probabilities are required.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2022 Q3(c)(d)",
   "q": "An MLP has inputs x₁, x₂, hidden neurons H₁, H₂ and output y, with weights x₁→H₁ = −4.8, x₁→H₂ = 4.6, x₂→H₁ = 5.1, x₂→H₂ = −5.2, θH₁ = −2.6, θH₂ = −3.2, H₁→y = 5.9, H₂→y = 5.2, θy = −2.7. Determine the outputs for x₁ = 0.5, x₂ = 0.8 (sigmoid activation).",
   "m": 12,
   "a": "<p>Using net = Σwx + θ and $\\sigma(z)=1/(1+e^{-z})$:</p><p><strong>H₁</strong>: net = 0.5(−4.8) + 0.8(5.1) + (−2.6) = −2.4 + 4.08 − 2.6 = <strong>−0.92</strong>; H₁ = σ(−0.92) = 1/(1 + e^0.92) = 1/(1 + 2.509) = <strong>0.2850</strong>.</p><p><strong>H₂</strong>: net = 0.5(4.6) + 0.8(−5.2) + (−3.2) = 2.3 − 4.16 − 3.2 = <strong>−5.06</strong>; H₂ = σ(−5.06) = 1/(1 + 157.6) = <strong>0.0063</strong>.</p><p><strong>y</strong>: net = 0.2850(5.9) + 0.0063(5.2) + (−2.7) = 1.6815 + 0.0328 − 2.7 = <strong>−0.9857</strong>; y = σ(−0.9857) = <strong>0.2717</strong>.</p><p>If y is a class probability, 0.27 &lt; 0.5 → class 0. (If the paper defines θ as a threshold subtracted, net = Σwx − θ; state your convention and apply it consistently, e.g. with the widget's \"Σwx − θ\" option.)</p>"
  },
  {
   "kind": "final",
   "src": "April 2025 Q4(b)",
   "q": "Develop an MLP to predict crude-oil price from inflation rate, interest rate and supply level. (i) Illustrate the network with all layers. (ii) Using random weights, illustrate how it generates the output. (iii) Explain how cross-validation improves its training performance.",
   "m": 15,
   "a": "<p><strong>(i)</strong> Input layer: 3 neurons (inflation x₁, interest x₂, supply x₃, standardised). Hidden layer: e.g. 2 neurons with sigmoid (or ReLU) activation, fully connected to the inputs. Output layer: 1 neuron with <strong>linear</strong> activation giving the price. Draw circles for each neuron, arrows labelled with weights, and a bias for each hidden and output neuron.</p><p><strong>(ii)</strong> Example: x = (0.5, 0.2, 0.8); weights to H₁ = (0.4, −0.3, 0.6), b₁ = 0.1; to H₂ = (−0.2, 0.5, 0.1), b₂ = 0; output weights (1.2, 0.8), b_o = 0.5.</p><ul><li>H₁: net = 0.2 − 0.06 + 0.48 + 0.1 = 0.72 → σ = 0.673.</li><li>H₂: net = −0.1 + 0.1 + 0.08 + 0 = 0.08 → σ = 0.520.</li><li>Output (linear): 1.2(0.673) + 0.8(0.520) + 0.5 = 0.807 + 0.416 + 0.5 = <strong>1.723</strong> (scaled price; invert the target scaling to get USD/barrel).</li></ul><p>Training then compares the prediction with the true price (MSE loss) and backpropagation updates every weight by gradient descent over many epochs.</p><p><strong>(iii)</strong> k-fold (or, for time-ordered prices, time-series) cross-validation trains the MLP on k−1 folds and validates on the remaining fold, k times. The mean validation error gives a reliable estimate for choosing hidden-layer size, learning rate, epochs and regularisation (with grid or random search), and early stopping on validation error prevents overfitting to a single split.</p>"
  },
  {
   "kind": "final",
   "src": "May 2022 Q4(a)",
   "q": "KNN is a non-parametric, lazy learning algorithm. Elaborate its operating principle with reference to data points of Class A (stars) and Class B (triangles).",
   "m": 6,
   "a": "<p><strong>Non-parametric</strong>: it assumes no form for the data distribution. <strong>Lazy</strong>: no model is built during training; the training points are simply stored, and computation happens at prediction time.</p><ol><li>Choose k (odd, e.g. 3) and a distance measure (Euclidean).</li><li>For a new point, compute its distance to every stored star and triangle (after scaling the axes).</li><li>Sort the distances and take the k nearest neighbours.</li><li>Majority vote: if 2 of the 3 nearest are triangles, predict Class B (for regression, average their values).</li></ol><p>In the figure the stars cluster top-left and the triangles bottom-right, so a query near the boundary takes the class of whichever group dominates its k nearest neighbours. Small k gives a jagged, noise-sensitive boundary; large k gives a smoother but possibly over-general one.</p>"
  },
  {
   "kind": "final",
   "src": "May 2022 Q4(b), Sept 2024 Q4(b), Sept 2023 Q3(b)(i)",
   "q": "Create a dummy dataset with 2 independent variables and 1 dependent variable and develop a multiple regression model with suitable weights to predict the dependent variable (e.g. CO₂ from engine volume and weight, or drone power from wind speed and altitude).",
   "m": 7,
   "a": "<p><strong>Dataset</strong> (CO₂ example):</p><div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th class=\"num\">Volume x₁ (cm³)</th><th class=\"num\">Weight x₂ (kg)</th><th class=\"num\">CO₂ y (g/km)</th></tr><tr><td class=\"num\">1000</td><td class=\"num\">790</td><td class=\"num\">99</td></tr><tr><td class=\"num\">1200</td><td class=\"num\">929</td><td class=\"num\">95</td></tr><tr><td class=\"num\">1000</td><td class=\"num\">865</td><td class=\"num\">95</td></tr><tr><td class=\"num\">1600</td><td class=\"num\">1150</td><td class=\"num\">105</td></tr><tr><td class=\"num\">1400</td><td class=\"num\">1100</td><td class=\"num\">102</td></tr></table></div><p><strong>Model</strong>: $\\hat{y}=b_0+b_1x_1+b_2x_2$. Least squares (minimise Σ(y − ŷ)²) estimates the weights, e.g. ŷ = 79.69 + 0.0078x₁ + 0.0076x₂ (the well-known fit on the full cars dataset).</p><p><strong>Prediction</strong> for a 1,300 cm³, 1,000 kg car: 79.69 + 0.0078(1,300) + 0.0076(1,000) = 79.69 + 10.14 + 7.6 = <strong>97.43 g/km</strong>.</p><p><strong>Interpretation</strong>: each extra 1 kg adds 0.0076 g/km holding volume constant. Steps: split the data, fit with <code>LinearRegression().fit(X, y)</code>, evaluate with R² and RMSE on test data, and check the residuals. For the drone: y = battery power, x₁ = wind speed, x₂ = altitude, same procedure.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2023 Q3(b)(ii), May 2022 Q4(b)(ii)",
   "q": "Discuss how grid search and K-fold cross-validation can be applied in optimising the (multiple regression) model.",
   "m": 8,
   "a": "<p><strong>Grid search</strong> defines candidate values for the model's hyperparameters, e.g. polynomial degree {1, 2, 3}, regularisation α {0.01, 0.1, 1, 10} for Ridge/Lasso, and fit_intercept {True, False}, then evaluates every combination.</p><p><strong>K-fold CV</strong> evaluates each combination fairly: split the training data into k = 5 folds; for each fold, train on 4 and compute RMSE on the 5th; average the 5 RMSEs. This uses all the data for both training and validation and reduces dependence on one split.</p><p><strong>Process</strong>: <code>GridSearchCV(Ridge(), {'alpha': [0.01, 0.1, 1, 10]}, cv=5, scoring='neg_root_mean_squared_error')</code> → choose the combination with the lowest mean CV RMSE → refit on all training data → report test RMSE and R² once. This finds the complexity that balances bias and variance and avoids overfitting the CO₂ data.</p>"
  },
  {
   "kind": "final",
   "src": "May 2022 Q3(d)",
   "q": "FIGURE Q3 shows three data samples with two tags (red and blue). Using SVM, determine and justify the optimal hyperplane for each.",
   "m": 6,
   "a": "<p><strong>Sample 1</strong> (two well-separated groups): a <strong>linear hard-margin</strong> hyperplane, the straight line midway between the classes that maximises the margin; only the closest points (support vectors) define it.</p><p><strong>Sample 2</strong> (separable but closer or with slight overlap): a <strong>linear soft-margin</strong> SVM; the C parameter trades margin width against misclassified points. A smaller C gives a wider, more general margin.</p><p><strong>Sample 3</strong> (one class surrounded by the other, not linearly separable): use the <strong>kernel trick</strong> (RBF or polynomial) to map the points into a higher-dimensional space (e.g. adding r² = x² + y²) where a flat hyperplane separates them. In the original space this appears as a circular boundary.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q2(a)",
   "q": "Discuss ensemble algorithms for predictive analytics based on the Netflix Prize case (107 algorithms, SVD + RBM blend).",
   "m": 6,
   "a": "<p>An <strong>ensemble</strong> combines several models so that their individual errors cancel out, giving better accuracy and robustness than any single model. BellKor's winning solution blended <strong>107 algorithms</strong>, reaching RMSE 0.8712 (a 10.06% improvement over Cinematch).</p><ul><li><strong>Bagging</strong> (e.g. random forest): train models on bootstrap samples and average them, which reduces variance.</li><li><strong>Boosting</strong> (e.g. gradient-boosted trees): train models sequentially, each correcting the previous ones' errors, which reduces bias.</li><li><strong>Stacking / blending</strong> (Netflix): different model types, here <strong>SVD</strong> matrix factorisation (latent user and movie embeddings), <strong>RBMs</strong> (restricted Boltzmann machines for collaborative filtering) and KNN post-processing, are combined with a weighted linear blend learned on a hold-out set. Even a linear combination of just SVD + RBM reduced the RMSE to about 0.88, because the models make different kinds of errors.</li></ul><p>Trade-offs: higher accuracy, but more compute, more complexity and less interpretability. Netflix never deployed the full 107-model blend, partly because the engineering cost outweighed the accuracy gain.</p>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q3",
   "q": "Dengue: forecast demand for medical supplies, clinic staffing and hospital beds four weeks ahead. (a) THREE factors affecting ensemble performance. (b) The operation of a selected ensemble model. (c) TWO evaluation metrics. (d) TWO improvement strategies for accuracy or interpretability.",
   "m": 20,
   "a": "<p><strong>(a)</strong> (1) <strong>Data quality and features</strong>: noisy case reports, missing weeks and noisy social-media text limit any ensemble. Engineered lag features (cases 1–4 weeks ago, rainfall lags) matter a lot. (2) <strong>Diversity of base learners</strong>: ensembles gain only if the members make different errors; bootstrap sampling and random feature subsets create diversity. (3) <strong>Hyperparameters</strong>: number of trees, tree depth, minimum leaf size and max features control the bias/variance balance; too-deep trees can still overfit small district datasets. Also: temporal validation, class or region imbalance, and the forecast horizon.</p><p><strong>(b) Random forest regression</strong>: (1) build features per district-week: temperature, humidity, population density, school attendance, symptom-mention counts (TF-IDF or counts), current stock and staff-hours, lagged cases. (2) Draw T bootstrap samples of the training weeks. (3) Grow a regression tree on each, choosing at every split the best of a random subset of features by variance reduction (MSE). (4) For a new week, each tree predicts the demand four weeks ahead. (5) The forest <strong>averages</strong> the T predictions (e.g. beds needed = mean of 300 trees). Out-of-bag rows give a built-in validation estimate. A separate model (or a multi-output forest) handles supplies, staffing and beds.</p><p><strong>(c)</strong> <strong>RMSE</strong> (penalises large under-forecasts of beds) and <strong>MAE</strong> or MAPE (average error in beds/supplies). R² also works.</p><p><strong>(d)</strong> (1) <strong>Hyperparameter tuning</strong> with grid or random search under time-series cross-validation, plus richer lag and rolling features, for accuracy. (2) <strong>Interpretability</strong>: feature importance or SHAP / partial dependence plots to show officials which drivers (rainfall, mentions) raise demand, or switch to gradient boosting with monotonic constraints. Also: stack the forest with an LSTM for temporal patterns.</p>"
  }
 ]
});
