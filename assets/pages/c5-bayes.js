/* Chapter 5 lesson: Naïve Bayes */
ML.page("c5-bayes", {
 "story": {
  "t": "Updating a belief with evidence",
  "html": "<p>Before reading an email, you know 40% of mail is spam (the <strong>prior</strong>). Then you see the word \"FREE\", which appears in 60% of spam but only 5% of normal mail (the <strong>likelihoods</strong>). Bayes' theorem combines the two into an updated belief, the <strong>posterior</strong>. Naïve Bayes multiplies the likelihoods of every word as if they were independent. That is rarely exactly true, but it is fast and works surprisingly well.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">A probabilistic classifier based on <strong>Bayes' theorem</strong> (Rev. Thomas Bayes). Used for spam filtering, document classification and sentiment prediction.</p>\n$$P(c\\mid x)=\\frac{P(x\\mid c)\\,P(c)}{P(x)}$$\n<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">P(c|x)</span><p><strong>Posterior</strong>: probability of the class given the predictors</p></div>\n<div class=\"card\"><span class=\"tag\">P(c)</span><p><strong>Prior</strong>: probability of the class</p></div>\n<div class=\"card\"><span class=\"tag\">P(x|c)</span><p><strong>Likelihood</strong>: probability of the predictor given the class</p></div>\n<div class=\"card\"><span class=\"tag\">P(x)</span><p><strong>Evidence</strong>: prior probability of the predictor (the same for all classes, so it can be ignored when comparing)</p></div>\n</div>"
  },
  {
   "t": "Why \"naïve\"?",
   "html": "<p>It assumes that the effect of each predictor on the class is <strong>independent of the other predictors</strong>, called <strong>class-conditional independence</strong>. Changing one feature doesn't influence the others. That's rarely true in reality, but it works well in practice. Under it:</p>\n$$P(c\\mid X)\\ \\propto\\ P(c)\\prod_{i} P(x_i\\mid c)$$"
  },
  {
   "t": "The zero-frequency problem",
   "html": "<p>If a feature value never appears with a class in training, P(xᵢ|c) = 0 and the <strong>whole product becomes 0</strong>, however strong the other evidence is. The fix is <strong>Laplace smoothing</strong>: add 1 to every count, $(\\text{count}+1)/(n_c + k)$, where k is the number of possible values.</p>\n\n<div class=\"callout ex\"><span class=\"ttl\">Worked example: customer buying behaviour (10 customers)</span>\n<p>New instance X = (Weather Sunny, Temp Cool, Humidity High, Wind Weak, Day Weekend, Promotion Yes).</p>\n<p><strong>Step 1, priors</strong>: P(Yes) = 6/10, P(No) = 4/10.</p>\n<p><strong>Step 2, likelihoods</strong>:</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Feature = value</th><th class=\"num\">P(x|Yes)</th><th class=\"num\">P(x|No)</th></tr>\n<tr><td>Weather = Sunny</td><td class=\"num\">1/6</td><td class=\"num\">3/4</td></tr>\n<tr><td>Temperature = Cool</td><td class=\"num\">3/6</td><td class=\"num\">1/4</td></tr>\n<tr><td>Humidity = High</td><td class=\"num\">2/6</td><td class=\"num\">3/4</td></tr>\n<tr><td>Wind = Weak</td><td class=\"num\">3/6</td><td class=\"num\">2/4</td></tr>\n<tr><td>Day = Weekend</td><td class=\"num\">3/6</td><td class=\"num\">2/4</td></tr>\n<tr><td>Promotion = Yes</td><td class=\"num\">4/6</td><td class=\"num\">2/4</td></tr></table></div>\n<p><strong>Step 3, posteriors</strong> (unnormalised):</p>\n$$P(\\text{Yes}\\mid X)\\propto \\tfrac16\\cdot\\tfrac36\\cdot\\tfrac26\\cdot\\tfrac36\\cdot\\tfrac36\\cdot\\tfrac46\\cdot\\tfrac{6}{10}=0.00278$$\n$$P(\\text{No}\\mid X)\\propto \\tfrac34\\cdot\\tfrac14\\cdot\\tfrac34\\cdot\\tfrac24\\cdot\\tfrac24\\cdot\\tfrac24\\cdot\\tfrac{4}{10}=0.00703$$\n<p>0.00703 &gt; 0.00278, so <strong>Buy = No</strong>.</p>\n<p class=\"small\">Note: the slide prints P(Yes|X) = 0.00139 (with 3/4 in the Yes product). Using the table's own value of 4/6 gives 0.00278. The final classification is <strong>No</strong> either way. Normalised: P(No|X) = 0.00703/(0.00703+0.00278) ≈ 72%.</p></div>\n\n<div class=\"vs\">\n<div><h5>Pros</h5><ul><li>Fast and simple, good for real-time prediction</li><li>Works well with high dimensions and text (spam)</li><li>Needs relatively little training data</li><li>Handles multi-class problems</li></ul></div>\n<div><h5>Cons</h5><ul><li>The independence assumption rarely holds</li><li>Zero-frequency problem (needs smoothing)</li><li>Probability estimates can be poorly calibrated</li></ul></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "nbayes",
   "cap": "Test 2 Q13 by default (Buy = Yes 6: Promotion 5, Weekend 4; Buy = No 4: Promotion 1, Weekend 3)."
  }
 ],
 "scenarios": [
  {
   "q": "Golf data: Outlook = Overcast appears 4 times, all with Play = Yes.",
   "ask": "P(No | Overcast)? Any problem?",
   "a": "0/5 × … = <strong>0</strong>. This zero-frequency problem wipes out the whole product. Use <strong>Laplace smoothing</strong> (+1 to the counts)."
  },
  {
   "q": "Spam filtering with thousands of word features.",
   "ask": "Will NB do well?",
   "a": "<strong>Yes</strong>: it is fast, handles high dimensions and needs little data. A good case for NB."
  },
  {
   "q": "Features are strongly correlated (temperature and \"feels-like\" temperature).",
   "ask": "Problem for NB?",
   "a": "It double-counts evidence because the <strong>independence assumption</strong> is violated, so its probabilities are overconfident. NB may struggle here."
  }
 ],
 "exam": [
  "Steps for full marks: (1) frequency table, (2) likelihood table, (3) priors, (4) multiply prior × likelihoods for each class, (5) compare / normalise, (6) state the predicted class.",
  "Name the assumption: class-conditional independence. Fix zero counts with Laplace smoothing.",
  "One advantage (fast, needs little data, good for text) and one disadvantage (independence assumption, zero frequency, poorly calibrated probabilities)."
 ],
 "checks": [
  {
   "q": "Test 2 Q13: classify a customer with Promotion = Yes and Weekend = Yes.",
   "a": "Priors: P(Yes) = 6/10 = 0.6, P(No) = 4/10 = 0.4. Score(Yes) = 0.6 × 5/6 × 4/6 = <strong>0.333</strong>. Score(No) = 0.4 × 1/4 × 3/4 = <strong>0.075</strong>. Predict <strong>Buy = Yes</strong> (normalised 81.6%)."
  }
 ]
});
