/* Chapter 2 lesson: Missing values & duplicates */
ML.page("c2-missing", {
 "story": {
  "t": "Holes in the data",
  "html": "<p>A smart-learning platform records quiz scores, but some students skipped quizzes and a sensor dropped some time-on-module readings. Delete those rows and you might lose a third of the students, and probably the struggling ones you most need to detect. Fill them carelessly with the mean and you shrink the real variation. How you handle missing values can bias the model before training even starts.</p>"
 },
 "tabs": [
  {
   "t": "Why missing values matter",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">1 · Algorithm errors</span><p>Most ML algorithms (scikit-learn defaults) <strong>crash</strong> on NaN.</p></div>\n<div class=\"card\"><span class=\"tag\">2 · Biased statistics</span><p>Missing data can skew the mean or variance, which leads to wrong assumptions.</p></div>\n<div class=\"card\"><span class=\"tag\">3 · Reduced data size</span><p>Blindly deleting every row with a NaN can destroy your dataset.</p></div>\n</div>"
  },
  {
   "t": "Three strategies",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Strategy</th><th>Code</th><th>When to use</th></tr>\n<tr><td><strong>Remove</strong></td><td><code>df.dropna()</code></td><td>Large dataset, very few missing (&lt; 1%)</td></tr>\n<tr><td><strong>Impute (fill)</strong></td><td><code>df[\"price\"].fillna(mean)</code></td><td>Numeric data: <strong>mean</strong> if roughly normal, <strong>median</strong> if outliers exist</td></tr>\n<tr><td><strong>Forward / backward fill</strong></td><td><code>df.ffill()</code> / <code>df.bfill()</code></td><td>Time series where the previous state usually persists. Also proximity-based filling of string columns like <code>user_type</code></td></tr>\n</table></div>"
  },
  {
   "t": "Duplicates",
   "html": "<pre><code>df.duplicated().sum()                 # count duplicates\ndf.duplicated(subset=[\"serial_no\"])   # check on a subset of columns\ndf.drop_duplicates(inplace=True)      # remove exact duplicates</code></pre>\n<p><strong>Why they matter</strong>: duplicates distort counts, pull averages towards repeated values, and cause <strong>data leakage</strong> if a duplicate ends up in both the train and test sets.</p>\n<div class=\"callout trap\"><span class=\"ttl\">Rule</span>Don't automatically delete duplicates without checking whether they are <strong>legitimate repeated events</strong>, e.g. two identical coffees bought at 9:00 AM.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "impute"
  }
 ],
 "scenarios": [
  {
   "q": "Income has 5% missing and is heavily right-skewed.",
   "ask": "Mean or median imputation?",
   "a": "<strong>Median</strong>: it is robust to the skew and outliers that would inflate the mean."
  },
  {
   "q": "Payment method (categorical) has blanks.",
   "ask": "How to impute?",
   "a": "The <strong>mode</strong> (most frequent category), or a separate \"Unknown\" category if missingness itself may carry information."
  },
  {
   "q": "A column is 80% missing.",
   "ask": "What do you do?",
   "a": "Consider <strong>dropping the column</strong>: imputing 80% invents most of it. Optionally keep a binary \"was_missing\" indicator."
  }
 ],
 "exam": [
  "Ways to impute numeric data (four): mean, median, mode/constant, forward/backward fill for time series, regression or KNN imputation, model-based (iterative) imputation.",
  "For each method, give a merit and a demerit (Sept 2024: imputation can introduce bias, because the mean shrinks variance and distorts correlations).",
  "Also mention deleting rows or columns, and duplicates removal."
 ],
 "checks": [
  {
   "q": "Values [4, 6, ?, 10, 30]. Impute with mean and with median.",
   "a": "Known values 4, 6, 10, 30: mean = 50/4 = <strong>12.5</strong>; median = (6 + 10)/2 = <strong>8</strong>. The median is less affected by the 30."
  },
  {
   "q": "Think-pair-share: prices A=100, B=120, C=NaN, D=110, E=1000. Remove C? Mean or median? Is 1000 an outlier?",
   "a": "<p>Removing C loses 20% of a tiny dataset, so it's better to impute. Mean = (100+120+110+1000)/4 = <strong>332.5</strong>, which is dragged up by E. Median = (110+120)/2 = <strong>115</strong>. Use the <strong>median</strong>, because 1000 is very likely an outlier (about 9× the others).</p>"
  },
  {
   "q": "what's the difference between <code>dropna()</code> and <code>fillna()</code>?",
   "a": "<p><code>dropna()</code> removes the row (or column) entirely. <code>fillna()</code> replaces the missing value with a substitute such as the mean or median.</p>"
  }
 ]
});
