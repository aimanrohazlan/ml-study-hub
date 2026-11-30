/* Chapter 9 lesson: Evaluating clustering models */
ML.page("c9-clustereval", {
 "story": {
  "t": "Grading a group project without an answer key",
  "html": "<p>A marketing team splits customers into segments. Nobody knows the \"true\" segments, so how do you score the result? Ask two questions. Are members of a segment close to each other (<strong>cohesion</strong>)? Is each segment far from the others (<strong>separation</strong>)? The silhouette coefficient combines both for every customer. If later someone does label the customers, you can switch to homogeneity and completeness.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Cluster labels from K-means are <strong>arbitrary IDs</strong>, not true classes. So clustering is judged either against reference labels (<strong>external</strong>) or by the shape of the clusters themselves (<strong>internal</strong>).</p>\n<div class=\"vs\">\n<div><h5>External validation</h5><p>Ground-truth labels <strong>are</strong> available. Homogeneity, completeness, V-measure.</p></div>\n<div><h5>Internal validation</h5><p><strong>No</strong> labels needed. Compactness and separation: silhouette coefficient, Calinski–Harabasz index.</p></div>\n</div>"
  },
  {
   "t": "Homogeneity, completeness, V-measure",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Homogeneity (H)</span><p>Each cluster contains members of <strong>only one</strong> true class. H = 1 when every cluster is pure.</p></div>\n<div class=\"card\"><span class=\"tag\">Completeness (C)</span><p>All members of a true class end up in the <strong>same</strong> cluster. Splitting a class across clusters lowers C.</p></div>\n<div class=\"card\"><span class=\"tag\">V-measure</span><p>Harmonic mean: $V=\\frac{2HC}{H+C}$. With H = 0.90 and C = 0.80: V = 1.44 / 1.70 = <strong>0.8471</strong>.</p></div>\n</div>\n<p>All three range from 0 to 1, higher is better. Perfect H alone is misleading: one point per cluster is trivially pure. Perfect C alone is too: one giant cluster is trivially complete.</p>"
  },
  {
   "t": "Silhouette coefficient",
   "html": "$$s(i)=\\frac{b(i)-a(i)}{\\max\\{a(i),\\,b(i)\\}}$$\n<p><strong>a(i)</strong> = mean distance from sample i to the other points in its own cluster (cohesion). <strong>b(i)</strong> = lowest mean distance from i to the points of any other cluster (separation).</p>\n<div class=\"two\"><div class=\"card\"><h5>Good assignment</h5><p>a = 2, b = 5: (5 − 2) / 5 = <strong>+0.60</strong></p></div><div class=\"card\"><h5>Poor assignment</h5><p>a = 6, b = 3: (3 − 6) / 6 = <strong>−0.50</strong>, probably the wrong cluster</p></div></div>\n<p>Range −1 (wrong cluster) to +1 (dense, well separated); about 0 means on a boundary. The overall <strong>silhouette score</strong> is the average over all samples.</p>"
  },
  {
   "t": "Calinski–Harabasz index",
   "html": "$$CH=\\frac{\\operatorname{Tr}(B)/(k-1)}{\\operatorname{Tr}(W)/(N-k)}$$\n<p><strong>B</strong> = between-cluster dispersion (how far cluster centres are from the overall centre). <strong>W</strong> = within-cluster dispersion (how far samples are from their own centre). N = number of points, k = number of clusters. <strong>Higher is better</strong>; compare candidates on the same dataset only.</p>"
  },
  {
   "t": "Choosing K with the metrics",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th class=\"num\">K</th><th class=\"num\">Silhouette</th><th class=\"num\">CH</th><th>Decision</th></tr>\n<tr><td class=\"num\">2</td><td class=\"num\">0.42</td><td class=\"num\">180</td><td>Candidate</td></tr>\n<tr><td class=\"num\">3</td><td class=\"num hl\">0.68</td><td class=\"num hl\">420</td><td><strong>Promising</strong></td></tr>\n<tr><td class=\"num\">4</td><td class=\"num\">0.51</td><td class=\"num\">310</td><td>Candidate</td></tr>\n<tr><td class=\"num\">5</td><td class=\"num\">0.39</td><td class=\"num\">270</td><td>Candidate</td></tr></table></div>\n<p>Both favour K = 3, but also check that the clusters <strong>mean something</strong> to the business and are stable. Other ways to pick K: the <strong>elbow method</strong> (plot within-cluster sum of squares against K, choose the bend) and cutting a dendrogram at the largest vertical gap.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "clustereval",
   "cap": "Move a and b; watch the silhouette change sign when a sample sits closer to another cluster."
  },
  {
   "vis": "kmeans",
   "cap": "Change K and compare how compact and separated the clusters look."
  }
 ],
 "scenarios": [
  {
   "q": "Sample i: mean distance 1.5 to its own cluster, 4.5 to the nearest other cluster.",
   "ask": "Silhouette?",
   "a": "s = (4.5 − 1.5)/4.5 = <strong>0.667</strong>: well placed."
  },
  {
   "q": "Each customer is put in its own cluster: homogeneity = 1.",
   "ask": "Is this a great clustering?",
   "a": "No. Completeness is very low (every class is split into many clusters), so V-measure is low. Perfect homogeneity alone is <strong>trivially achievable</strong>."
  },
  {
   "q": "K = 2: silhouette 0.42, CH 180. K = 3: 0.68, 420. K = 4: 0.51, 310.",
   "ask": "Which K?",
   "a": "<strong>K = 3</strong>: highest silhouette and CH. Then check that the 3 segments make business sense."
  }
 ],
 "exam": [
  "External (labels known): homogeneity, completeness, V-measure. Internal (no labels): silhouette, Calinski–Harabasz.",
  "Silhouette formula and range: s = (b − a)/max(a, b), from −1 (wrong cluster) to +1 (well separated).",
  "\"Discuss ONE validation measure for your clusters\" (3 marks): define it, give the formula, then interpret a value."
 ],
 "checks": [
  {
   "q": "H = 0.75 and C = 0.60. Compute the V-measure.",
   "a": "V = 2HC/(H + C) = 2(0.75)(0.60)/(1.35) = 0.90/1.35 = <strong>0.667</strong>."
  }
 ]
});
