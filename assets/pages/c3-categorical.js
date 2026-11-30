/* Chapter 3 lesson: Categorical encodings */
ML.page("c3-categorical", {
 "story": {
  "t": "Payment method is not a number line",
  "html": "<p>A theme park records payment method: E-wallet, Debit, Credit, Cash. Code them 1–4 and K-means will say Cash is \"far\" from E-wallet and \"close\" to Credit, which is nonsense. <strong>One-hot encoding</strong> gives each category its own 0/1 column, so all categories are equally different. Only true ordinal data, like Poor < Fair < Good, should keep integer codes.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<div class=\"vs\">\n<div><h5>Nominal</h5><p>No concept of order, so sorting makes no sense. Examples: movie/game <strong>genre</strong>, weather <strong>season</strong>, <strong>country</strong>.</p></div>\n<div><h5>Ordinal</h5><p>Values have a meaningful order. Examples: <strong>clothing size</strong>, <strong>education level</strong>, Pokémon <strong>Generation</strong> (Gen 1 came before Gen 2).</p></div>\n</div>"
  },
  {
   "t": "Step 1: map to numbers",
   "html": "<ul>\n<li><strong>Nominal</strong>: <code>LabelEncoder</code> gives each genre an integer. <code>gle.fit_transform(df[\"Genre\"])</code></li>\n<li><strong>Ordinal</strong>: there is <em>no generic function</em>, because each variable has its own ordering logic. Write a custom mapping: <code>{\"Gen 1\":1, \"Gen 2\":2, …}</code></li>\n</ul>"
  },
  {
   "t": "Step 2: encode (avoid false magnitude)",
   "html": "<p>If you feed label-encoded integers directly, the model treats them as raw numbers and <strong>wrongly introduces magnitude</strong>. Hence these schemes:</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Method</th><th>Output size</th><th>Main idea</th></tr>\n<tr><td>Label encoding</td><td>1 column</td><td>Category → integer (bad for nominal)</td></tr>\n<tr><td><strong>One-hot</strong></td><td><strong>m</strong> columns</td><td>One binary feature per category. Only one is \"hot\" (1) at a time</td></tr>\n<tr><td><strong>Dummy coding</strong></td><td><strong>m − 1</strong> columns</td><td>One-hot with one level dropped. The reference category is all <strong>0</strong>s</td></tr>\n<tr><td><strong>Effect coding</strong></td><td><strong>m − 1</strong> columns</td><td>Like dummy, but the reference category is all <strong>−1</strong>s</td></tr>\n<tr><td><strong>Feature hashing</strong></td><td>Fixed size <strong>k</strong></td><td>A hash function maps categories to k buckets. Good for <strong>high cardinality</strong></td></tr>\n</table></div>\n\n\n\n<pre><code>pd.get_dummies(df[\"Generation\"])                     # one-hot  (m columns)\npd.get_dummies(df[\"Generation\"], drop_first=True)    # dummy    (m-1, first level = all 0s)\npd.get_dummies(df[\"Generation\"]).iloc[:, :-1]        # dummy, dropping the LAST level instead</code></pre>"
  },
  {
   "t": "Critical: training vs unseen data",
   "html": "<p>Fit encoders (<code>LabelEncoder</code>, <code>OneHotEncoder</code>) on <strong>training data</strong>, then use <code>.transform()</code> (not <code>fit_transform</code>) on new data so that it gets exactly the same columns and mapping. This prevents data leakage and pipeline crashes from mismatched columns.</p>\n\n<div class=\"callout tip\"><span class=\"ttl\">Memory hook</span>One-hot: <strong>m</strong>. Dummy: <strong>m−1, zeros</strong>. Effect: <strong>m−1, minus ones</strong>. Hashing: <strong>k</strong>, fixed whatever m is.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "encoder"
  }
 ],
 "scenarios": [
  {
   "q": "Project category: Robotics, Environmental Science, Health Technology.",
   "ask": "Show its one-hot encoding.",
   "a": "Three columns: Robotics [1, 0, 0], Environmental Science [0, 1, 0], Health Technology [0, 0, 1]. Optionally drop one column (k − 1 dummies) to avoid redundancy in linear models."
  },
  {
   "q": "Customer satisfaction: Low, Medium, High.",
   "ask": "Encoding?",
   "a": "<strong>Ordinal</strong>: Low = 0, Medium = 1, High = 2 (the order is meaningful)."
  },
  {
   "q": "A \"city\" feature has 2,000 distinct values.",
   "ask": "Problem with one-hot?",
   "a": "2,000 sparse columns (the curse of dimensionality). Use feature hashing, frequency/target encoding or grouping of rare categories."
  }
 ],
 "exam": [
  "Nominal → one-hot (dummy) encoding; ordinal → ordered label encoding. Always give a small table as the example.",
  "Factors when transforming (April 2026): whether there is an order, cardinality (number of categories), unseen categories at prediction time, the model type (trees vs linear), and avoiding the dummy trap.",
  "Fit the encoder on training data; handle categories never seen in training (handle_unknown=\"ignore\")."
 ],
 "checks": [
  {
   "q": "A binary classifier (churn) uses a feature \"plan\" = {Basic, Pro, Premium}. How many columns after one-hot with drop-first, and what is \"Basic\" encoded as?",
   "a": "3 − 1 = <strong>2 columns</strong> (Pro, Premium). Basic = <strong>[0, 0]</strong> (the reference category)."
  },
  {
   "q": "a feature has 6 categories. How many columns from one-hot, dummy and effect coding?",
   "a": "<p>One-hot: 6. Dummy: 5. Effect: 5.</p>"
  },
  {
   "q": "a \"user_id\" column has 2 million unique values. Which encoding?",
   "a": "<p><strong>Feature hashing</strong>. One-hot would create 2 million columns. Hashing produces a fixed k columns, at the cost of occasional collisions.</p>"
  }
 ]
});
