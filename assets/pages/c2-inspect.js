/* Chapter 2 lesson: Inspecting & wrangling with pandas */
ML.page("c2-inspect", {
 "story": {
  "t": "Look before you leap",
  "html": "<p>A model trained on a column of \"prices\" that pandas read as text will fail in confusing ways. The first minutes with any dataset are inspection: shape, column types, summary statistics, missing counts, duplicates. Then wrangling: rename columns, fix types, filter rows, derive new columns. It is unglamorous, but it is where most bugs are caught.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\"><strong>Data wrangling (munging)</strong> means cleaning, transforming and mapping data from one form to another for analytics, reporting, visualisation and ML. <em>Garbage in, garbage out</em>: algorithms cannot fix bad data.</p>"
  },
  {
   "t": "Working dataset: transactions",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Date</th><th>Product ID</th><th>Quantity Purchased</th><th>Price</th><th>User Type</th><th>Serial No</th></tr>\n<tr><td>2023-01-15</td><td>P-101</td><td>2</td><td>150.00</td><td>New</td><td>SN993</td></tr>\n<tr><td>2023-01-15</td><td>P-105</td><td class=\"hl\">NaN</td><td>85.50</td><td>Returning</td><td>SN211</td></tr>\n<tr><td class=\"hl\">16/01/2023</td><td>P-101</td><td>1</td><td>150.00</td><td>Premium</td><td class=\"hl\">SN993</td></tr>\n</table></div>\n<p>Issues: <strong>inconsistent dates</strong>, <strong>missing values</strong> (NaN), <strong>spaces in column names</strong>, and a repeated serial number.</p>"
  },
  {
   "t": "First step: inspect",
   "html": "<div class=\"vs\">\n<div><h5><code>df.info()</code></h5><ul><li>Number of rows and columns</li><li>Column dtypes (int, float, object)</li><li>Non-null counts, which reveal missing data</li><li>Memory usage</li></ul></div>\n<div><h5><code>df.describe()</code></h5><ul><li>Statistical summary of numeric columns</li><li>Mean, std, min, max, quartiles</li><li>Helps spot extreme outliers instantly</li></ul></div>\n</div>\n<div class=\"callout key\"><span class=\"ttl\">Data quality checklist</span>Missing values · Duplicate records · Wrong data types · Extreme outliers. Any of these can silently degrade model accuracy.</div>"
  },
  {
   "t": "Cleaning structure",
   "html": "<pre><code># 1. Rename columns (remove spaces)\ndf.rename(columns={\"Quantity Purchased\": \"quantity\"}, inplace=True)\n\n# 2. Filter rows by condition\nhigh_value = df[df[\"price\"] > 100]\n\n# 3. Select columns: by name / position / type\ndf[\"price\"]            # name\ndf.iloc[:, 3]          # position (0-indexed)\ndf.select_dtypes(\"number\")   # by data type (include/exclude)\n\n# Row subsets\ndf.iloc[[0, 2, 5]]     # by integer location\ndf.drop([1, 3])        # drop specific row indices\ndf.head(3); df.tail(3) # offset from top / bottom</code></pre>"
  },
  {
   "t": "Typecasting",
   "html": "<p>Data that looks right to humans can have the wrong computational type.</p>\n<pre><code>df[\"date\"]  = pd.to_datetime(df[\"date\"])   # \"2023-01-15\" string -> datetime64\ndf[\"price\"] = pd.to_numeric(df[\"price\"])   # after stripping currency symbols</code></pre>\n<p>With dates stored as strings, you cannot compute \"days since purchase\".</p>"
  },
  {
   "t": "Transformation: map, apply, applymap",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Function</th><th>Works on</th><th>Example</th></tr>\n<tr><td><code>map()</code></td><td>Element-wise on a <strong>Series</strong></td><td><code>df[\"user_code\"] = df[\"user_type\"].map({\"New\":1, \"Returning\":2})</code></td></tr>\n<tr><td><code>applymap()</code></td><td>Element-wise on a <strong>DataFrame</strong></td><td>Get week number from each date with a lambda</td></tr>\n<tr><td><code>apply()</code></td><td>Whole rows/columns along an <strong>axis</strong></td><td>Range (max − min) of every numeric column</td></tr>\n</table></div>\n<pre><code>df[\"purchase_month\"] = df[\"date\"].dt.month\ndf[\"is_weekend\"]     = df[\"date\"].dt.dayofweek > 4    # Sat=5, Sun=6</code></pre>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Match each need to the pandas call you would use.",
   "cfg": {
    "title": "Which pandas call?",
    "cats": [
     "df.info()",
     "df.describe()",
     "df.isnull().sum()",
     "df.duplicated()",
     "astype()",
     "map()/apply()"
    ],
    "items": [
     [
      "See column types and non-null counts",
      0,
      ""
     ],
     [
      "Mean, std, min, quartiles of numeric columns",
      1,
      ""
     ],
     [
      "Count missing values per column",
      2,
      ""
     ],
     [
      "Find repeated rows",
      3,
      ""
     ],
     [
      "Convert a price column stored as text to float",
      4,
      "Typecasting."
     ],
     [
      "Turn \"M\"/\"F\" into 1/0 or apply a function row-wise",
      5,
      "Transformation."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "df.describe() shows a minimum age of −3.",
   "ask": "What do you do?",
   "a": "It is an invalid value (a data-entry error). Treat it as <strong>missing</strong> or correct it from the source, then impute. Never train on it as is."
  },
  {
   "q": "A \"quantity_purchased\" column has dtype object.",
   "ask": "Why and how to fix?",
   "a": "Some entries are probably text such as \"5 units\" or blank strings. Clean them, then <code>pd.to_numeric(..., errors=\"coerce\")</code> or <code>astype(int)</code>."
  },
  {
   "q": "You need total spend per customer.",
   "ask": "Which operation?",
   "a": "<code>df.groupby(\"customer_id\")[\"amount\"].sum()</code>: split → apply → combine."
  }
 ],
 "exam": [
  "Name the inspection checklist: shape, dtypes, head, describe, missing values, duplicates, unique values per category.",
  "Typecasting and transformation questions: name the pandas method and the reason.",
  "Link inspection findings to the next pipeline step (impute, encode, scale)."
 ],
 "checks": [
  {
   "q": "Prices [10, 12, 11, 13, 500]. Compare mean and median and say which describe() hides.",
   "a": "Mean = 546/5 = <strong>109.2</strong>; median = <strong>12</strong>. The outlier 500 pulls the mean; describe() shows both the mean and the 50% quantile, so check the gap between them."
  },
  {
   "q": "which pandas call tells you how many non-null values each column has?",
   "a": "<p><code>df.info()</code>. (<code>df.isnull().sum()</code> gives the missing count directly.)</p>"
  }
 ]
});
