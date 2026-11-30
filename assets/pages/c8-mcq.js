/* Chapter 8 MCQs: q, o (options), a (index of correct option), e (explanation) */
ML.page("c8-mcq", {
 "items": [
  {
   "q": "The main distinction between traditional ML and deep learning is:",
   "o": [
    "Deep learning cannot do classification",
    "How task-relevant features are obtained: hand-engineered vs learned end-to-end",
    "Traditional ML always needs more data",
    "Deep learning does not use weights"
   ],
   "a": 1,
   "e": "Deep learning learns representations jointly with the predictor."
  },
  {
   "q": "Without non-linear activation functions, stacked linear layers:",
   "o": [
    "Become a decision tree",
    "Collapse into one linear transformation",
    "Cannot be trained",
    "Become an RNN"
   ],
   "a": 1,
   "e": "A composition of linear maps is linear."
  },
  {
   "q": "Which activation is the default for CNN hidden layers?",
   "o": [
    "Sigmoid",
    "tanh",
    "ReLU",
    "Softmax"
   ],
   "a": 2,
   "e": "ReLU avoids saturation."
  },
  {
   "q": "LSTM gates use which activation to produce values between 0 and 1?",
   "o": [
    "ReLU",
    "Sigmoid",
    "tanh",
    "Linear"
   ],
   "a": 1,
   "e": "Sigmoid acts as a 0–1 valve. The candidate uses tanh."
  },
  {
   "q": "The output range of tanh is:",
   "o": [
    "0 to 1",
    "−1 to 1",
    "0 to ∞",
    "−∞ to ∞"
   ],
   "a": 1,
   "e": "It is zero-centred."
  },
  {
   "q": "One complete pass over the training data is called:",
   "o": [
    "A batch",
    "An epoch",
    "A step",
    "A kernel"
   ],
   "a": 1,
   "e": "A batch is a subset used for one update."
  },
  {
   "q": "An RNN computes its hidden state from:",
   "o": [
    "Only the current input",
    "The current input and the previous hidden state",
    "Only the output",
    "A random vector"
   ],
   "a": 1,
   "e": "h_t = tanh(W_x x_t + W_h h_{t−1} + b)."
  },
  {
   "q": "x = 0.5, W_x = 0.8, h_prev = 0.2, W_h = 0.5, b = 0.1. The pre-activation z is:",
   "o": [
    "0.5",
    "0.6",
    "0.7",
    "1.0"
   ],
   "a": 1,
   "e": "0.4 + 0.1 + 0.1 = 0.6, and tanh(0.6) ≈ 0.537."
  },
  {
   "q": "Sentence → sentiment label is which sequence task shape?",
   "o": [
    "One to one",
    "One to many",
    "Many to one",
    "Many to many"
   ],
   "a": 2,
   "e": "This is sequence classification."
  },
  {
   "q": "The main reason ordinary RNNs struggle with long sequences is:",
   "o": [
    "Too few parameters",
    "Vanishing (or exploding) gradients",
    "They cannot use tanh",
    "They need images"
   ],
   "a": 1,
   "e": "Repeated multiplication of derivatives during BPTT."
  },
  {
   "q": "Exploding gradients can be mitigated by:",
   "o": [
    "Gradient clipping",
    "Removing the bias",
    "Using max pooling",
    "Increasing the learning rate"
   ],
   "a": 0,
   "e": "Clipping caps the gradient magnitude."
  },
  {
   "q": "In an LSTM, the forget gate controls:",
   "o": [
    "How much new content is written",
    "How much of the previous cell state is retained",
    "What is exposed as output",
    "The learning rate"
   ],
   "a": 1,
   "e": "f × c_{t−1}."
  },
  {
   "q": "Which statement about the LSTM output gate is TRUE?",
   "o": [
    "It erases the cell state",
    "It filters which parts of the cell state become the hidden state h, without modifying c",
    "It writes new memory",
    "It uses ReLU"
   ],
   "a": 1,
   "e": "h_t = o_t ⊙ tanh(c_t)."
  },
  {
   "q": "c_{t−1} = 0.8, f = 0.9, i = 0.6, c̃ = 0.5. The new cell state c_t is:",
   "o": [
    "0.72",
    "0.30",
    "1.02",
    "0.539"
   ],
   "a": 2,
   "e": "0.72 + 0.30 = 1.02."
  },
  {
   "q": "LSTMs address the vanishing gradient problem by:",
   "o": [
    "Eliminating it completely",
    "Mitigating it with an additive, gated cell-state update",
    "Removing recurrence",
    "Using pooling"
   ],
   "a": 1,
   "e": "They mitigate rather than eliminate it."
  },
  {
   "q": "With window size 3, the series 10, 12, 15, 18 gives which training pair?",
   "o": [
    "[10,12] → 15",
    "[10,12,15] → 18",
    "[12,15,18] → 10",
    "[10] → 12"
   ],
   "a": 1,
   "e": "Three past values predict the next one."
  },
  {
   "q": "LSTM input X.shape = (100, 5, 3). The 5 refers to:",
   "o": [
    "Samples",
    "Time steps",
    "Features",
    "Classes"
   ],
   "a": 1,
   "e": "The order is (samples, time steps, features)."
  },
  {
   "q": "For time-series forecasting, the data should be split:",
   "o": [
    "Randomly with shuffling",
    "Chronologically",
    "By class label",
    "Alphabetically"
   ],
   "a": 1,
   "e": "This avoids future information leaking into training."
  },
  {
   "q": "A 7×7 input with a 3×3 filter, stride 1 and no padding gives an output of:",
   "o": [
    "3×3",
    "4×4",
    "5×5",
    "7×7"
   ],
   "a": 2,
   "e": "(7 − 3)/1 + 1 = 5."
  },
  {
   "q": "A 5×5 input with a 3×3 kernel at stride 2 (no padding) gives:",
   "o": [
    "3×3",
    "2×2",
    "1×1",
    "4×4"
   ],
   "a": 1,
   "e": "(5 − 3)/2 + 1 = 2."
  },
  {
   "q": "\"SAME\" padding means:",
   "o": [
    "No padding, so the output shrinks",
    "Zero-padding so that the output size equals the input size (stride 1)",
    "Padding with the same pixel values",
    "Using the same filter twice"
   ],
   "a": 1,
   "e": "VALID means no padding."
  },
  {
   "q": "Parameters in a conv layer with 32 filters of size 3×3 on an RGB input:",
   "o": [
    "288",
    "864",
    "896",
    "307,300"
   ],
   "a": 2,
   "e": "(3×3×3 + 1) × 32 = 896."
  },
  {
   "q": "CNNs use fewer parameters than dense layers on images mainly because of:",
   "o": [
    "Softmax",
    "Local connectivity and weight sharing",
    "Pooling only",
    "Larger learning rates"
   ],
   "a": 1,
   "e": "The same small filter is reused everywhere."
  },
  {
   "q": "Max pooling 2×2 on the window {12, 20, 8, 12} gives:",
   "o": [
    "13",
    "20",
    "52",
    "8"
   ],
   "a": 1,
   "e": "Average pooling would give 13."
  },
  {
   "q": "Pooling layers:",
   "o": [
    "Have many learnable weights",
    "Reduce width/height and keep depth, with no learnable weights",
    "Increase the spatial size",
    "Replace activation functions"
   ],
   "a": 1,
   "e": "For example, 32×32×12 → 16×16×12."
  },
  {
   "q": "Flattening a 14×14×3 feature map produces a vector of length:",
   "o": [
    "42",
    "196",
    "588",
    "3072"
   ],
   "a": 2,
   "e": "14 × 14 × 3 = 588."
  },
  {
   "q": "Flattening:",
   "o": [
    "Changes the values",
    "Only rearranges values into a 1-D vector",
    "Applies ReLU",
    "Reduces the number of values by half"
   ],
   "a": 1,
   "e": "The values are unchanged."
  },
  {
   "q": "Softmax outputs:",
   "o": [
    "Values between −1 and 1",
    "Probabilities over classes that sum to 1",
    "Only 0 or 1",
    "Feature maps"
   ],
   "a": 1,
   "e": "softmax(z_i) = e^{z_i}/Σe^{z_j}."
  },
  {
   "q": "Early convolutional layers typically learn:",
   "o": [
    "Whole objects",
    "Edges and gradients (low-level features)",
    "Class labels",
    "Text tokens"
   ],
   "a": 1,
   "e": "The hierarchy runs from edges to textures to parts to objects."
  },
  {
   "q": "Which architecture introduced residual skip connections?",
   "o": [
    "LeNet",
    "AlexNet",
    "VGGNet",
    "ResNet"
   ],
   "a": 3,
   "e": "ResNet (2015): F(x) + x."
  },
  {
   "q": "GoogLeNet's main contribution was:",
   "o": [
    "Residual connections",
    "The Inception module, with far fewer parameters (4M vs 60M)",
    "Only 3×3 convolutions",
    "Reading zip codes"
   ],
   "a": 1,
   "e": "It also used average pooling instead of FC layers at the top."
  },
  {
   "q": "VGGNet showed that:",
   "o": [
    "Depth is a critical component for performance",
    "Pooling is unnecessary",
    "RNNs beat CNNs on images",
    "Large 11×11 filters are best"
   ],
   "a": 0,
   "e": "16 layers, using only 3×3 convolutions and 2×2 pooling."
  },
  {
   "q": "MNIST images are:",
   "o": [
    "32×32 RGB",
    "28×28 grayscale",
    "224×224 RGB",
    "64×64 grayscale"
   ],
   "a": 1,
   "e": "60,000 training and 10,000 test images, 10 digit classes."
  },
  {
   "q": "CIFAR-10 contains:",
   "o": [
    "10 classes of 32×32 RGB images (50,000 train / 10,000 test)",
    "Handwritten digits",
    "1000 classes",
    "Grayscale faces"
   ],
   "a": 0,
   "e": "Airplane, automobile, bird, cat, deer, dog, frog, horse, ship, truck."
  },
  {
   "q": "A neural network approximating Q-values (linking RL to deep learning) is a:",
   "o": [
    "CNN",
    "Deep Q-Network (DQN)",
    "LSTM",
    "ResNet"
   ],
   "a": 1,
   "e": "It is used when the state space is too large for a Q-table."
  }
 ]
});
