/* Chapter 7 lesson: RL fundamentals */
ML.page("c7-fundamentals", {
 "story": {
  "t": "Learning by trial, error and treats",
  "html": "<p>Nobody hands a warehouse robot a labelled dataset of \"correct moves\". It tries an action, bumps into a shelf (penalty), finds a shorter route to the packing station (reward), and slowly learns which actions pay off in which situations. That is reinforcement learning: an <strong>agent</strong> acting in an <strong>environment</strong>, observing <strong>states</strong>, taking <strong>actions</strong> and collecting <strong>rewards</strong>, with the goal of maximising total reward over time.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Reinforcement learning is a <strong>goal-oriented</strong> method based on <strong>interaction with an environment</strong>. An <strong>agent</strong> (an intelligent program) acts in an <strong>environment</strong> (the external conditions) to <strong>maximise its rewards</strong>.</p>\n\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th></th><th>Supervised</th><th>Unsupervised</th><th>Reinforcement</th></tr>\n<tr><td>Data</td><td>Labelled (x, y)</td><td>Unlabelled x</td><td>No fixed dataset. Experience comes from interaction</td></tr>\n<tr><td>Feedback</td><td>Correct answer</td><td>None</td><td><strong>Reward / penalty</strong>, often delayed</td></tr>\n<tr><td>Goal</td><td>Predict y</td><td>Find structure</td><td>Learn actions that maximise <strong>long-term</strong> reward</td></tr>\n<tr><td>Style</td><td>Static pipeline</td><td>Static pipeline</td><td><strong>Active interaction</strong>, sequential decisions</td></tr>\n</table></div>\n<p>RL needs <strong>no labelled data</strong> and works well with <strong>less historical data</strong>. It uses a <strong>value function</strong> calculated on the basis of the <strong>policy</strong> chosen for each action. It suits <strong>sequential decision-making</strong> problems that need long-term planning: games, robotics, self-driving, recommendation.</p>"
  },
  {
   "t": "Main components",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Agent</span><p>The learner and decision-maker.</p></div>\n<div class=\"card\"><span class=\"tag\">Environment</span><p>Everything the agent interacts with.</p></div>\n<div class=\"card\"><span class=\"tag\">State (s)</span><p>The current situation or position of the agent.</p></div>\n<div class=\"card\"><span class=\"tag\">Action (a)</span><p>A move the agent makes, which transitions it from one state to another.</p></div>\n<div class=\"card\"><span class=\"tag\">Reward (r)</span><p>Feedback after an action: positive (treat) or negative (penalty).</p></div>\n<div class=\"card\"><span class=\"tag\">Policy (π)</span><p>The strategy that maps states to actions in expectation of better outcomes.</p></div>\n<div class=\"card\"><span class=\"tag\">Episode</span><p>A complete run that ends in a terminal state, after which no new action can be taken.</p></div>\n</div>"
  },
  {
   "t": "Analogy: training a dog",
   "html": "<ul>\n<li>The <strong>dog</strong> is the agent. Your <strong>house, with you</strong>, is the environment.</li>\n<li>The dog standing while you say a word in a certain tone is a <strong>state</strong>.</li>\n<li>Going from standing to sitting is an <strong>action</strong> (a state transition).</li>\n<li>A treat is a <strong>reward</strong>, and \"No\" is a <strong>penalty</strong>.</li>\n<li>The dog's strategy for choosing actions is its <strong>policy</strong>.</li>\n</ul>\n<p>The agent moves from state $s_t$ to $s_{t+1}$ and learns a behaviour function that maps states to actions so as to maximise the <strong>expected sum of discounted rewards</strong>.</p>\n\n<div class=\"callout key\"><span class=\"ttl\">The credit assignment problem</span>When a reward is <strong>delayed</strong>, which earlier actions were responsible for the success? The dog must remember what earned the reward. In chess, the winning move may have been made 30 moves earlier.</div>"
  },
  {
   "t": "Example: a shooter video game",
   "html": "<p>Agent = the soldier. States = what's on screen. Episode = a complete game. Actions = forward, back, left, right, jump, duck, shoot. Rewards = positive for killing an enemy, negative for getting shot.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "rlloop"
  }
 ],
 "scenarios": [
  {
   "q": "Autonomous warehouse robot picking items and delivering to packing.",
   "ask": "Name agent, environment, state, action, reward, penalty.",
   "a": "Agent: the robot's controller. Environment: the warehouse layout, shelves, moving obstacles and other robots. State: position, carrying item or not, target shelf, nearby obstacles. Actions: move N/S/E/W, pick, drop, wait. Reward: +20 for a correct delivery, +5 for a pickup. Penalty: −1 per step (encourages short routes), −10 for a collision or a wrong drop."
  },
  {
   "q": "A spam classifier trained on labelled emails.",
   "ask": "Is this RL?",
   "a": "<strong>No</strong>: it is supervised. There are correct labels for each input, not delayed rewards from interaction."
  },
  {
   "q": "A drone must hover steadily.",
   "ask": "What is the reward?",
   "a": "For example +1 for each time step within a small distance of the target altitude and position, a penalty proportional to the drift or tilt, and a large penalty for a crash."
  }
 ],
 "exam": [
  "Formulation questions (10 marks) want all six elements: agent, environment, state, action, reward, penalty. Be specific to the scenario.",
  "RL vs supervised: there are no labelled answers; the feedback is a delayed, scalar reward; the agent's actions change the data it sees; the goal is a policy that maximises cumulative reward.",
  "Two advantages (learns without labelled data; adapts to dynamic environments; handles sequential decisions) and two disadvantages (needs many trials, which is costly or unsafe in the real world; reward design is hard; slow convergence; huge state spaces)."
 ],
 "checks": [
  {
   "q": "A robot gets −1 per step and +20 on delivery. Route A takes 8 steps, route B takes 14. Total reward of each (no discount)?",
   "a": "A: −8 + 20 = <strong>12</strong>. B: −14 + 20 = <strong>6</strong>. The step penalty makes the agent prefer the shorter route."
  },
  {
   "q": "a robot vacuum gets +1 for each dirt patch cleaned and −10 for hitting stairs. Name the agent, a state, an action and a reward.",
   "a": "<p>Agent: the vacuum. State: its position plus its sensor readings. Action: move forward, turn left, etc. Reward: +1 for cleaning, −10 for a fall.</p>"
  }
 ]
});
