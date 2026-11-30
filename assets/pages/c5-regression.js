/* Chapter 5 lesson: Regression models */
ML.page("c5-regression", {
 "story": {
  "t": "Drawing the best line through the cloud",
  "html": "<p>Plot study hours against exam marks and the points form a rough upward band. Linear regression draws the one straight line that makes the <strong>squared vertical errors</strong> as small as possible. Add more inputs (engine volume and weight to predict CO₂) and the line becomes a plane: multiple regression. Squash the output through a sigmoid and you get logistic regression, which, despite its name, is a classifier.</p>"
 },
 "tabs": [
  {
   "t": "Linear regression",
   "html": "<p>Models the relationship between a dependent variable Y and one or more independent variables X using a <strong>best-fit straight line</strong> (the regression line):</p>\n$$Y = mX + c \\qquad (m=\\text{slope},\\ c=\\text{intercept})$$\n\n<h4>Residuals and least squares</h4>\n<p>A <strong>residual</strong> is the prediction error for one point: $e_i = y_i - \\hat y_i$. <strong>Ordinary least squares</strong> picks m and c to minimise the sum of squared residuals:</p>\n$$\\text{SSE}=\\sum_{i}(y_i-\\hat y_i)^2$$\n<p>Squaring makes errors positive and penalises large errors more.</p>\n\n\n<div class=\"callout ex\"><span class=\"ttl\">Worked example: study hours</span>Suppose the trained model is $\\hat y = 5x + 40$ (exam score from hours studied). For x = 6 hours: $\\hat y = 5(6)+40 = 70$. If the student actually scored 74, the residual is 74 − 70 = <strong>+4</strong> (the model under-predicted). Interpretation: each extra hour adds 5 marks, and 0 hours predicts 40.</div>"
  },
  {
   "t": "Multiple regression",
   "html": "<p>Like linear regression but with <strong>two or more independent variables</strong>: $\\hat y = b_0 + b_1x_1 + b_2x_2 + \\dots$. Example: predict a car's <strong>CO₂</strong> from engine <strong>Volume</strong> <em>and</em> <strong>Weight</strong>.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Car</th><th class=\"num\">Volume</th><th class=\"num\">Weight</th><th class=\"num\">CO₂</th></tr>\n<tr><td>Toyota Aygo</td><td class=\"num\">1000</td><td class=\"num\">790</td><td class=\"num\">99</td></tr>\n<tr><td>Mitsubishi Space Star</td><td class=\"num\">1200</td><td class=\"num\">1160</td><td class=\"num\">95</td></tr>\n<tr><td>Skoda Citigo</td><td class=\"num\">1000</td><td class=\"num\">929</td><td class=\"num\">95</td></tr>\n<tr><td>Fiat 500</td><td class=\"num\">900</td><td class=\"num\">865</td><td class=\"num\">90</td></tr>\n<tr><td>Mini Cooper</td><td class=\"num\">1500</td><td class=\"num\">1140</td><td class=\"num\">105</td></tr>\n<tr><td>VW Up!</td><td class=\"num\">1000</td><td class=\"num\">929</td><td class=\"num\">105</td></tr></table></div>\n<pre><code>regr = linear_model.LinearRegression().fit(df[[\"Weight\", \"Volume\"]], df[\"CO2\"])\nregr.predict([[2300, 1300]])</code></pre>"
  },
  {
   "t": "Polynomial regression",
   "html": "<p>Fits a <strong>curve</strong> for non-linear data: $\\hat y = b_0 + b_1x + b_2x^2 + \\dots + b_nx^n$. It's still linear in the coefficients, so it's solved with linear regression on polynomial features.</p>\n<div class=\"vs\"><div><h5>Multiple regression</h5><p>Several <em>different</em> input variables, each to power 1.</p></div><div><h5>Polynomial regression</h5><p>One variable raised to <em>several powers</em> (x, x², x³…).</p></div></div>\n<div class=\"callout trap\"><span class=\"ttl\">Polynomial curves and overfitting</span>A low degree underfits curved data. A very high degree passes through every training point, follows the noise and generalises badly. Pick the degree that does best on <strong>validation</strong> data (try the slider in Chapter 1's fit demo).</div>"
  },
  {
   "t": "Logistic regression: a classifier, despite its name",
   "html": "<p>A statistical method for predicting <strong>binary</strong> (dichotomous, two-class) outcomes such as cancer yes/no or fraud/legit. It computes the <strong>probability</strong> of the event by passing a linear score through the <strong>sigmoid</strong>:</p>\n$$\\sigma(z)=\\frac{1}{1+e^{-z}},\\qquad z=b_0+b_1x_1+\\dots$$\n<p>σ maps any real number into (0, 1). If σ(z) ≥ 0.5, predict class 1, otherwise class 0. At z = 0, σ = 0.5.</p>\n\n\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Model</th><th>Output</th><th>Shape</th></tr>\n<tr><td>Linear</td><td>Continuous</td><td>Straight line</td></tr><tr><td>Multiple</td><td>Continuous</td><td>Plane / hyperplane (many inputs)</td></tr>\n<tr><td>Polynomial</td><td>Continuous</td><td>Curve</td></tr><tr><td>Logistic</td><td>Probability → class</td><td>S-shaped sigmoid</td></tr></table></div>"
  }
 ],
 "widgets": [
  {
   "vis": "linreg"
  },
  {
   "vis": "sigmoid"
  }
 ],
 "scenarios": [
  {
   "q": "CO₂ = 79.69 + 0.0078·Volume + 0.0076·Weight (a fitted model). A car has volume 1,300 cm³ and weight 1,000 kg.",
   "ask": "Predict CO₂.",
   "a": "79.69 + 0.0078(1,300) + 0.0076(1,000) = 79.69 + 10.14 + 7.6 = <strong>97.43 g/km</strong>."
  },
  {
   "q": "Logistic regression gives z = −1.",
   "ask": "Probability and class?",
   "a": "σ(−1) = 1/(1 + e¹) = <strong>0.269</strong> < 0.5, so <strong>class 0</strong>."
  },
  {
   "q": "Data curve up, then flatten.",
   "ask": "Which regression?",
   "a": "<strong>Polynomial regression</strong> (e.g. degree 2), still linear in its coefficients. Check for overfitting at high degrees."
  }
 ],
 "exam": [
  "Multiple regression question (May 2022, Sept 2024): create a dummy dataset with 2 inputs and 1 output, write ŷ = b₀ + b₁x₁ + b₂x₂, show weights and one prediction, and mention least squares fitting and R²/RMSE evaluation.",
  "Write the OLS objective: minimise Σ(y − ŷ)².",
  "Logistic: σ(z) = 1/(1 + e^(−z)), threshold 0.5. It is a classifier."
 ],
 "checks": [
  {
   "q": "Fit y = mx + c through (1, 3) and (3, 7). Then predict x = 5.",
   "a": "m = (7 − 3)/(3 − 1) = 2, c = 3 − 2(1) = 1. y = 2(5) + 1 = <strong>11</strong>."
  },
  {
   "q": "z = 2 in logistic regression. Probability and class?",
   "a": "<p>σ(2) = 1/(1+e^−2) ≈ 0.881 ≥ 0.5, so <strong>class 1</strong>.</p>"
  }
 ]
});
