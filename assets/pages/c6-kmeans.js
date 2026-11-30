/* Chapter 6 lesson: Clustering & K-means */
ML.page("c6-kmeans", {
 "story": {
  "t": "Drop k pins, then let them drift",
  "html": "<p>Drop three pins at random on a map of bank customers plotted by income and spending. Each customer joins the nearest pin. Each pin then moves to the centre of its customers. Repeat until the pins stop moving. That is K-means: an <strong>expectation–maximisation</strong> loop of <em>assign</em> and <em>update</em>. The result: k groups with high similarity inside and low similarity between, such as \"high income, low spending: target for investment products\".</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\"><strong>Clustering</strong> identifies distinct groups (clusters) based on some notion of <strong>similarity</strong>. The most popular techniques are <strong>K-means</strong> (divisive/partitional) and <strong>hierarchical</strong> (agglomerative).</p>"
  },
  {
   "t": "Measuring similarity",
   "html": "<p>Usually a distance: Euclidean $\\sqrt{\\sum (p_i-q_i)^2}$ or Manhattan $\\sum|p_i-q_i|$. Small distance means similar. <strong>Scaling changes clustering</strong>: unscaled, a feature like income (thousands) decides all the distances and age is ignored.</p>\n<p><strong>Families of clustering methods</strong>: partitional/centroid-based (K-means), hierarchical (agglomerative, divisive), density-based (e.g. DBSCAN), and distribution-based (e.g. Gaussian mixtures).</p>"
  },
  {
   "t": "K-means",
   "html": "<p>Goal: <strong>high intra-cluster similarity, low inter-cluster similarity</strong>. Each item belongs to exactly <strong>one</strong> cluster, so it produces k <strong>disjoint, non-hierarchical</strong> clusters. It uses divide and conquer and is a classic <strong>Expectation–Maximisation (EM)</strong> algorithm:</p>\n<div class=\"two\">\n<div class=\"card\"><h5>E-step: assign</h5><p>Assign every point to its <strong>nearest centroid</strong>.</p></div>\n<div class=\"card\"><h5>M-step: update</h5><p>Recompute each centroid as the <strong>mean</strong> (arithmetic average position) of its points.</p></div>\n</div>\n<ol class=\"steps\">\n<li>Choose k and pick k centroids at <strong>random</strong> (first iteration only).</li>\n<li>Assign each point to the nearest centroid.</li>\n<li>Recalculate each centroid as the average of the coordinates of its cluster's points.</li>\n<li>Repeat steps 2–3 until the clusters <strong>converge</strong> (assignments stop changing).</li>\n</ol>"
  },
  {
   "t": "Limitations",
   "html": "<div class=\"callout trap\"><span class=\"ttl\">K-means limitations</span><ol><li>The <strong>number of clusters k must be specified</strong> in advance.</li><li>Struggles with clusters of <strong>differing sizes, densities and non-globular (non-spherical) shapes</strong>.</li><li><strong>Outliers</strong> can skew the results, because they pull centroids (means) away.</li></ol>Also: random initialisation can give different results, so run several times (k-means++). To choose k, a common approach is the <strong>elbow method</strong> (plot within-cluster sum of squares against k).</div>\n\n<div class=\"callout ex\"><span class=\"ttl\">Case study: income and loan amount</span>Customers plotted by income vs loan amount have no labels. K-means groups them into income/loan segments (e.g. low-income small loans, mid-income medium loans, high-income large loans), so the bank can tailor products to each group. The lecture's result was illustrative synthetic data.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "kmeans"
  }
 ],
 "scenarios": [
  {
   "q": "A bank clusters customers on income (RM thousands) and age (years) without scaling.",
   "ask": "What goes wrong?",
   "a": "Income dominates the Euclidean distance, so the clusters ignore age. <strong>Standardise</strong> first."
  },
  {
   "q": "Two runs of K-means give different clusters.",
   "ask": "Why?",
   "a": "<strong>Random initial centroids</strong> lead to different local optima. Use k-means++ and several restarts (n_init) and keep the lowest within-cluster SSE."
  },
  {
   "q": "How do you choose k?",
   "ask": "Name two methods.",
   "a": "The <strong>elbow method</strong> (plot within-cluster SSE against k and pick the bend) and the <strong>silhouette score</strong> (pick the k with the highest average)."
  }
 ],
 "exam": [
  "Steps: choose k → initialise centroids → assign each point to the nearest centroid (E-step) → recompute centroids as means (M-step) → repeat until there is no change.",
  "Apply to the scenario: name the features, the scaling, the chosen k, and interpret each segment for the business (e.g. targeted marketing).",
  "Limitations: k must be chosen; sensitive to initialisation, outliers and scale; assumes spherical, similar-size clusters."
 ],
 "checks": [
  {
   "q": "Points 2, 4, 10, 12 with centroids 3 and 11. Assign the points, then update the centroids.",
   "a": "Assign: {2, 4} → 3; {10, 12} → 11. New centroids: (2 + 4)/2 = <strong>3</strong>, (10 + 12)/2 = <strong>11</strong>. No change, so it has converged."
  },
  {
   "q": "points 2, 4, 10, 12 (1-D), k = 2, initial centroids 2 and 4. What happens after one iteration?",
   "a": "<p>Assign: 2 → c₁(2). 4, 10, 12 → c₂(4) (10 is 6 from 4 and 8 from 2). Update: c₁ = 2, c₂ = (4+10+12)/3 ≈ 8.67. Iteration 2: 4 is now closer to c₁ (2 vs 4.67), so c₁ = 3 and c₂ = 11. It converges to {2, 4} and {10, 12}.</p>"
  }
 ]
});
