/* Chapter 8 lesson: Deep learning foundations */
ML.page("c8-foundations", {
 "story": {
  "t": "Letting the network find its own features",
  "html": "<p>Traditional ML for number-plate recognition needs a person to design features: edges, character shapes, colour histograms. Deep learning stacks many layers of neurons and <strong>learns the features itself</strong>: early layers find edges, middle layers find strokes and characters, and later layers recognise whole plates. The price is a lot of labelled data and compute, plus weaker interpretability.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Deep networks can learn complex <strong>non-linear</strong> functions, patterns and representations, which is driving computer vision, audio-visual analysis, chatbots and natural language understanding.</p>\n<div class=\"callout note\"><span class=\"ttl\">Bridge from Chapter 7</span>Q-learning estimates Q(s,a) in a table. When there are too many states for a table, a neural network can approximate the Q-values. That is a <strong>Deep Q-Network (DQN)</strong>.</div>"
  },
  {
   "t": "Traditional ML vs deep learning",
   "html": "<div class=\"vs\">\n<div><h5>Traditional ML</h5><p>Raw data → <strong>explicit, hand-engineered features</strong> → ML predictor → prediction.</p><p class=\"small\">Feature engineering is more explicit (Chapter 3).</p></div>\n<div><h5>Deep learning</h5><p>Raw data → <strong>learned layers</strong> (joint feature learning) → prediction.</p><p class=\"small\">Representations are learned <strong>end-to-end</strong>.</p></div>\n</div>\n<p>Deep learning ⊂ machine learning. <strong>Neither is automatically best for every dataset</strong>: DL usually needs more data and compute, while classical ML often wins on small tabular data.</p>"
  },
  {
   "t": "The artificial neuron",
   "html": "$$z=\\sum_i w_ix_i+b,\\qquad a=f(z)$$"
  },
  {
   "t": "Activation functions: why non-linearity matters",
   "html": "<p>Without non-linear activations, stacked linear layers <strong>collapse into one linear transformation</strong>.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Function</th><th>Formula</th><th>Range</th><th>Primary use</th></tr>\n<tr><td>Sigmoid</td><td>$\\sigma(x)=\\frac{1}{1+e^{-x}}$</td><td>0 to 1</td><td>LSTM <strong>gates</strong>; binary output probabilities</td></tr>\n<tr><td>tanh</td><td>$\\frac{e^x-e^{-x}}{e^x+e^{-x}}$</td><td>−1 to 1</td><td>Zero-centred candidate activations and recurrent states in LSTMs/RNNs</td></tr>\n<tr><td>ReLU</td><td>$\\max(0,x)$</td><td>0 to ∞</td><td>Default for hidden layers in CNNs and deep MLPs (avoids saturation)</td></tr>\n</table></div>"
  },
  {
   "t": "How a network learns",
   "html": "<div class=\"flow arrows\"><span>1 Input batch</span><span>2 Forward pass</span><span>3 Prediction</span><span>4 Compute loss</span><span>5 Backpropagation</span><span>6 Weight update</span></div>\n$$W_{new}=W_{old}-\\eta\\,\\frac{\\partial L}{\\partial W}$$\n<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Epoch</span><p>One pass over the training data</p></div>\n<div class=\"card\"><span class=\"tag\">Batch</span><p>A subset of samples per update</p></div>\n<div class=\"card\"><span class=\"tag\">Optimiser</span><p>The weight-update rule (SGD, Adam)</p></div>\n<div class=\"card\"><span class=\"tag\">Learning rate η</span><p>Controls the update size</p></div>\n<div class=\"card\"><span class=\"tag\">Loss L</span><p>Measures error: cross-entropy (classification), MSE (regression)</p></div>\n</div>"
  },
  {
   "t": "The pipeline still applies",
   "html": "<p>Collect → clean &amp; split → prepare features → train → tune &amp; validate → <strong>test once</strong> → deploy. <strong>Training</strong> data updates weights, <strong>validation</strong> data guides model selection, and <strong>test</strong> data estimates final generalisation. Learn any scaling statistics from training data only.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "activations"
  }
 ],
 "scenarios": [
  {
   "q": "A dataset of 300 rows of tabular customer data.",
   "ask": "Deep learning or traditional ML?",
   "a": "<strong>Traditional ML</strong> (forest, logistic regression): too little data for a deep network, and hand-crafted features work well on tabular data."
  },
  {
   "q": "Every hidden neuron uses a linear activation.",
   "ask": "Consequence?",
   "a": "The whole network collapses to <strong>one linear model</strong>. Non-linear activations (ReLU, sigmoid) are what let depth add power."
  },
  {
   "q": "Training is slow because gradients vanish in a deep sigmoid network.",
   "ask": "Fix?",
   "a": "Use <strong>ReLU</strong> activations (plus good initialisation and batch normalisation)."
  }
 ],
 "exam": [
  "ML vs DL architecture (3 marks, asked 4 times): ML = manual feature extraction + a shallow model; DL = many stacked layers that learn hierarchical features end-to-end from raw data. DL needs more data and GPUs and is less interpretable.",
  "Activations: sigmoid (0–1), tanh (−1–1), ReLU max(0, z), softmax (a multi-class probability distribution).",
  "Training loop: forward pass → loss → backpropagation → gradient-descent update, over many epochs."
 ],
 "checks": [
  {
   "q": "ReLU and sigmoid of z = −2 and z = 3?",
   "a": "ReLU: −2 → <strong>0</strong>, 3 → <strong>3</strong>. Sigmoid: σ(−2) = <strong>0.119</strong>, σ(3) = <strong>0.953</strong>."
  }
 ]
});
