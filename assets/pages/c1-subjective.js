/* Chapter 1 subjective questions with model answers (src = past paper source) */
ML.page("c1-subjective", {
 "items": [
  {
   "q": "Define machine learning using Tom Mitchell's definition and illustrate T, E and P with a house-price prediction system.",
   "m": 5,
   "a": "<p><strong>Definition (Mitchell, 1997):</strong> a computer program is said to learn from experience E with respect to some task T and some performance measure P, if its performance on T, as measured by P, improves with experience E.</p><ul><li><strong>T</strong>: predict the selling price of a house (a regression task).</li><li><strong>E</strong>: historical data on past house sales (size, location, rooms → price).</li><li><strong>P</strong>: prediction error, e.g. mean error between predicted and actual prices on unseen houses.</li></ul><p>As the system learns from more appropriate historical data, its prediction error should fall, so P improves with E.</p>"
  },
  {
   "q": "Differentiate traditional programming from machine learning. Give one example for each.",
   "m": 4,
   "a": "<p><strong>Traditional programming</strong>: the programmer writes rules explicitly, and Rules + Data → Output. Example: <code>IF temperature &gt; 30 THEN turn fan ON</code>.</p><p><strong>Machine learning</strong>: the algorithm is given data + desired outcomes and discovers the relationship itself, so Data + Outcome → Learned model. Example: a spam filter learning which email patterns indicate spam from emails users have flagged.</p>"
  },
  {
   "q": "Compare and contrast overfitting and underfitting. For each, state its cause and THREE possible solutions.",
   "m": 8,
   "a": "<p><strong>Overfitting</strong>: the model performs well on training data but does not generalise to new data. <em>Cause</em>: the model is too complex relative to the amount and noisiness of the training data. <em>Solutions</em>: (i) simplify the model with fewer parameters (e.g. linear instead of high-degree polynomial), reduce attributes, or constrain the model (regularisation); (ii) gather more training data; (iii) reduce noise by fixing errors and removing outliers.</p><p><strong>Underfitting</strong>: the model is too simple to learn the underlying structure, so it is inaccurate even on training data. <em>Cause</em>: insufficient model capacity or poor features. <em>Solutions</em>: (i) select a more powerful model with more parameters; (ii) feed better features (feature engineering); (iii) reduce constraints, e.g. lower the regularisation hyperparameter.</p><p><strong>Contrast</strong>: overfitting has low training error and high test error. Underfitting has high error on both.</p>"
  },
  {
   "q": "Explain the difference between batch learning and online learning. When would online learning be preferred?",
   "m": 6,
   "a": "<p><strong>Batch learning</strong> cannot learn incrementally. It must be trained with all available data, which takes time and compute, so it is done offline. It is then launched into production and only applies what it learned. This is offline learning.</p><p><strong>Online learning</strong> trains incrementally by feeding instances sequentially, individually or in mini-batches. Each step is fast and cheap, so the system learns new data on the fly.</p><p><strong>Prefer online</strong> when data arrives continuously and the environment changes (e.g. stock prices), when resources are limited, or when the dataset is too large to fit in memory (out-of-core learning: load part, train, repeat).</p>"
  },
  {
   "q": "Describe the six phases of CRISP-DM.",
   "m": 6,
   "a": "<ol><li><strong>Business understanding</strong>: understand project objectives from a business perspective and convert them to an ML problem definition, a plan and success metrics.</li><li><strong>Data understanding</strong>: collect data, assess relevance, identify data gaps and quality issues, form first insights and hypotheses.</li><li><strong>Data preparation</strong>: clean the data (missing values, gaps), select important features, transform and create new features.</li><li><strong>Modelling</strong>: apply various algorithms to the clean data and tune parameters to optimal values.</li><li><strong>Evaluation</strong>: record and compare model performance against the business criteria; iterate if they are not met.</li><li><strong>Deployment</strong>: implement the signed-off model in production and train users to interpret and use its output.</li></ol>"
  },
  {
   "q": "Compare KDD and SEMMA, naming every step of each.",
   "m": 6,
   "a": "<p><strong>KDD</strong>: Selection (select and integrate target data) → Pre-processing (clean incomplete, noisy, inconsistent data) → Transformation (consolidate into mineable features) → Data Mining (apply ML to extract patterns) → Interpretation/Evaluation (summarise and visualise for users).</p><p><strong>SEMMA</strong> (SAS Enterprise Miner): Sample (select a right-volume subset) → Explore (univariate and multivariate analysis, visualisation) → Modify (clean, derive, transform variables) → Model (apply techniques and benchmark) → Assess (evaluate on unseen test data).</p><p><strong>Comparison</strong>: both cover cleaning, transformation, modelling and evaluation. SEMMA begins by sampling and is tied to a SAS tool. KDD begins with selecting and integrating data from heterogeneous sources. Neither has CRISP-DM's explicit business-understanding or deployment phases.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q4(a), Sept 2022 Q4(a)",
   "q": "Differentiate in terms of learning between online learning systems and out-of-core learning systems.",
   "m": 2,
   "a": "<p><strong>Online learning</strong> trains incrementally on data instances arriving sequentially (one at a time or in mini-batches) from a live stream; the model updates on the fly and adapts to change, and old data can be discarded.</p><p><strong>Out-of-core learning</strong> uses the same incremental algorithms to train on a huge <em>offline</em> dataset that cannot fit in main memory: it loads one chunk, runs a training step, and repeats until it has processed all the data. Its purpose is memory, not live adaptation.</p>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q1(b)",
   "q": "Differentiate between batch learning and online learning for handling continuously updated pharmacy sales data.",
   "m": 4,
   "a": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th></th><th>Batch (offline)</th><th>Online (incremental)</th></tr><tr><td>How it learns</td><td>Trains on the full historical dataset at once</td><td>Updates the model continuously as each new POS record or mini-batch arrives</td></tr><tr><td>New data</td><td>Needs full retraining (e.g. nightly or weekly) to include new sales</td><td>Absorbed immediately; adapts quickly to festive-season spikes</td></tr><tr><td>Resources</td><td>Heavy compute and storage for each retrain</td><td>Light per update; old data can be discarded</td></tr><tr><td>Risks</td><td>Model goes stale between retrains</td><td>Bad or corrupted POS data can degrade the model quickly; needs monitoring and a tuned learning rate</td></tr></table></div><p>For MediCare's continuously updated data, <strong>online learning</strong> suits rapid adaptation, while a periodic batch retrain gives a stable baseline.</p>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q1(a)",
   "q": "Describe how the CRISP-DM framework supports the end-to-end development of a model to forecast monthly medicine sales for 100 pharmacy outlets.",
   "m": 4,
   "a": "<ol><li><strong>Business understanding</strong>: define the objective (forecast monthly sales per branch to plan inventory) and success criteria (e.g. MAPE &lt; 10%, fewer stock-outs).</li><li><strong>Data understanding</strong>: collect POS data from the 100 outlets; explore pharmacy type, location, customer visits, promotion spend and seasonal trends; check quality.</li><li><strong>Data preparation</strong>: handle missing values and outliers, one-hot encode pharmacy type and location, engineer temporal features (month, festive flag, lags), scale numeric features.</li><li><strong>Modeling</strong>: train regression or ensemble models (e.g. random forest), tuned with time-series CV.</li><li><strong>Evaluation</strong>: test on held-out recent months with RMSE/MAPE, check per-branch performance against the business goal, iterate if weak.</li><li><strong>Deployment</strong>: integrate forecasts into inventory planning, monitor accuracy and retrain as new POS data arrives.</li></ol>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q1(a), Jan 2022 Q4(b), Sept 2022 Q2(b)",
   "q": "Discuss the difference between CRISP-DM and SEMMA, and elaborate how CRISP-DM, SEMMA and KDD can be applied in ML model development.",
   "m": 9,
   "a": "<p><strong>CRISP-DM</strong> (Cross-Industry Standard Process for Data Mining): six iterative phases, namely business understanding, data understanding, data preparation, modelling, evaluation and deployment. It is tool-neutral, business-driven and covers the full lifecycle including deployment.</p><p><strong>SEMMA</strong> (SAS): Sample, Explore, Modify, Model, Assess. It focuses on the technical data-mining steps, assumes the business problem is already defined and has no deployment phase.</p><p><strong>KDD</strong>: selection → preprocessing → transformation → data mining → interpretation/evaluation → knowledge. It is the academic, knowledge-discovery-oriented process.</p><p><strong>Key differences (CRISP-DM vs SEMMA)</strong>: scope (whole business project vs modelling workflow); starting point (business objective vs a data sample); deployment included vs not; vendor-neutral vs SAS-oriented.</p><p><strong>Application</strong>: use CRISP-DM to frame and manage the project end-to-end; within its data-preparation and modelling phases, SEMMA's explore–modify–model–assess loop structures the analysis; KDD's selection and transformation steps describe how raw warehouse data becomes model-ready knowledge.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2022 Q3(a)",
   "q": "Differentiate between supervised and unsupervised learning, giving ONE example of each.",
   "m": 4,
   "a": "<p><strong>Supervised learning</strong> learns a mapping from inputs X to known labels y using labelled training data; performance can be checked against the true labels. Example: predicting whether an email is spam from labelled emails (classification), or house prices (regression).</p><p><strong>Unsupervised learning</strong> uses inputs only, with no labels, and discovers structure such as clusters, associations or lower-dimensional representations; a human interprets the results. Example: segmenting customers by purchase behaviour with K-means, or market-basket analysis.</p>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q1(c)",
   "q": "Explain how overfitting or underfitting may affect the predictive performance of a sales-forecasting model across different pharmacy branches.",
   "m": 4,
   "a": "<p><strong>Overfitting</strong>: the model memorises branch-specific noise (one-off promotions, an unusual festive month in an urban branch). It fits historical data very well but forecasts poorly for new months or for branches with different patterns (rural or online pharmacies), so errors are high and inconsistent across branches, causing over- or under-stocking.</p><p><strong>Underfitting</strong>: the model is too simple (e.g. a single linear trend) and misses seasonality, location and promotion effects. Forecasts are poor for every branch, systematically missing festive peaks.</p><p>Remedies: cross-validation by time and branch, regularisation or simpler models for overfitting; richer features (seasonal, location, lag features) or more flexible models for underfitting.</p>"
  },
  {
   "kind": "lecture",
   "src": "Lecture 1 · classmate tip",
   "q": "Compare the THREE ML process frameworks KDD, CRISP-DM and SEMMA: list the phases of each and state how they differ.",
   "m": 6,
   "a": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th></th><th>KDD</th><th>CRISP-DM</th><th>SEMMA</th></tr><tr><td>Phases</td><td>Selection → Preprocessing → Transformation → Data mining → Interpretation/Evaluation → Knowledge</td><td>Business understanding → Data understanding → Data preparation → Modeling → Evaluation → Deployment</td><td>Sample → Explore → Modify → Model → Assess</td></tr><tr><td>Origin</td><td>Academic (Fayyad et al., 1996)</td><td>Industry consortium (1999), tool-neutral</td><td>SAS Institute</td></tr><tr><td>Starting point</td><td>Raw data in a database</td><td>The business problem</td><td>A sample of the data</td></tr><tr><td>Deployment</td><td>Ends at knowledge</td><td>Yes: an explicit phase</td><td>No: ends at assessment</td></tr><tr><td>Focus</td><td>Discovering knowledge from data</td><td>The whole project lifecycle, iterative</td><td>The technical modelling steps</td></tr></table></div><p><strong>Example</strong> (pharmacy sales): CRISP-DM starts by agreeing \"cut stock-outs by 20%\", then prepares POS data, models, evaluates and deploys into inventory. SEMMA would start from a sample of the POS data and stop after assessing the model. KDD would treat it as mining patterns from the sales warehouse.</p>"
  }
 ]
});
