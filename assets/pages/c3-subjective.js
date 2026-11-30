/* Chapter 3 subjective questions with model answers (src = past paper source) */
ML.page("c3-subjective", {
 "items": [
  {
   "q": "Give FIVE reasons why feature engineering is important.",
   "m": 5,
   "a": "<ol><li><strong>Better representation of data</strong>: features expose patterns algorithms can't find natively and are easier to visualise.</li><li><strong>Better performing models</strong>: with the right features even a simple model performs well, so good features beat complex algorithms.</li><li><strong>Essential for model building and evaluation</strong>: raw data can't be used directly, and you iterate on features while tuning.</li><li><strong>Flexibility on data types</strong>: enables modelling on complex unstructured data such as text, images and video.</li><li><strong>Emphasis on business and domain</strong>: brings in subject-matter knowledge, since pure statistics is rarely enough.</li></ol>"
  },
  {
   "q": "Distinguish fixed-width binning from adaptive (quantile) binning. Why is adaptive binning often safer?",
   "m": 5,
   "a": "<p><strong>Fixed-width binning</strong> uses predefined bins of fixed width, set by the analyst from rules or business logic (e.g. age decades via floor(age/10)).</p><p><strong>Adaptive/quantile binning</strong> uses the data distribution to decide the bins. q-quantiles split the values into q partitions with roughly equal counts (e.g. quartiles with <code>pd.qcut</code>).</p><p>Adaptive binning is safer because fixed widths on uneven or skewed distributions produce irregular bins. Some are densely populated and others sparse or even empty. Quantile bins are populated uniformly.</p>"
  },
  {
   "q": "Explain one-hot encoding, dummy coding and effect coding for a feature with m categories. Illustrate with Generation = {Gen 1, Gen 2, Gen 3}.",
   "m": 6,
   "a": "<p><strong>One-hot</strong>: m binary features, exactly one of which is 1. Gen 1 → [1,0,0], Gen 2 → [0,1,0], Gen 3 → [0,0,1].</p><p><strong>Dummy coding</strong>: m−1 features. One level (the reference) is dropped and represented by all 0s. Dropping Gen 1 gives Gen 1 → [0,0], Gen 2 → [1,0], Gen 3 → [0,1].</p><p><strong>Effect coding</strong>: like dummy coding, but the reference category is all −1s. Gen 1 → [−1,−1], Gen 2 → [1,0], Gen 3 → [0,1].</p><p>All three avoid the false magnitude that plain label encoding introduces.</p>"
  },
  {
   "q": "Explain the limitation of the Bag of Words model and how TF-IDF addresses it. State the TF-IDF formula.",
   "m": 6,
   "a": "<p>BoW represents each document by absolute term frequencies. In a large corpus, words that occur frequently across <em>all</em> documents get large values and overshadow rarer, more informative terms. BoW also ignores order and semantics.</p><p><strong>TF-IDF</strong> multiplies term frequency by inverse document frequency: $\\text{tfidf}(t,d)=\\text{tf}(t,d)\\times\\log\\frac{N}{\\text{df}(t)}$, where N is the number of documents and df(t) is the number containing t. Words appearing in almost every document get an IDF near 0 and are penalised. Words that distinguish documents get higher weight. This gives a scaled, normalised representation that works better for search ranking and similarity.</p>"
  },
  {
   "q": "What is cosine similarity and how is it used for document clustering?",
   "m": 5,
   "a": "<p>Cosine similarity measures the angle between two feature vectors (e.g. TF-IDF): $\\cos\\theta = \\frac{a\\cdot b}{\\|a\\|\\|b\\|}$. Similar orientation gives an angle near 0° and cosine near 1 (similar documents). An angle near 90° gives cosine near 0 (dissimilar).</p><p>For clustering, compute pairwise similarities or TF-IDF features for all documents and apply an unsupervised algorithm such as K-means. In the lecture, documents 0, 1, 4 (animals) and 2, 3, 5 (weather) formed two groups without any labels.</p>"
  },
  {
   "q": "Describe how a colour image is represented numerically and explain TWO feature extraction techniques for images.",
   "m": 6,
   "a": "<p>A colour image is a 3-D array (m, n, c): m rows, n columns and c = 3 channels (R, G, B), each a 2-D matrix of pixel intensities. It can be converted to grayscale with Y = 0.2125R + 0.7154G + 0.0721B, giving one 2-D matrix that can be flattened into a vector.</p><p><strong>Intensity histogram binning</strong>: bin the pixel intensities (0–1) into a histogram and use the bin frequencies as features. A white dog image concentrates in high-intensity bins.</p><p><strong>Edge detection (Canny)</strong>: detects sharp intensity/brightness changes to find edges and areas of interest, which can be used as features. (Other valid answers: aggregate statistics, HOG, SURF, VBOW, CNN features.)</p>"
  },
  {
   "q": "Describe the Visual Bag of Words (VBOW) model.",
   "m": 4,
   "a": "<p>VBOW applies the text bag-of-words idea to images. (1) Extract local descriptors (e.g. dense SURF, 140 descriptors × 64 values) from many images. (2) Cluster all descriptors with an unsupervised algorithm, so that each cluster is a \"visual word\" (e.g. eyes, tentacles, suckers). (3) Assign each of an image's descriptors to its nearest visual word and count them, giving a 1-D vector such as [1, 3, 5]. New images are transformed the same way and compared with distance/similarity metrics.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q1(b), Sept 2023 Q2(b)",
   "q": "Explain with examples feature engineering on (i) temporal data and (ii) text data. Also elaborate the difference between time-based and date-based features.",
   "m": 10,
   "a": "<p><strong>(i) Temporal</strong>: from a timestamp such as 2026-04-19 09:30, extract <strong>date-based</strong> features (year, month, day, day of week, quarter, weekend flag, holiday/festive flag) and <strong>time-based</strong> features (hour, minute, binned part of day such as morning or evening). Date-based features capture calendar effects (sales spike in festive months); time-based features capture intra-day patterns (delivery peaks at lunch). Also create lags and rolling means, elapsed time, epoch or Gregorian ordinal values, and cyclical sin/cos encodings; convert to UTC first.</p><p><strong>(ii) Text</strong>: clean (lowercase, remove punctuation and stop words, tokenise, stem/lemmatise), then vectorise with <strong>Bag of Words</strong> counts, <strong>n-grams</strong> (keeping \"not good\"), <strong>TF-IDF</strong> (down-weight common words) or <strong>word embeddings</strong> (word2vec). Example: the review \"Very innovative project\" becomes a TF-IDF vector in which \"innovative\" has a high weight and \"project\" a low one.</p>"
  },
  {
   "kind": "final",
   "src": "May 2022 Q3(a), Sept 2023 Q2(a)",
   "q": "Define encoding and elaborate with an example how it is applied to nominal and ordinal variables.",
   "m": 4,
   "a": "<p><strong>Encoding</strong> converts categorical values into numbers that ML algorithms can process.</p><p><strong>Nominal</strong> (no order), e.g. Colour = {Red, Green, Blue}: use <strong>one-hot encoding</strong>, with one binary column per category: Red [1, 0, 0], Green [0, 1, 0], Blue [0, 0, 1]. Integer codes would wrongly imply Blue &gt; Red.</p><p><strong>Ordinal</strong> (ordered), e.g. Size = {Small, Medium, Large}: use <strong>ordinal/label encoding</strong> that preserves the order: Small = 0, Medium = 1, Large = 2. The model can then use the fact that Large &gt; Medium &gt; Small.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q3(a), Sept 2024 Q3(a), April 2026 Q2(c)",
   "q": "Define one-hot encoding and show how it applies in a classification problem, e.g. representing Project Category (Robotics, Environmental Science, Health Technology).",
   "m": 4,
   "a": "<p><strong>One-hot encoding</strong> replaces a nominal feature with k binary columns, one per category; each row has a 1 in its category's column and 0 elsewhere, so no artificial order or magnitude is introduced.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Project</th><th class=\"num\">cat_Robotics</th><th class=\"num\">cat_EnvSci</th><th class=\"num\">cat_HealthTech</th></tr><tr><td>Robotics</td><td class=\"num\">1</td><td class=\"num\">0</td><td class=\"num\">0</td></tr><tr><td>Environmental Science</td><td class=\"num\">0</td><td class=\"num\">1</td><td class=\"num\">0</td></tr><tr><td>Health Technology</td><td class=\"num\">0</td><td class=\"num\">0</td><td class=\"num\">1</td></tr></table></div><p>In a binary classifier (Positive/Negative review), these columns feed in alongside the numeric features, letting the model learn, for example, that Robotics projects get more positive reviews. For linear models, drop one column (k − 1 dummies) to avoid perfect multicollinearity. Use <code>OneHotEncoder(handle_unknown=\"ignore\")</code> fitted on the training data.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q3(c)",
   "q": "Feature engineering combines domain knowledge, business constraints and mathematical transformations. Elaborate ONE feature-engineering technique applied uniquely to each of FOUR data types.",
   "m": 8,
   "a": "<ul><li><strong>Numeric</strong>, log transform: income or video views are right-skewed; log(1 + x) compresses the tail so linear and distance models are not dominated by extreme values.</li><li><strong>Categorical</strong>, one-hot encoding: payment method becomes binary indicator columns, avoiding false ordering.</li><li><strong>Text</strong>, TF-IDF: reviews become weighted term vectors, with distinctive words up-weighted and common words down-weighted.</li><li><strong>Temporal</strong>, date-part extraction: from a sale timestamp, derive month, day of week and festive flag to capture seasonality.</li><li><strong>Image</strong> (alternative), grayscale conversion, edge features or data augmentation; CNN feature maps.</li></ul>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q2(a), Q2(b)",
   "q": "For a STEM Expo review dataset: (a) identify ONE feature-engineering method for textual data and ONE for numerical data; (b) explain TWO factors to consider when transforming ordinal and nominal categorical features.",
   "m": 8,
   "a": "<p><strong>(a)</strong> Text (visitor feedback): clean, then <strong>TF-IDF</strong> vectorisation, so distinctive sentiment words such as \"innovative\" or \"confusing\" get high weight. Numeric (review length, helpful votes): <strong>standardisation</strong> (z-score), or a log transform for the skewed vote counts, so features are on comparable scales.</p><p><strong>(b)</strong> (1) <strong>Order</strong>: ordinal features (e.g. rating Poor &lt; Fair &lt; Good) must keep their order with ordinal codes, while nominal features (project category, submission platform) must not be given an order, so use one-hot. (2) <strong>Cardinality and unseen categories</strong>: many categories make one-hot sparse and high-dimensional (consider grouping or hashing), and the encoder must handle categories that appear only at prediction time. Also consider the model type (trees cope with label codes; linear models need dummies, minus one to avoid the dummy trap).</p>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q2(d), Q2(e)",
   "q": "For visitor review text: (d) list FOUR key preprocessing steps before training; (e) compare Bag of Words and TF-IDF.",
   "m": 8,
   "a": "<p><strong>(d)</strong> 1. Lowercase all text (\"Very\" → \"very\"). 2. Remove punctuation, numbers and special characters, and fix typos (\"lacked\"). 3. Tokenise into words. 4. Remove stop words (\"the\", \"with\", \"but\") and apply stemming/lemmatisation (\"improved\" → \"improve\").</p><p><strong>(e)</strong> <strong>BoW</strong> represents each review as raw word counts over the vocabulary. It is simple and interpretable, but frequent generic words dominate, the vectors are sparse, and word order and meaning are lost. <strong>TF-IDF</strong> multiplies term frequency by inverse document frequency, log(N/df), so words common to all reviews (e.g. \"project\") get weight near 0 and distinctive words get high weight. It usually gives better classification features than BoW. Both are sparse, ignore word order (unless n-grams are used) and do not capture semantics the way embeddings do.</p>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q1(d), Q1(e)",
   "q": "(d) Identify TWO techniques to preprocess categorical attributes such as pharmacy type and season. (e) Justify TWO roles of feature engineering in improving the accuracy of the pharmacy sales-forecasting model.",
   "m": 8,
   "a": "<p><strong>(d)</strong> (1) <strong>One-hot encoding</strong> for nominal attributes: pharmacy type (hospital, community, online) and location become 0/1 columns. (2) <strong>Ordinal / binary encoding</strong> where an order or two levels exist: season as festive = 1, non-festive = 0, or location urbanisation level as rural = 0, suburban = 1, urban = 2 if treated as ordered. Handle missing categories with the mode or \"Unknown\".</p><p><strong>(e)</strong> (1) <strong>Capturing temporal patterns</strong>: lag features (last month's sales), rolling averages and festive or month indicators expose seasonality and trend that raw dates hide, which directly improves forecast accuracy. (2) <strong>Making inputs usable and comparable</strong>: encoding categories and scaling numeric attributes (customer visits, promotion spend) lets algorithms weigh them correctly, and interaction features (promotion spend × festive period) capture combined effects. Both reduce error and improve generalisation across branches.</p>"
  },
  {
   "kind": "lecture",
   "src": "Lecture 3–4 · classmate tip",
   "q": "Explain what feature engineering is, and how it is applied to (i) temporal/time data, (ii) image data and (iii) text data, with TWO examples each.",
   "m": 10,
   "a": "<p><strong>Feature engineering</strong> uses domain knowledge and mathematical transformations to create, transform and select input features from raw data so that ML models learn better: it improves accuracy, reduces noise and makes the data usable by algorithms.</p><p><strong>(i) Temporal</strong>: (1) <em>date-based</em>: from \"2026-04-19\" extract month = 4, day of week = Sunday, weekend = 1, festive flag; (2) <em>time-based</em>: from \"09:30\" extract hour = 9 and bin it as \"morning\". Also lags and rolling averages (sales last month).</p><p><strong>(ii) Image</strong>: (1) <em>grayscale conversion</em>: Y = 0.2125R + 0.7154G + 0.0721B turns a (H, W, 3) array into (H, W), cutting the data by 3×; (2) <em>edge/feature extraction</em>: edge detectors, a visual bag of words, or CNN-learned feature maps. Also data augmentation (flip, rotate) to create more training images.</p><p><strong>(iii) Text</strong>: (1) <em>Bag of Words</em>: \"the demo was confusing\" becomes a vector of word counts over the vocabulary; (2) <em>TF-IDF</em>: weights words by tf × log(N/df), so common words like \"project\" get low weight and distinctive words like \"innovative\" get high weight. Also n-grams and word embeddings (word2vec), after cleaning (lowercase, stop-word removal, stemming).</p>"
  }
 ]
});
