/* Chapter 9 lesson: Representation, evaluation & optimisation */
ML.page("c9-stages", {
 "story": {
  "t": "Choose the shape, score it, then improve it",
  "html": "<p>A tailor first decides what kind of garment to make (a shirt, not a jacket): that is <strong>representation</strong>. Then they measure how badly it fits: that is <strong>evaluation</strong>. Then they adjust the seams until the fit stops improving: that is <strong>optimisation</strong>. Linear regression does the same: choose straight lines, score each with MSE, then let least squares or gradient descent find the line with the lowest MSE.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Nearly every trainable ML system rests on three decisions: <strong>what the model can learn</strong> (representation), <strong>what counts as good</strong> (evaluation) and <strong>how to improve it</strong> (optimisation).</p>\n<div class=\"flow arrows\"><span>Representation<small>choose the hypothesis space</small></span><span>Evaluation<small>loss / scoring function</small></span><span>Optimisation<small>search for the best parameters</small></span></div>"
  },
  {
   "t": "Stage 1: Representation",
   "html": "<p>Represent the problem in a formal language: decide the task (classification, regression…) from the data and the business objective, and pick the algorithm. Choosing an algorithm <strong>implicitly chooses the hypothesis space</strong>, the set of candidate functions the learner can choose from.</p>\n<div class=\"vs\"><div><h5>Linear regression</h5><p>$h(x)=\\beta_0+\\beta_1x$. Every pair (β₀, β₁) is one candidate straight line.</p></div><div><h5>Decision tree</h5><p>\"Area &lt; 1000? → Low / High\". Candidates are sets of learned IF–THEN rules.</p></div></div>\n<p>Representations differ in <strong>flexibility, interpretability and computational cost</strong>.</p>"
  },
  {
   "t": "Stage 2: Evaluation",
   "html": "<p>A judging criterion to prefer one candidate over another: an <strong>objective / loss / scoring function</strong> that gives each model a number. Lower loss (or error) = better. The choice depends on the task:</p>\n<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Classification</span><p>accuracy, precision, recall, F1</p></div>\n<div class=\"card\"><span class=\"tag\">Regression</span><p>MAE, MSE, RMSE, R²</p></div>\n<div class=\"card\"><span class=\"tag\">Clustering</span><p>silhouette, Calinski–Harabasz</p></div>\n</div>\n<div class=\"callout ex\"><span class=\"ttl\">Worked example: MSE as the objective</span>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th class=\"num\">Actual y</th><th class=\"num\">Predicted ŷ</th><th class=\"num\">Error</th><th class=\"num\">Squared</th></tr>\n<tr><td class=\"num\">100</td><td class=\"num\">110</td><td class=\"num\">−10</td><td class=\"num\">100</td></tr>\n<tr><td class=\"num\">200</td><td class=\"num\">190</td><td class=\"num\">10</td><td class=\"num\">100</td></tr>\n<tr><td class=\"num\">300</td><td class=\"num\">315</td><td class=\"num\">−15</td><td class=\"num\">225</td></tr></table></div>\n<p>MSE = (100 + 100 + 225) / 3 = <strong>141.67</strong>. Squaring stops positive and negative errors cancelling and weights large errors more.</p></div>\n<p>The <strong>training loss</strong> and the <strong>final evaluation metric</strong> need not be the same (e.g. train with log-loss, report F1).</p>"
  },
  {
   "t": "Stage 3: Optimisation",
   "html": "<p>Search the hypothesis space for the candidate with the best value of the evaluation function. The method depends on the representation and the objective: <strong>gradient descent</strong> for networks and regression, greedy split search for trees, even meta-heuristics like <strong>genetic algorithms</strong>.</p>"
  },
  {
   "t": "Where this sits: CRISP-DM & the pipeline",
   "html": "<div class=\"flow arrows\"><span>Business understanding</span><span>Data understanding</span><span>Data preparation</span><span>Modeling</span><span>Evaluation</span><span>Deployment</span></div>\n<p>CRISP-DM is <strong>iterative</strong>: weak evaluation results send you back to the data, the features, the objective or the model. The practical loop is <em>retrieve → clean &amp; prepare → engineer features → train &amp; tune → evaluate → deploy → monitor → retrain</em>.</p>\n<div class=\"callout trap\"><span class=\"ttl\">Data leakage</span><p><strong>Wrong</strong>: scale / select features on the full dataset, then split. The test set has influenced preprocessing, so the score is misleadingly high. <strong>Right</strong>: split first, <strong>fit scalers, imputers and selectors on the training data only</strong>, then apply them to the test data.</p></div>"
  }
 ],
 "widgets": [
  {
   "vis": "sequence",
   "cap": "CRISP-DM is iterative: poor evaluation sends you back to an earlier phase.",
   "cfg": {
    "title": "Order the CRISP-DM phases",
    "steps": [
     "Business understanding: define the goal and success criteria",
     "Data understanding: collect and explore the data",
     "Data preparation: clean, transform, engineer features",
     "Modeling: choose algorithms, train and tune",
     "Evaluation: judge quality against the business goal",
     "Deployment: put into use, monitor, retrain"
    ],
    "explain": "Business → Data understanding → Data preparation → Modeling → Evaluation → Deployment, with feedback loops back to earlier phases."
   }
  },
  {
   "vis": "regmetrics",
   "cap": "The lecture's MSE worked example as an objective function. Change a prediction and watch the loss move.",
   "cfg": {
    "y": "100, 200, 300",
    "p": "110, 190, 315"
   }
  }
 ],
 "scenarios": [
  {
   "q": "A team standardises the whole dataset, then splits it 80/20 and reports 97% test accuracy.",
   "ask": "What went wrong?",
   "a": "<strong>Data leakage</strong>: the test rows influenced the mean and standard deviation used for scaling. Split first, fit the scaler on the training set only, then transform the test set."
  },
  {
   "q": "You choose a decision tree instead of linear regression for house prices.",
   "ask": "Which stage did you change, and what changed with it?",
   "a": "<strong>Representation</strong>. The hypothesis space changed from straight lines to sets of IF–THEN rules, which are more flexible and readable but more prone to overfitting."
  },
  {
   "q": "Model A has MSE 141.7 on a dataset; model B has MSE 98.2 on the same dataset.",
   "ask": "Which is better and why?",
   "a": "<strong>Model B</strong>: a lower MSE means smaller average squared errors. (Only valid because they use the same data and target scale.)"
  }
 ],
 "exam": [
  "Name all three stages with one line each: representation (hypothesis space), evaluation (loss / metric), optimisation (search, e.g. gradient descent).",
  "List the six CRISP-DM phases in order and stress that the process is iterative.",
  "State the leakage rule: fit preprocessing on the training data only."
 ],
 "checks": [
  {
   "q": "Actual 50, 60, 70; predicted 55, 58, 76. Compute the MSE.",
   "a": "Errors −5, 2, −6 → squares 25, 4, 36. MSE = 65/3 = <strong>21.667</strong>."
  }
 ]
});
