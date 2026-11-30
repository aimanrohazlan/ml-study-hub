/* Chapter 1 lesson: Main challenges: data & fit */
ML.page("c1-challenges", {
 "story": {
  "t": "Bad data, bad model",
  "html": "<p>A model trained on survey data from one city fails in another; a model trained on 30 examples memorises them; a model with one feature cannot capture a curved trend. Most ML failures come from the <strong>data</strong> (too little, unrepresentative, poor quality, irrelevant features) or the <strong>fit</strong> (overfitting: memorising noise; underfitting: too simple). Diagnose which one you have before reaching for a fancier algorithm.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Two things can go wrong: <strong>bad data</strong> or a <strong>bad algorithm/model</strong>. The slides list these challenges.</p>\n\n<div class=\"cards\">\n  <div class=\"card\"><span class=\"tag\">Insufficient data</span><p>Even simple problems need thousands of examples. Image or speech recognition may need millions, unless you reuse parts of an existing model.</p></div>\n  <div class=\"card\"><span class=\"tag\">Non-representative data</span><p>Training data must represent the new cases you'll generalise to. Adding a few missing countries completely changed the life-satisfaction model.</p></div>\n  <div class=\"card\"><span class=\"tag\">Poor-quality data</span><p>Errors, outliers and noise hide patterns. Discard or fix outliers. Handle missing features (ignore attribute, ignore instances, fill with median, or train two models). <em>Garbage in, garbage out.</em></p></div>\n  <div class=\"card\"><span class=\"tag\">Irrelevant features</span><p>Fix with <strong>feature engineering</strong>: feature <strong>selection</strong>, feature <strong>extraction</strong> (combine features, e.g. dimensionality reduction), and creating new features by gathering new data.</p></div>\n</div>"
  },
  {
   "t": "Overfitting vs underfitting",
   "html": "<p>Analogy: a taxi driver rips you off abroad, so you decide <em>all</em> taxi drivers there are thieves. That's <strong>overgeneralising</strong>. Machines do the same.</p>\n<div class=\"vs\">\n  <div><h5>Overfitting</h5><p>Model performs <strong>well on training data</strong> but <strong>does not generalise</strong>. Happens when the model is <strong>too complex</strong> relative to the amount and noisiness of the data.</p><p><strong>Fixes:</strong></p><ol><li>Simplify the model (fewer parameters, e.g. linear instead of high-degree polynomial), reduce attributes, or <strong>constrain</strong> it (regularisation).</li><li>Gather more training data.</li><li>Reduce noise (fix errors, remove outliers).</li></ol></div>\n  <div><h5>Underfitting</h5><p>The opposite: the model is <strong>too simple</strong> to learn the underlying structure. Inaccurate <strong>even on training examples</strong>.</p><p><strong>Fixes:</strong></p><ol><li>Select a more powerful model with more parameters.</li><li>Feed better features (feature engineering).</li><li>Reduce constraints (e.g. lower the regularisation hyperparameter).</li></ol></div>\n</div>\n\n\n\n<div class=\"callout trap\"><span class=\"ttl\">Exam trap</span>\"More data\" fixes <strong>overfitting</strong>, but it does little for <strong>underfitting</strong>. A straight line stays a bad fit to a curve however much data you add. Underfitting needs a more powerful model or better features.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "fit"
  }
 ],
 "scenarios": [
  {
   "q": "A pharmacy model is accurate for urban branches but poor for rural ones.",
   "ask": "Which challenge?",
   "a": "<strong>Non-representative training data</strong> (sampling bias): rural branches were under-represented. It may also be overfitting to urban patterns. Collect stratified data across branch types."
  },
  {
   "q": "A degree-15 polynomial passes through all 14 training points.",
   "ask": "What happens on new data?",
   "a": "<strong>Overfitting</strong>: it fits the noise, so test error is high. Lower the degree, add data or regularise."
  },
  {
   "q": "A straight line is fitted to clearly curved data.",
   "ask": "Problem and fix?",
   "a": "<strong>Underfitting</strong>: the model is too simple. Use polynomial features or a more powerful model, or reduce the constraints."
  }
 ],
 "exam": [
  "Data problems: insufficient quantity, non-representative data, poor quality (errors, outliers, missing values), irrelevant features. Algorithm problems: overfitting and underfitting.",
  "Overfitting fixes: simplify the model, gather more data, reduce noise, regularise. Underfitting fixes: a more powerful model, better features, fewer constraints.",
  "In scenario questions (\"across different branches\"), tie overfitting to poor generalisation to unseen branches or periods."
 ],
 "checks": [
  {
   "q": "Training error 2%, test error 25%. Which problem, and name TWO fixes.",
   "a": "A large gap means <strong>overfitting</strong>. Fixes: regularisation / simpler model; more (or augmented) training data; cross-validation for model selection; early stopping."
  },
  {
   "q": "training accuracy 99%, test accuracy 62%. Diagnosis and two fixes?",
   "a": "<p>Overfitting. Fixes include simplifying or regularising the model, gathering more data, and removing noise and outliers.</p>"
  },
  {
   "q": "training accuracy 58%, test accuracy 56%. Diagnosis?",
   "a": "<p>Underfitting. It does badly even on the training data. Use a more powerful model, better features, or less regularisation.</p>"
  }
 ]
});
