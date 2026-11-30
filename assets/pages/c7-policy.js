/* Chapter 7 lesson: Policies, exploration & ε-greedy */
ML.page("c7-policy", {
 "story": {
  "t": "The restaurant dilemma",
  "html": "<p>You have a favourite restaurant: always good. Do you keep going (<strong>exploit</strong>) or try the new place next door that could be better or worse (<strong>explore</strong>)? An RL agent faces this at every step. The ε-greedy strategy settles it with a coin: with probability ε try something random, otherwise pick the best-known action. Start with a large ε while knowledge is poor, then decay it.</p>"
 },
 "tabs": [
  {
   "t": "Policy π",
   "html": "<p>The agent's <strong>strategy</strong>: a mapping from states to actions, $\\pi(s) \\rightarrow a$. Learning in RL means finding a policy that maximises long-term reward. The <strong>optimal policy</strong> picks, in each state, the action with the highest cumulative long-term reward.</p>"
  },
  {
   "t": "Exploration vs exploitation",
   "html": "<div class=\"vs\">\n<div><h5>Exploration</h5><p>Try <strong>new or random</strong> actions to <strong>discover</strong> potentially better rewards.</p><p class=\"small\">Too much: the agent never uses what it knows.</p></div>\n<div><h5>Exploitation</h5><p>Choose the <strong>best known</strong> action (highest Q-value) to <strong>collect</strong> reward.</p><p class=\"small\">Too much: it gets stuck on a sub-optimal habit.</p></div>\n</div>\n<div class=\"callout ex\"><span class=\"ttl\">Analogy</span>Always ordering your favourite dish is exploitation. Trying a new restaurant is exploration. You might find something better, or waste a meal.</div>"
  },
  {
   "t": "ε-greedy strategy",
   "html": "$$a=\\begin{cases}\\text{random action} & \\text{with probability } \\varepsilon\\ \\ (\\text{explore})\\\\ \\arg\\max_a Q(s,a) & \\text{with probability } 1-\\varepsilon\\ \\ (\\text{exploit})\\end{cases}$$\n<p>ε is often started high (e.g. 1.0) and <strong>decayed</strong> over training, so the agent explores early and exploits once its Q-values are reliable.</p>\n<pre><code>if random.uniform(0, 1) < epsilon:\n    action = env.action_space.sample()      # explore\nelse:\n    action = np.argmax(q_table[state])      # exploit</code></pre>"
  },
  {
   "t": "Off-policy vs on-policy",
   "html": "<div class=\"vs\">\n<div><h5>Off-policy (Q-learning)</h5><p>Learns the value of the <strong>greedy/optimal</strong> policy (the max in the update) while <strong>behaving</strong> with a different, exploratory policy (ε-greedy). Behaviour and learning target are decoupled.</p></div>\n<div><h5>On-policy (e.g. SARSA)</h5><p>Learns the value of the <strong>same</strong> policy it uses to act, exploration included.</p></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "egreedy",
   "cap": "Try ε = 0, 0.1 and 0.9. Which one ends with the highest average reward?"
  }
 ],
 "scenarios": [
  {
   "q": "ε = 0 from the start.",
   "ask": "Risk?",
   "a": "Pure <strong>exploitation</strong>: the agent can lock onto the first action that looked good and never discover better ones."
  },
  {
   "q": "ε = 1 forever.",
   "ask": "Risk?",
   "a": "Pure <strong>exploration</strong>: it never uses what it learned, so performance stays random."
  },
  {
   "q": "Q-learning updates use max over next actions, even though the agent behaves ε-greedily.",
   "ask": "On-policy or off-policy?",
   "a": "<strong>Off-policy</strong>: it learns the greedy (optimal) policy while following an exploratory one. SARSA is on-policy."
  }
 ],
 "exam": [
  "A policy π maps states to actions (deterministic or stochastic).",
  "ε-greedy: explore with probability ε, exploit with 1 − ε; decay ε over episodes.",
  "Off-policy (Q-learning) vs on-policy (SARSA)."
 ],
 "checks": [
  {
   "q": "ε = 0.2 over 500 steps. Expected exploratory steps? And with 4 actions, how often is the best action chosen overall?",
   "a": "Explore ≈ 0.2 × 500 = <strong>100</strong> steps. The best action is picked with probability 0.8 + 0.2 × (1/4) = <strong>0.85</strong>."
  },
  {
   "q": "ε = 0.1 and the best known action is \"right\". How often does the agent choose \"right\"?",
   "a": "<p>About 90% via exploitation, plus a further share whenever the random exploration also happens to pick \"right\". With 4 actions that's 0.9 + 0.1 × ¼ = <strong>92.5%</strong>.</p>"
  }
 ]
});
