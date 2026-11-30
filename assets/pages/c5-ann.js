/* Chapter 5 lesson: Artificial Neural Networks */
ML.page("c5-ann", {
 "story": {
  "t": "Layers of tiny decision-makers",
  "html": "<p>One artificial neuron multiplies its inputs by weights, adds a bias, and squashes the sum through an activation. Alone it can only draw a straight boundary, so it cannot learn XOR. Stack neurons into hidden layers and the network can bend boundaries into any shape. Training (backpropagation) nudges every weight to reduce the error. Past finals often hand you the weights and ask for the output: that is just careful arithmetic, layer by layer.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">An ANN models the relationship between input signals and an output signal, loosely inspired by how a <strong>biological brain</strong> responds to stimuli. It's a network of interconnected artificial <strong>neurons (nodes)</strong> working as a massive parallel processor. It is loosely inspired by the brain, not an accurate simulation of it.</p>"
  },
  {
   "t": "The artificial neuron (perceptron)",
   "html": "$$z=\\sum_i w_ix_i + b,\\qquad a=f(z)$$\n<p>The inputs are multiplied by weights, summed with a bias, and passed through an <strong>activation function</strong> f.</p>\n\n<h4>Perceptron learning rule</h4>\n<ol class=\"steps\"><li>Start with weights = 0 (or small random values).</li><li>For each training instance, classify with the current weights.</li><li>If correct (y = y*): <strong>no change</strong>.</li><li>If wrong: <strong>adjust</strong> the weight vector towards the correct answer: $w \\leftarrow w + \\eta\\,(y^*-y)\\,x$.</li></ol>"
  },
  {
   "t": "Activation functions",
   "html": "<p>The mechanism by which the neuron processes incoming information and passes it through the network, modelled on nature's design. <strong>Why needed?</strong> Without a non-linear activation, stacked layers collapse into a single linear function and can't learn non-linear patterns such as XOR.</p>\n<div class=\"cards\"><div class=\"card\"><span class=\"tag\">Step / threshold</span><p>Outputs 0 or 1. Classic perceptron.</p></div><div class=\"card\"><span class=\"tag\">Sigmoid</span><p>Range (0,1). Probabilities.</p></div><div class=\"card\"><span class=\"tag\">tanh</span><p>Range (−1,1). Zero-centred.</p></div><div class=\"card\"><span class=\"tag\">ReLU</span><p>max(0, z). Default for hidden layers.</p></div></div>"
  },
  {
   "t": "Architecture",
   "html": "<p>Input layer → one or more <strong>hidden layers</strong> → output layer. A network with <strong>multiple hidden layers</strong> is a <strong>Deep Neural Network (DNN)</strong>, and training it is <strong>deep learning</strong>.</p>"
  },
  {
   "t": "Backpropagation",
   "html": "<p>Starting weights are set at <strong>random</strong> (the network has no a priori knowledge). The algorithm iterates through cycles, each called an <strong>epoch</strong>, until a stopping criterion is reached. Each epoch has two phases:</p>\n<div class=\"two\">\n<div class=\"card\"><h5>1. Forward phase</h5><p>Neurons are activated in sequence from input to output, applying weights and activations, to produce an output signal.</p></div>\n<div class=\"card\"><h5>2. Backward phase</h5><p>The output is compared with the true target. The <strong>error is propagated backwards</strong> and weights are adjusted (gradient descent) to reduce future error.</p></div>\n</div>"
  },
  {
   "t": "Why outputs can be poor",
   "html": "<ul><li><strong>Noise</strong>: if the data isn't separable, weights may thrash. Averaging weights over time (averaged perceptron) helps.</li><li><strong>Mediocre generalisation</strong>: it finds a \"barely\" separating solution.</li><li><strong>Overtraining</strong>: test accuracy rises, then falls. This is a kind of overfitting, so use early stopping.</li></ul>"
  },
  {
   "t": "Why hidden layers? XOR",
   "html": "<p>A single perceptron draws one straight line, which is enough for AND and OR but <strong>not XOR</strong> (not linearly separable). One hidden layer fixes it. With step activation (output 1 if z ≥ 0):</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>x₁</th><th>x₂</th><th>h₁ = step(x₁+x₂−0.5) <small>(OR)</small></th><th>h₂ = step(x₁+x₂−1.5) <small>(AND)</small></th><th>y = step(h₁−h₂−0.5)</th></tr>\n<tr><td>0</td><td>0</td><td>0</td><td>0</td><td class=\"hl\">0</td></tr>\n<tr><td>0</td><td>1</td><td>1</td><td>0</td><td class=\"hl\">1</td></tr>\n<tr><td>1</td><td>0</td><td>1</td><td>0</td><td class=\"hl\">1</td></tr>\n<tr><td>1</td><td>1</td><td>1</td><td>1</td><td class=\"hl\">0</td></tr></table></div>\n<p>XOR = OR AND NOT AND. The hidden layer builds the intermediate features that make the problem separable.</p>\n\n\n<div class=\"vs\">\n<div><h5>Pros</h5><ul><li>Models complex, non-linear relationships</li><li>Few assumptions about the data</li><li>Works for classification and regression, including images, text and audio</li></ul></div>\n<div><h5>Cons</h5><ul><li>Computationally intensive and slow to train</li><li>Needs lots of data. Prone to overfitting</li><li>Black box: hard to interpret</li></ul></div>\n</div>"
  }
 ],
 "widgets": [
  {
   "vis": "neuron"
  },
  {
   "vis": "mlp",
   "cap": "Past final FIGURE Q2 with x₁ = 0.5, x₂ = 0.8. Switch \"net =\" if the paper defines θ as a threshold that is subtracted."
  }
 ],
 "scenarios": [
  {
   "q": "Predict crude-oil price from inflation, interest rate and supply level.",
   "ask": "Sketch the MLP.",
   "a": "Input layer: <strong>3 neurons</strong> (one per feature). One or two hidden layers (e.g. 4 neurons, ReLU/sigmoid). Output layer: <strong>1 neuron, linear activation</strong> (regression)."
  },
  {
   "q": "A single perceptron cannot learn XOR.",
   "ask": "Why, and what fixes it?",
   "a": "XOR is <strong>not linearly separable</strong>. Add a hidden layer (an MLP) to create a non-linear boundary."
  },
  {
   "q": "Training accuracy keeps rising but validation falls after 30 epochs.",
   "ask": "What do you do?",
   "a": "<strong>Early stopping</strong> around epoch 30, and/or dropout or L2 regularisation. Use cross-validation to choose the epochs and architecture."
  }
 ],
 "exam": [
  "Forward pass: for each neuron, net = Σwᵢxᵢ + b (or − θ), output = f(net). Show every intermediate value to 3–4 decimal places.",
  "Draw the MLP with labelled layers: input (one node per feature), hidden, output (1 linear node for regression; softmax for multi-class).",
  "Cross-validation for an MLP: choose hidden units, learning rate and epochs by k-fold CV; this avoids overfitting to a single split."
 ],
 "checks": [
  {
   "q": "FIGURE Q2 (net = Σwx + θ, sigmoid): x = (0.5, 0.8). Compute H₁.",
   "a": "net = 0.5(−4.8) + 0.8(5.1) + (−2.6) = −2.4 + 4.08 − 2.6 = <strong>−0.92</strong>. H₁ = 1/(1 + e^0.92) = <strong>0.285</strong>. (Then H₂ = σ(−5.06) = 0.0063, and y = σ(0.285·5.9 + 0.0063·5.2 − 2.7) = σ(−0.986) = <strong>0.272</strong>.)"
  }
 ]
});
