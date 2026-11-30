/* Chapter 6 lesson: What unsupervised learning is */
ML.page("c6-intro", {
 "story": {
  "t": "No answer key at all",
  "html": "<p>A theme park has thousands of visitor transactions and no labels: nobody has tagged anyone as a \"big spender\" or a \"cash-only family\". Unsupervised learning finds that structure on its own. Which visitors <strong>belong together</strong> (clustering)? Which purchases <strong>occur together</strong> (association rules)? Can the data be described with <strong>fewer variables</strong> (dimensionality reduction)? A human then interprets what the groups mean.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Unsupervised learning looks for <strong>previously undetected patterns</strong> in a dataset with <strong>no pre-existing labels</strong> and minimal human supervision. It extracts patterns, relationships, associations and clusters.</p>\n\n<div class=\"vs\">\n<div><h5>Supervised</h5><p>Labelled data (x, y). Learns x → y. Accuracy can be measured directly against the labels.</p></div>\n<div><h5>Unsupervised</h5><p>Only x. Finds structure in x. No \"right answer\" to check against, so a human interprets the results.</p></div>\n</div>"
  },
  {
   "t": "Three questions we can ask without labels",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Clustering</span><p>Which observations <strong>belong together</strong>? (customer segments)</p></div>\n<div class=\"card\"><span class=\"tag\">Association</span><p>Which items <strong>occur together</strong>? (market baskets)</p></div>\n<div class=\"card\"><span class=\"tag\">Dimensionality reduction</span><p>Can we describe the data with <strong>fewer variables</strong>? (PCA, t-SNE)</p></div>\n</div>\n<p><strong>Applications</strong>: customer segmentation, recommendation and market-basket analysis, anomaly/fraud detection, document grouping, image compression, visualising high-dimensional data.</p>"
  },
  {
   "t": "The unsupervised pipeline",
   "html": "<div class=\"flow arrows\"><span>Training data<small>no labels</small></span><span>Feature engineering, scaling, selection<small>same as supervised</small></span><span>Unsupervised algorithm</span><span>Model</span></div>\n<p>In prediction, extract features from new samples and pass them through the model to get the result for the task: a <strong>cluster</strong>, a <strong>pattern</strong>, an <strong>association rule</strong>, or a <strong>reduced representation</strong>. <em>Data preparation still matters</em>: scaling in particular changes which points look \"close\".</p>"
  },
  {
   "t": "Disadvantages",
   "html": "<ol>\n<li>You can't get precise information about data sorting, because the output classes are not known in advance.</li>\n<li>Results are less accurate, because the input isn't labelled by people in advance and the machine must do it itself.</li>\n<li>Spectral classes don't always correspond to informational classes (in remote sensing, a cluster may not match a meaningful category).</li>\n<li>The user must spend time interpreting and labelling the resulting classes.</li>\n<li>Spectral properties of classes can change over time, so class information may not carry over from one image to another.</li>\n</ol>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "The three unsupervised questions.",
   "cfg": {
    "title": "Clustering, association or dimensionality reduction?",
    "cats": [
     "Clustering",
     "Association rules",
     "Dimensionality reduction"
    ],
    "items": [
     [
      "Segment visitors by spending behaviour",
      0,
      ""
     ],
     [
      "Customers who buy diapers also buy beer",
      1,
      "Market-basket analysis."
     ],
     [
      "Compress 50 malware features into 10 components",
      2,
      "PCA."
     ],
     [
      "Group news articles by topic without labels",
      0,
      ""
     ],
     [
      "Visualise 784-pixel digits in 2-D",
      2,
      "t-SNE / UMAP."
     ],
     [
      "Products frequently bought in the same transaction",
      1,
      "Frequent itemsets."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "A clustering returns 4 groups labelled 0–3.",
   "ask": "What do the labels mean?",
   "a": "Nothing by themselves: they are <strong>arbitrary IDs</strong>. A human must profile each cluster (e.g. \"high spend, credit card\") to give it meaning."
  },
  {
   "q": "Hard vs soft clustering of a customer who shops both online and in store.",
   "ask": "How do they differ?",
   "a": "<strong>Hard</strong>: the customer belongs to exactly one cluster (K-means). <strong>Soft</strong>: the customer gets a membership probability for each cluster, e.g. 70% online / 30% in-store (Gaussian mixture, fuzzy C-means)."
  },
  {
   "q": "Unsupervised results cannot be scored for accuracy.",
   "ask": "Why not?",
   "a": "There are <strong>no true labels</strong> to compare against. Use internal measures (silhouette) and domain interpretation instead."
  }
 ],
 "exam": [
  "Define unsupervised learning and list its applications (segmentation, market basket, anomaly detection, document grouping, compression, visualisation).",
  "Disadvantages: results are less precise, the classes are unknown, interpretation needs human effort, and spectral classes ≠ informational classes.",
  "Hard vs soft clustering (Aug 2023, 2 marks): one cluster per point vs degrees of membership."
 ],
 "checks": [
  {
   "q": "A soft clustering gives a customer memberships 0.55, 0.30 and q. What is q, and which hard cluster would it get?",
   "a": "Memberships sum to 1, so q = <strong>0.15</strong>. The hard assignment is the cluster with <strong>0.55</strong>."
  }
 ]
});
