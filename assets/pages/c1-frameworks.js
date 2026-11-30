/* Chapter 1 lesson: KDD, CRISP-DM & SEMMA */
ML.page("c1-frameworks", {
 "story": {
  "t": "A map for the whole project",
  "html": "<p>Data projects fail when teams jump straight to modelling. Frameworks give the journey a shape. <strong>KDD</strong> is the academic, data-mining view: from raw data to knowledge. <strong>CRISP-DM</strong> is the industry favourite and starts with the <em>business</em> problem. <strong>SEMMA</strong> (from SAS) focuses tightly on the technical modelling steps. All three are iterative: evaluation can send you back to the start.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Three data-mining process frameworks are widely used by experts to build ML systems.</p>"
  },
  {
   "t": "1. KDD – Knowledge Discovery in Databases",
   "html": "<div class=\"flow arrows\"><span>Selection</span><span>Pre-processing</span><span>Transformation</span><span>Data Mining</span><span>Interpretation / Evaluation</span></div>\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Step</th><th>What happens</th></tr>\n<tr><td>Selection</td><td>Select and integrate target data from many heterogeneous sources. Retrieve the relevant subset of variables and samples.</td></tr>\n<tr><td>Pre-processing</td><td>Real data is <strong>incomplete</strong> (missing values), <strong>noisy</strong> (errors, outliers) and <strong>inconsistent</strong> (discrepancies). Clean it, or mining gives unreliable output.</td></tr>\n<tr><td>Transformation</td><td>Transform or consolidate data into forms suitable for mining, i.e. find useful features for the goal.</td></tr>\n<tr><td>Data mining</td><td>Apply ML algorithms to extract patterns.</td></tr>\n<tr><td>Interpretation / Evaluation</td><td>Make patterns understandable to the user through summarisation and visualisation.</td></tr>\n</table></div>"
  },
  {
   "t": "2. CRISP-DM – CRoss Industry Standard Process for Data Mining",
   "html": "<div class=\"flow arrows\"><span>Business Understanding</span><span>Data Understanding</span><span>Data Preparation</span><span>Modelling</span><span>Evaluation</span><span>Deployment</span></div>\n<ul>\n<li><strong>Business understanding</strong>: objectives from a business perspective, converted into an ML problem definition and plan. Defines how success will be measured.</li>\n<li><strong>Data understanding</strong>: find data gaps, relevance, quality issues and first insights, and form hypotheses. Results go back to the business iteratively.</li>\n<li><strong>Data preparation</strong>: clean (fill gaps, treat missing values), pick important features, transform, and create new features.</li>\n<li><strong>Modelling / evaluation</strong>: apply several algorithms, tune parameters, record performance, and check it against business criteria.</li>\n<li><strong>Deployment</strong>: implement the signed-off model and train its consumers to use the output for decisions.</li>\n</ul>\n<div class=\"callout key\"><span class=\"ttl\">Key idea</span>CRISP-DM is <strong>iterative</strong>. You loop back (e.g. Evaluation → Business Understanding) whenever the model doesn't meet the criteria.</div>"
  },
  {
   "t": "3. SEMMA – Sample, Explore, Modify, Model, Assess",
   "html": "<p>Built into <strong>SAS Enterprise Miner</strong> (SAS Institute).</p>\n<div class=\"flow arrows\"><span>Sample<small>right-volume subset</small></span><span>Explore<small>uni/multivariate + viz</small></span><span>Modify<small>clean, derive, transform</small></span><span>Model<small>apply techniques</small></span><span>Assess<small>evaluate on test data</small></span></div>\n<ul>\n<li><strong>Explore</strong>: <em>univariate</em> analysis looks at each variable's distribution. <em>Multivariate</em> analysis looks at relationships between variables. Heavy use of visualisation.</li>\n<li><strong>Assess</strong>: evaluate on test data <em>not used in training</em>, for reliability and business usefulness.</li>\n</ul>\n\n<div class=\"callout tip\"><span class=\"ttl\">How to tell them apart</span>Only <strong>CRISP-DM</strong> starts with <em>business understanding</em> and ends with <em>deployment</em>. <strong>SEMMA</strong> starts with <em>sampling</em> and is tool-oriented (SAS). <strong>KDD</strong> is the classic database view, ending in interpretation/evaluation.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "sequence",
   "cap": "SEMMA order is often asked. CRISP-DM is drilled in Chapter 2.",
   "cfg": {
    "title": "Order the SEMMA steps",
    "steps": [
     "Sample: take a representative portion of the data",
     "Explore: visualise, find patterns and anomalies",
     "Modify: clean, transform, create and select variables",
     "Model: apply techniques to predict the outcome",
     "Assess: evaluate the model's usefulness and reliability"
    ],
    "explain": "Sample → Explore → Modify → Model → Assess."
   }
  }
 ],
 "scenarios": [
  {
   "q": "A pharmacy chain must align the forecasting model with inventory decisions made by managers.",
   "ask": "Which framework, and why?",
   "a": "<strong>CRISP-DM</strong>: it starts with Business Understanding (the objective is to reduce stock-outs and overstock) and ends with Deployment into the inventory workflow, iterating as needed."
  },
  {
   "q": "A SAS analyst gets a clean extract and only needs to build and assess models.",
   "ask": "Which framework fits?",
   "a": "<strong>SEMMA</strong>: it focuses on Sample, Explore, Modify, Model, Assess and has no business-understanding or deployment phases."
  },
  {
   "q": "A research team mines patterns from a data warehouse to produce new knowledge.",
   "ask": "Which framework?",
   "a": "<strong>KDD</strong>: selection → preprocessing → transformation → data mining → interpretation/evaluation → knowledge."
  }
 ],
 "exam": [
  "CRISP-DM vs SEMMA (Aug 2023, 4 marks): CRISP-DM covers the whole business lifecycle (6 phases, including business understanding and deployment) and is tool-neutral; SEMMA has 5 technical steps, comes from SAS, and assumes the business problem is already defined.",
  "Know the KDD steps: selection, preprocessing, transformation, data mining, interpretation/evaluation.",
  "In the \"describe how CRISP-DM supports this scenario\" question, apply every phase to the scenario's own data and goal."
 ],
 "checks": [
  {
   "q": "Map each to CRISP-DM: (a) one-hot encode pharmacy type, (b) agree \"reduce stock-outs by 20%\" with managers, (c) RMSE on held-out months, (d) push forecasts into the inventory system.",
   "a": "(a) Data preparation; (b) Business understanding; (c) Evaluation; (d) Deployment."
  },
  {
   "q": "which framework has a phase dedicated to univariate and multivariate analysis?",
   "a": "<p>SEMMA, in its <strong>Explore</strong> phase.</p>"
  }
 ]
});
