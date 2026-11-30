/* Chapter 2 lesson: CRISP-DM vs the ML pipeline */
ML.page("c2-pipeline", {
 "story": {
  "t": "Netflix did not win with one clever algorithm",
  "html": "<p>The 2009 Netflix Prize winners blended 107 algorithms and cut the RMSE to 0.8712. Netflix still could not simply plug it in. The competition data had 100 million ratings while the real system had over 5 billion, and the winning models were static while users rate films in real time. The lesson: a model is one step in a <strong>pipeline</strong>: retrieve, prepare, engineer features, train, evaluate, deploy, monitor. A weak link anywhere breaks it.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Scenario: predict equipment failure from factory sensor data. Do we start by choosing the algorithm? <strong>No.</strong> The algorithm is only a small fraction of the total workflow.</p>"
  },
  {
   "t": "CRISP-DM phases",
   "html": "<div class=\"flow arrows\"><span>1 Business Understanding</span><span>2 Data Understanding</span><span>3 Data Preparation<small>heaviest stage</small></span><span>4 Modelling</span><span>5 Evaluation</span><span>6 Deployment</span></div>\n<div class=\"two\">\n<div class=\"card\"><h5>1. Business understanding</h5><p>What problem? What outcome? How is success measured?<br><em>Business:</em> \"Reduce unexpected downtime.\" → <em>ML:</em> \"Predict equipment failure within 24h.\"</p></div>\n<div class=\"card\"><h5>2. Data understanding</h5><p>What data is available? Is it relevant and complete? What quality problems exist? <em>Action:</em> collect sensor logs, identify missing values, spot early patterns.</p></div>\n</div>"
  },
  {
   "t": "The standard ML pipeline",
   "html": "<div class=\"flow arrows\"><span>Raw Data</span><span>Preprocessing &amp; Wrangling</span><span>Feature Engineering</span><span>Model Training</span><span>Evaluation &amp; Tuning</span><span>Deployment &amp; Monitoring</span></div>\n<p>The pipeline is the technical, solution-based workflow. It assumes CRISP-DM aspects such as business and data understanding, technique selection, and risk/assumption/constraint assessment are already covered.</p>\n\n<div class=\"vs\">\n<div><h5>CRISP-DM: the project framework</h5><ul><li>Broad business focus</li><li>Includes strategy and objectives</li><li>Guides the whole team (managers, engineers, analysts)</li></ul></div>\n<div><h5>ML pipeline: the technical workflow</h5><ul><li>Strictly technical focus</li><li>Code, scripts and algorithms</li><li>Automatically executes the \"Data Prep\" and \"Modelling\" phases</li></ul></div>\n</div>"
  },
  {
   "t": "Crucial rule: preprocessing consistency",
   "html": "<div class=\"vs\">\n<div><h5>During training</h5><p>Training data → preprocessing → model training.</p><ul><li><strong>Learn</strong> scaling parameters (e.g. min, max)</li><li><strong>Learn</strong> categorical mappings</li></ul></div>\n<div><h5>During deployment (inference)</h5><p>New data → <strong>same</strong> preprocessing → prediction.</p><ul><li>Apply the <strong>exact same parameters</strong> learned in training</li><li><strong>Never</strong> recalculate parameters on new individual records</li></ul></div>\n</div>\n<div class=\"callout trap\"><span class=\"ttl\">Data leakage</span>Using information from the test set (e.g. recalculating min/max on test data) to transform data <strong>falsely inflates accuracy</strong>. Fit on train and only transform test.</div>\n\n<p><strong>Unsupervised pipeline</strong>: the same data-preparation phase, but there are no labels. You train an unsupervised algorithm on the training features only.</p>"
  },
  {
   "t": "Python ecosystem",
   "html": "<p>Python was created by Guido van Rossum at CWI (Netherlands) and first released in 1991. <strong>Strengths</strong>: easy to learn, supports multiple paradigms, extensible, and has an active open-source community. <strong>Limitation</strong>: slower execution than C/C++, because code runs through the Python virtual machine layer instead of being compiled directly.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "sequence",
   "cap": "This is the backbone for any \"discuss every step of the pipeline\" question (10 marks in Aug 2023).",
   "cfg": {
    "title": "Order the standard ML pipeline",
    "steps": [
     "Data retrieval: collect from databases, files, APIs, streams",
     "Data preparation: clean, handle missing values, wrangle",
     "Feature engineering: extract, transform, scale, select features",
     "Model training and tuning",
     "Model evaluation on held-out data",
     "Deployment and monitoring (retrain when performance drifts)"
    ],
    "explain": "Retrieve → prepare → engineer features → train & tune → evaluate → deploy & monitor, iterating back when evaluation is poor."
   }
  }
 ],
 "scenarios": [
  {
   "q": "A scaler is fitted separately on the training set and again on the live data.",
   "ask": "What is wrong?",
   "a": "Preprocessing must be <strong>consistent</strong>: save the scaler fitted on the training data and apply that same transform to new data. Refitting gives different scales, so predictions are wrong."
  },
  {
   "q": "Netflix's model was trained once on historical ratings.",
   "ask": "Which pipeline stage was missing for real-time use?",
   "a": "<strong>Deployment with monitoring and retraining</strong> (online / streaming updates) to absorb new ratings in real time, plus scaling up from 100M to 5B+ ratings."
  },
  {
   "q": "Evaluation shows poor recall.",
   "ask": "Where can the CRISP-DM loop send you?",
   "a": "Back to data preparation (more or cleaner data), feature engineering, a different model, or even back to business understanding if the target was badly defined."
  }
 ],
 "exam": [
  "For \"discuss every step of the pipeline\" (10 marks), give each stage two lines applied to the scenario: what happens and an example from the case.",
  "State the preprocessing-consistency rule: fit on train, reuse the same fitted transform at prediction time.",
  "Name the Python ecosystem: pandas (wrangling), NumPy, scikit-learn (models), Matplotlib/Seaborn (plots)."
 ],
 "checks": [
  {
   "q": "Netflix: 100 million competition ratings vs 5 billion in production. By what factor did the data grow, and which pipeline concern does that raise?",
   "a": "5,000,000,000 / 100,000,000 = <strong>50×</strong>. It raises <strong>scalability</strong> in retrieval, training and deployment (distributed or online training, efficient serving)."
  },
  {
   "q": "your scaler learned min=0, max=200 on training data. A new record arrives with value 250. What do you do?",
   "a": "<p>Apply the <em>training</em> parameters: (250−0)/(200−0) = 1.25. Don't refit the scaler on the new record. Values outside [0,1] are fine.</p>"
  }
 ]
});
