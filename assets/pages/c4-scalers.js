/* Chapter 4 lesson: Standard, min–max & robust scalers */
ML.page("c4-scalers", {
 "story": {
  "t": "Three rulers for three kinds of data",
  "html": "<p>Min-max scaling squeezes data into [0, 1]. That works until one value is 19,000 while the rest are below 1,300: then everything normal is crushed near 0. Standardisation centres on the mean with unit spread, which is better but still pulled by outliers. The robust scaler uses the median and IQR and simply ignores the extreme tail. Choose the ruler that fits the data.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">StandardScaler · z-score</span>$$z=\\frac{x-\\mu}{\\sigma}$$<p class=\"small\">Removes the mean and scales to unit variance (\"centering scaling\"). Result: mean 0, std 1. A z of +2.23 means 2.23 standard deviations above the mean.</p></div>\n<div class=\"card\"><span class=\"tag\">MinMaxScaler</span>$$x'=\\frac{x-\\min(x)}{\\max(x)-\\min(x)}$$<p class=\"small\">Squeezes values into [0, 1]: max → 1, min → 0. <strong>Sensitive to outliers</strong>, because one huge value compresses everything else near 0.</p></div>\n<div class=\"card\"><span class=\"tag\">RobustScaler</span>$$x'=\\frac{x-\\text{median}(x)}{\\text{IQR}}$$<p class=\"small\">IQR = Q3 − Q1. Uses statistics that <strong>outliers don't affect</strong>. Outliers remain large rather than squashing other values.</p></div>\n</div>\n\n<pre><code>from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler\nviews = df[[\"views\"]].values.astype(float)\ndf[\"zscore\"] = StandardScaler().fit_transform(views)\ndf[\"minmax\"] = MinMaxScaler().fit_transform(views)\ndf[\"robust\"] = RobustScaler().fit_transform(views)</code></pre>\n\n\n\n<div class=\"callout note\"><span class=\"ttl\">About the lecture table</span>The slide's table gives z = −0.48/−0.44 for 25/300 and robust = 1.11/18.43 for 1,295/19,000. Recomputing on the six values shown gives −0.49/−0.45 and 1.09/18.18. The small differences come from rounding and quartile conventions. The interpretation is identical.</div>"
  },
  {
   "t": "Decision guide",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Situation</th><th>Use</th></tr>\n<tr><td>Roughly normal data; algorithms that assume centred data (SVM, logistic regression, PCA, NNs)</td><td><strong>StandardScaler</strong></td></tr>\n<tr><td>Need bounded [0,1] values (e.g. pixel intensities, NN inputs); no extreme outliers</td><td><strong>MinMaxScaler</strong></td></tr>\n<tr><td>Data has significant outliers</td><td><strong>RobustScaler</strong></td></tr>\n<tr><td>Strong right skew</td><td>Log / Box-Cox first (Ch. 3), then scale</td></tr>\n</table></div>"
  }
 ],
 "widgets": [
  {
   "vis": "scalers"
  },
  {
   "vis": "scale1",
   "cap": "Test 2 Q11 by default. Add an outlier (e.g. 600) to the training values and compare all three results."
  }
 ],
 "scenarios": [
  {
   "q": "Pixel intensities 0–255 for a neural network.",
   "ask": "Which scaler?",
   "a": "<strong>Min-max</strong> to [0, 1] (divide by 255). The range is bounded and known, with no outliers."
  },
  {
   "q": "Household income with a few billionaires.",
   "ask": "Which scaler?",
   "a": "<strong>Robust scaler</strong> (median, IQR), possibly after a log transform."
  },
  {
   "q": "Roughly normal exam scores for logistic regression.",
   "ask": "Which scaler?",
   "a": "<strong>Standard (z-score)</strong>: mean 0, standard deviation 1."
  }
 ],
 "exam": [
  "Three scalers with formula, merit and demerit: min-max (bounded range; outlier-sensitive), standard (centred, unit variance; outliers still affect the mean and SD), robust (median/IQR; resists outliers, but no fixed range).",
  "Test 2-style calculation: show the formula, then the substitution, then the answer to 3 decimal places.",
  "For \"highly chaotic data with outliers\", min-max is problematic and the robust scaler is the answer."
 ],
 "checks": [
  {
   "q": "Values 10, 20, 30, 40, 1,000; x = 30. Min-max of x? Robust (median 30, IQR 20) of x?",
   "a": "Min-max = (30 − 10)/(1,000 − 10) = <strong>0.020</strong>, crushed by the outlier. Robust = (30 − 30)/20 = <strong>0</strong>, sitting in the middle as it should."
  },
  {
   "q": "values 10, 20, 30, 40, 1000. Which scaler, and what does min–max do to 40?",
   "a": "<p>Min–max: (40−10)/(1000−10) ≈ 0.03, so the outlier squashes the normal values together. Use <strong>RobustScaler</strong> (median 30, IQR = 40−20 = 20, so 40 → 0.5).</p>"
  }
 ]
});
