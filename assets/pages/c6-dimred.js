/* Chapter 6 lesson: Dimensionality reduction: selection methods */
ML.page("c6-dimred", {
 "story": {
  "t": "Fifty features, ten of them useful",
  "html": "<p>A malware model built on 50 numeric features from PDFs trains slowly and performs worse than expected. Many features are redundant (two versions of the file size) or nearly constant. Reducing dimensions speeds training, removes noise, and lets you plot the data. The simplest techniques just <strong>drop</strong> features using missing-value ratios, low variance, high correlation or a model's importances.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Transforming data from a <strong>high-dimensional</strong> space into a <strong>low-dimensional</strong> one that keeps meaningful properties, ideally close to its intrinsic dimension.</p>\n<p>With p = 100 variables there are 100(100−1)/2 = <strong>4,950</strong> pairwise scatter plots (the slide rounds this to \"5000\"). It makes no sense to inspect each one, so select a smaller set (p &lt; 100) that captures as much information as possible.</p>"
  },
  {
   "t": "Why reduce dimensions?",
   "html": "<div class=\"cards\"><div class=\"card\"><p>Less storage and faster computation</p></div><div class=\"card\"><p>Removes redundant, correlated features (multicollinearity)</p></div><div class=\"card\"><p>Helps avoid the curse of dimensionality and overfitting</p></div><div class=\"card\"><p>Makes visualisation in 2-D/3-D possible</p></div></div>\n\n<div class=\"vs\">\n<div><h5>Feature selection</h5><p>Keep a <strong>subset of the original</strong> variables. Missing value ratio, low variance, high correlation, random forest, backward elimination, forward selection.</p></div>\n<div><h5>Feature extraction</h5><p>Create <strong>new combined</strong> variables. Factor analysis, PCA, ICA, ISOMAP, t-SNE, UMAP.</p></div>\n</div>"
  },
  {
   "t": "Selection techniques",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Technique</th><th>Idea</th><th>Labels?</th></tr>\n<tr><td><strong>Missing value ratio</strong></td><td>Drop variables with too many missing values (above a threshold), after investigating why they're missing</td><td>No</td></tr>\n<tr><td><strong>Low variance filter</strong></td><td>A variable whose observations are all the same (e.g. all 1) has zero variance and can't help. Drop low-variance variables</td><td>No</td></tr>\n<tr><td><strong>High correlation filter</strong></td><td>Highly correlated variables carry similar information and hurt models such as linear/logistic regression. If the correlation exceeds a threshold, drop one (using domain sense)</td><td>No</td></tr>\n<tr><td><strong>Random forest</strong></td><td>Built-in feature importance. Keep the top features</td><td>Yes</td></tr>\n<tr><td><strong>Backward feature elimination</strong></td><td>Train with all n variables. Drop each one in turn (n models of n−1 variables). Remove the variable whose removal changes performance least. Repeat until none can be dropped</td><td>Yes</td></tr>\n<tr><td><strong>Forward feature selection</strong></td><td>Train n single-feature models and keep the best. Add one variable at a time, keeping the one that gives the biggest improvement. Stop when there's no significant improvement</td><td>Yes</td></tr>\n</table></div>"
  }
 ],
 "widgets": [
  {
   "vis": "variance",
   "cap": "Low-variance filter: one of the selection techniques in this lesson."
  }
 ],
 "scenarios": [
  {
   "q": "Two features have correlation 0.98.",
   "ask": "What do you do?",
   "a": "Drop one of them (<strong>high-correlation filter</strong>); they carry the same information."
  },
  {
   "q": "A feature is 70% missing.",
   "ask": "Technique?",
   "a": "A <strong>missing-value ratio</strong> filter: drop features above a missingness threshold (e.g. 50%)."
  },
  {
   "q": "After PCA from 50 to 10 dimensions, can you recover the original data exactly?",
   "ask": "Reversible?",
   "a": "<strong>Not exactly</strong>: the discarded components' information is lost. You can reconstruct an <em>approximation</em> by projecting back (inverse_transform), with reconstruction error equal to the dropped variance."
  }
 ],
 "exam": [
  "Motivations: faster training, less storage, removing noise and redundancy, avoiding the curse of dimensionality and overfitting, visualisation. Drawbacks: information loss, transformed features are hard to interpret, extra computation, possible performance drop.",
  "Selection techniques: missing-value ratio, low variance, high correlation, random-forest importance, backward elimination, forward selection.",
  "Reversibility (Jan 2022, 4 marks): selection drops columns, which is irreversible without the originals; PCA allows only approximate reconstruction."
 ],
 "checks": [
  {
   "q": "PCA keeps components explaining 60%, 25% and 10% of the variance. What share is lost?",
   "a": "100 − 95 = <strong>5%</strong> of the variance is discarded; the reconstruction error reflects that 5%."
  },
  {
   "q": "Income and Education are correlated at 0.92. What does the high-correlation filter suggest?",
   "a": "<p>Drop <em>one</em> of them (choosing with domain knowledge), because they carry largely the same information.</p>"
  }
 ]
});
