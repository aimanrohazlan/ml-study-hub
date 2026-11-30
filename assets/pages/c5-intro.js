/* Chapter 5 lesson: What supervised learning is */
ML.page("c5-intro", {
 "story": {
  "t": "Learning with an answer key",
  "html": "<p>A teacher marks 1,000 past essays as pass or fail; a new marker studies them and can then grade new essays alone. Supervised learning works the same way: <strong>labelled examples (x, y)</strong> teach a function from inputs to outputs. If y is a category it is classification; if y is a number it is regression. Every algorithm in this chapter is a different way of learning that function.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Supervised algorithms learn from <strong>training data</strong> (samples <em>x</em>) together with known <strong>labels/responses</strong> (<em>y</em>). The goal is to learn a mapping <strong>x → y</strong> that predicts y for new, unseen x.</p>\n<p>They're called <em>supervised</em> because the desired outputs are known beforehand during training, like a teacher providing the answers.</p>\n\n<div class=\"flow arrows\"><span>Training data + labels</span><span>Feature extraction</span><span>ML algorithm</span><span>Trained model</span></div>\n<div class=\"flow arrows\"><span>New data</span><span>Same feature extraction</span><span>Trained model</span><span>Predicted label</span></div>\n\n<div class=\"vs\">\n<div><h5>Classification</h5><p>Predict <strong>categorical</strong> class labels: discrete and unordered. E.g. spam/ham, fraud/legit, disease yes/no, digit 0–9.</p></div>\n<div><h5>Regression</h5><p>Predict <strong>continuous numeric</strong> values (value estimation). E.g. house price, temperature, CO₂ emission.</p></div>\n</div>"
  },
  {
   "t": "Algorithms in this chapter",
   "html": "<div class=\"cards\">\n<div class=\"card click\" data-nav=\"c5-regression\"><span class=\"tag\">Regression</span><p>Linear, polynomial, multiple, logistic</p></div>\n<div class=\"card click\" data-nav=\"c5-trees\"><span class=\"tag\">Trees</span><p>Decision tree, Gini, CART</p></div>\n<div class=\"card click\" data-nav=\"c5-forest\"><span class=\"tag\">Ensemble</span><p>Random forest</p></div>\n<div class=\"card click\" data-nav=\"c5-svm\"><span class=\"tag\">Margin</span><p>Support vector machine</p></div>\n<div class=\"card click\" data-nav=\"c5-bayes\"><span class=\"tag\">Probability</span><p>Naïve Bayes</p></div>\n<div class=\"card click\" data-nav=\"c5-knn\"><span class=\"tag\">Instance</span><p>K-nearest neighbours</p></div>\n<div class=\"card click\" data-nav=\"c5-ann\"><span class=\"tag\">Neural</span><p>Artificial neural networks</p></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Classroom activity from the slides, extended.",
   "cfg": {
    "title": "Classification or regression?",
    "cats": [
     "Classification",
     "Regression"
    ],
    "items": [
     [
      "Will a customer churn?",
      0,
      "Yes/no."
     ],
     [
      "Tomorrow's electricity demand in MW",
      1,
      ""
     ],
     [
      "Which of 10 objects is in a photo?",
      0,
      "Multi-class."
     ],
     [
      "A student's final exam mark",
      1,
      "Numeric. (A grade A–F would be classification.)"
     ],
     [
      "CO₂ emission of a car from volume and weight",
      1,
      "Multiple regression (past final)."
     ],
     [
      "Is this email spam?",
      0,
      ""
     ],
     [
      "Crude-oil price per barrel",
      1,
      "MLP regression (past final)."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "Predict a student's grade A, B, C, D or F.",
   "ask": "Classification or regression?",
   "a": "<strong>Classification</strong> (multi-class): the grade is a category, even though it is ordered."
  },
  {
   "q": "Predict the probability that a loan defaults.",
   "ask": "Which model naturally outputs this?",
   "a": "<strong>Logistic regression</strong> (or any probabilistic classifier). It outputs P(default), which is then thresholded at 0.5."
  },
  {
   "q": "You have 50 labelled emails and 50,000 unlabelled ones.",
   "ask": "Fully supervised?",
   "a": "Mostly unlabelled data suits <strong>semi-supervised</strong> learning, or label more emails first."
  }
 ],
 "exam": [
  "Define supervised learning: learning a mapping from labelled input–output pairs to predict labels for unseen data.",
  "Classification (discrete) vs regression (continuous): one example each.",
  "Know the chapter's algorithm list and one strength of each, for \"compare\" questions."
 ],
 "checks": [
  {
   "q": "A dataset has 800 labelled rows. You use an 80/20 split. How many rows does the model learn from, and how many test it?",
   "a": "<strong>640</strong> training rows, <strong>160</strong> test rows."
  },
  {
   "q": "classification or regression? (a) Will a customer churn? (b) Tomorrow's electricity demand in MW? (c) Which of 10 objects is in a photo? (d) A student's final exam mark?",
   "a": "<p>(a) Classification (yes/no). (b) Regression. (c) Classification (multi-class). (d) Regression (numeric mark). If it were a grade A–F, it would be classification.</p>"
  }
 ]
});
