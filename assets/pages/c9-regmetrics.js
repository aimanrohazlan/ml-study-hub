/* Chapter 9 lesson: Evaluating regression models */
ML.page("c9-regmetrics", {
 "story": {
  "t": "How wrong, on average, and in what units?",
  "html": "<p>A pharmacy chain forecasts monthly sales. \"Off by RM1,200 on average\" (MAE) is something a manager understands immediately. \"Off by 8%\" (MAPE) works across small and large branches. \"Explains 85% of the variation in sales\" (R²) shows how much better the model is than guessing the average. Same predictions, three ways to describe the error. Pick the one that fits the audience and the data.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Every numerical prediction leaves a <strong>residual</strong> $e=y-\\hat{y}$. Regression metrics summarise the residuals in different ways.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th class=\"num\">Actual y</th><th class=\"num\">Predicted ŷ</th><th class=\"num\">Residual</th></tr>\n<tr><td class=\"num\">100</td><td class=\"num\">110</td><td class=\"num\">−10</td></tr>\n<tr><td class=\"num\">200</td><td class=\"num\">190</td><td class=\"num\">+10</td></tr>\n<tr><td class=\"num\">300</td><td class=\"num\">330</td><td class=\"num\">−30</td></tr></table></div>"
  },
  {
   "t": "MAE and MAPE: absolute errors",
   "html": "$$MAE=\\frac{1}{n}\\sum|y-\\hat{y}|=\\frac{10+10+30}{3}=16.67$$\n$$MAPE=\\frac{100\\%}{n}\\sum\\left|\\frac{y-\\hat{y}}{y}\\right|=\\frac{10\\%+5\\%+10\\%}{3}=8.33\\%$$\n<p>MAE is in the target's own units and treats all errors equally (robust to outliers). MAPE is unit-free and easy to explain to managers, but it <strong>breaks when an actual value is 0</strong> and is inflated by small actual values.</p>"
  },
  {
   "t": "MSE and RMSE: squared errors",
   "html": "$$MSE=\\frac{1}{n}\\sum(y-\\hat{y})^2\\qquad RMSE=\\sqrt{MSE}$$\n<p>Squaring punishes large errors heavily. RMSE returns to the original units. Using residuals 1, 0, 1: MSE = (1 + 0 + 1)/3 = 0.667 and RMSE = √0.667 = <strong>0.8165</strong>. Lower is better for MAE, MSE, RMSE and MAPE, as long as you compare on the same dataset and target scale.</p>"
  },
  {
   "t": "Coefficient of determination R²",
   "html": "$$R^2=1-\\frac{\\sum(y-\\hat{y})^2}{\\sum(y-\\bar{y})^2}=1-\\frac{SSE}{SST}$$\n<p>The proportion of the target's variance explained by the model, compared with always predicting the mean.</p>\n<div class=\"cards\"><div class=\"card\"><span class=\"tag\">R² = 1</span><p>Perfect predictions</p></div><div class=\"card\"><span class=\"tag\">R² = 0</span><p>No better than predicting ȳ</p></div><div class=\"card\"><span class=\"tag\">R² &lt; 0</span><p>Worse than the mean baseline (possible on test data)</p></div></div>\n<div class=\"callout ex\"><span class=\"ttl\">Worked R²: actual 2, 4, 6; predicted 3, 4, 5</span><p>ȳ = 4. SSE = (2−3)² + (4−4)² + (6−5)² = 1 + 0 + 1 = 2. SST = (2−4)² + 0 + (6−4)² = 8. R² = 1 − 2/8 = <strong>0.75</strong>.</p></div>\n<p>A high <em>training</em> R² does not prove the model generalises; check it on test data.</p>"
  },
  {
   "t": "Which metric when?",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Metric</th><th>Meaning</th><th>Better</th></tr>\n<tr><td>MAE</td><td>Average absolute error, original units</td><td>Lower</td></tr>\n<tr><td>MSE</td><td>Mean squared error; punishes big misses</td><td>Lower</td></tr>\n<tr><td>RMSE</td><td>Squared-error scale, back in original units (Netflix Prize used RMSE)</td><td>Lower</td></tr>\n<tr><td>MAPE</td><td>Average percentage error; avoid when y can be 0</td><td>Lower</td></tr>\n<tr><td>R²</td><td>Fit compared to predicting the mean</td><td>Higher</td></tr></table></div>\n<div class=\"callout key\"><span class=\"ttl\">Accuracy vs RMSE (past final)</span><p><strong>Accuracy</strong> is for classification: the fraction of predictions whose class is exactly right. <strong>RMSE</strong> is for regression: the typical size of a numeric error, in the target's units (e.g. 0.87 stars on a 1–5 rating). Netflix predicted numeric ratings, so RMSE was the right metric.</p></div>"
  }
 ],
 "widgets": [
  {
   "vis": "regmetrics",
   "cap": "Lecture practice by default. Put an outlier in the predictions and see RMSE jump far more than MAE."
  }
 ],
 "scenarios": [
  {
   "q": "Two forecasting models: A has MAE 10, RMSE 12; B has MAE 10, RMSE 25.",
   "ask": "What does the difference tell you?",
   "a": "Same average error, but B's much larger RMSE means it makes some <strong>big misses</strong> (squaring punishes large errors). Prefer A if large errors are costly."
  },
  {
   "q": "Daily sales can be 0 on public holidays.",
   "ask": "Is MAPE safe here?",
   "a": "No: MAPE divides by the actual value, so y = 0 makes it <strong>undefined</strong>. Use MAE or RMSE."
  },
  {
   "q": "A model has R² = −0.3 on test data.",
   "ask": "What does that mean?",
   "a": "It does <strong>worse than predicting the mean</strong> of the target. It overfitted or is misspecified."
  }
 ],
 "exam": [
  "Write the formulas for MAE, MSE, RMSE, MAPE and R², and state whether higher or lower is better.",
  "Show a residual table (y, ŷ, e, |e|, e²) whenever you calculate; method marks come from the table.",
  "\"Accuracy vs RMSE\" (Netflix): accuracy suits class labels; RMSE suits numeric predictions and is in the target's units."
 ],
 "checks": [
  {
   "q": "Actual 10, 20, 30; predicted 12, 18, 33. Find MAE, MSE and RMSE.",
   "a": "Errors −2, +2, −3. MAE = (2 + 2 + 3)/3 = <strong>2.333</strong>. MSE = (4 + 4 + 9)/3 = 17/3 = <strong>5.667</strong>. RMSE = √5.667 = <strong>2.380</strong>."
  }
 ]
});
