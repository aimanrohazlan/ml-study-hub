/* Chapter 7 lesson: Case study: Taxi-v3 self-driving cab */
ML.page("c7-taxi", {
 "story": {
  "t": "The self-driving cab",
  "html": "<p>OpenAI Gym's Taxi-v3 is a 5 × 5 grid with four depots (R, G, Y, B). The cab must pick up a passenger at one depot and drop them at another. 500 states, 6 actions, +20 for a correct drop-off, −10 for an illegal pickup or drop-off, −1 per step. Random actions take thousands of steps; after Q-learning the cab finishes in about a dozen. It is the template for every \"how can RL solve this?\" scenario in past finals.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Goal: a Smartcab picks up a passenger at one location and drops them off at another. It should drop off at the right place, save passenger time, and respect safety and traffic rules.</p>"
  },
  {
   "t": "Rewards",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Event</th><th class=\"num\">Reward</th><th>Reasoning</th></tr>\n<tr><td>Successful drop-off</td><td class=\"num\">+20</td><td>Highly desired behaviour</td></tr>\n<tr><td>Illegal pick-up / drop-off</td><td class=\"num\">−10</td><td>Penalise wrong locations</td></tr>\n<tr><td>Every time-step (incl. hitting a wall)</td><td class=\"num\">−1</td><td>\"Slight\" negative, so the taxi prefers arriving late to making wrong moves, and step penalties force the shortest path</td></tr></table></div>"
  },
  {
   "t": "State space: 500 states",
   "html": "<ul>\n<li>5 × 5 grid → <strong>25</strong> taxi locations (e.g. the taxi is at (row 3, col 1)).</li>\n<li>Passenger location: R, G, Y, B or <strong>in the taxi</strong> → <strong>5</strong>.</li>\n<li>Destination: R, G, Y, B → <strong>4</strong>. Locations: R(0,0), G(0,4), Y(4,0), B(4,3).</li>\n</ul>\n$$5\\times5\\times5\\times4 = 500 \\text{ states}$$"
  },
  {
   "t": "Action space: 6 actions",
   "html": "<p>0 = south, 1 = north, 2 = east, 3 = west, 4 = pickup, 5 = dropoff. Walls (\"|\") block some moves. Hitting one costs −1 and the taxi doesn't move.</p>"
  },
  {
   "t": "Encoding a state",
   "html": "$$\\text{state}=((\\text{row}\\times5+\\text{col})\\times5+\\text{passenger})\\times4+\\text{destination}$$\n<p>Taxi (3,1), passenger at Y (index 2), destination R (index 0): ((3×5+1)×5+2)×4+0 = (16×5+2)×4 = 82×4 = <strong>328</strong>.</p>\n<pre><code>state = env.unwrapped.encode(3, 1, 2, 0)   # -> 328\nenv.unwrapped.s = state</code></pre>"
  },
  {
   "t": "Gym / Gymnasium interface",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><td><code>env.reset()</code></td><td>Resets the environment and returns a random initial state</td></tr>\n<tr><td><code>env.step(action)</code></td><td>Advances one time-step. Returns <strong>observation</strong>, <strong>reward</strong>, <strong>done</strong> (passenger dropped off = end of episode) and <strong>info</strong> (debug data)</td></tr>\n<tr><td><code>env.render()</code></td><td>Renders one frame. Taxi yellow = empty, green = carrying a passenger. Blue letter = pick-up, purple = destination</td></tr>\n</table></div>"
  },
  {
   "t": "The reward table P",
   "html": "<p>Created with the environment: a states × actions matrix. <code>env.P[328]</code> is a dict <code>{action: [(probability, nextstate, reward, done)]}</code>. Probability is always 1.0 here. Movement gives −1, and pickup/dropoff in this state gives −10. In a state where the taxi carries the passenger and is at the destination, dropoff (5) gives +20.</p>"
  },
  {
   "t": "Q-learning on Taxi",
   "html": "<p>The Q-table has <strong>500 rows × 6 columns</strong>, the same shape as the reward table but a completely different purpose. It starts at 0 and is learned through experience.</p>\n<pre><code>import gymnasium as gym, numpy as np, random\nenv = gym.make(\"Taxi-v3\")\nq_table = np.zeros([env.observation_space.n, env.action_space.n])   # 500 x 6\nalpha, gamma, epsilon = 0.1, 0.6, 0.1\n\nfor episode in range(100000):\n    state, _ = env.reset()\n    done = False\n    while not done:\n        if random.uniform(0, 1) < epsilon:\n            action = env.action_space.sample()            # explore\n        else:\n            action = np.argmax(q_table[state])            # exploit\n        next_state, reward, terminated, truncated, _ = env.step(action)\n        old = q_table[state, action]\n        q_table[state, action] = (1 - alpha) * old + alpha * (reward + gamma * np.max(q_table[next_state]))\n        state, done = next_state, terminated or truncated</code></pre>\n\n<div class=\"callout trap\"><span class=\"ttl\">Common misconceptions</span><ul><li>\"RL needs labelled data.\" No, it learns from rewards.</li><li>\"The Q-table is the reward table.\" No, the Q-table holds <em>learned long-term</em> values, while P holds immediate rewards.</li><li>\"γ = 0 is best.\" No, that makes the agent greedy and short-sighted.</li><li>\"Always exploit.\" No, without exploration the agent can't discover better actions.</li></ul></div>"
  }
 ],
 "widgets": [
  {
   "vis": "taxienc",
   "cap": "The lecture example: taxi at (3, 1), passenger at Y (2), destination R (0) → state 328."
  }
 ],
 "scenarios": [
  {
   "q": "Why −1 per step?",
   "ask": "Purpose?",
   "a": "It makes the agent prefer the <strong>shortest</strong> route, rather than wandering while waiting for the +20."
  },
  {
   "q": "The taxi picks up at a non-passenger location.",
   "ask": "Reward?",
   "a": "<strong>−10</strong> (an illegal pickup or drop-off)."
  },
  {
   "q": "How many state × action entries?",
   "ask": "Size of the Q-table?",
   "a": "500 × 6 = <strong>3,000</strong>."
  }
 ],
 "exam": [
  "State space: 25 positions × 5 passenger locations (4 depots + in taxi) × 4 destinations = 500. Actions: south, north, east, west, pickup, dropoff = 6.",
  "Rewards: +20 correct drop-off, −10 illegal pickup/drop-off, −1 per step.",
  "For any RL scenario (data-centre cooling, drone, delivery robot), copy this structure: states, actions, reward design, Q-learning loop, evaluation (average reward, steps per episode, penalties)."
 ],
 "checks": [
  {
   "q": "Encode taxi row 2, col 3, passenger in taxi (4), destination B (3).",
   "a": "((2 × 5 + 3) × 5 + 4) × 4 + 3 = (13 × 5 + 4) × 4 + 3 = 69 × 4 + 3 = <strong>279</strong>."
  },
  {
   "q": "why is the step penalty −1 rather than −10?",
   "a": "<p>It should be only a slight push towards short routes. A large step penalty would encourage risky wrong moves (or illegal drop-offs) just to end the episode quickly.</p>"
  }
 ]
});
