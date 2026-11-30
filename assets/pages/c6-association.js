/* Chapter 6 lesson: Association rule mining */
ML.page("c6-association", {
 "story": {
  "t": "Beer and diapers",
  "html": "<p>A retailer notices that diapers and beer are often in the same basket. Association rule mining finds such patterns systematically. <strong>Support</strong> asks how common the itemset is; <strong>confidence</strong> asks how often B appears when A does; <strong>lift</strong> asks whether that is more than chance. Apriori keeps only the <em>frequent</em> itemsets above a minimum support and builds rules from those.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">A <strong>rule-based</strong> method for discovering interesting relations between variables in large databases, using measures of interestingness. It rests on the idea that customer purchase behaviour has exploitable patterns. A rule looks like $\\{\\text{item}_1,\\dots\\}\\Rightarrow\\{\\text{item}_k\\}$, e.g. {beer} → {diaper}.</p>"
  },
  {
   "t": "Vocabulary",
   "html": "<ul>\n<li><strong>Transaction</strong>: one row, e.g. a customer bought {milk, bread}.</li>\n<li><strong>Itemset</strong>: a collection of one or more items occurring together, e.g. {milk, bread}. A transaction <em>supports</em> an itemset even if it has extra items: {milk, bread, eggs} supports {milk, bread}.</li>\n<li><strong>Frequent itemset</strong>: support ≥ a user-defined minimum support threshold.</li>\n</ul>"
  },
  {
   "t": "The three measures",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Support</span>$$\\text{supp}(X)=\\frac{\\#\\text{transactions containing }X}{\\#\\text{transactions}}$$<p class=\"small\">How often the itemset appears.</p></div>\n<div class=\"card\"><span class=\"tag\">Confidence</span>$$\\text{conf}(A\\Rightarrow B)=\\frac{\\text{supp}(A\\cup B)}{\\text{supp}(A)}$$<p class=\"small\">Of the baskets with A, the fraction that also have B.</p></div>\n<div class=\"card\"><span class=\"tag\">Lift</span>$$\\text{lift}(A\\Rightarrow B)=\\frac{\\text{conf}(A\\Rightarrow B)}{\\text{supp}(B)}$$<p class=\"small\">&gt;1 positive association, =1 independent, &lt;1 negative.</p></div>\n</div>\n\n\n\n<div class=\"callout trap\"><span class=\"ttl\">High confidence can be misleading</span>If B is in almost every basket (e.g. bread in 90%), then A → B has high confidence for <em>any</em> A, simply because B is popular. Always check <strong>lift</strong>. Confidence 0.9 with supp(B) = 0.9 gives lift = 1, meaning there's no real association.</div>"
  },
  {
   "t": "Algorithms for discovering rules",
   "html": "<ul>\n<li><strong>Apriori</strong>: uses the property that <em>every subset of a frequent itemset must be frequent</em>. It grows itemsets level by level and prunes candidates with infrequent subsets.</li>\n<li><strong>FP-Growth</strong>: compresses the transactions into an FP-tree and mines frequent itemsets without generating candidates, so it's faster.</li>\n<li>Then rules are generated from frequent itemsets and kept if confidence ≥ the threshold (and lift &gt; 1).</li>\n</ul>"
  }
 ],
 "widgets": [
  {
   "vis": "assoc"
  },
  {
   "vis": "apriori",
   "cap": "May 2024 TABLE Q4 by default. Set min support to 20% to match the exam."
  }
 ],
 "scenarios": [
  {
   "q": "{bread} → {milk} has confidence 0.9, but milk is in 90% of baskets.",
   "ask": "Is it a useful rule?",
   "a": "Lift = 0.9/0.9 = <strong>1</strong>: no better than chance. High confidence alone can mislead."
  },
  {
   "q": "The minimum support threshold is raised from 20% to 60%.",
   "ask": "Effect?",
   "a": "<strong>Fewer</strong> frequent itemsets and rules: only very common patterns survive. Lower thresholds find more (including rare but possibly interesting) patterns, at more cost and noise."
  },
  {
   "q": "Sensor events appear in a time order.",
   "ask": "Which kind of mining?",
   "a": "<strong>Sequential pattern mining</strong>: support counts the sequences that contain the pattern <em>in order</em>."
  }
 ],
 "exam": [
  "support(X) = transactions containing X / total; confidence(A→B) = support(A∪B)/support(A); lift = confidence/support(B).",
  "Exam steps: list the itemsets with their counts → supports → apply the threshold → frequent itemsets → confidence of the rules. List <strong>every</strong> itemset systematically and in separate groups: all 1-item sets, then all 2-item, then 3-item… (4 items give 4 + 6 + 4 + 1 = 15), so you miss none.",
  "Explain the effect of the minimum support threshold on results (number of patterns, rare items, computation)."
 ],
 "checks": [
  {
   "q": "TABLE Q4: {A,C,D}, {B,C,D}, {A,B,C,D}, {B,D}, {A,B,C,D}. Support of {B, D} and confidence of B → D?",
   "a": "{B, D} occurs in T2, T3, T4, T5: support = 4/5 = <strong>80%</strong>. B occurs in 4 transactions: confidence = 4/4 = <strong>100%</strong>."
  },
  {
   "q": "Classroom exercise: 5 transactions: {milk, bread}, {bread, diaper, beer, eggs}, {milk, diaper, beer, cola}, {bread, milk, diaper, beer}, {bread, milk, diaper, cola}. Compute support, confidence and lift for {diaper} → {beer}.",
   "a": "<p>supp(diaper) = 4/5 = 0.8. supp(beer) = 3/5 = 0.6. supp(diaper ∪ beer) = 3/5 = 0.6.</p><p>conf = 0.6/0.8 = <strong>0.75</strong>. lift = 0.75/0.6 = <strong>1.25</strong> (&gt;1, a positive association).</p>"
  }
 ]
});
