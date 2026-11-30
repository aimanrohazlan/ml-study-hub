/* Chapter 7 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c7-mcq", {
 "items": [
  {
   "q": "In reinforcement learning, the learner and decision-maker is called the:",
   "o": [
    "Environment",
    "Agent",
    "Policy",
    "Reward"
   ],
   "a": 1,
   "e": "The agent acts in the environment."
  },
  {
   "q": "Reinforcement learning differs from supervised learning because it:",
   "o": [
    "Requires labelled data",
    "Learns from rewards through interaction, with no labels",
    "Only clusters data",
    "Cannot be used for games"
   ],
   "a": 1,
   "e": "Feedback is a reward signal, not the correct answer."
  },
  {
   "q": "The agent's strategy that maps states to actions is the:",
   "o": [
    "Reward",
    "Episode",
    "Policy",
    "Q-table size"
   ],
   "a": 2,
   "e": "Policy π(s) → a."
  },
  {
   "q": "A complete run from start to a terminal state is called:",
   "o": [
    "An epoch",
    "An episode",
    "A batch",
    "A transition"
   ],
   "a": 1,
   "e": "For example, one complete game."
  },
  {
   "q": "Deciding which earlier actions caused a delayed reward is the:",
   "o": [
    "Exploration problem",
    "Credit assignment problem",
    "Curse of dimensionality",
    "Vanishing gradient"
   ],
   "a": 1,
   "e": "Rewards often arrive after many actions."
  },
  {
   "q": "Choosing the action with the highest known Q-value is:",
   "o": [
    "Exploration",
    "Exploitation",
    "Discounting",
    "Backpropagation"
   ],
   "a": 1,
   "e": "Exploration tries new or random actions."
  },
  {
   "q": "In ε-greedy with ε = 0.2, the agent chooses a random action:",
   "o": [
    "80% of the time",
    "20% of the time",
    "Never",
    "Always"
   ],
   "a": 1,
   "e": "Otherwise it exploits."
  },
  {
   "q": "Q-learning is best described as:",
   "o": [
    "Model-based and on-policy",
    "Model-free and off-policy",
    "Supervised and parametric",
    "Unsupervised clustering"
   ],
   "a": 1,
   "e": "It learns Q directly and its target uses the greedy max."
  },
  {
   "q": "Q(s, a) represents:",
   "o": [
    "The immediate reward only",
    "The quality (expected future reward) of taking action a in state s",
    "The probability of state s",
    "The number of actions"
   ],
   "a": 1,
   "e": "Higher Q means a better action."
  },
  {
   "q": "In the Q-learning update, α is the:",
   "o": [
    "Discount factor",
    "Learning rate",
    "Exploration rate",
    "Reward"
   ],
   "a": 1,
   "e": "It controls how much new information overrides the old."
  },
  {
   "q": "A discount factor γ = 0 makes the agent:",
   "o": [
    "Far-sighted",
    "Consider only immediate reward (greedy)",
    "Explore randomly",
    "Stop learning"
   ],
   "a": 1,
   "e": "Future rewards get zero weight."
  },
  {
   "q": "α = 0.5, γ = 0.9, Q = 4, r = 2, max Q(s′) = 10. New Q =",
   "o": [
    "5.5",
    "7.5",
    "11",
    "8"
   ],
   "a": 1,
   "e": "Target = 2 + 9 = 11. New = 4 + 0.5 × (11 − 4) = 7.5."
  },
  {
   "q": "α = 0.9, γ = 0.75, Q = 2, r = 5, max Q(s′) = 8. New Q =",
   "o": [
    "10.1",
    "11",
    "9",
    "8.1"
   ],
   "a": 0,
   "e": "Target 11, error 9, so 2 + 0.9 × 9 = 10.1."
  },
  {
   "q": "The Q-table has:",
   "o": [
    "One row per action and one column per state",
    "One row per state and one column per action",
    "Only one row",
    "Rows for episodes"
   ],
   "a": 1,
   "e": "Taxi-v3 has 500 × 6."
  },
  {
   "q": "When constructing a Q-table, the initial values are usually:",
   "o": [
    "Random large numbers",
    "All 0",
    "All 1",
    "Equal to the rewards"
   ],
   "a": 1,
   "e": "The agent starts with no knowledge."
  },
  {
   "q": "How many states does Taxi-v3 have?",
   "o": [
    "25",
    "100",
    "500",
    "600"
   ],
   "a": 2,
   "e": "5 × 5 × 5 × 4 = 500."
  },
  {
   "q": "How many actions does Taxi-v3 have?",
   "o": [
    "4",
    "5",
    "6",
    "8"
   ],
   "a": 2,
   "e": "South, north, east, west, pickup, dropoff."
  },
  {
   "q": "In Taxi-v3, an illegal pickup or drop-off gives a reward of:",
   "o": [
    "+20",
    "−1",
    "−10",
    "0"
   ],
   "a": 2,
   "e": "+20 for a successful drop-off, −1 per step."
  },
  {
   "q": "Why does Taxi-v3 give −1 per time-step?",
   "o": [
    "To punish all movement equally hard",
    "To push the agent towards the shortest path without encouraging reckless moves",
    "Because walls are illegal",
    "To end episodes early"
   ],
   "a": 1,
   "e": "It is a \"slight\" negative."
  },
  {
   "q": "env.step(action) returns:",
   "o": [
    "Only the reward",
    "Observation, reward, done and info",
    "The Q-table",
    "A rendered frame"
   ],
   "a": 1,
   "e": "Done marks the end of the episode (successful drop-off)."
  },
  {
   "q": "The encoded Taxi state for taxi (3,1), passenger index 2, destination 0 is:",
   "o": [
    "82",
    "164",
    "328",
    "500"
   ],
   "a": 2,
   "e": "((3×5+1)×5+2)×4+0 = 328."
  },
  {
   "q": "The Q-table and the reward table P in Taxi-v3:",
   "o": [
    "Are identical",
    "Have the same dimensions but different purposes",
    "Have different dimensions",
    "Are both fixed"
   ],
   "a": 1,
   "e": "P holds immediate rewards. Q holds learned long-term values."
  }
 ]
});
