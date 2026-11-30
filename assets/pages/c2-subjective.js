/* Chapter 2 subjective questions with model answers (src = past paper source) */
ML.page("c2-subjective", {
 "items": [
  {
   "q": "Differentiate CRISP-DM from the ML pipeline.",
   "m": 4,
   "a": "<p><strong>CRISP-DM</strong> is the <em>project framework</em>. It has a broad business focus, includes strategy and objectives (business understanding through deployment), and guides the whole team of managers, engineers and analysts.</p><p>The <strong>ML pipeline</strong> is the <em>technical workflow</em>. It is strictly technical (code, scripts, algorithms) and automatically executes the Data Preparation and Modelling phases. It assumes business and data understanding are already covered.</p>"
  },
  {
   "q": "Explain the \"preprocessing consistency\" rule and why violating it causes data leakage.",
   "m": 5,
   "a": "<p>During <strong>training</strong>, preprocessing <em>learns</em> parameters such as min/max for scaling or category-to-number mappings from the training data only. During <strong>deployment/inference</strong>, new data must go through the <em>same</em> preprocessing with the <em>exact same</em> learned parameters. You never recalculate parameters on new individual records.</p><p>If parameters are recalculated using test data (e.g. computing min/max over train + test), information from the test set leaks into the transformation. The model is then evaluated on data that influenced its preprocessing, which <strong>falsely inflates accuracy</strong>, and the reported performance won't hold on truly unseen data.</p>"
  },
  {
   "q": "Describe THREE strategies for handling missing values, with the situation in which each is appropriate.",
   "m": 6,
   "a": "<ol><li><strong>Remove</strong> (<code>df.dropna()</code>): delete rows with missing values. Appropriate when the dataset is large and very few values are missing (e.g. &lt; 1%), so little information is lost.</li><li><strong>Impute</strong> (<code>df[col].fillna(value)</code>): replace with a central tendency. Use the <em>mean</em> for roughly normally distributed numeric data, and the <em>median</em> when outliers exist, because the median is robust to extreme values.</li><li><strong>Forward/backward fill</strong> (<code>ffill</code>/<code>bfill</code>): copy the previous or next row's value. Appropriate for time-series data where the previous state usually persists, or for proximity-based filling of categorical fields.</li></ol>"
  },
  {
   "q": "Compare label encoding and one-hot encoding. Which should be used for a nominal feature such as \"Colour\", and why?",
   "m": 5,
   "a": "<p><strong>Label encoding</strong> assigns one integer per class (Red 0, Blue 1, Green 2) and produces a single column. <strong>One-hot encoding</strong> creates one binary column per class (Red [1,0,0], Blue [0,1,0], Green [0,0,1]), with exactly one \"hot\" value per row.</p><p>For nominal \"Colour\", use <strong>one-hot</strong>. Label encoding introduces a false magnitude/order, so the model may treat Green (2) as \"greater than\" Red (0) or average two colours into a third. One-hot has no implied order.</p>"
  },
  {
   "q": "Why is feature scaling important? Explain with an Age/Income example and give the formulas of two scaling methods.",
   "m": 6,
   "a": "<p>Distance-based algorithms like KNN and SVM compute differences between points. With Age (25, 30) and Income (45,000, 55,000), the income difference (10,000) dwarfs the age difference (5), so income alone decides the distance even if age matters more. Scaling puts all features on an equal mathematical footing.</p><p><strong>Min–max</strong>: $x' = (x - x_{min})/(x_{max} - x_{min})$, giving the range [0,1].</p><p><strong>Standardisation (z-score)</strong>: $z = (x-\\mu)/\\sigma$, giving mean 0 and standard deviation 1.</p>"
  },
  {
   "q": "Explain the split-apply-combine process of groupby() and write code computing the mean and max price and total quantity per user_type.",
   "m": 5,
   "a": "<p><strong>Split</strong>: divide the rows into groups by a key (user_type). <strong>Apply</strong>: compute an aggregation (mean, sum, max…) independently for each group. <strong>Combine</strong>: merge the per-group results into a new summary table.</p><pre><code>df.groupby(\"user_type\").agg({\n    \"price\": [\"mean\", \"max\"],\n    \"quantity\": \"sum\"\n})</code></pre>"
  },
  {
   "q": "For each analysis goal, choose the most appropriate chart: (a) trend over time, (b) distribution of a single numeric variable, (c) outliers and spread, (d) relationship between two numeric variables, (e) comparing values across categories.",
   "m": 5,
   "a": "<p>(a) Line chart. (b) Histogram. (c) Box plot. (d) Scatter plot. (e) Bar chart.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q4(c), Sept 2022 Q4(c)",
   "q": "Data collection takes a formal form once the business case is defined. (i) List FOUR commonly occurring data formats that can be modelled in ML. (ii) Discuss FOUR ways of imputing missing values in numeric data.",
   "m": 8,
   "a": "<p><strong>(i)</strong> CSV/flat files; JSON; XML; HTML (web pages, scraped); SQL relational databases; Excel spreadsheets; also text, image, audio and video files.</p><p><strong>(ii)</strong> <strong>Mean imputation</strong>: replace missing values with the column mean; simple, but it shrinks variance and is distorted by outliers. <strong>Median imputation</strong>: robust for skewed data and outliers. <strong>Constant or mode imputation</strong>: e.g. 0 when missing means \"none\". <strong>Forward/backward fill</strong>: for time series, carry the last observed value. <strong>Model-based (KNN or regression) imputation</strong>: predict the missing value from similar rows or other features; more accurate but more expensive. Dropping rows or columns is an alternative when missingness is small or extreme.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2024 Q2(b)",
   "q": "When dealing with missing numeric data, imputing values can introduce bias. Discuss TWO imputation methods with their merits and demerits.",
   "m": 8,
   "a": "<p><strong>Mean/median imputation.</strong> <em>Merits</em>: very simple and fast, keeps every row, and the median is robust to outliers. <em>Demerits</em>: every missing entry gets the same value, which <strong>shrinks variance</strong>, weakens correlations with other features and biases the model, especially when the data is not missing at random.</p><p><strong>KNN (or regression) imputation.</strong> <em>Merits</em>: estimates each missing value from the k most similar rows (or from other features), so it preserves relationships and gives more realistic, row-specific values. <em>Demerits</em>: computationally expensive on large data, needs feature scaling, is sensitive to the choice of k, and can propagate errors or leak information if fitted on the test set.</p>"
  },
  {
   "kind": "final",
   "src": "May 2022 Q1(b)",
   "q": "Generate THREE sample datasets and differentiate the analysis of (i) univariate, (ii) bivariate and (iii) multivariate data.",
   "m": 9,
   "a": "<p><strong>(i) Univariate</strong>: one variable, e.g. ages = [21, 25, 25, 30, 42]. Analysis describes its distribution with mean, median, mode, spread, histogram or box plot. No relationships are studied.</p><p><strong>(ii) Bivariate</strong>: two variables, e.g. (study hours, exam mark) = (2, 50), (4, 62), (6, 75), (8, 83). Analysis studies the relationship between them using a scatter plot, correlation coefficient or simple linear regression.</p><p><strong>(iii) Multivariate</strong>: three or more variables, e.g. (engine volume, weight, CO₂) for several cars. Analysis models joint relationships and interactions using multiple regression, PCA, clustering or a correlation heat map.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2024 Q1(b)",
   "q": "Explain how each data type is analysed in ML, using examples with a sample dataset: (i) nominal, (ii) numerical, (iii) binary.",
   "m": 9,
   "a": "<p>Sample: customers with <em>payment_method</em>, <em>purchase_RM</em> and <em>is_member</em>.</p><p><strong>(i) Nominal</strong> (payment_method = E-wallet, Debit, Credit, Cash): categories with no order. Analyse with frequency counts, mode and bar charts; encode with <strong>one-hot</strong> before modelling so no false order is implied.</p><p><strong>(ii) Numerical</strong> (purchase_RM = 860.00, 145.75, 520.50, 75.20): continuous values. Analyse with mean, median, standard deviation, histograms and box plots to find skew and outliers; apply <strong>scaling</strong> (z-score or min-max) and possibly a log transform.</p><p><strong>(iii) Binary</strong> (is_member = 0/1): two states. Analyse with proportions (e.g. 30% members) and cross-tabulation with the target; already numeric, so use it directly as a 0/1 feature.</p>"
  },
  {
   "kind": "final",
   "src": "May 2022 Q3(b), Sept 2024 Q3(b)",
   "q": "An outlier is an observation far from the others. Discuss the impact of outliers on model development and describe TWO techniques to discover and handle them, with diagrams and when each is appropriate.",
   "m": 10,
   "a": "<p><strong>Impact</strong>: outliers pull the mean and inflate the variance; they distort min-max scaling (everything else gets squashed); they tilt least-squares regression lines and K-means centroids; and they can cause overfitting. Some outliers are real and important (fraud), so investigate before deleting.</p><p><strong>1. Box plot / IQR rule</strong> (draw a box from Q1 to Q3 with a median line and whiskers to 1.5·IQR; points beyond are outliers). Flag x &lt; Q1 − 1.5·IQR or x &gt; Q3 + 1.5·IQR. Appropriate for <strong>skewed or non-normal</strong> data, because it uses robust quartiles. Handle by capping (winsorising) at the fences, log transform, or removal if they are errors.</p><p><strong>2. Z-score method</strong> (sketch a bell curve with ±3σ cut-offs). Compute z = (x − μ)/σ and flag |z| &gt; 3. Appropriate for <strong>roughly normal</strong> data. Handle by removing confirmed errors, or by using a robust scaler or robust models.</p><p>For multi-dimensional data, a scatter plot, or density-based methods such as DBSCAN (noise points), reveal outliers that are not extreme in any single feature.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q2(c)",
   "q": "Based on the Netflix case study, discuss every step of a possible ML pipeline to implement online predictive analytics (movie-rating recommendation).",
   "m": 10,
   "a": "<ol><li><strong>Business understanding</strong>: predict the star rating a user would give a film, to recommend titles; success = lower RMSE (target 10% better than Cinematch) and more engagement.</li><li><strong>Data retrieval</strong>: collect user–movie ratings (100M in the competition, 5B+ in production), viewing history and movie metadata, plus live rating streams.</li><li><strong>Data preparation</strong>: remove duplicates and bots, handle missing ratings (a sparse matrix), split by time so the model is tested on future ratings.</li><li><strong>Feature engineering</strong>: user and movie averages and biases, genre one-hot, temporal features (when the rating was made), and latent factors from matrix factorisation (SVD) embeddings.</li><li><strong>Modelling</strong>: train several algorithms (KNN collaborative filtering, SVD factorisation, RBMs) and combine them in an <strong>ensemble</strong> (a linear blend reduced RMSE to 0.88; the full 107-model ensemble to 0.8712).</li><li><strong>Evaluation</strong>: RMSE on a held-out probe set; compare with the Cinematch baseline; cross-validate blend weights.</li><li><strong>Deployment</strong>: serve predictions through a scalable recommendation service, distributed across servers to handle billions of ratings.</li><li><strong>Online learning and monitoring</strong>: update models incrementally as users add ratings in real time (solving the \"static algorithm\" problem), monitor RMSE and engagement, retrain periodically.</li></ol>"
  }
 ]
});
