/* Chapter 8 lesson: CNNs: convolution, stride & padding */
ML.page("c8-cnn", {
 "story": {
  "t": "Sliding a magnifying glass over the image",
  "html": "<p>A traffic camera image of a car has millions of pixels. A fully connected layer would need millions of weights per neuron. A CNN slides a small filter (say 3 × 3) across the image; the same 9 weights detect an edge anywhere it appears. Stack layers and the filters build up from edges, to characters, to a whole number plate. That weight sharing makes CNNs efficient and accurate for images.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\"><strong>Computer vision</strong> makes machines understand high-level patterns in images and video so they can decide as a human would. Tasks: <strong>classification</strong> (one label per image), <strong>detection</strong> (objects + bounding boxes), <strong>segmentation</strong> (per-pixel labels), <strong>style transfer</strong>.</p>"
  },
  {
   "t": "Datasets",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Dataset</th><th>Images</th><th>Classes</th><th>Split</th></tr>\n<tr><td>MNIST</td><td>28×28 grayscale handwritten digits</td><td>10 (0–9)</td><td>60,000 / 10,000</td></tr>\n<tr><td>CIFAR-10</td><td>32×32 RGB objects</td><td>10</td><td>50,000 / 10,000</td></tr>\n<tr><td>ImageNet</td><td>Large natural RGB images</td><td>Many</td><td>Large-scale benchmark</td></tr></table></div>\n<p>An RGB image is a tensor of <strong>height × width × 3</strong>, with each pixel channel typically an integer 0–255.</p>"
  },
  {
   "t": "CNN building blocks (example: a 32×32×3 image)",
   "html": "<ol class=\"steps\">\n<li><strong>Input layer</strong>: raw pixels as a 3-D volume (32×32×3). Preserves spatial structure.</li>\n<li><strong>Convolutional layer</strong>: learnable filters (2×2, 3×3, 5×5) slide over the image computing dot products, giving <strong>feature maps</strong> (edges, textures, shapes). 12 filters give 32×32×12.</li>\n<li><strong>Activation layer</strong>: element-wise non-linearity (ReLU, tanh, Leaky ReLU). Size unchanged (32×32×12).</li>\n<li><strong>Pooling layer</strong>: reduces width/height, keeping depth. 2×2 max pool with stride 2 gives 16×16×12.</li>\n<li><strong>Flattening</strong>: 16×16×12 becomes a vector of 3,072.</li>\n<li><strong>Fully connected (dense) layer</strong>: high-level reasoning on the extracted features.</li>\n<li><strong>Output layer</strong>: sigmoid (binary) or <strong>softmax</strong> (multi-class) probabilities.</li>\n</ol>"
  },
  {
   "t": "How convolution works",
   "html": "<p>A small <strong>kernel/filter K</strong> slides over the image. At each position it multiplies element-wise with the patch P under it and <strong>sums</strong> the result into one output value. Sliding across the whole image produces the <strong>feature map</strong>. A 3×3 kernel on a 5×5 image with stride 1 shifts <strong>9 times</strong>, giving a 3×3 output.</p>"
  },
  {
   "t": "Stride and padding",
   "html": "<div class=\"vs\">\n<div><h5>Stride</h5><p>The step size of the filter. 5×5 input, 3×3 kernel: stride 1 gives 3×3, stride 2 gives 2×2. A larger stride means less computation and resolution, and can lose fine detail.</p></div>\n<div><h5>Padding</h5><p><strong>VALID</strong> = no padding, so the output shrinks (5×5 → 3×3). <strong>SAME</strong> = a zero border so that output = input size (5×5 padded to 7×7 → 5×5). Padding keeps border information.</p></div>\n</div>\n$$\\text{Output size}=\\left\\lfloor\\frac{W-F+2P}{S}\\right\\rfloor+1$$\n<p class=\"small\">W = input width, F = filter size, P = padding, S = stride.</p>\n<div class=\"callout note\"><span class=\"ttl\">Correction noted in the lecture</span>The original deck said a 6×6 padded input with a 3×3 kernel gives 5×5. It gives <strong>4×4</strong>. SAME padding for a 5×5 input with a 3×3 kernel needs a 1-pixel border, giving 7×7 → 5×5.</div>"
  },
  {
   "t": "Feature hierarchy",
   "html": "<div class=\"flow arrows\"><span>Raw pixels<small>intensities</small></span><span>Early layers<small>edges, gradients, colour</small></span><span>Middle layers<small>textures, parts</small></span><span>Later layers<small>complex patterns</small></span><span>Classification<small>object label</small></span></div>"
  },
  {
   "t": "Why CNNs over plain feed-forward nets?",
   "html": "<p>A ConvNet captures <strong>spatial (and temporal) dependencies</strong> with relevant filters, using far fewer parameters thanks to <strong>local connections</strong> and <strong>weight sharing</strong>.</p>\n<div class=\"two\">\n<div class=\"card\"><h5>Dense layer</h5><p>32×32×3 = 3,072 inputs → 100 neurons:</p>$$3072\\times100+100=307{,}300$$</div>\n<div class=\"card\"><h5>Conv layer</h5><p>32 filters of 3×3×3 + 1 bias each:</p>$$(3\\times3\\times3+1)\\times32=896$$</div>\n</div>\n<p class=\"small muted\">These are layer parameter counts, not whole-model counts.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "conv"
  },
  {
   "vis": "convcalc"
  }
 ],
 "scenarios": [
  {
   "q": "28 × 28 input, 3 × 3 kernel, stride 1, no padding.",
   "ask": "Output size?",
   "a": "(28 − 3)/1 + 1 = <strong>26 × 26</strong>."
  },
  {
   "q": "Same input with padding = 1.",
   "ask": "Output size?",
   "a": "(28 − 3 + 2)/1 + 1 = <strong>28 × 28</strong> (\"same\" padding)."
  },
  {
   "q": "Food-delivery app: verify food photos and menu images.",
   "ask": "How does a CNN help?",
   "a": "It classifies uploaded photos (correct dish, quality, spills), reads menu or receipt images, and recognises restaurant logos, so it can auto-tag menus and flag complaints with photo evidence."
  }
 ],
 "exam": [
  "Convolution layer function (3 marks): learnable filters slide over the input computing dot products, producing feature maps that detect local patterns (edges, textures); weight sharing and local connectivity cut parameters.",
  "Output size = (W − F + 2P)/S + 1.",
  "Datasets: MNIST (28 × 28 grayscale digits), CIFAR-10 (32 × 32 × 3, 10 classes)."
 ],
 "checks": [
  {
   "q": "32 × 32 × 3 input, 16 filters of 5 × 5, stride 1, padding 2. Output shape, and parameters per filter?",
   "a": "(32 − 5 + 4)/1 + 1 = 32 → output <strong>32 × 32 × 16</strong>. Each filter: 5 × 5 × 3 = 75 weights + 1 bias = <strong>76</strong>."
  },
  {
   "q": "a 7×7 input, 3×3 filter, stride 1, no padding. Output size?",
   "a": "<p>(7 − 3 + 0)/1 + 1 = <strong>5×5</strong>.</p>"
  },
  {
   "q": "64 filters of 5×5 on an RGB input. How many parameters?",
   "a": "<p>(5×5×3 + 1) × 64 = 76 × 64 = <strong>4,864</strong>.</p>"
  }
 ]
});
