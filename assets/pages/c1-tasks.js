/* Chapter 1 lesson: ML tasks & when to use ML */
ML.page("c1-tasks", {
 "story": {
  "t": "When is ML worth it?",
  "html": "<p>A pharmacy chain wants to forecast next month's sales for 100 branches. No fixed formula exists: sales depend on location, season, promotions and festive periods, and the patterns shift every year. That is ideal for ML: <strong>complex patterns, lots of historical data, and an environment that changes</strong>. Compare a tax calculator. The rules are exact and fixed, so ordinary code is better. Recognising which problems deserve ML is a skill in itself.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">A task T is defined by what the system should do with each data sample. A sample is made of several <strong>attributes</strong>, which ML calls <strong>features</strong>.</p>"
  },
  {
   "t": "The common task types",
   "html": "<div class=\"cards\">\n  <div class=\"card\"><span class=\"tag\">Classification</span><p>Assign each sample to a <strong>class / category</strong>. E.g. fraud vs legit, apple vs orange.</p></div>\n  <div class=\"card\"><span class=\"tag\">Regression</span><p>Predict a <strong>real numerical value</strong>. E.g. house price, stock change.</p></div>\n  <div class=\"card\"><span class=\"tag\">Anomaly detection</span><p>Scan event/transaction logs to find <strong>unusual patterns</strong> that differ from normal behaviour.</p></div>\n  <div class=\"card\"><span class=\"tag\">Translation</span><p>Map input in one language to output in another desired language.</p></div>\n  <div class=\"card\"><span class=\"tag\">Clustering</span><p>Form groups by learning <strong>latent patterns and similarities</strong> among the samples themselves.</p></div>\n</div>"
  },
  {
   "t": "When is machine learning a good idea?",
   "html": "<ol class=\"steps\">\n  <li><strong>Hand-tuned / long rule lists.</strong> One ML algorithm can often simplify the code and perform better.</li>\n  <li><strong>Complex problems with no good traditional solution.</strong> The best ML techniques can find one.</li>\n  <li><strong>Fluctuating environments.</strong> An ML system can adapt to new data.</li>\n  <li><strong>Insight into complex problems and large data.</strong> This is data mining: ML reveals patterns humans miss.</li>\n</ol>\n\n<div class=\"callout tip\"><span class=\"ttl\">Exam tip</span>When asked \"is this classification or regression?\", look at the <strong>output</strong>. Output is a category gives classification. Output is a continuous number gives regression. The input type doesn't matter.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "The output type decides the task type.",
   "cfg": {
    "title": "Name the task type",
    "cats": [
     "Classification",
     "Regression",
     "Clustering",
     "Anomaly detection",
     "Recommendation"
    ],
    "items": [
     [
      "Predict a house price in RM",
      1,
      "Numeric output."
     ],
     [
      "Flag unusual credit-card transactions",
      3,
      "Rare events that deviate from normal."
     ],
     [
      "Group shoppers into segments without labels",
      2,
      "Unsupervised grouping."
     ],
     [
      "Decide whether a tumour is benign or malignant",
      0,
      "A discrete label."
     ],
     [
      "Suggest movies a user may like",
      4,
      "Recommendation (e.g. Netflix)."
     ],
     [
      "Forecast tomorrow's electricity demand (MW)",
      1,
      "Numeric output."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "Payroll must compute EPF deductions exactly according to the law.",
   "ask": "Use ML?",
   "a": "<strong>No.</strong> The rules are known, exact and fixed. A traditional program is cheaper, exact and auditable."
  },
  {
   "q": "Speech recognition across hundreds of Malaysian accents.",
   "ask": "Use ML? Why?",
   "a": "<strong>Yes.</strong> The problem is too complex for hand-written rules, and there is plenty of example data. ML can also adapt to new accents by retraining."
  },
  {
   "q": "A factory has 200 sensor readings per second and wants to know about machines behaving oddly before they fail.",
   "ask": "Which task?",
   "a": "<strong>Anomaly detection</strong> (often unsupervised, because failures are rare and unlabelled)."
  }
 ],
 "exam": [
  "ML suits: (1) problems needing long rule lists or constant tuning, (2) complex problems with no known solution, (3) fluctuating environments, (4) getting insight from large data (data mining).",
  "Match each task to an example in a sentence: classification, regression, clustering, anomaly detection, recommendation.",
  "In scenario questions, always say first <em>why</em> ML fits the scenario before describing a model."
 ],
 "checks": [
  {
   "q": "For each output, give the task: (a) churn yes/no, (b) monthly sales in RM, (c) customer segments with no labels.",
   "a": "(a) Classification (binary); (b) Regression; (c) Clustering."
  },
  {
   "q": "predicting tomorrow's temperature in °C. Which task?",
   "a": "<p>Regression, because the output is a continuous number.</p>"
  },
  {
   "q": "grouping customers by search history with no labels. Which task?",
   "a": "<p>Clustering. There are no labels, and the groups come from similarity.</p>"
  }
 ]
});
