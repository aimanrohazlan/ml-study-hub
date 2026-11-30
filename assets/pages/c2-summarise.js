/* Chapter 2 lesson: Text, groupby & visualisation */
ML.page("c2-summarise", {
 "story": {
  "t": "From rows to a story",
  "html": "<p>Ten thousand transactions mean nothing to a manager until you summarise them: average spend per payment method, sales by month, the top ten products. Text needs cleaning first (lowercase, strip punctuation, remove stop words) before you can count anything. Then the right chart makes the pattern obvious: a line for trends, bars for comparisons, a histogram for distributions, a scatter for relationships.</p>"
 },
 "tabs": [
  {
   "t": "Basic text preprocessing",
   "html": "<div class=\"flow arrows\"><span>Raw text<small>\"The cats are running!\"</small></span><span>Tokenisation<small>[\"The\",\"cats\",\"are\",\"running\",\"!\"]</small></span><span>Normalisation<small>[\"cat\",\"run\"]</small></span></div>\n<ul>\n<li><strong>Tokenisation</strong>: split strings into units (sentences → words, words → characters).</li>\n<li><strong>Stopword removal</strong>: drop high-frequency, low-information words (the, is, at, punctuation, conjunctions) to cut dimensionality and noise.</li>\n<li><strong>Stemming</strong>: a <em>heuristic</em> that chops words to a root. <strong>Lemmatisation</strong>: uses <em>grammar and vocabulary rules</em> to find the canonical root (running → run).</li>\n</ul>"
  },
  {
   "t": "Summarisation with groupby: split → apply → combine",
   "html": "<pre><code># 1. Simple grouping\ndf.groupby(\"user_type\")[\"price\"].mean()\n\n# 2. Multiple aggregations (dict: column -> function(s))\ndf.groupby(\"user_type\").agg({\"price\": [\"mean\", \"max\"], \"quantity\": \"sum\"})</code></pre>\n<ol class=\"steps\"><li><strong>Split</strong> the data by category (user_type).</li><li><strong>Apply</strong> a function (mean/sum) to each group.</li><li><strong>Combine</strong> the results into a new table.</li></ol>\n<p>Three variants from the lecture: (1) several aggregations on one field, (2) different functions on different fields via a dict to <code>agg()</code>, (3) a mix of both. Other reshapers: <code>pivot()</code>, <code>pivot_table()</code>, <code>stack()</code>, <code>unstack()</code>, <code>crosstab()</code>, <code>melt()</code>.</p>"
  },
  {
   "t": "Choosing the right visualisation",
   "html": "<p>\"Before training a model, understand your data.\" Visuals help identify trends, compare groups, spot outliers and discover correlations.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Question / goal</th><th>Chart</th></tr>\n<tr><td>Trend over time?</td><td><strong>Line chart</strong></td></tr>\n<tr><td>Compare numeric values across categories?</td><td><strong>Bar chart</strong></td></tr>\n<tr><td>Distribution of one numeric variable?</td><td><strong>Histogram</strong></td></tr>\n<tr><td>Outliers and spread?</td><td><strong>Box plot</strong></td></tr>\n<tr><td>Relationship between two numeric variables?</td><td><strong>Scatter plot</strong></td></tr>\n<tr><td>Parts of a whole</td><td>Pie chart (use sparingly)</td></tr>\n</table></div>"
  },
  {
   "t": "Putting it together",
   "html": "<div class=\"flow arrows\"><span>1 Business goal</span><span>2 Collect</span><span>3 Inspect &amp; clean</span><span>4 Handle missing</span><span>5 Encode cats</span><span>6 Scale</span><span>7 Train</span><span>8 Evaluate</span></div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Choose the chart from the question you are asking.",
   "cfg": {
    "title": "Which visualisation?",
    "cats": [
     "Line chart",
     "Bar chart",
     "Histogram",
     "Scatter plot",
     "Box plot"
    ],
    "items": [
     [
      "Monthly sales over two years",
      0,
      "Trend over time."
     ],
     [
      "Total spend per payment method",
      1,
      "Compare categories."
     ],
     [
      "Distribution of customer ages",
      2,
      "Shape of one numeric variable."
     ],
     [
      "Promotion spend vs sales",
      3,
      "Relationship between two numeric variables."
     ],
     [
      "Spot outliers in purchase amounts",
      4,
      "Shows the IQR and the outliers beyond the whiskers."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "Reviews: \"Very innovative project!!\", \"the demo was CONFUSING\".",
   "ask": "First preprocessing steps?",
   "a": "Lowercase, remove punctuation and special characters, tokenise, remove stop words, then stem or lemmatise."
  },
  {
   "q": "You want average purchase per payment method.",
   "ask": "Write the pandas.",
   "a": "<code>df.groupby(\"payment\")[\"purchase\"].mean()</code>"
  },
  {
   "q": "Spotting outliers before clustering spend data.",
   "ask": "Which plot and rule?",
   "a": "A <strong>box plot</strong>, using the IQR rule: values below Q1 − 1.5·IQR or above Q3 + 1.5·IQR."
  }
 ],
 "exam": [
  "Text preprocessing steps (four): lowercase, remove punctuation/numbers/special characters, tokenise, remove stop words, stem/lemmatise.",
  "Groupby = split, apply, combine.",
  "Outlier detection with diagrams (May 2022): box plot (IQR rule) and z-score (|z| > 3), or a scatter plot for bivariate outliers."
 ],
 "checks": [
  {
   "q": "Q1 = 20, Q3 = 40. Which of 5, 15, 75 are outliers by the IQR rule?",
   "a": "IQR = 20, fences 20 − 30 = −10 and 40 + 30 = 70. <strong>75 is an outlier</strong>; 5 and 15 are not."
  },
  {
   "q": "Activity: ID 1 (Age 45, Income 60,000, Basic, 01-Jan-25), ID 2 (22, NaN, Premium, 15-Feb-25), ID 1 again (45, 60,000, Basic, 01-Jan-25). Spot the tasks.",
   "a": "<ul><li><strong>Missing value</strong>: Income for ID 2.</li><li><strong>Duplicate</strong>: ID 1 appears twice with identical values.</li><li><strong>Categorical variable</strong>: Plan_Type (Basic/Premium) needs encoding.</li><li><strong>Wrong data type risk</strong>: Sign_Up \"01-Jan-25\" is likely loaded as a string, so convert with <code>pd.to_datetime</code>. Income \"60,000\" with a comma may load as a string too.</li></ul>"
  }
 ]
});
