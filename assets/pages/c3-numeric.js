/* Chapter 3 lesson: Numeric features: transforms & binning */
ML.page("c3-numeric", {
 "story": {
  "t": "Same number, better shape",
  "html": "<p>Daily views of YouTube videos range from 3 to 30 million. Most models struggle with such a long right tail: a handful of viral videos dominate. A <strong>log transform</strong> squeezes the tail so the bulk of the data spreads out. Binning turns ages into \"youth / adult / senior\". Binarisation turns play counts into \"listened or not\". Each changes the shape of a number to suit the model.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Raw numeric values (e.g. Pokémon attack/defence) and <strong>counts</strong> (e.g. a song's <code>listen_count</code>) can often be used directly, but they're usually more useful once transformed.</p>"
  },
  {
   "t": "1. Binarisation: count → presence/absence",
   "html": "<p>For a recommender we care <em>whether</em> a user listened to a song, not how many times.</p>\n<pre><code>from sklearn.preprocessing import Binarizer\nbn = Binarizer(threshold=0.9)          # listen_count > 0.9 -> 1 else 0\ndf[\"listened\"] = bn.transform([df[\"listen_count\"]])[0]</code></pre>"
  },
  {
   "t": "2. Rounding: remove false precision",
   "html": "<p>87.638294% → 88%. Use it when decimal variation is sensor noise or a calculation artefact rather than real signal. Excess precision is an overfitting risk.</p>"
  },
  {
   "t": "3. Interaction / polynomial features",
   "html": "<p>Combine features to capture synergy. With <code>PolynomialFeatures(degree=2, interaction_only=False, include_bias=False)</code> on Attack and Defense you get <strong>5 features</strong>:</p>\n$$\\text{Attack},\\ \\text{Defense},\\ \\text{Attack}^2,\\ \\text{Attack}\\times\\text{Defense},\\ \\text{Defense}^2$$"
  },
  {
   "t": "4. Binning (quantisation): continuous → discrete intervals",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Fixed-width</span><p>Bins of equal width, e.g. age decades: <code>floor(age/10)</code> gives 0–9, 10–19, 20–29…</p></div>\n<div class=\"card\"><span class=\"tag\">Custom (domain)</span><p>Human logic sets boundaries, e.g. 0–15, 16–30, 31–45, 46–60, 61–75, 75–100.</p></div>\n<div class=\"card\"><span class=\"tag\">Adaptive / quantile</span><p>Bins from the data distribution. q-quantiles split into q <strong>equal-count</strong> partitions. 4-quantiles = quartiles.</p></div>\n</div>\n<div class=\"callout trap\"><span class=\"ttl\">The problem with fixed bins</span>Uneven distributions produce some densely populated bins and some sparse or <strong>empty</strong> ones. Quantile binning fixes this by putting roughly the same number of points in each bin.</div>\n<pre><code>quantile_list = [0, .25, .5, .75, 1.]\ndf[\"income_q\"] = pd.qcut(df[\"Income\"], q=quantile_list, labels=[\"0-25Q\",\"25-50Q\",\"50-75Q\",\"75-100Q\"])</code></pre>"
  },
  {
   "t": "5–6. Statistical (power) transforms",
   "html": "<p>Log and Box-Cox belong to the <strong>power transform</strong> family. They create monotonic transformations that <strong>stabilise variance</strong>, make the data more <strong>normal-like</strong>, and reduce dependence on the mean. Their main use is fixing <strong>right skew</strong> (e.g. developer income).</p>\n<div class=\"two\">\n<div class=\"card\"><h5>Log transform</h5>$$y = \\log_b(x)$$<p class=\"small\">Compresses large values. Needs x &gt; 0 (use log(1+x) for zeros).</p></div>\n<div class=\"card\"><h5>Box-Cox transform</h5>$$y=\\begin{cases}\\dfrac{x^{\\lambda}-1}{\\lambda} & \\lambda\\ne0\\\\[4pt] \\ln x & \\lambda=0\\end{cases}$$<p class=\"small\">A generalised family. λ is chosen to make the result most normal. Needs x &gt; 0.</p></div>\n</div>\n\n\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Technique</th><th>Purpose</th><th>Example</th></tr>\n<tr><td>Binarisation</td><td>Count → presence/absence</td><td>listen_count &gt; 0</td></tr>\n<tr><td>Interaction</td><td>Capture synergy</td><td>Attack × Defense</td></tr>\n<tr><td>Fixed binning</td><td>Continuous → predefined groups</td><td>Age decades</td></tr>\n<tr><td>Quantile binning</td><td>Distribution-based equal-count groups</td><td>Income quartiles</td></tr>\n<tr><td>Log / Box-Cox</td><td>Reduce right skew</td><td>Extreme salaries</td></tr>\n</table></div>"
  }
 ],
 "widgets": [
  {
   "vis": "skew"
  }
 ],
 "scenarios": [
  {
   "q": "Play counts: most users 0–5, a few 10,000+.",
   "ask": "Which transform?",
   "a": "A <strong>log transform</strong> (log(1 + x)), or binarise to \"listened yes/no\" if only presence matters."
  },
  {
   "q": "Age is continuous but the business uses bands.",
   "ask": "Which technique?",
   "a": "<strong>Fixed-width binning</strong> (e.g. 0–17, 18–35, 36–60, 60+) or quantile binning for equal counts."
  },
  {
   "q": "Area and price-per-square-foot are both present.",
   "ask": "Create an interaction?",
   "a": "Area × price/ft² = estimated value: a <strong>polynomial/interaction</strong> feature."
  }
 ],
 "exam": [
  "Name the numeric techniques: binarisation, rounding, interactions/polynomials, binning (fixed-width, quantile), log and Box-Cox transforms.",
  "Explain when to log transform: right skew, a heavy tail, multiplicative effects.",
  "Scaling for unbounded numeric features is covered in Chapter 4."
 ],
 "checks": [
  {
   "q": "Apply log₁₀ to 10, 1,000 and 1,000,000.",
   "a": "1, 3, 6. A range of 10 to 10⁶ shrinks to 1–6, so the large values no longer dominate."
  },
  {
   "q": "age 37 under fixed-width decade binning?",
   "a": "<p>floor(37/10) = <strong>3</strong>, i.e. the 30–39 bin.</p>"
  },
  {
   "q": "why choose quantile binning over fixed-width for income?",
   "a": "<p>Income is heavily right-skewed. Fixed-width bins would leave most people in the first bins and the high bins nearly empty. Quantile bins give each bin about the same count.</p>"
  }
 ]
});
