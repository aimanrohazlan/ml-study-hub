/* Chapter 6 lesson: PCA, ICA, t-SNE & UMAP */
ML.page("c6-pca", {
 "story": {
  "t": "Finding the best camera angle",
  "html": "<p>Photograph a 3-D sculpture and some angles show its shape clearly while others flatten it. PCA finds the \"camera angle\" (a direction) along which the data varies most: that is principal component 1. The next-best angle at right angles to it is PC2, and so on. Keep the first few and you have described most of the data with far fewer numbers.</p>"
 },
 "tabs": [
  {
   "t": "Factor analysis",
   "html": "<p>Variables are grouped by their correlations. Variables within a group correlate highly with each other but weakly with other groups. Each group is a <strong>factor</strong>, e.g. Income and Education may load on one \"socio-economic\" factor.</p>"
  },
  {
   "t": "Principal Component Analysis (PCA)",
   "html": "<p>Extracts a new set of variables, the <strong>principal components</strong>, from a large set of variables.</p>\n<ul>\n<li>Each principal component is a <strong>linear combination</strong> of the original variables.</li>\n<li><strong>PC1</strong> explains the <strong>maximum variance</strong> in the dataset.</li>\n<li><strong>PC2</strong> explains the remaining variance and is <strong>uncorrelated</strong> with PC1 (orthogonal).</li>\n<li>PC3 explains variance not explained by PC1 and PC2, and so on.</li>\n</ul>\n\n<p><strong>Steps</strong>: standardise the data → compute the covariance matrix → find eigenvectors (directions) and eigenvalues (variance along each) → sort by eigenvalue → keep the top components that explain enough variance (e.g. 95%) → project the data onto them.</p>\n<div class=\"callout ex\"><span class=\"ttl\">Interpreting PCA output</span>If PC1 explains 72% and PC2 18% of the variance, two components keep <strong>90%</strong> of the information. You can drop from, say, 10 features to 2 and still plot the data.</div>\n<div class=\"callout trap\"><span class=\"ttl\">Scale first</span>PCA chases variance. An unscaled feature with a huge range will dominate PC1 just because of its units.</div>"
  },
  {
   "t": "Independent Component Analysis (ICA)",
   "html": "<p>Based on information theory. <strong>PCA looks for uncorrelated factors, ICA looks for independent factors.</strong> Uncorrelated means no <em>linear</em> relation. Independent means no dependence of any kind. A classic use is separating mixed signals (the \"cocktail party\" problem).</p>"
  },
  {
   "t": "Non-linear methods",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">ISOMAP</span><p>Isometric embedding. Use when there is a <strong>non-linear mapping</strong> between the high-dimensional data and a lower-dimensional manifold (e.g. data on a sphere or a \"swiss roll\"). Preserves geodesic distances.</p></div>\n<div class=\"card\"><span class=\"tag\">t-SNE</span><p>t-Distributed Stochastic Neighbor Embedding. Computes probability similarities of points in high- and low-dimensional space. Retains both local and global structure (per the lecture), and is mainly for <strong>visualisation</strong>. Limits: loses large-scale information, slow, struggles with very large datasets.</p></div>\n<div class=\"card\"><span class=\"tag\">UMAP</span><p>Uniform Manifold Approximation and Projection. Preserves as much <strong>local</strong> and <strong>more global</strong> structure than t-SNE, with a <strong>shorter runtime</strong>. Handles large and high-dimensional data, and reduces dimensions as well as visualising.</p></div>\n</div>"
  },
  {
   "t": "Choosing a method",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Goal / situation</th><th>Method</th></tr>\n<tr><td>Many missing values, constant columns, or redundant pairs</td><td>Missing value ratio / low variance / high correlation filter</td></tr>\n<tr><td>Have labels, want the most predictive original features</td><td>Random forest, backward/forward selection</td></tr>\n<tr><td>Linear structure, want compact uncorrelated features</td><td><strong>PCA</strong></td></tr>\n<tr><td>Separate independent source signals</td><td><strong>ICA</strong></td></tr>\n<tr><td>Non-linear manifold</td><td><strong>ISOMAP</strong></td></tr>\n<tr><td>2-D visualisation of clusters</td><td><strong>t-SNE</strong> (small–medium data) or <strong>UMAP</strong> (large, faster)</td></tr>\n</table></div>"
  }
 ],
 "widgets": [
  {
   "vis": "pca"
  }
 ],
 "scenarios": [
  {
   "q": "50 malware features; the first 8 PCs explain 95% of the variance.",
   "ask": "How do you use PCA?",
   "a": "Standardise the 50 features → fit PCA on the <strong>training</strong> set → keep 8 components (≥ 95% variance) → transform train and test → train the classifier on the 8 uncorrelated components. This removes redundancy and speeds convergence."
  },
  {
   "q": "You need a 2-D plot of clusters in 1,000-D gene data.",
   "ask": "PCA or t-SNE/UMAP?",
   "a": "<strong>t-SNE or UMAP</strong> preserve local neighbourhoods non-linearly, so they are better for visualisation. UMAP is faster and keeps more global structure."
  },
  {
   "q": "Signals from several microphones are mixed together.",
   "ask": "PCA or ICA?",
   "a": "<strong>ICA</strong> separates statistically <em>independent</em> sources (the cocktail-party problem). PCA only decorrelates."
  }
 ],
 "exam": [
  "PCA: components are linear combinations of the variables; PC1 has maximum variance; components are orthogonal (uncorrelated). Standardise first.",
  "The PCA steps for \"use PCA to create a lower-dimensional projection\" (Aug 2023, 6 marks): standardise → covariance matrix → eigenvectors/eigenvalues → sort → choose k by cumulative explained variance → project.",
  "Compare PCA, ICA, t-SNE and UMAP in one line each."
 ],
 "checks": [
  {
   "q": "Eigenvalues 4.0, 2.5, 1.0, 0.5. Proportion of variance from PC1 + PC2?",
   "a": "Total = 8. (4.0 + 2.5)/8 = <strong>81.25%</strong>."
  }
 ]
});
