/* Chapter 6 subjective questions with model answers (src = past paper source) */
ML.page("c6-subjective", {
 "items": [
  {
   "q": "Define unsupervised learning and state FOUR of its disadvantages.",
   "m": 6,
   "a": "<p>Unsupervised learning finds previously undetected patterns in a dataset with <strong>no pre-existing labels</strong> and minimal human supervision, extracting clusters, associations and reduced representations.</p><p><strong>Disadvantages</strong>: (1) you can't get precise information about data sorting, since the output classes aren't known; (2) results are less accurate because the input isn't labelled in advance; (3) spectral classes don't always correspond to informational classes; (4) the user must spend time interpreting and labelling the classes; (5) class properties can change over time.</p>"
  },
  {
   "q": "Explain the K-means algorithm step by step, relating it to the Expectation–Maximisation framework. State THREE limitations.",
   "m": 8,
   "a": "<p>K-means aims for high intra-cluster similarity and low inter-cluster similarity, assigning each point to exactly one of k disjoint clusters.</p><ol><li>Choose k and randomly pick k initial centroids.</li><li><strong>Expectation step</strong>: assign every point to its nearest centroid (e.g. by Euclidean distance).</li><li><strong>Maximisation step</strong>: recompute each centroid as the mean of the points assigned to it.</li><li>Repeat steps 2–3 until convergence, when assignments no longer change.</li></ol><p><strong>Limitations</strong>: (1) the number of clusters k must be specified in advance; (2) it struggles with clusters of differing size, density and non-globular shape; (3) outliers skew the centroids and the results. (Also: it depends on the random initialisation.)</p>"
  },
  {
   "q": "Differentiate agglomerative and divisive hierarchical clustering. How is the number of clusters chosen from a dendrogram?",
   "m": 6,
   "a": "<p><strong>Agglomerative</strong> (bottom-up/additive): start with each of the n points as its own cluster. At each iteration, merge the two closest clusters, until one cluster remains.</p><p><strong>Divisive</strong> (top-down): start with all points in a single cluster and repeatedly split clusters until each point is separate (or a stopping criterion is met).</p><p><strong>Dendrogram</strong>: the tree records the merges, with the height of each join showing the distance at which clusters merged. Cut it with a horizontal line, and the number of vertical lines crossed is the number of clusters. A good place to cut is across the longest vertical distance without a merge.</p>"
  },
  {
   "q": "Define support, confidence and lift. Given 5 transactions T1{milk,bread}, T2{bread,diaper,beer,eggs}, T3{milk,diaper,beer,cola}, T4{bread,milk,diaper,beer}, T5{bread,milk,diaper,cola}, compute them for the rule {diaper} → {beer}.",
   "m": 8,
   "a": "<p><strong>Support</strong> of an itemset = the fraction of transactions containing it. <strong>Confidence</strong>(A→B) = supp(A∪B)/supp(A), the fraction of A-baskets that also contain B. <strong>Lift</strong>(A→B) = conf(A→B)/supp(B), the strength relative to independence (&gt;1 positive, =1 independent, &lt;1 negative).</p><p>supp(diaper) = 4/5 = 0.8 (T2, T3, T4, T5). supp(beer) = 3/5 = 0.6 (T2, T3, T4). supp(diaper, beer) = 3/5 = 0.6.</p><p>Confidence = 0.6/0.8 = <strong>0.75</strong>. Lift = 0.75/0.6 = <strong>1.25</strong>, so customers buying diapers are 25% more likely than average to buy beer: a positive association.</p>"
  },
  {
   "q": "Why can a rule with high confidence be misleading? Illustrate.",
   "m": 4,
   "a": "<p>Confidence ignores how common the consequent B already is. If B appears in most transactions, then A → B will have high confidence for almost any A, even if A has no influence on buying B.</p><p>Example: bread is in 90% of baskets. The rule {toothpaste} → {bread} may have confidence 0.9, but lift = 0.9/0.9 = 1, which means toothpaste buyers are no more likely to buy bread than anyone else. Lift corrects for B's popularity.</p>"
  },
  {
   "q": "Explain Principal Component Analysis (PCA). How does it differ from ICA?",
   "m": 6,
   "a": "<p>PCA extracts new variables, the principal components, from a large set of original variables. Each component is a <strong>linear combination</strong> of the original variables. The first principal component explains the <strong>maximum variance</strong> in the data. The second explains as much of the remaining variance as possible and is <strong>uncorrelated</strong> with (orthogonal to) the first, and so on. Keeping the first few components reduces dimensionality while retaining most of the information. Standardise the data first.</p><p><strong>Difference from ICA</strong>: PCA seeks <em>uncorrelated</em> components (no linear relation). ICA, based on information theory, seeks statistically <em>independent</em> components (no dependence of any kind), e.g. separating mixed source signals.</p>"
  },
  {
   "q": "Describe backward feature elimination and forward feature selection.",
   "m": 6,
   "a": "<p><strong>Backward elimination</strong>: train a model with all n variables and measure performance. Then train n models, each dropping one variable. Identify the variable whose removal causes the smallest (or no) drop in performance and remove it. Repeat until no variable can be dropped without hurting performance.</p><p><strong>Forward selection</strong>: train n models, each with a single variable, and keep the best-performing one. Then repeatedly add the one remaining variable that gives the largest improvement. Stop when adding variables no longer significantly improves performance.</p>"
  },
  {
   "q": "Compare t-SNE and UMAP.",
   "m": 4,
   "a": "<p>Both are non-linear dimensionality-reduction techniques used mainly to visualise high-dimensional data in 2-D/3-D.</p><p><strong>t-SNE</strong> computes probability-based similarities of points in the high- and low-dimensional spaces and matches them, preserving local structure well. Its limitations are loss of large-scale (global) information, slow computation, and difficulty representing very large datasets.</p><p><strong>UMAP</strong> preserves as much local and <em>more</em> global structure than t-SNE, with a shorter runtime. It handles large, high-dimensional datasets, and can be used for general dimensionality reduction as well as visualisation.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q3(a)",
   "q": "Differentiate between hard clustering and soft clustering.",
   "m": 2,
   "a": "<p><strong>Hard clustering</strong> assigns each data point to exactly one cluster (membership is 0 or 1), e.g. K-means and hierarchical clustering.</p><p><strong>Soft (fuzzy) clustering</strong> gives each point a degree or probability of membership in every cluster, summing to 1, e.g. Gaussian Mixture Models or fuzzy C-means, where a customer might be 0.7 in \"online shoppers\" and 0.3 in \"in-store shoppers\".</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q3(b)(c)",
   "q": "Customer data: Gender, Annual Income, Spending Score. (i) Explain the preprocessing required before clustering. (ii) Show a step-by-step divisive hierarchical clustering. (iii) Illustrate the clusters. (c) Discuss ONE validation measure.",
   "m": 18,
   "a": "<p><strong>(i) Preprocessing</strong>: drop identifiers (ID); convert income strings such as \"15k\" to numbers; handle missing values (median imputation) and check outliers; encode Gender (binary 0/1), or exclude it if segmenting by behaviour only; <strong>scale</strong> income and spending score (z-score or min-max) so neither dominates the Euclidean distance.</p><p><strong>(ii) Divisive (top-down), illustrated on six customers</strong> (income RMk, score): C1 (15, 39), C2 (16, 81), C3 (17, 6), C4 (70, 77), C5 (75, 13), C6 (78, 88). (Use the same steps on the paper's own values.)</p><ol><li>Start with one cluster {C1…C6}.</li><li>Find the two most dissimilar points: d(C3, C6) = √(61² + 82²) = 102.2 is the largest. Use them as seeds.</li><li>Assign every point to the nearer seed: C1 (dist to C3 = 33.1, to C6 = 79.8) → C3; C2 (75.0 vs 62.4) → C6; C4 (88.6 vs 13.6) → C6; C5 (58.4 vs 75.1) → C3. Split: A = {C1, C3, C5}, B = {C2, C4, C6}.</li><li>Pick the least cohesive cluster (largest diameter) and split it the same way. In A the farthest pair is C1–C5, d = 65.4, so A splits into {C1, C3} (low income, low spend) and {C5} (high income, low spend). In B the farthest pair is C2–C6, d = 62.4, so B splits into {C2} (low income, high spend) and {C4, C6} (high income, high spend).</li><li>Stop at the desired number of clusters (or continue until there are singletons, drawing the dendrogram).</li></ol><p><strong>(iii) Illustration</strong>: a scatter plot with income on the x-axis and spending score on the y-axis, showing four groups (low/low, low/high, high/low, high/high), with the dendrogram splitting the root into A and B, then into the four.</p><p><strong>(c) Silhouette coefficient</strong>: for each customer s = (b − a)/max(a, b), where a = mean distance within its cluster and b = mean distance to the nearest other cluster. Average over all customers. Values near +1 mean compact, well-separated segments; near 0 overlapping; negative misassigned. Compare the score for different numbers of clusters and choose the highest.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2023 Q3(a)",
   "q": "K-means organises data so that intra-cluster similarity is high and inter-cluster similarity is low. Elaborate its operating principle and how it applies to banking data (e.g. income vs spending).",
   "m": 6,
   "a": "<p><strong>Principle</strong> (divide and conquer, expectation–maximisation): (1) choose k; (2) initialise k centroids randomly (or with k-means++); (3) <strong>assign</strong> each customer to the nearest centroid by Euclidean distance; (4) <strong>update</strong> each centroid to the mean of its assigned customers; (5) repeat steps 3–4 until the assignments stop changing, minimising the within-cluster sum of squares.</p><p><strong>Banking application</strong>: features such as annual income and spending/balance (scaled). Choose k with the elbow method or silhouette (e.g. k = 4). The resulting segments, e.g. high income/low spend (savers: offer investment products), high income/high spend (premium cards), low income/high spend (credit-risk monitoring), low/low (basic accounts), drive targeted marketing, risk management and product design. Rerun periodically as customer behaviour changes.</p>"
  },
  {
   "kind": "final",
   "src": "May 2024 Q4(b)",
   "q": "Transactions: T1 {A, C, D}, T2 {B, C, D}, T3 {A, B, C, D}, T4 {B, D}, T5 {A, B, C, D}. (i) Determine the itemsets and their supports. (ii) Determine the confidence for the itemsets. (iii) With a minimum support of 20%, generate all frequent itemsets.",
   "m": 15,
   "a": "<p><strong>(i) Itemsets and supports</strong> (N = 5):</p><div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Itemset</th><th class=\"num\">Count</th><th class=\"num\">Support</th></tr><tr><td>{A}</td><td class=\"num\">3</td><td class=\"num\">60%</td></tr><tr><td>{B}</td><td class=\"num\">4</td><td class=\"num\">80%</td></tr><tr><td>{C}</td><td class=\"num\">4</td><td class=\"num\">80%</td></tr><tr><td>{D}</td><td class=\"num\">5</td><td class=\"num\">100%</td></tr><tr><td>{A,B}</td><td class=\"num\">2</td><td class=\"num\">40%</td></tr><tr><td>{A,C}</td><td class=\"num\">3</td><td class=\"num\">60%</td></tr><tr><td>{A,D}</td><td class=\"num\">3</td><td class=\"num\">60%</td></tr><tr><td>{B,C}</td><td class=\"num\">3</td><td class=\"num\">60%</td></tr><tr><td>{B,D}</td><td class=\"num\">4</td><td class=\"num\">80%</td></tr><tr><td>{C,D}</td><td class=\"num\">4</td><td class=\"num\">80%</td></tr><tr><td>{A,B,C}</td><td class=\"num\">2</td><td class=\"num\">40%</td></tr><tr><td>{A,B,D}</td><td class=\"num\">2</td><td class=\"num\">40%</td></tr><tr><td>{A,C,D}</td><td class=\"num\">3</td><td class=\"num\">60%</td></tr><tr><td>{B,C,D}</td><td class=\"num\">3</td><td class=\"num\">60%</td></tr><tr><td>{A,B,C,D}</td><td class=\"num\">2</td><td class=\"num\">40%</td></tr></table></div><p>15 itemsets in total (4 single, 6 pairs, 4 triples, 1 four-item set).</p><p><strong>(ii) Confidence</strong> = support(X∪Y)/support(X). Pairs: A→B 2/3 = 66.7%, B→A 2/4 = 50%; A→C 3/3 = 100%, C→A 3/4 = 75%; A→D 3/3 = 100%, D→A 3/5 = 60%; B→C 3/4 = 75%, C→B 3/4 = 75%; B→D 4/4 = 100%, D→B 4/5 = 80%; C→D 4/4 = 100%, D→C 4/5 = 80%. Triples, e.g. {A,C}→D 3/3 = 100%, {C,D}→A 3/4 = 75%, {B,C}→D 3/3 = 100%, {B,D}→C 3/4 = 75%; {A,B,C}→D 2/2 = 100%.</p><p><strong>(iii)</strong> With min support 20% (≥ 1 of 5 transactions), every itemset above has support ≥ 40%, so <strong>all 15 itemsets are frequent</strong>. (At 60%, the frequent ones would be {A}, {B}, {C}, {D}, {A,C}, {A,D}, {B,C}, {B,D}, {C,D}, {A,C,D}, {B,C,D}.)</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q4(c)",
   "q": "Sequence database: S1 ⟨{a}, {a b c}, {a c}, {d}, {c f}⟩; S2 ⟨{a d}, {c}, {b c}, {a e}⟩; S3 ⟨{e f}, {a b}, {d f}, {c}, {b}⟩; S4 ⟨{e}, {g}, {a c}, {c}, {b}, {d c}⟩ (as printed). (i) Support of ⟨{a},{b}⟩ and ⟨{a c},{d}⟩. (ii) Effect of the minimum support threshold.",
   "m": 7,
   "a": "<p>A sequence supports a pattern if the pattern's elements appear <strong>in order</strong>, each inside one element (itemset) of the sequence.</p><p><strong>⟨{a},{b}⟩</strong>: S1 a in {a}, later b in {a b c} ✓. S2 a in {a d}, later b in {b c} ✓. S3 a in {a b}, later b in {b} ✓. S4 a in {a c}, later b in {b} ✓. Support = 4/4 = <strong>100%</strong>.</p><p><strong>⟨{a c},{d}⟩</strong>: needs one element containing both a and c, then a later element containing d. S1 {a b c} then {d} ✓. S2 no element has both a and c ✗. S3 ✗. S4 {a c} then {d c} ✓. Support = 2/4 = <strong>50%</strong>.</p><p><strong>(ii)</strong> With min support 50%, both patterns are frequent; at 75% only ⟨{a},{b}⟩ survives; at 100% only patterns in every sequence remain. A high threshold gives few, very common patterns (fast, but misses rare yet meaningful event sequences). A low threshold gives many patterns (more insight into rare sensor events, but more computation and noisy or spurious patterns). Choose it from domain needs and data size.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q1(b), Sept 2022 Q1(b)",
   "q": "(i) List the main motivations and drawbacks of reducing a dataset's dimensionality. (ii) Once reduced, can the process be reversed? Justify.",
   "m": 8,
   "a": "<p><strong>(i) Motivations</strong>: speed up training and reduce storage; remove noise and redundant or correlated features; avoid the curse of dimensionality and overfitting; enable 2-D/3-D visualisation; sometimes improve accuracy. <strong>Drawbacks</strong>: some information is lost, which may reduce performance; extracted features (PCs) are hard to interpret; the reduction step adds complexity and computation; non-linear methods (t-SNE) do not transform new data easily.</p><p><strong>(ii)</strong> <strong>Not perfectly.</strong> With feature selection the dropped columns are gone unless you keep the original data. With PCA you can apply the inverse transform (multiply by the transposed component matrix and add back the mean) to get an <em>approximate</em> reconstruction, but the variance in the discarded components is permanently lost (the reconstruction error). Only if every component is kept is the reconstruction exact, which defeats the purpose. Methods such as t-SNE have no inverse mapping at all.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q1(d)",
   "q": "A malware detector uses 50 numeric features from PDF documents; the classifier converges slowly and performs poorly. Discuss how PCA creates a lower-dimensional projection without irrelevant and redundant features.",
   "m": 6,
   "a": "<ol><li><strong>Standardise</strong> the 50 features (mean 0, SD 1) using the training set, since PCA is variance-based and scale-sensitive.</li><li>Compute the <strong>covariance matrix</strong> (50 × 50) to capture correlations; redundant features show high covariance.</li><li>Compute its <strong>eigenvectors</strong> (principal directions) and <strong>eigenvalues</strong> (the variance along each).</li><li>Sort the components by eigenvalue; PC1 captures the most variance, and each later PC is orthogonal (uncorrelated) to the previous ones.</li><li>Choose k from the cumulative explained variance (e.g. keep enough PCs for 95%, maybe 10 of 50) or a scree-plot elbow. Low-variance directions, which are mostly noise, are dropped.</li><li><strong>Project</strong> the training and test data onto the k components and train the classifier on them.</li></ol><p>Result: correlated, redundant features collapse into a few uncorrelated components, so the classifier converges faster and generalises better. Trade-off: the components are less interpretable. Fit PCA on training data only.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2024 Q2(a)",
   "q": "FIGURE Q2 shows unlabelled points grouped into three clusters. (i) Suggest ONE ML method for this clustering. (ii) Elaborate how the choice of distance metric affects the result. (iii) Explain how the number of clusters k is selected.",
   "m": 12,
   "a": "<p><strong>(i) K-means</strong>: it assigns points to the nearest of k centroids and iteratively updates the centroids to the cluster means; suitable for compact, roughly spherical groups as shown. (Alternatives: agglomerative hierarchical, DBSCAN.)</p><p><strong>(ii)</strong> The distance defines \"similar\". <strong>Euclidean</strong> gives round clusters and is sensitive to scale and outliers. <strong>Manhattan</strong> sums absolute differences, so it is less dominated by one large difference and suits grid-like or high-dimensional data. <strong>Cosine</strong> compares direction, not magnitude, which suits text. Different metrics change which points count as nearest, so the cluster boundaries and memberships change. Unscaled features let one variable dominate any metric.</p><p><strong>(iii)</strong> <strong>Elbow method</strong>: run K-means for k = 1…10, plot the within-cluster sum of squares (inertia) and choose the \"elbow\" where adding clusters stops giving big drops. <strong>Silhouette analysis</strong>: choose the k with the highest average silhouette. Others: Calinski–Harabasz, gap statistic, cutting a dendrogram, and domain knowledge (e.g. the business wants three tiers).</p>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q4",
   "q": "AdventureWorld Theme Park (Cust_ID, Name, Purchase, Payment Method). (a) Prepare the data for clustering. (b) Explain how divisive and agglomerative clustering would group visitors. (c) Which is least efficient for large datasets? Justify. (d) Explain how DBSCAN handles missing or incomplete visitor data more effectively than hierarchical methods.",
   "m": 20,
   "a": "<p><strong>(a)</strong> Drop identifiers (Cust_ID, Name) since they carry no behavioural information; handle missing purchases (median) or drop incomplete rows; check outliers (e.g. RM860 vs RM75); <strong>one-hot encode</strong> Payment Method (E-wallet, Debit, Credit, Cash); <strong>scale</strong> Purchase (z-score, or log then scale) so it is comparable with the 0/1 payment columns; optionally engineer features (total visits, spend per category).</p><p><strong>(b)</strong> <strong>Agglomerative (bottom-up)</strong>: each visitor starts as its own cluster; compute the pairwise distances; repeatedly merge the two closest clusters (single, complete, average or Ward linkage) until one cluster remains; cut the dendrogram, e.g. into \"low spend, cash\" (V2, V4: RM145.75, RM75.20) and \"high spend, card/e-wallet\" (V1, V3: RM860, RM520.50). <strong>Divisive (top-down)</strong>: start with all visitors in one cluster, split it into the two most dissimilar groups (e.g. high vs low spenders), then keep splitting the least cohesive group (e.g. by payment preference) until the desired number of segments is reached.</p><p><strong>(c)</strong> <strong>Divisive</strong> is the least efficient: finding the optimal split of a cluster of n points means considering up to 2ⁿ⁻¹ − 1 bipartitions, which is exponential, so practical versions need heuristics (e.g. K-means bisection). Agglomerative needs O(n²) memory for the distance matrix and roughly O(n² log n) time, which is heavy but polynomial. For large visitor datasets, both are costly, and K-means or DBSCAN scale better.</p><p><strong>(d)</strong> DBSCAN groups points that have at least <em>minPts</em> neighbours within radius ε; sparse points are labelled <strong>noise</strong> rather than forced into a cluster. Incomplete or anomalous visitor records (partially missing spend, odd one-off transactions during holiday peaks) end up isolated and flagged as noise instead of distorting the clusters. Hierarchical clustering must place every point and needs a full distance matrix, so a single bad record can chain clusters together (single linkage) or shift merges. DBSCAN also finds arbitrarily shaped dense groups, needs no preset number of clusters, and with a suitable distance on the available features (e.g. imputing or ignoring missing attributes) it stays robust during noisy peak periods. Its limits: sensitivity to ε and minPts, and difficulty with clusters of different densities.</p>"
  }
 ]
});
