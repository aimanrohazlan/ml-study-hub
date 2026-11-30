/* Chapter 8 lesson: Recurrent Neural Networks (RNN) */
ML.page("c8-rnn", {
 "story": {
  "t": "Reading with memory",
  "html": "<p>To guess the next word in \"the food arrived cold and the rider was…\", you need everything you read before. Ordinary networks look at each input on its own. A <strong>recurrent</strong> neural network passes a hidden state from one time step to the next, like a running memory. Long sequences cause trouble, though: gradients fade (vanish) as they travel back through many steps, so early information is forgotten.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\"><strong>Sequence modelling</strong>: an observation may depend on what happened earlier. Time series (daily weather, equipment sensors, electricity demand) and language (\"dog chased cat\" ≠ \"cat chased dog\") both depend on order.</p>"
  },
  {
   "t": "Sequence task shapes",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Shape</th><th>Example</th><th>Name</th></tr>\n<tr><td>One → One</td><td>Image → label</td><td>Standard feed-forward</td></tr>\n<tr><td>One → Many</td><td>Prompt/image → sequence (captioning)</td><td>Sequence generation</td></tr>\n<tr><td>Many → One</td><td>Sentence → sentiment</td><td>Sequence classification</td></tr>\n<tr><td>Many → Many</td><td>Words → word labels / translation</td><td>Sequence translation</td></tr>\n</table></div>"
  },
  {
   "t": "The RNN",
   "html": "<p>Like an MLP, but with a <strong>feedback loop</strong> that feeds previous time steps into the current one. It uses the <strong>current input</strong> x<sub>t</sub> and the <strong>previous hidden state</strong> h<sub>t−1</sub>. The hidden state is a <strong>running summary</strong> of the sequence so far.</p>\n$$h_t=\\tanh(W_x x_t + W_h h_{t-1} + b)$$\n<p>Unrolled through time, the <strong>same recurrent weights are shared at every time step</strong>. Hidden information flows left to right. Training uses <strong>backpropagation through time (BPTT)</strong>.</p>\n<div class=\"flow arrows\"><span>x₁ → h₁ → y₁</span><span>x₂ → h₂ → y₂</span><span>x₃ → h₃ → y₃</span><span>x₄ → h₄ → y₄</span></div>\n\n<div class=\"callout ex\"><span class=\"ttl\">Worked scalar example</span>x<sub>t</sub> = 0.5, W<sub>x</sub> = 0.8, h<sub>t−1</sub> = 0.2, W<sub>h</sub> = 0.5, b = 0.1.<br>z = 0.8(0.5) + 0.5(0.2) + 0.1 = 0.4 + 0.1 + 0.1 = 0.6, so h<sub>t</sub> = tanh(0.6) ≈ <strong>0.537</strong>.</div>\n\n<p><strong>Applications</strong>: weather forecasting, text classification, speech recognition, robot control, language modelling (context → next-token distribution), image captioning. RNNs are one family of sequence models. Attention-based architectures (Transformers) are also widely used.</p>"
  },
  {
   "t": "Why ordinary RNNs struggle with long sequences",
   "html": "<p>BPTT multiplies derivatives repeatedly across time steps:</p>\n<div class=\"vs\">\n<div><h5>Vanishing gradients</h5><p>Gradients shrink towards 0, so early inputs barely influence learning and long-range dependencies are hard to learn. With a repeated factor of 0.5: 1 → 0.5 → 0.25 → 0.125 → 0.0625 → 0.031…</p></div>\n<div><h5>Exploding gradients</h5><p>Gradients grow excessively and destabilise training. <strong>Gradient clipping</strong> helps.</p></div>\n</div>\n<div class=\"callout ex\"><span class=\"ttl\">Example</span>\"The <strong>students</strong> who completed several modules in UTP last year <strong>were</strong> happy.\" A standard RNN may have forgotten the plural subject \"students\" by the time it reaches the verb \"were\". LSTMs address this.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Sequence task shapes from the lecture.",
   "cfg": {
    "title": "Which sequence shape?",
    "cats": [
     "One-to-many",
     "Many-to-one",
     "Many-to-many"
    ],
    "items": [
     [
      "Image captioning: one image → a sentence",
      0,
      ""
     ],
     [
      "Sentiment of a review: words → Positive/Negative",
      1,
      ""
     ],
     [
      "Machine translation: English sentence → Malay sentence",
      2,
      ""
     ],
     [
      "Predict tomorrow's sales from the last 30 days",
      1,
      ""
     ],
     [
      "Tag each word with its part of speech",
      2,
      ""
     ],
     [
      "Detect learning fatigue from a week of activity logs",
      1,
      "A sequence in, one label out."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "Daily rider-availability data.",
   "ask": "Why an RNN rather than a plain MLP?",
   "a": "Order matters: an RNN carries a <strong>hidden state</strong> across time steps, so it uses earlier days when predicting later ones."
  },
  {
   "q": "An RNN forgets information from 50 steps earlier.",
   "ask": "Why?",
   "a": "The <strong>vanishing gradient</strong>: repeated multiplication shrinks the gradients over many time steps. Use an LSTM or GRU."
  },
  {
   "q": "Predicting the next character of a text.",
   "ask": "Shape?",
   "a": "Many-to-many (or many-to-one per step)."
  }
 ],
 "exam": [
  "RNN: the same weights at every time step; hidden state hₜ = f(W·xₜ + U·hₜ₋₁ + b).",
  "Problem: vanishing or exploding gradients over long sequences → LSTM/GRU.",
  "Name an application per sequence shape."
 ],
 "checks": [
  {
   "q": "An RNN processes a 30-day sequence. How many times are the same weights applied, and how many hidden states are produced?",
   "a": "<strong>30</strong> applications of the same weights, producing <strong>30</strong> hidden states (one per day)."
  }
 ]
});
