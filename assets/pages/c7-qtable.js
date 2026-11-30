/* Chapter 7 lesson: The Q-table */
ML.page("c7-qtable", {
 "story": {
  "t": "A cheat sheet the agent writes for itself",
  "html": "<p>The Q-table is just a spreadsheet: one row per state, one column per action, each cell holding the current Q-value. It starts at all zeros (the agent knows nothing) and fills in as the agent explores. Once trained, reading the table <em>is</em> the policy: in each row, take the column with the biggest number. The catch: with millions of states the table becomes impossibly large, which is where deep Q-networks come in.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">A <strong>Q-table</strong> is a lookup table holding a Q-value for every <strong>(state, action)</strong> pair: one <strong>row per state</strong> and one <strong>column per action</strong>. The best action in a state is the column with the highest value.</p>"
  },
  {
   "t": "Building a Q-table: dog simulator (run, fetch, sit)",
   "html": "<ol class=\"steps\">\n<li><strong>Initialise</strong>: create the table with all values = 0. At first the agent knows nothing.</li>\n<li><strong>Choose and perform an action</strong> (e.g. \"sit\"), using ε-greedy, then observe the outcome.</li>\n<li><strong>Get the reward and compute the new Q-value</strong> with the Bellman / Q-learning update, and write it into the table.</li>\n<li><strong>Continue</strong> until the episode ends or the table converges. Repeat over many episodes.</li>\n</ol>\n\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>State \\ Action</th><th class=\"num\">Run</th><th class=\"num\">Fetch</th><th class=\"num\">Sit</th></tr>\n<tr><td>Start</td><td class=\"num\">0</td><td class=\"num\">0</td><td class=\"num\">0</td></tr>\n<tr><td>Idle</td><td class=\"num\">0</td><td class=\"num\">0</td><td class=\"num\">0</td></tr>\n<tr><td>Wrong action</td><td class=\"num\">0</td><td class=\"num\">0</td><td class=\"num\">0</td></tr>\n<tr><td>Correct action</td><td class=\"num\">0</td><td class=\"num\">0</td><td class=\"num\">0</td></tr>\n<tr><td>End</td><td class=\"num\">0</td><td class=\"num\">0</td><td class=\"num\">0</td></tr></table></div>\n<p class=\"small muted\">Initial table, all zeros. After training, higher numbers mark the better action in each state.</p>\n<div class=\"callout tip\"><span class=\"ttl\">What to notice</span>With high ε the agent wanders. As Q-values spread back from the goal (the discount γ makes nearer cells more valuable), the arrows (greedy policy) point along the shortest safe path. Lower γ makes distant rewards fade faster.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "gridworld"
  }
 ],
 "scenarios": [
  {
   "q": "A dog simulator: states Start, Idle, Wrong, Correct; actions Run, Fetch, Sit.",
   "ask": "Q-table size?",
   "a": "4 states × 3 actions = <strong>12 cells</strong>, all initialised to 0."
  },
  {
   "q": "Row \"Idle\" holds Run 0.2, Fetch 1.4, Sit −0.3.",
   "ask": "Greedy action?",
   "a": "<strong>Fetch</strong> (the highest Q-value)."
  },
  {
   "q": "A self-driving car with continuous camera input.",
   "ask": "Q-table?",
   "a": "Infeasible: the states are continuous and enormous. Use function approximation, e.g. a <strong>Deep Q-Network</strong> that predicts Q-values from the state."
  }
 ],
 "exam": [
  "Building a Q-table: initialise to 0 → choose and perform an action → get the reward → update with Bellman → repeat until it converges.",
  "Q-table size = |states| × |actions|.",
  "Limitation: does not scale to huge or continuous state spaces."
 ],
 "checks": [
  {
   "q": "Grid of 6 × 6 cells, 4 moves. How many Q-values? With 2 possible \"carrying item\" flags?",
   "a": "36 × 4 = <strong>144</strong>. With the flag: 72 states × 4 = <strong>288</strong>."
  }
 ]
});
