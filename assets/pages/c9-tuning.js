/* Chapter 9 lesson: Tuning, interpretation & deployment */
ML.page("c9-tuning", {
 "story": {
  "t": "It worked on my laptop",
  "html": "<p>A churn model reaches 92% in a notebook. Two questions remain before anyone can use it. First, were the hyperparameters chosen well, or just left at their defaults? <strong>Grid or random search with cross-validation</strong> answers that. Second, will it run on the company's servers with different library versions? <strong>Docker</strong> packages the exact environment, and <strong>Kubernetes</strong> runs enough copies to survive peak hour. Then Skater explains to the manager <em>why</em> a customer was flagged.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">These topics are not on the Lecture 11 slides, but they come up again and again in past finals (2022–2026): <strong>hyperparameter tuning</strong>, <strong>model interpretation</strong> and <strong>deploying with Docker and Kubernetes</strong>.</p>\n<div class=\"vs\"><div><h5>Parameters</h5><p>Learned from data during training: regression coefficients, network weights, tree split thresholds.</p></div><div><h5>Hyperparameters</h5><p>Set <em>before</em> training and control learning: learning rate, number of hidden layers / neurons, epochs, batch size, k in KNN, C and γ in SVM, max_depth and n_estimators in a forest.</p></div></div>"
  },
  {
   "t": "Grid search",
   "html": "<p>Define a list of values for each hyperparameter, train and cross-validate <strong>every combination</strong>, and keep the best mean CV score. Example for a neural network's <strong>learning rate</strong>: try {0.001, 0.01, 0.1} × hidden neurons {16, 32, 64} = 9 combinations; with 5-fold CV that is 45 fits.</p>\n<p><code>GridSearchCV(MLPClassifier(), {'learning_rate_init': [0.001, 0.01, 0.1], 'hidden_layer_sizes': [(16,), (32,), (64,)]}, cv=5)</code></p>\n<p><strong>+</strong> exhaustive, simple, reproducible. <strong>−</strong> cost grows as values^parameters, and the true optimum may fall between grid points.</p>"
  },
  {
   "t": "Random search",
   "html": "<p>Sample a fixed number of combinations at random from ranges or distributions, e.g. learning rate log-uniform between 10⁻⁴ and 10⁻¹, 20 samples. <strong>+</strong> same budget tries many more distinct values of each parameter, so it usually finds a near-optimum faster when only a few hyperparameters really matter. <strong>−</strong> not guaranteed to hit the best combination; results vary run to run.</p>\n<p><code>RandomizedSearchCV(model, param_distributions, n_iter=20, cv=5)</code></p>"
  },
  {
   "t": "Tuning with cross-validation (the full recipe)",
   "html": "<ol class=\"steps\"><li>Split off a test set and lock it away.</li><li>On the training set, for each candidate hyperparameter setting (grid or random), run k-fold CV and record the mean validation score.</li><li>Pick the setting with the best mean score (check the spread too).</li><li>Retrain on the whole training set with that setting.</li><li>Evaluate <strong>once</strong> on the test set and report that number.</li></ol>\n<p>For a multivariate regression (e.g. CO₂ from engine volume and weight), the same recipe tunes the regularisation strength α of Ridge / Lasso, or the polynomial degree, scoring each with CV RMSE.</p>"
  },
  {
   "t": "Model interpretation (Skater)",
   "html": "<p><strong>Skater</strong> is a Python framework for model-agnostic interpretation: it explains <em>any</em> trained model (even a black-box ensemble or network) by probing its inputs and outputs.</p>\n<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Global</span><p><strong>Feature importance</strong>: which features drive predictions overall. <strong>Partial dependence plots</strong>: how the prediction changes as one feature varies.</p></div>\n<div class=\"card\"><span class=\"tag\">Local</span><p><strong>LIME-style explanations</strong> for one prediction: why was <em>this</em> loan rejected?</p></div>\n<div class=\"card\"><span class=\"tag\">Surrogate</span><p>Fit a simple, readable tree that mimics the black box.</p></div>\n</div>\n<p><strong>Why it matters in the pipeline</strong>: builds trust with stakeholders, exposes leakage or spurious features (a model relying on a patient ID), checks fairness and bias, supports regulatory explanation (\"right to explanation\"), and guides feature engineering in the next iteration.</p>"
  },
  {
   "t": "Deployment with Docker and Kubernetes",
   "html": "<p>The problem: a model that runs on the developer's laptop or a staging server fails in production because of different library versions, OS or configuration.</p>\n<div class=\"vs\">\n<div><h5>Docker (containerisation)</h5><ul><li>Packages the model, code, Python version and all dependencies into an <strong>image</strong> (Dockerfile: base image → pip install requirements → copy model → expose a REST API with Flask/FastAPI).</li><li><strong>Reproducibility</strong>: identical environment in dev, test and production.</li><li><strong>Isolation</strong>: each container has its own dependencies; no conflicts with other services. Also secure, per-user sandboxes (e.g. one container per student in an online exam).</li><li><strong>Portability and ease of deployment</strong>: build once, run anywhere; fits CI/CD automation.</li></ul></div>\n<div><h5>Kubernetes (orchestration)</h5><ul><li>Runs and manages many containers across a cluster of servers.</li><li><strong>Scalability</strong>: auto-scales the number of model replicas at peak hours, with load balancing across them.</li><li><strong>Self-healing</strong>: restarts failed containers.</li><li><strong>Rolling updates and rollbacks</strong> when a new model version is released.</li></ul></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "gridsearch",
   "cap": "Same number of trials: compare how many distinct values of each parameter grid and random search actually try."
  }
 ],
 "scenarios": [
  {
   "q": "An exam platform must give each student an identical, isolated environment, with no cross-student access.",
   "ask": "How do Docker containers help?",
   "a": "One container per session from the same image gives a <strong>reproducible</strong> environment, <strong>isolation</strong> (security, no shared state, harder to cheat), fast start-up and easy scaling with an orchestrator during exam peaks."
  },
  {
   "q": "A neural network has learning rate, batch size, epochs and neurons to tune, but only enough compute for 30 trainings.",
   "ask": "Grid or random search?",
   "a": "<strong>Random search</strong>: with a 30-trial budget it tries 30 distinct values of every parameter, whereas a grid gives only about 2–3 values each. Score every trial with k-fold CV."
  },
  {
   "q": "Regulators ask why the loan model rejected an applicant.",
   "ask": "What does Skater provide?",
   "a": "Model-agnostic interpretation: <strong>local explanations</strong> for that one decision, plus global feature importance and partial dependence, to show the model is not relying on unfair or leaked features."
  }
 ],
 "exam": [
  "Grid search = every combination (exhaustive, expensive). Random search = a sampled budget (efficient). Name one neural-network hyperparameter, e.g. the learning rate.",
  "Docker answers should hit reproducibility, isolation, scalability and ease of deployment (the four bullets in the 2025 question). Add Kubernetes for orchestration and scaling.",
  "Skater: model-agnostic; global (feature importance, PDP) and local (LIME) explanations; builds trust and finds leakage or bias."
 ],
 "checks": [
  {
   "q": "Grid: learning rate {0.001, 0.01, 0.1}, neurons {16, 32, 64, 128}, 5-fold CV. How many model fits?",
   "a": "3 × 4 = 12 combinations × 5 folds = <strong>60 fits</strong> (+1 final refit on all training data)."
  }
 ]
});
