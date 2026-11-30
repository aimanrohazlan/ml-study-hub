/* Chapter 2 lesson: Encoding categories & scaling */
ML.page("c2-encode", {
 "story": {
  "t": "Models only speak numbers",
  "html": "<p>A model cannot multiply \"Credit Card\" by a weight. Categories must become numbers, but carefully. Code E-wallet = 1, Debit = 2, Credit = 3, Cash = 4 and the model thinks Cash is \"four times\" E-wallet. One-hot encoding avoids that false order. And when income runs into thousands while age stays below 100, scaling stops the bigger number from dominating every distance.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">ML algorithms run on mathematics. They need <strong>numbers, not text</strong>. How do we turn categories into numbers without confusing the algorithm?</p>\n\n<div class=\"vs\">\n<div><h5>Label encoding</h5><p>Assigns a single integer to each class: Red → 0, Blue → 1, Green → 2.</p><p class=\"small\"><strong>Risk</strong>: the model may assume Green (2) is \"greater than\" Red (0).</p></div>\n<div><h5>One-hot encoding</h5><p>A binary column for each class: Red [1,0,0], Blue [0,1,0], Green [0,0,1].</p><p class=\"small\"><strong>Benefit</strong>: no implied order, so it's best for <strong>nominal</strong> data.</p></div>\n</div>\n<pre><code>df[\"user_code\"] = df[\"user_type\"].map({\"a\":1, \"b\":2, \"c\":3})   # careful: implies order\npd.get_dummies(df, columns=[\"user_type\"])                        # one-hot (indicator variables)</code></pre>"
  },
  {
   "t": "Why feature scaling?",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Age</th><th>Income</th></tr><tr><td>25</td><td>45,000</td></tr><tr><td>30</td><td>55,000</td></tr></table></div>\n<p>Distance-based algorithms (KNN, SVM) compute differences between points. Income (difference 10,000) completely <strong>dominates</strong> age (difference 5) just because its raw numbers are larger. Scaling (normalisation) puts all features on <strong>equal footing</strong>.</p>\n\n<div class=\"two\">\n<div class=\"card\"><h5>Min–max scaling</h5><p>Compresses values into [0, 1].</p>$$x' = \\frac{x - x_{min}}{x_{max} - x_{min}}$$</div>\n<div class=\"card\"><h5>Standardisation (z-score)</h5><p>Centres at mean 0 with standard deviation 1.</p>$$z = \\frac{x - \\mu}{\\sigma}$$</div>\n</div>\n<p class=\"small muted\">Other options: rescaling, unit scaling, robust scaling (Chapter 4 covers these in depth).</p>"
  }
 ],
 "widgets": [
  {
   "vis": "encoder",
   "cap": "See label vs one-hot encoding side by side."
  },
  {
   "vis": "scale1",
   "cap": "Test 2 Q11 by default: min-max and z-score for one new value."
  }
 ],
 "scenarios": [
  {
   "q": "Education level: Diploma < Degree < Master < PhD.",
   "ask": "Which encoding?",
   "a": "<strong>Ordinal (label) encoding</strong> 0–3 preserves the real order."
  },
  {
   "q": "Payment method: E-wallet, Debit, Credit, Cash.",
   "ask": "Which encoding?",
   "a": "<strong>One-hot</strong>: four 0/1 columns (or three with drop-first). Nominal, no order."
  },
  {
   "q": "K-means on income (RM) and age.",
   "ask": "Is scaling needed?",
   "a": "<strong>Yes</strong>: distances would be dominated by income. Standardise both features first."
  }
 ],
 "exam": [
  "Nominal → one-hot; ordinal → ordered integer codes. Give a mini table as your example.",
  "Scaling matters for distance- and gradient-based models (KNN, K-means, SVM, neural networks), not for trees.",
  "Write the formulas for min-max and z-score with a worked number."
 ],
 "checks": [
  {
   "q": "Test 2 Q11: values 20–60, x = 45, mean 40, std 14.14. Min-max and z-score?",
   "a": "Min-max = (45 − 20)/(60 − 20) = 25/40 = <strong>0.625</strong>. z = (45 − 40)/14.14 = <strong>0.354</strong>. With extreme outliers, use the <strong>robust scaler</strong>."
  },
  {
   "q": "why might one-hot encoding be required for a \"Colour\" feature?",
   "a": "<p>To stop the algorithm assuming a false numeric order (e.g. Red &lt; Blue &lt; Green) that label encoding would introduce.</p>"
  },
  {
   "q": "ages 20, 30, 60. Min–max scale 30.",
   "a": "<p>(30 − 20) / (60 − 20) = 10/40 = <strong>0.25</strong>.</p>"
  }
 ]
});
