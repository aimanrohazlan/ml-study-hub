/* Chapter 7 lesson: Q-learning & the Bellman equation */
ML.page("c7-qlearning", {
 "story": {
  "t": "Remembering how good each move was",
  "html": "<p>Q-learning keeps a score Q(s, a) for \"how good is taking action a in state s, assuming I play well afterwards\". Each time the agent acts, it nudges that score towards the reward it just got <em>plus</em> the discounted best score of where it landed. Repeat over thousands of episodes, and the scores converge so that following the highest Q in each state is the optimal policy, without any model of the environment.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Q-learning is a <strong>model-free, off-policy, value-based</strong> RL algorithm that learns the <strong>quality (Q)</strong> of actions: which action to take in which state.</p>\n<ul>\n<li><strong>Model-free</strong>: it needs no model of the environment's dynamics. It learns from experienced transitions by updating the value function with the Q equation.</li>\n<li><strong>Off-policy</strong>: it may act outside the policy it is learning (random exploratory actions), so it has no real need for a fixed policy.</li>\n<li>It finds an <strong>optimal policy</strong> that maximises the expected total reward over all successive steps from the current state.</li>\n</ul>"
  },
  {
   "t": "Key terms",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><td><strong>States (S)</strong></td><td>The agent's current position in the environment</td></tr>\n<tr><td><strong>Action (A)</strong></td><td>The step taken in a particular state</td></tr>\n<tr><td><strong>Rewards</strong></td><td>Positive or negative feedback for every action</td></tr>\n<tr><td><strong>Episodes</strong></td><td>End when the agent reaches a terminating state</td></tr>\n<tr><td><strong>Q-values</strong></td><td>Q(S, A): how good action A is in state S, i.e. the expected future reward</td></tr>\n<tr><td><strong>Temporal Difference</strong></td><td>Updates Q using the current state/action and the next state's estimated value</td></tr>\n</table></div>"
  },
  {
   "t": "Bellman optimality equation",
   "html": "<p>Determines the value of a state, i.e. how good it is to be in that state. It uses the immediate reward plus the <strong>discounted</strong> best value reachable from the next state:</p>\n$$Q^*(s,a)=r+\\gamma\\,\\max_{a'}Q^*(s',a')$$"
  },
  {
   "t": "The Q-learning update",
   "html": "$$Q(s,a)\\leftarrow Q(s,a)+\\alpha\\Big[\\underbrace{r+\\gamma\\max_{a'}Q(s',a')}_{\\text{TD target}}-Q(s,a)\\Big]$$\n<p>An equivalent form, used in the Taxi slides: $Q(s,a) \\leftarrow (1-\\alpha)\\,Q(s,a) + \\alpha\\,\\big(r+\\gamma\\max_{a'}Q(s',a')\\big)$.</p>\n<div class=\"two\">\n<div class=\"card\"><h5>α: learning rate (0 &lt; α ≤ 1)</h5><p>How much new information overrides old Q-values in each update. α = 1 takes the new estimate entirely. Small α means slow, stable learning.</p></div>\n<div class=\"card\"><h5>γ: discount factor (0 ≤ γ ≤ 1)</h5><p>Importance of <strong>future</strong> rewards. γ near 1 values long-term reward. γ = 0 makes the agent consider <strong>only immediate</strong> reward, i.e. <strong>greedy</strong>.</p></div>\n</div>\n\n<div class=\"callout ex\"><span class=\"ttl\">Numerical example (α = 0.9, γ = 0.75)</span>\nCurrent Q(s,a) = 2, reward r = 5, best next-state value max Q(s′,a′) = 8.\n<ol><li>TD target = 5 + 0.75 × 8 = 5 + 6 = <strong>11</strong></li><li>TD error = 11 − 2 = <strong>9</strong></li><li>New Q = 2 + 0.9 × 9 = 2 + 8.1 = <strong>10.1</strong></li></ol></div>"
  }
 ],
 "widgets": [
  {
   "vis": "qupdate"
  }
 ],
 "scenarios": [
  {
   "q": "α = 0.",
   "ask": "What happens?",
   "a": "Q never updates: <strong>no learning</strong>."
  },
  {
   "q": "γ = 0.",
   "ask": "What does the agent care about?",
   "a": "Only the <strong>immediate reward</strong> (myopic). γ close to 1 values long-term reward."
  },
  {
   "q": "A university parking assistant suggests car parks to students.",
   "ask": "Formulate it as Q-learning.",
   "a": "State: time of day, day, current occupancy per car park, the student's building. Actions: recommend car park A/B/C. Reward: +10 if the student finds a space quickly, −5 if the lot is full, −1 per minute walked. The Q-table learns the best recommendation per state."
  }
 ],
 "exam": [
  "Update: $Q(s,a)\\leftarrow Q(s,a)+\\alpha\\,[r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)]$. Name every symbol.",
  "Q-learning approach (6 marks): initialise Q to 0 → choose an action ε-greedily → act, observe r and s′ → update Q → s ← s′ → repeat until the episode ends → many episodes → act greedily.",
  "Model-free, off-policy, temporal-difference learning."
 ],
 "checks": [
  {
   "q": "Q(s, a) = 2, α = 0.5, γ = 0.9, r = 10, max Q(s′, ·) = 4. New Q?",
   "a": "Target = 10 + 0.9 × 4 = 13.6. Q ← 2 + 0.5(13.6 − 2) = 2 + 5.8 = <strong>7.8</strong>."
  },
  {
   "q": "Student exercise: α = 0.1, γ = 0.9, Q(s,a) = 0.5, r = −1, max Q(s′,·) = 2. Updated Q?",
   "a": "<p>Target = −1 + 0.9 × 2 = 0.8. Error = 0.8 − 0.5 = 0.3. New Q = 0.5 + 0.1 × 0.3 = <strong>0.53</strong>.</p>"
  },
  {
   "q": "with γ = 0, what does the update become?",
   "a": "<p>Q ← Q + α(r − Q). The agent only learns about immediate reward and ignores the future, which is greedy behaviour.</p>"
  }
 ]
});
