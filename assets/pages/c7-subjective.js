/* Chapter 7 subjective questions with model answers (src = past paper source) */
ML.page("c7-subjective", {
 "items": [
  {
   "q": "Define reinforcement learning and explain how it differs from supervised learning.",
   "m": 5,
   "a": "<p>Reinforcement learning is a goal-oriented learning method in which an <strong>agent</strong> learns by <strong>interacting with an environment</strong>. It takes actions, receives rewards or penalties, and learns a policy that maximises cumulative long-term reward.</p><p><strong>Differences from supervised learning</strong>: (1) RL needs no labelled input–output pairs, while supervised learning learns from correct labels; (2) RL feedback is a scalar reward that may be <em>delayed</em>, rather than the correct answer for each input; (3) RL involves sequential decisions where actions affect future states, while supervised learning predicts independent samples from a static dataset; (4) RL must balance exploration and exploitation.</p>"
  },
  {
   "q": "Using the dog-training analogy, explain agent, environment, state, action, reward and policy.",
   "m": 6,
   "a": "<ul><li><strong>Agent</strong>: the dog, which learns and makes decisions.</li><li><strong>Environment</strong>: the house, with you in it. Everything the dog interacts with.</li><li><strong>State</strong>: the current situation, e.g. the dog standing while you say a word in a certain tone in the living room.</li><li><strong>Action</strong>: what the dog does to move from one state to another, e.g. going from standing to sitting.</li><li><strong>Reward</strong>: the feedback after the transition, a treat (positive) or a \"No\" (penalty).</li><li><strong>Policy</strong>: the dog's strategy for choosing an action in a given state in expectation of better outcomes (sitting when it hears \"sit\").</li></ul>"
  },
  {
   "q": "Explain the exploration–exploitation trade-off and the ε-greedy strategy.",
   "m": 5,
   "a": "<p><strong>Exploration</strong> means trying new or random actions to discover potentially better rewards. <strong>Exploitation</strong> means choosing the action currently believed best (the highest Q-value) to collect reward. Too much exploitation can leave the agent stuck on a sub-optimal policy, while too much exploration wastes reward and never uses the knowledge gained.</p><p><strong>ε-greedy</strong>: with probability ε choose a random action (explore), otherwise choose $\\arg\\max_a Q(s,a)$ (exploit). ε usually starts high and decays over training, so the agent explores early and exploits once its estimates are reliable.</p>"
  },
  {
   "q": "Write the Q-learning update equation and explain each term. Then compute the new Q-value for α = 0.9, γ = 0.75, Q(s,a) = 2, r = 5 and max Q(s′,a′) = 8.",
   "m": 8,
   "a": "$$Q(s,a)\\leftarrow Q(s,a)+\\alpha\\big[r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)\\big]$$<ul><li>Q(s,a): current estimate of the value of taking action a in state s.</li><li>α: learning rate (0&lt;α≤1), how much the new information overrides the old estimate.</li><li>r: immediate reward received.</li><li>γ: discount factor (0≤γ≤1), the importance of future rewards. γ=0 is greedy and γ→1 is far-sighted.</li><li>max Q(s′,a′): the best estimated value achievable from the next state s′.</li><li>The bracket is the temporal-difference error: target minus current estimate.</li></ul><p><strong>Computation</strong>: target = 5 + 0.75×8 = 11. TD error = 11 − 2 = 9. New Q = 2 + 0.9×9 = <strong>10.1</strong>.</p>"
  },
  {
   "q": "Why is Q-learning described as model-free and off-policy?",
   "m": 4,
   "a": "<p><strong>Model-free</strong>: it doesn't need (or learn) a model of the environment's transition probabilities and reward function. It learns Q-values directly from experienced transitions (s, a, r, s′) using the update equation, so it is value-based.</p><p><strong>Off-policy</strong>: the policy it learns about (the greedy policy, through the max over next actions in the update) differs from the policy it uses to act (e.g. ε-greedy with random exploratory actions). It can learn the optimal policy while behaving differently, so there is no actual need to follow a fixed policy.</p>"
  },
  {
   "q": "For the Taxi-v3 environment, explain how the number of states (500) and actions (6) are obtained, and describe the reward structure.",
   "m": 7,
   "a": "<p><strong>States</strong>: the grid is 5×5, so there are 25 taxi positions. The passenger can be at one of 4 locations (R, G, Y, B) or inside the taxi, giving 5 options. The destination is one of 4 locations. Total = 5 × 5 × 5 × 4 = <strong>500</strong> states.</p><p><strong>Actions</strong>: 6: south (0), north (1), east (2), west (3), pickup (4), dropoff (5).</p><p><strong>Rewards</strong>: +20 for a successful drop-off at the correct destination; −10 for an illegal pickup or drop-off; −1 for every time-step (including hitting a wall, where the taxi doesn't move). The small step penalty pushes the agent to the shortest route without encouraging reckless wrong moves.</p>"
  },
  {
   "q": "Describe the steps to construct a Q-table.",
   "m": 4,
   "a": "<ol><li>Create the Q-table with one row per state and one column per action, with all values initialised to 0.</li><li>Choose an action for the current state (e.g. ε-greedy) and perform it in the environment.</li><li>Observe the reward and next state, compute the new Q-value with the Bellman / Q-learning update, and store it in the table.</li><li>Continue until the episode ends, then repeat over many episodes until the values converge. The best action in each state is the one with the highest Q-value.</li></ol>"
  },
  {
   "kind": "final",
   "src": "April 2025 Q2, May 2024 Q2",
   "q": "Design an RL system for an autonomous warehouse robot (or an autonomous car) in a dynamic environment. (a) Formulate the agent, environment, state, action, penalty and reward. (b) Develop a theoretical Q-learning approach and explain every process. (c) List TWO advantages and TWO disadvantages of RL for this solution.",
   "m": 20,
   "a": "<p><strong>(a)</strong> <strong>Agent</strong>: the robot's decision-making controller. <strong>Environment</strong>: the warehouse grid with shelves, a packing station, and moving obstacles (other robots, boxes) that appear unpredictably. <strong>State</strong>: robot position (x, y), heading, whether it is carrying an item, target shelf/item location, sensor readings of nearby obstacles, battery level. <strong>Actions</strong>: move forward/back/left/right, rotate, wait, pick item, drop item. <strong>Reward</strong>: +20 for delivering the correct item to the packing station, +5 for a successful pick. <strong>Penalty</strong>: −1 per time step (to encourage efficiency), −10 for a collision, −10 for a wrong pick or drop, −5 for entering a restricted zone.</p><p><strong>(b) Q-learning</strong>: (1) initialise a Q-table Q(s, a) = 0 for every state–action pair (or a Deep Q-Network for large, continuous states). (2) For each episode, reset the robot to a start state. (3) Choose an action with <strong>ε-greedy</strong>: random with probability ε (explore), otherwise argmax Q(s, ·) (exploit). (4) Execute it; observe the reward r and the next state s′. (5) <strong>Update</strong> with the Bellman equation: Q(s, a) ← Q(s, a) + α[r + γ·max Q(s′, a′) − Q(s, a)], where α is the learning rate (e.g. 0.1) and γ the discount factor (e.g. 0.9). (6) Set s ← s′ and repeat until delivery or a step limit. (7) Run thousands of episodes, decaying ε. (8) Deploy the greedy policy, and evaluate by average reward, steps per delivery and collisions. Train first in simulation for safety.</p><p><strong>(c)</strong> Advantages: (1) learns from interaction, with no labelled dataset of correct moves needed; (2) adapts to a dynamic layout and moving obstacles, and optimises long-term goals such as the shortest safe routes. Disadvantages: (1) needs a very large number of trials, so training is slow, and real-world exploration is unsafe or costly (collisions), requiring simulation; (2) reward design is difficult (badly shaped rewards cause unintended behaviour), and large or continuous state spaces need function approximation with harder convergence.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2023 Q2(d)",
   "q": "FIGURE Q2: a self-driving cab (OpenAI Gym) must pick up passengers at one location and drop them at another (R, G, Y, B). Elaborate in detail how RL can develop an efficient and safe approach.",
   "m": 6,
   "a": "<p><strong>Environment</strong>: Taxi-v3, a 5 × 5 grid with walls and four depots. <strong>State space</strong>: 25 taxi positions × 5 passenger locations (R, G, Y, B or in-taxi) × 4 destinations = <strong>500 states</strong>. <strong>Actions (6)</strong>: south, north, east, west, pickup, dropoff. <strong>Rewards</strong>: +20 for a successful drop-off, −10 for an illegal pickup or drop-off (safety), −1 per step (efficiency).</p><p><strong>Learning</strong>: initialise a 500 × 6 Q-table to zeros; for many episodes choose actions ε-greedily, observe the reward and next state, and update Q(s, a) ← Q(s, a) + α[r + γ·max Q(s′, ·) − Q(s, a)] (e.g. α = 0.1, γ = 0.6, ε = 0.1). After training, the greedy policy reaches the passenger and destination in the fewest steps with no illegal moves.</p><p><strong>Evaluation</strong>: compare average timesteps and penalties per episode against a random agent (thousands of steps, many penalties vs about 12 steps and 0 penalties after training).</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q5(a)",
   "q": "Propose and discuss a smart data-centre cooling solution using RL that consumes less energy, based on atmospheric pressure and temperature changes.",
   "m": 5,
   "a": "<p><strong>Agent</strong>: the cooling controller. <strong>Environment</strong>: the data centre (servers, chillers, fans, outside weather). <strong>State</strong>: rack inlet temperatures, IT load, outside temperature and atmospheric pressure, humidity, current chiller and fan settings. <strong>Actions</strong>: adjust the chiller set-point, fan speeds, pump flow, and switch between free-air and mechanical cooling. <strong>Reward</strong>: negative energy use (e.g. −kW or −PUE), with a large penalty if any rack temperature exceeds its safe limit.</p><p><strong>Learning</strong>: train in a simulator or digital twin built from historical sensor data using Q-learning or a deep RL agent (a DQN for continuous states), with ε-greedy exploration constrained by safety rules. Deploy as a recommender first (operators approve the actions), then gradually give it autonomous control, retraining online as the seasons change. This mirrors Google DeepMind's data-centre project, which reduced cooling energy by about 40%.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2024 Q4(a)",
   "q": "Describe how RL can control a hovering drone, explaining all the key elements (agent, environment, actions, rewards).",
   "m": 6,
   "a": "<p><strong>Agent</strong>: the flight controller policy. <strong>Environment</strong>: the drone's physics and surroundings (gravity, wind gusts, air density), simulated first. <strong>State</strong>: position (x, y, z), velocity, orientation (roll, pitch, yaw), angular rates, battery level, from the IMU/GPS. <strong>Actions</strong>: thrust levels for the four motors A1–A4 (discrete increments or continuous). <strong>Reward</strong>: positive for each time step within a tolerance of the target hover point; a penalty proportional to position and attitude error and to energy use; a large penalty for a crash or for leaving the safe zone.</p><p><strong>Learning</strong>: start in simulation; use Q-learning with discretised states and actions, or deep RL (DQN, or policy-gradient methods for continuous thrust); explore with ε-greedy or noise; update the policy from rewards over many episodes; then transfer to the real drone with fine-tuning.</p>"
  },
  {
   "kind": "final",
   "src": "Jan 2022 Q4(d), Sept 2022 Q4(d)",
   "q": "Q-learning is conceptually simple yet powerful. Discuss ONE suitable use case for Q-learning within a university environment.",
   "m": 5,
   "a": "<p><strong>Smart classroom air-conditioning control</strong> (or a campus parking or shuttle dispatcher).</p><ul><li><strong>States</strong>: occupancy level (from a timetable or sensors), indoor temperature band, outdoor temperature band, time of day.</li><li><strong>Actions</strong>: set-point down 1°C, keep, up 1°C, turn off.</li><li><strong>Reward</strong>: +comfort (temperature within 23–25°C when occupied) − energy cost; a penalty when the room is too hot or cold during lectures.</li><li><strong>Learning</strong>: a Q-table over these discrete states and actions, initialised to 0; ε-greedy action selection; update Q(s, a) ← Q(s, a) + α[r + γ max Q(s′, ·) − Q(s, a)] after each 15-minute interval.</li><li><strong>Outcome</strong>: learns to pre-cool before lectures and switch off empty rooms, cutting energy bills while keeping students comfortable.</li></ul>"
  },
  {
   "kind": "final",
   "src": "May 2022 Q3(c), April 2026 Q5(a)",
   "q": "Define reinforcement learning and compare it with other ML techniques; in particular, explain how supervised learning and RL differ in learning objectives and feedback mechanisms (e.g. in a smart learning platform).",
   "m": 5,
   "a": "<p><strong>RL</strong>: an agent learns by interacting with an environment, choosing actions in states to maximise cumulative (discounted) reward through trial and error.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th></th><th>Supervised</th><th>Reinforcement</th></tr><tr><td>Objective</td><td>Learn a mapping x → y that minimises prediction error (e.g. predict which students will struggle)</td><td>Learn a policy that maximises long-term reward (e.g. choose which intervention or module to recommend next)</td></tr><tr><td>Feedback</td><td>Immediate, explicit correct labels for every example</td><td>Scalar reward, often delayed (engagement improves weeks later); no \"correct action\" is given</td></tr><tr><td>Data</td><td>Fixed labelled dataset, independent samples</td><td>Generated by the agent's own actions; sequential and dependent</td></tr><tr><td>Exploration</td><td>Not needed</td><td>Must balance exploration and exploitation</td></tr></table></div><p>Unsupervised learning, by contrast, has no feedback at all and only finds structure (e.g. clusters of student behaviour).</p>"
  },
  {
   "kind": "final",
   "src": "May 2024 Q2 · classmate tip",
   "q": "A self-driving car must learn to drive safely and efficiently in a dynamic environment. Explain how reinforcement learning (Q-learning) is applied: identify the agent, environment, states, actions and rewards/penalties, and describe the Q-learning process in terms of this scenario.",
   "m": 6,
   "a": "<p><strong>Agent</strong>: the car's driving controller. <strong>Environment</strong>: roads, lanes, traffic lights, other vehicles, pedestrians and weather (trained first in a simulator such as CARLA).</p><p><strong>States</strong>: the car's position and lane, speed, distance to the car ahead, traffic-light colour, nearby pedestrians or obstacles, distance to the destination.</p><p><strong>Actions</strong>: accelerate, brake, keep speed, steer left, steer right, change lane, stop.</p><p><strong>Rewards</strong>: +100 for reaching the destination, + small rewards for keeping the lane and the speed limit and for progress towards the goal. <strong>Penalties</strong>: −100 for a collision, −50 for running a red light, −10 for leaving the lane or speeding, −1 per time step (encourages efficient routes).</p><p><strong>Q-learning in this scenario</strong>: (1) initialise Q(state, action) = 0. (2) At each time step the car observes its state (e.g. \"red light ahead, 20 m, speed 40 km/h\"). (3) It chooses an action ε-greedily: sometimes explore (try braking earlier), usually exploit the action with the highest Q (brake). (4) It receives the reward (no penalty for stopping at the light) and the next state. (5) It updates Q(s, a) ← Q(s, a) + α[r + γ max Q(s′, a′) − Q(s, a)]. (6) Over thousands of simulated drives, Q-values for safe actions in each situation rise, so the greedy policy learns to stop at red lights, keep its distance and reach the destination quickly. For real camera and sensor input the state space is huge, so a Deep Q-Network replaces the table.</p>"
  }
 ]
});
