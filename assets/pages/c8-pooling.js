/* Chapter 8 lesson: Pooling, ReLU, flatten & softmax */
ML.page("c8-pooling", {
 "story": {
  "t": "Keep the strongest signal, shrink the map",
  "html": "<p>After convolution, the feature maps are large. Pooling slides a 2 × 2 window and keeps only the maximum (or the average), halving the width and height. The network keeps \"an edge was here\" and drops its exact pixel position, which adds tolerance to small shifts and cuts computation. Flatten turns the final maps into one long vector; fully connected layers combine the evidence; softmax turns the scores into class probabilities.</p>"
 },
 "tabs": [
  {
   "t": "Pooling",
   "html": "<p>Reduces the spatial size of feature maps, which <strong>decreases computation and memory</strong> and helps prevent overfitting. It extracts <strong>dominant features</strong> that are rotation- and position-invariant (giving limited tolerance to small shifts), and has <strong>no learnable weights</strong>.</p>\n<div class=\"vs\">\n<div><h5>Max pooling</h5><p>Returns the <strong>maximum</strong> in each window. Retains dominant activations and acts as a <strong>noise suppressant</strong> (discards noisy activations).</p></div>\n<div><h5>Average pooling</h5><p>Returns the <strong>average</strong> in each window. Captures the mean response, a simpler reduction.</p></div>\n</div>\n<p class=\"small\">The lecture says max pooling \"performs a lot better\". Its later slide qualifies this: <strong>neither is universally better</strong>.</p>\n\n<div class=\"callout ex\"><span class=\"ttl\">Worked example: 4×4 input, 2×2 window, stride 2</span>\n<div class=\"mat-row\">\n<div><span class=\"lab\">Input</span><div class=\"grid-mat\" style=\"grid-template-columns:repeat(4,auto)\"><span class=\"on\">12</span><span class=\"on\">20</span><span>30</span><span>0</span><span class=\"on\">8</span><span class=\"on\">12</span><span>2</span><span>0</span><span>34</span><span>70</span><span>37</span><span>4</span><span>112</span><span>100</span><span>25</span><span>12</span></div></div>\n<div><span class=\"lab\">Max</span><div class=\"grid-mat\" style=\"grid-template-columns:repeat(2,auto)\"><span class=\"out\">20</span><span class=\"out\">30</span><span class=\"out\">112</span><span class=\"out\">37</span></div></div>\n<div><span class=\"lab\">Average</span><div class=\"grid-mat\" style=\"grid-template-columns:repeat(2,auto)\"><span class=\"out\">13</span><span class=\"out\">8</span><span class=\"out\">79</span><span class=\"out\">19.5</span></div></div>\n</div>\n<p class=\"small\">Top-left window {12, 20, 8, 12}: max 20, average 52/4 = 13.</p></div>"
  },
  {
   "t": "ReLU in CNNs",
   "html": "<p>$\\text{ReLU}(z)=\\max(0,z)$: negatives become 0 and positives are unchanged.</p>\n<div class=\"mat-row\"><div><span class=\"lab\">Before</span><div class=\"grid-mat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-3</span><span>2</span><span>5</span><span>-1</span><span>-4</span><span>1</span><span>0</span><span>6</span><span>-2</span></div></div><div><span class=\"lab\">After ReLU</span><div class=\"grid-mat\" style=\"grid-template-columns:repeat(3,auto)\"><span class=\"out\">0</span><span class=\"out\">2</span><span class=\"out\">5</span><span class=\"out\">0</span><span class=\"out\">0</span><span class=\"out\">1</span><span class=\"out\">0</span><span class=\"out\">6</span><span class=\"out\">0</span></div></div></div>"
  },
  {
   "t": "Flattening",
   "html": "<p>Converts multi-dimensional feature maps into one <strong>1-D vector</strong> for the dense layer. <strong>It doesn't change the values, only their arrangement.</strong></p>\n<div class=\"callout ex\"><span class=\"ttl\">Tracking tensor shapes</span>\n<div class=\"flow arrows\"><span>Input<small>32×32×1</small></span><span>5×5 conv, 3 filters<small>28×28×3</small></span><span>2×2 pool<small>14×14×3</small></span><span>Flatten<small>588</small></span><span>Dense<small>20 units</small></span><span>Output<small>5 classes</small></span></div>\n32 − 5 + 1 = 28. 28/2 = 14. 14 × 14 × 3 = <strong>588</strong>. The final layer must match the task: MNIST and CIFAR-10 each need <strong>10</strong> outputs.</div>"
  },
  {
   "t": "Fully connected layer and softmax",
   "html": "<p>Every neuron connects to every neuron in the previous layer. It combines the extracted features to predict the class. <strong>Softmax</strong> turns raw scores into probabilities that sum to 1:</p>\n$$\\text{softmax}(z_i)=\\frac{e^{z_i}}{\\sum_j e^{z_j}}$$\n<p>Predict the class with the largest probability (e.g. 5%, 10%, <strong>70%</strong>, 10%, 5% gives Class 3). <strong>Cross-entropy loss</strong> penalises probability assigned away from the true class.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "pool"
  },
  {
   "vis": "softmax"
  }
 ],
 "scenarios": [
  {
   "q": "A 2 × 2 window holds 1, 5, 3, 2.",
   "ask": "Max pool and average pool?",
   "a": "Max = <strong>5</strong>; average = 11/4 = <strong>2.75</strong>."
  },
  {
   "q": "A feature map of 7 × 7 × 64 before the dense layer.",
   "ask": "Flatten length?",
   "a": "7 × 7 × 64 = <strong>3,136</strong>."
  },
  {
   "q": "Softmax outputs 0.7, 0.2, 0.1 for Horse, Zebra, Dog.",
   "ask": "Prediction?",
   "a": "<strong>Horse</strong> (the highest probability; the outputs sum to 1)."
  }
 ],
 "exam": [
  "Pooling function: downsample feature maps (max = strongest activation; average = mean), reducing size, computation and overfitting and adding translation invariance. No learnable weights.",
  "Flatten: converts the 3-D feature maps into a 1-D vector for the dense layers. Fully connected: combines all features for the final decision, ending in softmax.",
  "ReLU after convolution adds non-linearity and zeroes the negatives."
 ],
 "checks": [
  {
   "q": "A 4 × 4 map [[1, 3, 2, 0], [4, 6, 1, 1], [0, 2, 5, 7], [1, 1, 3, 2]], 2 × 2 max pool, stride 2. Output?",
   "a": "Top-left max(1, 3, 4, 6) = 6; top-right max(2, 0, 1, 1) = 2; bottom-left max(0, 2, 1, 1) = 2; bottom-right max(5, 7, 3, 2) = 7 → <strong>[[6, 2], [2, 7]]</strong>."
  }
 ]
});
