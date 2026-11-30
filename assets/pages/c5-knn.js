/* Chapter 5 lesson: K-Nearest Neighbours (KNN) */
ML.page("c5-knn", {
 "story": {
  "t": "You are the company you keep",
  "html": "<p>To guess whether a new student will pass, look at the k students most similar in study hours and quiz count, and go with the majority. That is KNN. It does no training at all (it is a <strong>lazy, non-parametric</strong> learner): it stores the data and does all the work at prediction time. That makes distance, scaling and the choice of k everything.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">KNN predicts from the <strong>most similar examples</strong>. It is <strong>non-parametric</strong> and <strong>lazy</strong>.</p>\n<div class=\"vs\">\n<div><h5>Non-parametric</h5><p>Makes <strong>no assumption</strong> about the underlying data distribution. The model structure comes from the data itself, which helps because real data rarely follows theoretical assumptions.</p></div>\n<div><h5>Lazy learner</h5><p><strong>No model is built</strong> during training. All training data is used at test time, so <strong>training is fast</strong> but <strong>testing is slow and costly</strong> (time and memory). It must scan every point.</p></div>\n</div>"
  },
  {
   "t": "How it works",
   "html": "<ol class=\"steps\">\n<li>Pick <strong>k</strong>, the number of neighbours (e.g. k = 3). With 2 classes, use an <strong>odd</strong> k to avoid ties. k = 1 is the \"nearest neighbour\" algorithm.</li>\n<li><strong>Calculate the distance</strong> from the new point to every training point (Euclidean, Manhattan…).</li>\n<li><strong>Find the k closest</strong> neighbours (sort the distances).</li>\n<li><strong>Vote</strong>: the most common class among the k (e.g. 2 Yes, 1 No gives Yes).</li>\n<li>Assign the predicted class. For regression, use the <em>average</em> of the k values.</li>\n</ol>\n$$d(p,q)=\\sqrt{\\sum_{i=1}^{n}(p_i-q_i)^2}$$\n\n\n\n<div class=\"callout trap\"><span class=\"ttl\">Crucial: feature scaling</span>KNN is distance-based, so unscaled features with big ranges (income) drown out small-range features (age). <strong>Always scale before KNN.</strong></div>\n<div class=\"callout tip\"><span class=\"ttl\">Choosing k</span>Small k (1) is sensitive to noise and overfits. Large k is smoother but may underfit and blur class boundaries. Tune k on validation data.</div>\n\n<div class=\"vs\">\n<div><h5>Pros</h5><ul><li>Simple, intuitive, with no training phase</li><li>No distribution assumptions</li><li>Naturally handles multi-class problems</li><li>Adapts as new data is added</li></ul></div>\n<div><h5>Cons</h5><ul><li>Slow, memory-hungry prediction on large data</li><li>Needs scaling and is sensitive to irrelevant features</li><li>Suffers from the curse of dimensionality</li><li>Choosing k is non-trivial</li></ul></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "knn"
  },
  {
   "vis": "knncalc",
   "cap": "Test 2 Q12 by default. Switch to Manhattan distance and see whether the neighbours change."
  }
 ],
 "scenarios": [
  {
   "q": "k = 1 on noisy data.",
   "ask": "Risk?",
   "a": "<strong>Overfitting</strong>: one mislabelled neighbour decides the prediction. A larger k smooths the boundary."
  },
  {
   "q": "k = 4 gives 2 Pass and 2 Fail.",
   "ask": "How do you avoid this?",
   "a": "Use an <strong>odd k</strong> for binary problems, or distance-weighted voting."
  },
  {
   "q": "Features: income (RM) and number of children.",
   "ask": "What must happen before KNN?",
   "a": "<strong>Scale</strong> the features; otherwise income dominates the distance."
  }
 ],
 "exam": [
  "Operating principle: choose k → compute the distance from the query to every training point → take the k nearest → majority vote (or average for regression).",
  "Non-parametric (no assumption about the data distribution) and lazy (no training phase).",
  "Show the distance table with working; method marks come from the table."
 ],
 "checks": [
  {
   "q": "Test 2 Q12: X = (3, 3), k = 3. Distances to P1…P5 and the prediction?",
   "a": "P1 (1, 2): √5 = 2.236; P2 (4, 4): √2 = 1.414; P3 (2, 3): 1.000; P4 (6, 5): √13 = 3.606; P5 (3, 5): 2.000. Nearest three: P3 (Fail), P2 (Pass), P5 (Pass) → <strong>Pass</strong> (2 votes to 1)."
  }
 ]
});
