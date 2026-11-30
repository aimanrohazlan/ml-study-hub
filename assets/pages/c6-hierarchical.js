/* Chapter 6 lesson: Hierarchical clustering & dendrograms */
ML.page("c6-hierarchical", {
 "story": {
  "t": "A family tree of customers",
  "html": "<p>Instead of fixing k upfront, hierarchical clustering builds a whole tree. <strong>Agglomerative</strong> (bottom-up): every visitor starts alone, and the two closest groups merge again and again. <strong>Divisive</strong> (top-down): everyone starts in one group, which is split again and again. The dendrogram records every merge and its distance; cut it at a chosen height to get your clusters.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Builds a <strong>hierarchy of clusters</strong>, so you don't fix k beforehand. There are two types:</p>\n<div class=\"vs\">\n<div><h5>Agglomerative: bottom-up</h5><p>Start with <strong>each point as its own cluster</strong> (n clusters). At each iteration, <strong>merge the closest pair</strong>. Repeat until one cluster remains. Also called <strong>additive</strong> hierarchical clustering.</p></div>\n<div><h5>Divisive: top-down</h5><p>Start with <strong>all points in one cluster</strong>. At each step, <strong>split</strong> a cluster. Repeat until each point is alone (or a stopping rule applies).</p></div>\n</div>"
  },
  {
   "t": "Example: four points",
   "html": "<div class=\"flow arrows\"><span>{A} {B} {C} {D}<small>4 clusters</small></span><span>{A,B} {C} {D}<small>merge closest</small></span><span>{A,B} {C,D}</span><span>{A,B,C,D}<small>1 cluster</small></span></div>"
  },
  {
   "t": "Linkage: distance between clusters",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Linkage</th><th>Distance between clusters =</th></tr>\n<tr><td>Single</td><td>Closest pair of points</td></tr><tr><td>Complete</td><td>Farthest pair of points</td></tr>\n<tr><td>Average</td><td>Average of all pairwise distances</td></tr><tr><td>Ward</td><td>Increase in within-cluster variance (common default)</td></tr></table></div>"
  },
  {
   "t": "Reading a dendrogram",
   "html": "<ul>\n<li>The <strong>leaves</strong> at the bottom are individual observations.</li>\n<li>The <strong>height</strong> of a merge is the distance at which the two clusters joined. Low merges mean very similar.</li>\n<li>To get k clusters, <strong>cut horizontally</strong>. The number of vertical lines the cut crosses is the number of clusters.</li>\n<li>A good cut goes through the <strong>longest vertical gap</strong> with no merges.</li>\n</ul>\n\n<div class=\"callout ex\"><span class=\"ttl\">Case study: wholesale customers</span>Annual spending of each client on Fresh, Milk, Grocery, Frozen, Detergents and Delicatessen. Normalise, build an agglomerative dendrogram (Ward), and cut it to segment similar clients, e.g. two groups: retail-like vs hotel/restaurant/café-like buyers.</div>\n\n<div class=\"vs\"><div><h5>vs K-means</h5><ul><li>No k needed up front, since you choose it by cutting</li><li>Gives an interpretable tree</li></ul></div><div><h5>Drawbacks</h5><ul><li>Slow on large n (pairwise distances)</li><li>Merges or splits can't be undone</li></ul></div></div>"
  }
 ],
 "widgets": [
  {
   "vis": "dendro"
  },
  {
   "vis": "dendro"
  }
 ],
 "scenarios": [
  {
   "q": "Purchases: V1 860.00, V2 145.75, V3 520.50, V4 75.20. Agglomerative, single linkage, 1-D.",
   "ask": "Which merge happens first?",
   "a": "Distances: V2–V4 = 70.55 (smallest), V3–V2 = 374.75, V1–V3 = 339.5. <strong>Merge V2 and V4 first</strong>, then V1 and V3 (339.5), then the two groups."
  },
  {
   "q": "A dataset of 1 million visitors.",
   "ask": "Which hierarchical approach is least efficient?",
   "a": "<strong>Divisive</strong> is generally the least efficient: exhaustively choosing the best split of n points has about 2ⁿ⁻¹ options, so heuristics are needed. Agglomerative is O(n²) memory and O(n² log n)–O(n³) time, which is also heavy. For very large data, use K-means or DBSCAN."
  },
  {
   "q": "The dendrogram's largest vertical gap is between heights 40 and 120.",
   "ask": "How many clusters?",
   "a": "Cut the tree inside that gap; the number of vertical lines crossed is the <strong>number of clusters</strong>."
  }
 ],
 "exam": [
  "Agglomerative vs divisive: bottom-up merging vs top-down splitting. Draw a small dendrogram.",
  "Linkage: single (min), complete (max), average, centroid, Ward. State the one you use.",
  "Divisive step-by-step (Aug 2023, 8 marks): start with all points → split into the two most dissimilar groups (e.g. seed with the farthest pair, assign each point to the nearer seed) → repeat on the least cohesive cluster → stop at the desired k."
 ],
 "checks": [
  {
   "q": "Single-linkage distances: d(A, B) = 2, d(A, C) = 6, d(B, C) = 5. After merging A and B, what is d({A, B}, C)?",
   "a": "Single linkage takes the minimum: min(6, 5) = <strong>5</strong>."
  }
 ]
});
