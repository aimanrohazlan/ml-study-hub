/* Chapter 1 lesson: Types of learning systems */
ML.page("c1-types", {
 "story": {
  "t": "Three ways to sort a learning system",
  "html": "<p>Ask three questions about any ML system. <strong>Who supervises it?</strong> (labels, no labels, or rewards). <strong>When does it learn?</strong> (all at once offline in a batch, or continuously as data streams in online). <strong>How does it generalise?</strong> (by comparing new cases to stored examples, or by building a model). A pharmacy whose point-of-sale systems update sales every minute pushes you towards online learning; a dataset too big for RAM pushes you towards out-of-core learning.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">ML methods can be classified under three separate \"umbrellas\". A single system has one answer under <em>each</em> umbrella.</p>\n\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Umbrella (based on…)</th><th>Categories</th></tr>\n<tr><td>Amount of human supervision</td><td>Supervised · Unsupervised · Reinforcement</td></tr>\n<tr><td>Ability to learn from incremental data</td><td>Batch (offline) · Online</td></tr>\n<tr><td>Approach to generalization</td><td>Instance-based · Model-based</td></tr>\n</table></div>"
  },
  {
   "t": "1. Supervision",
   "html": "<div class=\"cards\">\n  <div class=\"card\"><span class=\"tag\">Supervised</span><p>Uses <strong>labelled</strong> data. Works like trial and error: the model adjusts when it misclassifies labelled points, then is tested on unseen data. Two types: <strong>classification</strong> and <strong>regression</strong>.</p></div>\n  <div class=\"card\"><span class=\"tag\">Unsupervised</span><p>Given <strong>unlabelled</strong> data, the model finds similarities and patterns by itself and bundles similar inputs together (e.g. <strong>clustering</strong> users by search history).</p></div>\n  <div class=\"card\"><span class=\"tag\">Reinforcement</span><p>\"Learning through experimentation.\" The agent is <strong>rewarded</strong> for correct decisions and <strong>punished</strong> for wrong ones, and learns to maximise reward. Mostly games and robotics. Analogy: teaching a dog to fetch with treats.</p></div>\n</div>\n<div class=\"callout note\"><span class=\"ttl\">Lecture wording</span>The Lecture 1 slides say RL is \"also called semi-supervised\" and \"works off unlabelled data\". In standard terminology, <em>semi-supervised</em> learning means mixing a little labelled data with a lot of unlabelled data, which is a different idea. If an exam question quotes the slide, give the slide's wording, but understand that RL learns from <strong>rewards</strong>, not labels.</div>"
  },
  {
   "t": "2. Batch vs online learning",
   "html": "<div class=\"vs\">\n  <div><h5>Batch (offline) learning</h5><ul><li>Cannot learn incrementally. It must train on <strong>all</strong> available data.</li><li>Takes a lot of time and compute, so it is done offline.</li><li>Trained, then launched. In production it <strong>only applies</strong> what it learned.</li></ul></div>\n  <div><h5>Online learning</h5><ul><li>Trains <strong>incrementally</strong> on instances fed sequentially, individually or in <strong>mini-batches</strong>.</li><li>Each step is fast and cheap, so it learns on the fly.</li><li>Also used for huge datasets that don't fit in memory, called <strong>out-of-core learning</strong>.</li></ul></div>\n</div>"
  },
  {
   "t": "3. Instance-based vs model-based",
   "html": "<div class=\"vs\">\n  <div><h5>Instance-based</h5><p><em>\"Which previous examples look like this?\"</em></p><p class=\"small\">Learns the examples <strong>by heart</strong>, then generalises with a <strong>similarity measure</strong>. E.g. a spam filter that flags emails identical (or similar) to known spam. KNN is the classic example.</p></div>\n  <div><h5>Model-based</h5><p><em>\"What general relationship can I learn?\"</em></p><p class=\"small\">Builds a <strong>model</strong> of the examples (e.g. a line or trend) and uses it to predict. E.g. linear regression of life satisfaction vs GDP.</p></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Each item sits on one of the three axes. Decide which value applies.",
   "cfg": {
    "title": "Batch, online or out-of-core?",
    "cats": [
     "Batch (offline)",
     "Online (incremental)",
     "Out-of-core"
    ],
    "items": [
     [
      "Retrain the whole model every Sunday on all data",
      0,
      "Trains on the full dataset at once, offline."
     ],
     [
      "Update the model after every new POS transaction",
      1,
      "Learns incrementally from a stream."
     ],
     [
      "Train on 2 TB of logs by streaming mini-batches from disk",
      2,
      "Data does not fit in memory; uses online algorithms over chunks."
     ],
     [
      "Stock-price model that must adapt within minutes",
      1,
      "A rapidly changing environment."
     ],
     [
      "Small hospital dataset retrained once per quarter",
      0,
      "Static, fits in memory."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "MediCare Pharmacy's sales data updates continuously from 100 outlets.",
   "ask": "Batch or online learning?",
   "a": "<strong>Online</strong> learning updates the model incrementally with each new batch of POS data and adapts to trends quickly at low cost. Batch learning would need full retraining on all data, which is slower and more resource-hungry, but simpler and more stable. Watch the online learning rate, and monitor for bad data."
  },
  {
   "q": "A KNN model stores all training points and compares each new point to them.",
   "ask": "Instance-based or model-based?",
   "a": "<strong>Instance-based</strong>: it memorises examples and generalises with a similarity measure."
  },
  {
   "q": "Linear regression fits Y = 5X + 40 and then throws away the training data.",
   "ask": "Instance-based or model-based?",
   "a": "<strong>Model-based</strong>: it builds a model (parameters) and predicts from that."
  }
 ],
 "exam": [
  "Online vs out-of-core (Jan 2022 and Sept 2022): online learns incrementally from a live stream; out-of-core uses online algorithms to train on huge <em>offline</em> datasets that do not fit in memory, chunk by chunk.",
  "Batch vs online (April 2026): cover cost, speed of adapting, memory, risk from bad data, and suitability for continuously updated data.",
  "Supervised, unsupervised, semi-supervised, reinforcement: one example each."
 ],
 "checks": [
  {
   "q": "A 500 GB dataset; your laptop has 16 GB RAM. Chunks of 2 GB are streamed. How many chunks per pass, and what is this called?",
   "a": "500/2 = <strong>250 chunks</strong> per epoch. This is <strong>out-of-core learning</strong> (an online algorithm applied to offline data too big for memory)."
  },
  {
   "q": "a recommender retrains every night on all data, then serves predictions all day without changing. Batch or online?",
   "a": "<p>Batch (offline). It trains on all the data at once, and the deployed model doesn't learn while serving.</p>"
  },
  {
   "q": "is KNN instance-based or model-based?",
   "a": "<p>Instance-based. It stores the training examples and predicts by similarity (distance) to them. It never builds an explicit model.</p>"
  }
 ]
});
