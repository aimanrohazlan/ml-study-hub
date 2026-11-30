/* Chapter 5 lesson: Decision trees & the Gini index */
ML.page("c5-trees", {
 "story": {
  "t": "Twenty questions, learned from data",
  "html": "<p>\"Is it raining? If not, is it hot?\" A decision tree predicts by asking one simple question about one feature at a time and following the answers to a leaf. Training decides which question to ask at each node: the split that leaves the groups as <strong>pure</strong> as possible, measured with Gini impurity. Trees are easy to explain to a manager, but grow them too deep and they memorise the training data.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">A decision tree is a tree-like structure of <strong>IF–THEN rules</strong>. Internal nodes test an attribute, branches are the test outcomes, and <strong>leaf nodes hold class labels</strong>. A path from root to leaf is a classification rule.</p>\n\n<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Root node</span><p>The topmost decision node, where the first split is made.</p></div>\n<div class=\"card\"><span class=\"tag\">Decision (branch) node</span><p>Contains a question that splits into sub-nodes.</p></div>\n<div class=\"card\"><span class=\"tag\">Leaf / terminal node</span><p>Doesn't split. The class is assigned by <strong>majority vote</strong>.</p></div>\n</div>\n<p>Example rule from the weather/play data: <em>IF outlook = sunny AND temperature is hot THEN don't play.</em> Advantage: there is <strong>no need to create dummy variables</strong>, and the rules are easy to interpret.</p>\n<p><strong>CART</strong> (Classification And Regression Trees) is the term for the decision tree algorithm. The tree generator decides <em>which variable</em> to split on at each node and <em>the split value</em>, then decides whether to stop (making a leaf) or split again.</p>"
  },
  {
   "t": "How does a tree choose a split? Gini",
   "html": "<p>The tree picks the split whose children are the most <strong>homogeneous (pure)</strong>. Standard definition, <strong>Gini impurity</strong>:</p>\n$$\\text{Gini impurity} = 1-\\sum_{k} p_k^2 \\qquad (\\text{0 = pure; lower is better})$$\n<p>The lecture computes the complementary <strong>Gini score</strong> $\\sum p_k^2$, where <em>higher</em> means purer. Both choose the same split, as long as you compare in the right direction.</p>\n\n<div class=\"callout ex\"><span class=\"ttl\">Worked example: 30 students, who plays piano?</span>\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Split</th><th>Sub-node (n)</th><th>p(play), p(not)</th><th class=\"num\">Σp²</th><th class=\"num\">1−Σp²</th></tr>\n<tr><td rowspan=\"2\">Gender</td><td>Female (10)</td><td>0.2, 0.8</td><td class=\"num\">0.68</td><td class=\"num\">0.32</td></tr>\n<tr><td>Male (20)</td><td>0.65, 0.35</td><td class=\"num\">0.545</td><td class=\"num\">0.455</td></tr>\n<tr><td rowspan=\"2\">Plays other instrument</td><td>Yes (12)</td><td>0.42, 0.58</td><td class=\"num\">0.51</td><td class=\"num\">0.49</td></tr>\n<tr><td>No (18)</td><td>0.56, 0.44</td><td class=\"num\">0.51</td><td class=\"num\">0.49</td></tr>\n<tr><td rowspan=\"2\">Class</td><td>8th grade (14)</td><td>0.43, 0.57</td><td class=\"num\">0.51</td><td class=\"num\">0.49</td></tr>\n<tr><td>9th grade (16)</td><td>0.56, 0.44</td><td class=\"num\">0.51</td><td class=\"num\">0.49</td></tr>\n</table></div>\n<p>Weighted Gini score: Gender = (10/30)(0.68) + (20/30)(0.545) = <strong>0.59</strong>. Other instruments ≈ <strong>0.51</strong>. Class ≈ <strong>0.51</strong>.</p>\n<p>Weighted Gini impurity: Gender ≈ <strong>0.41</strong>. Others ≈ <strong>0.49</strong>.</p>\n<p><strong>Split on Gender</strong>: highest Σp² and lowest impurity, so it gives the purest sub-nodes.</p></div>\n\n<div class=\"callout trap\"><span class=\"ttl\">Watch out: slide wording</span>The slide computes Σp² (where higher is purer) but then says to split on whichever index is <em>lower</em>, which points to \"Plays other instruments / Class\". That mixes the two definitions. Under either correct reading, <strong>Gender</strong> wins. In an exam, state which definition you are using and compare in the matching direction. If your lecturer expects the slide's answer, ask them which convention they want.</div>"
  },
  {
   "t": "Pros and cons",
   "html": "<div class=\"vs\">\n<div><h5>Pros</h5><ul><li>Easy to interpret, since it gives explicit rules</li><li>Handles numeric and categorical data, with no dummy variables needed</li><li>No feature scaling needed</li><li>Captures non-linear relationships</li></ul></div>\n<div><h5>Cons</h5><ul><li>Prone to <strong>overfitting</strong> (deep trees memorise noise), so prune or limit depth</li><li>Unstable: small data changes give a different tree</li><li>Greedy splits are not globally optimal</li></ul></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "gini"
  },
  {
   "vis": "ginisplit",
   "cap": "Test 2 Q14 by default."
  }
 ],
 "scenarios": [
  {
   "q": "A node holds 70% class A and 30% class B.",
   "ask": "Gini?",
   "a": "1 − (0.7² + 0.3²) = 1 − 0.58 = <strong>0.42</strong>."
  },
  {
   "q": "A bank must explain every loan decision as rules.",
   "ask": "Which model?",
   "a": "A <strong>shallow decision tree</strong>: every prediction is a readable IF–THEN path."
  },
  {
   "q": "A depth-12 tree: 100% training accuracy, poor test accuracy.",
   "ask": "Diagnosis and fix?",
   "a": "<strong>Overfitting</strong>: limit max_depth, require minimum samples per leaf, prune, or use a random forest."
  }
 ],
 "exam": [
  "Gini = 1 − Σpᵢ²; 0 = pure, 0.5 = maximum for two classes. Weighted split Gini = Σ(nⱼ/n)·Giniⱼ, and the lowest wins.",
  "Vocabulary: root, internal (decision) node, branch, leaf.",
  "Pros: interpretable, no scaling needed, handles mixed data. Cons: overfits, unstable to small data changes."
 ],
 "checks": [
  {
   "q": "Test 2 Q14: Split A = (5, 1) | (1, 3); Split B = (4, 1) | (2, 3). Which split is preferred?",
   "a": "A: Gini(L) = 1 − (25 + 1)/36 = 0.278; Gini(R) = 1 − (1 + 9)/16 = 0.375; weighted = 0.6(0.278) + 0.4(0.375) = <strong>0.317</strong>. B: 1 − 17/25 = 0.32; 1 − 13/25 = 0.48; weighted = 0.5(0.32) + 0.5(0.48) = <strong>0.400</strong>. Choose <strong>A</strong> (purer children)."
  }
 ]
});
