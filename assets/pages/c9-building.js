/* Chapter 9 lesson: What a model is & the three task types */
ML.page("c9-building", {
 "story": {
  "t": "Same students, three different questions",
  "html": "<p>A university has attendance, quiz scores and final marks for 2,000 students. \"Will this student pass?\" is <strong>classification</strong>. \"What mark will they get?\" is <strong>regression</strong>. \"Which groups of students behave alike?\" is <strong>clustering</strong>. The data did not change; the <em>question</em> picked the model type. Naming the task correctly is the first mark in almost every scenario question.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">A <strong>model</strong> is a learned relationship between output (response) variables and input (independent) variables, or sometimes only among the inputs. It can be expressed as equations, functions or rules: $\\hat{y}=f(X;\\theta)$.</p>\n<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">X</span><p>Input features</p></div>\n<div class=\"card\"><span class=\"tag\">f</span><p>The model function (its family: line, tree, network…)</p></div>\n<div class=\"card\"><span class=\"tag\">θ</span><p>Learned parameters (weights, split thresholds…)</p></div>\n<div class=\"card\"><span class=\"tag\">ŷ</span><p>The predicted outcome</p></div>\n</div>\n<div class=\"callout ex\"><span class=\"ttl\">House-price example</span><p>$\\hat{y}=50{,}000+250\\times\\text{Area}$. Here f is a straight line and θ = (50,000, 250). For a 1,200 ft² house: 50,000 + 250 × 1,200 = <strong>RM350,000</strong>.</p></div>\n<p><strong>Algorithm vs model</strong>: an algorithm is the learning <em>procedure</em> (e.g. OLS, CART). A trained model is what it produces: the learned parameters or structure. \"70% of machine learning is data processing\": model building is the step that uses all that prepared data.</p>"
  },
  {
   "t": "Supervised vs unsupervised",
   "html": "<div class=\"vs\">\n<div><h5>Supervised</h5><p>Input X <strong>plus a known target y</strong>. Learns the X → y mapping. Classification (pass / fail) and regression (final mark).</p></div>\n<div><h5>Unsupervised</h5><p>Input X, <strong>no target labels</strong>. Explores hidden structure. Clustering (discover student segments). Clusters can later be checked against reference labels if they become available.</p></div>\n</div>"
  },
  {
   "t": "Classification: predict a category",
   "html": "<p>A subset of supervised learning with a <strong>discrete</strong> output. The model learns from labelled examples, then predicts the class of unseen points.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Type</th><th>Meaning</th><th>Example</th></tr>\n<tr><td><strong>Binary</strong></td><td>Exactly two classes, one chosen</td><td>Spam vs not spam</td></tr>\n<tr><td><strong>Multi-class</strong></td><td>More than two classes, <em>one</em> chosen</td><td>Cat vs dog vs bird</td></tr>\n<tr><td><strong>Multi-label</strong></td><td>Several labels can apply to one sample</td><td>A news article tagged AI + Healthcare + Technology</td></tr></table></div>\n<p><strong>Output formats</strong>: a <em>class label</em> only (the class with the highest probability, e.g. \"Purchase\"), or <em>class probabilities</em> (Purchase 82%, No purchase 18%). Probabilities support ranking, confidence analysis and <strong>threshold decisions</strong>; scores may need calibration before they can be read as true probabilities.</p>"
  },
  {
   "t": "Regression: predict a number",
   "html": "<p>Supervised, with a <strong>real-valued</strong> (continuous) target: salary, temperature, energy output.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Type</th><th>Form</th></tr>\n<tr><td>Simple linear</td><td>$\\hat{y}=\\beta_0+\\beta_1x$ (one input)</td></tr>\n<tr><td>Multiple linear</td><td>$\\hat{y}=\\beta_0+\\beta_1x_1+\\beta_2x_2+\\dots$ (several inputs)</td></tr>\n<tr><td>Non-linear</td><td>Non-linear in the <em>parameters</em>, e.g. $\\hat{y}=a\\,e^{bx}$</td></tr></table></div>\n<p>Example: Salary = 2,000 + 500 × Years. For 5 years: 2,000 + 2,500 = <strong>RM4,500</strong>. A curved polynomial in x is still <em>linear</em> regression if its coefficients enter linearly.</p>"
  },
  {
   "t": "Clustering: discover natural groups",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Partition-based</span><p><strong>K-means</strong>: define similarity, assign points to K groups.</p></div>\n<div class=\"card\"><span class=\"tag\">Hierarchical</span><p><strong>Agglomerative</strong> (start with every point alone, merge) or <strong>divisive</strong> (start with one group, split). Builds a nested tree.</p></div>\n<div class=\"card\"><span class=\"tag\">Density-based</span><p><strong>DBSCAN</strong>: dense regions become clusters, sparse points become noise.</p></div>\n</div>\n<div class=\"callout trap\"><span class=\"ttl\">Slide correction</span><p>One slide says density-based algorithms \"find spherical clusters\". The opposite is true: density-based clustering can discover <strong>irregular, non-spherical shapes</strong> and flags outliers as noise. It is K-means that prefers spherical clusters.</p></div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Every scenario in a past final starts with this decision. Name the output first.",
   "cfg": {
    "title": "Which task type is it?",
    "sub": "Decide from the OUTPUT you need, not the input data.",
    "cats": [
     "Binary",
     "Multi-class",
     "Multi-label",
     "Regression",
     "Clustering"
    ],
    "items": [
     [
      "Is this email spam?",
      0,
      "Two classes, one chosen."
     ],
     [
      "Tag a news article with every topic it covers",
      2,
      "Several labels can apply at once."
     ],
     [
      "Monthly medicine sales (RM) for each pharmacy branch",
      3,
      "A continuous number."
     ],
     [
      "Group theme-park visitors by spending behaviour, no labels",
      4,
      "No target; discover groups."
     ],
     [
      "Is the image a cat, dog or bird?",
      1,
      "More than two classes, exactly one chosen."
     ],
     [
      "Crude oil price per barrel",
      3,
      "Numeric target."
     ],
     [
      "Will a customer churn (yes/no)?",
      0,
      "Two outcomes."
     ],
     [
      "Which of 10 digits (0–9) is handwritten?",
      1,
      "One of ten classes (MNIST)."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "A model outputs \"Purchase: 82%, No purchase: 18%\".",
   "ask": "Label or probability output, and why does it matter?",
   "a": "A <strong>class-probability</strong> output. It allows ranking customers by likelihood and moving the decision threshold (e.g. only target customers above 90%), which a bare label cannot."
  },
  {
   "q": "A photo app must tag every object present: person, bicycle and dog can all appear together.",
   "ask": "Which classification type?",
   "a": "<strong>Multi-label</strong>: several labels can be true for one image. Multi-class would force exactly one label."
  },
  {
   "q": "Model: Salary = 2,000 + 500 × Years.",
   "ask": "Predict for 7 years. What is θ?",
   "a": "2,000 + 500 × 7 = <strong>RM5,500</strong>. θ = (2,000, 500), the learned intercept and slope."
  }
 ],
 "exam": [
  "Define a model as a learned relationship between outputs and inputs, $\\hat{y}=f(X;\\theta)$, and distinguish algorithm (procedure) from model (learned parameters).",
  "Binary vs multi-class vs multi-label is a favourite 3-mark \"differentiate\" question: give one example each.",
  "Clustering families: partition (K-means), hierarchical (agglomerative = bottom-up, divisive = top-down), density (DBSCAN). Density-based handles irregular shapes and noise."
 ],
 "checks": [
  {
   "q": "House price model: $\\hat{y}=50{,}000+250\\times\\text{Area}$. Predict for 1,800 ft², and state whether this is classification or regression.",
   "a": "50,000 + 250 × 1,800 = 50,000 + 450,000 = <strong>RM500,000</strong>. The output is a continuous number, so it is <strong>regression</strong> (simple linear: one input)."
  }
 ]
});
