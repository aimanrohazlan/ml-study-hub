/* Chapter 2 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c2-mcq", {
 "items": [
  {
   "q": "Which CRISP-DM phase focuses on understanding project objectives?",
   "o": [
    "Data Understanding",
    "Business Understanding",
    "Evaluation",
    "Deployment"
   ],
   "a": 1,
   "e": "Business Understanding defines the problem, desired outcome and success measures."
  },
  {
   "q": "Which CRISP-DM phase is described as \"the heaviest stage\"?",
   "o": [
    "Modelling",
    "Evaluation",
    "Data Preparation",
    "Deployment"
   ],
   "a": 2,
   "e": "Cleaning, transforming, handling missing values, encoding and scaling take the most effort."
  },
  {
   "q": "During deployment, new data should be preprocessed by:",
   "o": [
    "Recalculating min and max on the new record",
    "Applying the exact parameters learned during training",
    "Skipping preprocessing",
    "Fitting a new scaler on the test set"
   ],
   "a": 1,
   "e": "Preprocessing consistency: never recalculate parameters on new records."
  },
  {
   "q": "Data leakage in preprocessing refers to:",
   "o": [
    "Losing rows when dropping NaNs",
    "Using test-set information (e.g. recalculated min/max) to transform data",
    "Storing data in JSON",
    "Using too many features"
   ],
   "a": 1,
   "e": "Leakage falsely inflates accuracy because test information influenced training."
  },
  {
   "q": "Which format is a nested key–value structure commonly used by web APIs?",
   "o": [
    "CSV",
    "JSON",
    "XML",
    "SQL"
   ],
   "a": 1,
   "e": "JSON maps directly to Python dicts and needs flattening for ML."
  },
  {
   "q": "In XML, key–value pairs inside a start or empty tag are called:",
   "o": [
    "Elements",
    "Content",
    "Attributes",
    "Tags"
   ],
   "a": 2,
   "e": "Attributes describe properties of an element."
  },
  {
   "q": "The two steps of a typical web-scraping flow are:",
   "o": [
    "Crawl and Scrape",
    "Fetch and Train",
    "Parse and Model",
    "Split and Combine"
   ],
   "a": 0,
   "e": "A crawler fetches pages, then scraping extracts information (regex, XPath, tags)."
  },
  {
   "q": "Which pandas function reports column dtypes and non-null counts?",
   "o": [
    "df.describe()",
    "df.info()",
    "df.head()",
    "df.groupby()"
   ],
   "a": 1,
   "e": "info() shows shape, dtypes, non-null counts and memory usage. describe() gives statistics."
  },
  {
   "q": "A price column loaded as strings like \"USD 150.00\" should be converted with:",
   "o": [
    "pd.to_datetime",
    "pd.to_numeric (after stripping the symbol)",
    "df.rename",
    "pd.get_dummies"
   ],
   "a": 1,
   "e": "Strip the currency symbol, then convert with to_numeric so maths works."
  },
  {
   "q": "Which function works element-wise on a pandas Series?",
   "o": [
    "apply()",
    "map()",
    "groupby()",
    "agg()"
   ],
   "a": 1,
   "e": "map() is element-wise on a Series. applymap() is element-wise on a DataFrame. apply() works along an axis."
  },
  {
   "q": "Prices: 100, 120, NaN, 110, 1000. The best value to impute the NaN is:",
   "o": [
    "Mean = 332.5",
    "Median = 115",
    "0",
    "Drop the column"
   ],
   "a": 1,
   "e": "1000 is an outlier that drags the mean up. The median is robust."
  },
  {
   "q": "Forward fill (ffill) is most appropriate for:",
   "o": [
    "Nominal categories with no order",
    "Time-series data where the previous state persists",
    "Removing duplicates",
    "Scaling features"
   ],
   "a": 1,
   "e": "ffill copies the previous row's value forward."
  },
  {
   "q": "Duplicates appearing in both train and test sets cause:",
   "o": [
    "Underfitting",
    "Data leakage",
    "Feature scaling issues",
    "Missing values"
   ],
   "a": 1,
   "e": "The model is effectively tested on data it trained on."
  },
  {
   "q": "The main risk of label-encoding a nominal feature is:",
   "o": [
    "Too many columns",
    "The model assumes a false numeric order",
    "It cannot handle text",
    "It removes the reference category"
   ],
   "a": 1,
   "e": "Green (2) is not \"greater than\" Red (0), but the model may treat it that way."
  },
  {
   "q": "Why does Income dominate Age in KNN without scaling?",
   "o": [
    "Income is more important",
    "Its raw values are larger in magnitude, so they dominate distance",
    "Age is categorical",
    "KNN ignores small features"
   ],
   "a": 1,
   "e": "Distance calculations are driven by magnitude, so scaling equalises the features."
  },
  {
   "q": "Standardisation (z-score) transforms data to have:",
   "o": [
    "Range [0, 1]",
    "Mean 0 and standard deviation 1",
    "Median 0 and IQR 1",
    "Only positive values"
   ],
   "a": 1,
   "e": "z = (x − μ)/σ."
  },
  {
   "q": "Which reduces words to root forms using grammar and vocabulary rules?",
   "o": [
    "Stemming",
    "Lemmatisation",
    "Tokenisation",
    "Stopword removal"
   ],
   "a": 1,
   "e": "Stemming is heuristic. Lemmatisation uses linguistic rules."
  },
  {
   "q": "Which chart best shows outliers and spread?",
   "o": [
    "Line chart",
    "Pie chart",
    "Box plot",
    "Bar chart"
   ],
   "a": 2,
   "e": "Box plots show median, quartiles and outlier points."
  },
  {
   "q": "Which chart best shows the relationship between two numeric variables?",
   "o": [
    "Histogram",
    "Scatter plot",
    "Bar chart",
    "Pie chart"
   ],
   "a": 1,
   "e": "Scatter plots reveal correlation and patterns between two numeric features."
  },
  {
   "q": "A limitation of Python mentioned in the lecture is:",
   "o": [
    "Hard to learn",
    "Slower execution than C/C++ due to the virtual machine layer",
    "No open-source community",
    "Single paradigm only"
   ],
   "a": 1,
   "e": "Python code is not directly compiled, so it runs slower than C/C++."
  }
 ]
});
