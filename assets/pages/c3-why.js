/* Chapter 3 lesson: What & why of feature engineering */
ML.page("c3-why", {
 "story": {
  "t": "Better ingredients beat a fancier oven",
  "html": "<p>Two teams predict dengue cases. One feeds raw weekly temperatures into a deep network. The other adds \"rainfall over the last 3 weeks\", \"is monsoon season\" and \"case count 2 weeks ago\", and wins with a plain random forest. <strong>Feature engineering</strong> turns raw data into signals the model can actually use, combining domain knowledge, business constraints and maths. Good features often beat complex algorithms.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Can an algorithm learn directly from raw reality? Usually not. <strong>Feature engineering</strong> is the bridge between raw data and modelling: it turns messy, mixed-type data into useful numeric features.</p>\n<div class=\"flow arrows\"><span>Raw Data<small>messy, unstructured, mixed types</small></span><span>Feature Engineering<small>transform to useful numbers</small></span><span>ML Model<small>learns patterns, predicts</small></span></div>\n\n<div class=\"callout key\"><span class=\"ttl\">Not a one-time task</span>The CRISP-DM principle: feature engineering is <strong>highly iterative</strong>. After evaluating and tuning, you revisit the feature set to find the best one.</div>"
  },
  {
   "t": "Vocabulary",
   "html": "<ul>\n<li><strong>Raw data</strong>: data in its native form after retrieval (usually after some wrangling).</li>\n<li><strong>Features</strong>: specific representations obtained from raw data after feature engineering.</li>\n<li><strong>Underlying problem</strong>: the business use case, converted into an ML task.</li>\n<li><strong>Predictive models</strong>: built from the extracted features.</li>\n<li><strong>Model accuracy</strong>: performance metrics used to evaluate the model.</li>\n<li><strong>Unseen data</strong>: good features should help the model generalise to it.</li>\n</ul>"
  },
  {
   "t": "Why it matters: good features beat complex algorithms",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">1 · Better representation</span><p>Exposes hidden patterns that algorithms can't find natively, and is easier to visualise.</p></div>\n<div class=\"card\"><span class=\"tag\">2 · Better performance</span><p>Simple models with great features beat complex models with bad features.</p></div>\n<div class=\"card\"><span class=\"tag\">3 · Essential for building</span><p>Raw data can't be used directly. Many algorithms strictly require numeric arrays.</p></div>\n<div class=\"card\"><span class=\"tag\">4 · Flexibility on data types</span><p>Enables models on text, images and video (unstructured data).</p></div>\n<div class=\"card\"><span class=\"tag\">5 · Business &amp; domain</span><p>Injects domain knowledge and business logic. Pure statistics is rarely enough.</p></div>\n</div>"
  },
  {
   "t": "The five data types (lecture roadmap)",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Type</th><th>Examples</th><th>Techniques</th></tr>\n<tr><td>Numeric</td><td>Age, income, scores</td><td>Transforms, bins</td></tr>\n<tr><td>Categorical</td><td>Country, genre, size</td><td>Encodings</td></tr>\n<tr><td>Text</td><td>Reviews, documents</td><td>BoW, TF-IDF, embeddings</td></tr>\n<tr><td>Temporal</td><td>Dates, timestamps</td><td>Time extractions</td></tr>\n<tr><td>Image</td><td>Photos, scans</td><td>Pixels, CNNs</td></tr>\n</table></div>\n<p>There are no fixed rules. Feature engineering combines domain knowledge, business constraints, hand-crafted transformations and mathematical transformations.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Each data type has its own feature-engineering toolbox (Jan 2022 Q3c).",
   "cfg": {
    "title": "Which data type does this technique belong to?",
    "cats": [
     "Numeric",
     "Categorical",
     "Text",
     "Temporal",
     "Image"
    ],
    "items": [
     [
      "Log transform of a skewed income",
      0,
      ""
     ],
     [
      "One-hot encoding of pharmacy type",
      1,
      ""
     ],
     [
      "TF-IDF of visitor reviews",
      2,
      ""
     ],
     [
      "Extract month and \"is_festive_period\" from a date",
      3,
      ""
     ],
     [
      "Grayscale conversion and pixel intensities",
      4,
      ""
     ],
     [
      "Binning ages into groups",
      0,
      ""
     ],
     [
      "Word2vec embeddings",
      2,
      ""
     ],
     [
      "Data augmentation (rotate, flip)",
      4,
      ""
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "A pharmacy model uses raw transaction dates.",
   "ask": "Engineer ONE stronger feature.",
   "a": "A <strong>festive-period flag</strong> or month/season from the date, plus lag features such as last month's sales, which capture seasonality the raw date cannot."
  },
  {
   "q": "A model on 50 raw numeric features converges slowly and performs poorly.",
   "ask": "Two FE remedies?",
   "a": "Scale or transform skewed features, and reduce redundancy with selection or <strong>PCA</strong>."
  },
  {
   "q": "Total spend = rides + food + merchandise.",
   "ask": "Which kind of feature is this?",
   "a": "A derived / <strong>aggregate</strong> (interaction) feature that combines domain knowledge."
  }
 ],
 "exam": [
  "Define feature engineering: creating, transforming and selecting features using domain knowledge to improve model performance.",
  "Roles (April 2026, 2 × 2 marks): expose hidden patterns (seasonality, lags), make data usable by the algorithm (encoding, scaling), reduce noise and dimensionality, improve interpretability.",
  "Know the five data types and one technique for each."
 ],
 "checks": [
  {
   "q": "A record has rides RM120, food RM45, merchandise RM35. Create two engineered features.",
   "a": "Total spend = 120 + 45 + 35 = <strong>RM200</strong>; food share = 45/200 = <strong>22.5%</strong>. Ratios and totals are typical derived features."
  }
 ]
});
