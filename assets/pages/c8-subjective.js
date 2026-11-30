/* Chapter 8 subjective questions with model answers (src = past paper source) */
ML.page("c8-subjective", {
 "items": [
  {
   "q": "Compare traditional machine learning with deep learning in terms of how features are obtained.",
   "m": 4,
   "a": "<p><strong>Traditional ML</strong>: raw data is turned into explicit, hand-engineered features by humans using domain knowledge (Chapter 3 techniques), which are then fed to a predictor such as an SVM or random forest.</p><p><strong>Deep learning</strong>: raw data (pixels, word tokens, signals) is fed into a network whose stacked layers <em>learn</em> the representations jointly with the predictor, end-to-end. Early layers learn simple features and later layers learn complex ones.</p><p>Deep learning is a subset of ML. It typically needs more data and compute, and neither approach is automatically best for every dataset.</p>"
  },
  {
   "q": "Explain how an RNN processes a sequence and why ordinary RNNs struggle with long sequences.",
   "m": 6,
   "a": "<p>An RNN processes one time step at a time. At step t it combines the current input x<sub>t</sub> with the previous hidden state h<sub>t−1</sub>: $h_t=\\tanh(W_xx_t+W_hh_{t-1}+b)$. The hidden state acts as a running summary of everything seen so far. The same weights are shared across all time steps (unrolled through time), and training uses backpropagation through time.</p><p>On long sequences, BPTT multiplies many derivatives together. If they are less than 1, the gradient <strong>vanishes</strong> (e.g. 0.5ⁿ → 0), so early inputs barely affect learning and long-range dependencies are lost. For example, the RNN forgets the subject \"students\" by the time it reaches \"were\". If the derivatives are greater than 1, the gradient <strong>explodes</strong> and destabilises training (mitigated by gradient clipping).</p>"
  },
  {
   "q": "Describe the three gates of an LSTM and the cell-state update. Compute c_t and h_t given c_{t−1} = 0.8, f = 0.9, i = 0.6, c̃ = 0.5, o = 0.7.",
   "m": 8,
   "a": "<ul><li><strong>Forget gate</strong> $f_t=\\sigma(W_fx_t+U_fh_{t-1}+b_f)$: how much of the previous cell state to keep (0–1).</li><li><strong>Input gate</strong> $i_t=\\sigma(\\cdot)$ with candidate $\\tilde c_t=\\tanh(\\cdot)$: how much new candidate content to write into memory.</li><li><strong>Output gate</strong> $o_t=\\sigma(\\cdot)$: which parts of the cell state to expose as the hidden state. It does not modify c.</li></ul><p>Update: $c_t=f_t\\odot c_{t-1}+i_t\\odot\\tilde c_t$ and $h_t=o_t\\odot\\tanh(c_t)$. The additive update helps gradients flow, which mitigates vanishing gradients.</p><p><strong>Calculation</strong>: c<sub>t</sub> = 0.9×0.8 + 0.6×0.5 = 0.72 + 0.30 = <strong>1.02</strong>. h<sub>t</sub> = 0.7 × tanh(1.02) ≈ 0.7 × 0.770 = <strong>0.539</strong>.</p>"
  },
  {
   "q": "Explain the sliding-window method for time series and the meaning of an LSTM input of shape (100, 5, 3).",
   "m": 5,
   "a": "<p><strong>Sliding window</strong>: convert one series into supervised input → target pairs by taking a fixed number of past observations to predict the next one. With window 3 and the series 10, 12, 15, 18, 20, 23: [10,12,15] → 18, [12,15,18] → 20, [15,18,20] → 23.</p><p><strong>Shape (100, 5, 3)</strong> = (samples, time steps, features): 100 independent training sequences, each 5 time steps long, with 3 numeric features measured at every time step.</p>"
  },
  {
   "q": "Calculate the output size for: (a) 7×7 input, 3×3 filter, stride 1, no padding; (b) 32×32 input, 5×5 filter, stride 1, padding 2; (c) 28×28 input, 2×2 max pool, stride 2.",
   "m": 6,
   "a": "<p>Using $\\lfloor (W-F+2P)/S\\rfloor+1$:</p><p>(a) (7 − 3 + 0)/1 + 1 = <strong>5×5</strong>.</p><p>(b) (32 − 5 + 4)/1 + 1 = <strong>32×32</strong> (SAME padding).</p><p>(c) (28 − 2 + 0)/2 + 1 = <strong>14×14</strong>.</p>"
  },
  {
   "q": "Why do CNNs use far fewer parameters than dense networks on images? Support your answer with a calculation.",
   "m": 5,
   "a": "<p>CNNs use <strong>local connectivity</strong> (each neuron looks at a small patch) and <strong>weight sharing</strong> (the same small filter is reused at every location). A dense layer connects every pixel to every neuron.</p><p>For a 32×32×3 image (3,072 inputs): a dense layer with 100 neurons needs 3,072 × 100 + 100 = <strong>307,300</strong> parameters. A conv layer with 32 filters of 3×3×3 needs (3×3×3 + 1) × 32 = <strong>896</strong> parameters. CNNs also capture spatial dependencies that flattening the image into an MLP would destroy.</p>"
  },
  {
   "q": "Compare max pooling and average pooling. Apply both (2×2, stride 2) to [[12,20,30,0],[8,12,2,0],[34,70,37,4],[112,100,25,12]].",
   "m": 6,
   "a": "<p><strong>Max pooling</strong> outputs the maximum of each window. It retains the dominant activations and suppresses noise. <strong>Average pooling</strong> outputs the mean of each window, capturing the average response. Both reduce spatial size, have no weights, and give some tolerance to small shifts. Neither is universally better.</p><p>Windows: {12,20,8,12}, {30,0,2,0}, {34,70,112,100}, {37,4,25,12}.</p><p>Max: [[20, 30], [112, 37]]. Average: [[13, 8], [79, 19.5]].</p>"
  },
  {
   "q": "Describe the layers of a CNN for classifying CIFAR-10 images, tracking how the tensor shape changes.",
   "m": 6,
   "a": "<p>Input 32×32×3 → <strong>Conv</strong> (e.g. 32 filters 3×3, SAME) → 32×32×32 feature maps → <strong>ReLU</strong> (shape unchanged) → <strong>Max pool</strong> 2×2 stride 2 → 16×16×32 → another conv + ReLU + pool (e.g. 64 filters) → 8×8×64 → <strong>Flatten</strong> → 4,096-vector (values unchanged, only rearranged) → <strong>Dense</strong> layer(s) (e.g. 128 ReLU) combine the features → <strong>Output</strong> dense layer with <strong>10</strong> units and <strong>softmax</strong>, giving class probabilities that sum to 1. Train with cross-entropy loss. Normalise inputs, use augmentation and dropout, and evaluate on the test set with a confusion matrix.</p>"
  },
  {
   "q": "Briefly describe the contributions of AlexNet, VGGNet and ResNet.",
   "m": 6,
   "a": "<p><strong>AlexNet (2012)</strong>: popularised CNNs in computer vision by winning ILSVRC 2012 with 16% top-5 error vs 26% for the runner-up. Deeper and bigger than LeNet, with stacked conv layers, ReLU and GPU training.</p><p><strong>VGGNet (2014)</strong>: showed that network <strong>depth</strong> is critical, with 16 CONV/FC layers in a homogeneous design using only 3×3 convolutions and 2×2 pooling.</p><p><strong>ResNet (2015)</strong>: introduced <strong>residual skip connections</strong> (output F(x) + x) and heavy batch normalisation, making very deep networks trainable. It won ILSVRC 2015.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2023 Q5(a), May 2022 Q5(a), Sept 2024 Q5(a), Sept 2022 Q3(b)",
   "q": "Distinguish (compare and contrast) machine learning and deep learning in terms of architecture, giving one example each.",
   "m": 4,
   "a": "<p><strong>Traditional ML</strong>: a shallow architecture, with a separate, manual <strong>feature-extraction</strong> stage (domain experts engineer features such as edges, histograms or TF-IDF) followed by a learner with one or a few layers of computation (SVM, decision tree, random forest, logistic regression). Works well on small-to-medium structured data; more interpretable; trains on a CPU. Example: classifying churn with a random forest on engineered tabular features.</p><p><strong>Deep learning</strong>: a deep architecture of many stacked layers of neurons (convolutional, recurrent, dense) that learn <strong>hierarchical features automatically</strong> from raw input, end-to-end (low-level edges → shapes → objects). Needs large labelled datasets and GPUs; less interpretable; excels on images, audio and text. Example: a CNN classifying horses, zebras and dogs directly from pixels.</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2023 Q5(b), May 2022 Q5(b), May 2024 Q5(b)",
   "q": "Discuss the functions of the following CNN layers: (i) convolution, (ii) pooling (max and average), (iii) flatten, (iv) fully connected.",
   "m": 12,
   "a": "<p><strong>(i) Convolution</strong>: learnable filters (kernels, e.g. 3 × 3) slide across the input with a given stride and padding, computing dot products to produce <strong>feature maps</strong> that respond to local patterns (edges, textures, later shapes). Weight sharing and local connectivity greatly reduce parameters and give translation-equivariant detection. Usually followed by ReLU for non-linearity.</p><p><strong>(ii) Pooling</strong>: downsamples each feature map, e.g. 2 × 2 with stride 2 halves the width and height. <strong>Max pooling</strong> keeps the strongest activation (is the feature present?); <strong>average pooling</strong> keeps the mean activation (smoother). It reduces computation and overfitting and adds tolerance to small shifts. No learnable parameters.</p><p><strong>(iii) Flatten</strong>: reshapes the final 3-D stack of feature maps (e.g. 7 × 7 × 64) into a 1-D vector (3,136 values) so it can be fed to dense layers.</p><p><strong>(iv) Fully connected</strong>: every neuron connects to all the flattened features, combining them to learn high-level, global combinations for the decision. The final FC layer has one neuron per class with <strong>softmax</strong> to output class probabilities (e.g. Horse 0.7, Zebra 0.2, Dog 0.1).</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q5(b)",
   "q": "Discuss the application of (i) LSTM and (ii) CNN in an online food-delivery platform that gives customers and riders the best experience through data-driven decisions.",
   "m": 10,
   "a": "<p><strong>(i) LSTM</strong>, for sequential and time-series data: <em>demand forecasting</em>, where sequences of past orders per area and hour plus weather, holidays and promotions predict the next hours' demand, so riders can be pre-positioned and surge pricing set; <em>delivery-time estimation</em>, from the sequence of GPS points and traffic along a route; <em>review sentiment</em>, where text sequences are classified to flag poor restaurants. The gated memory captures daily and weekly patterns (lunch and dinner peaks, Friday nights). Inputs are windowed into (samples, time steps, features); evaluate with RMSE/MAE.</p><p><strong>(ii) CNN</strong>, for image data: <em>food-photo verification</em>, classifying customer complaint photos (wrong item, spilled food) to automate refunds; <em>menu digitisation</em>, recognising dishes and reading menu images; <em>rider compliance</em>, checking helmet and uniform in selfies and verifying identity; <em>restaurant hygiene checks</em> from kitchen images. Convolution and pooling learn visual features automatically; transfer learning (ResNet) with data augmentation reduces the data needed; evaluate with accuracy, precision and recall.</p>"
  },
  {
   "kind": "final",
   "src": "April 2026 Q5(b)(c)",
   "q": "(b) Describe how an LSTM can analyse student activity sequences (time on modules, assignment submissions) to identify learning fatigue. (c) Discuss how a CNN can process visual learning-analytics dashboards or engagement heat maps to detect abnormal participation.",
   "m": 10,
   "a": "<p><strong>(b) LSTM</strong>: for each student, build a time-ordered sequence (e.g. 12 weeks) of features: weekly time on modules, quiz scores, participation level, submission delay. Window into tensors (students, weeks, features), scaled. The LSTM's forget, input and output gates keep track of trends across weeks: declining time on task, rising lateness, falling scores. The final hidden state feeds a dense sigmoid layer that outputs P(fatigue/at-risk), trained on historically labelled students (many-to-one). Evaluate with recall (to catch at-risk students) and F1 on a chronological hold-out. Alerts let instructors intervene early.</p><p><strong>(c) CNN</strong>: treat each engagement heat map (students × days, or time-of-day × weekday activity grids) or dashboard snapshot as an image. Convolution layers learn local patterns (clusters of inactivity, sudden drop-offs, unusual late-night bursts); pooling summarises them; dense and softmax layers classify the map as normal or abnormal (or by type of anomaly). Alternatively, use a convolutional autoencoder trained on normal maps and flag maps with high reconstruction error as anomalies. Use augmentation and transfer learning given limited labels, and validate with precision/recall.</p>"
  },
  {
   "kind": "final",
   "src": "Aug 2023 Q5(c)",
   "q": "FIGURE Q5 shows deep-learning accuracy and loss over 200 epochs for training and validation (very small random split: training 49, validation 10, test 10). Explain the model's performance.",
   "m": 5,
   "a": "<p>Typical reading of such curves: <strong>training accuracy</strong> rises towards about 100% and <strong>training loss</strong> keeps falling over the 200 epochs, while <strong>validation accuracy</strong> plateaus lower (and fluctuates) and <strong>validation loss</strong> stops decreasing and then rises after some epoch. The widening gap means <strong>overfitting</strong>: with only 49 training samples the network memorises them. The validation curves are jagged because 10 validation samples make each point very noisy (one sample = 10%).</p><p>Improvements: <strong>early stopping</strong> at the epoch with the lowest validation loss; regularisation (dropout, L2); data augmentation or more data; a smaller network; and k-fold cross-validation instead of a single tiny split, so the performance estimate is reliable. (If the paper's curves show both losses falling together and plateauing close, describe good convergence instead; if both stay high, underfitting.)</p>"
  },
  {
   "kind": "final",
   "src": "Sept 2024 Q5(b)",
   "q": "Design a CNN model to increase training accuracy while preventing overfitting or underfitting and reducing classification error. Give examples in terms of dataset, architecture and other performance-tuning techniques.",
   "m": 9,
   "a": "<p><strong>Dataset</strong>: e.g. 28 × 28 grayscale digits (MNIST, 70,000 images) or a custom set; normalise pixels to [0, 1]; stratified split 70/15/15; <strong>augment</strong> the training data (rotation ±10°, shifts, zoom) to reduce overfitting; balance the classes.</p><p><strong>Architecture</strong>: Conv(32, 3×3, padding = 1) + ReLU → MaxPool 2×2 → Conv(64, 3×3) + ReLU → MaxPool 2×2 (feature maps 28 → 14 → 7; 7 × 7 × 64) → Flatten (3,136) → Dense(128) + ReLU → <strong>Dropout(0.5)</strong> → Dense(10) + softmax. Add <strong>batch normalisation</strong> after the conv layers. If it <em>underfits</em> (both accuracies low), add filters or layers or train longer; if it <em>overfits</em>, add dropout or L2, or reduce size.</p><p><strong>Tuning</strong>: Adam optimiser with a tuned learning rate (grid or random search over {1e-2, 1e-3, 1e-4}, batch size {32, 64}, filters); <strong>early stopping</strong> on validation loss; a learning-rate schedule; <strong>transfer learning</strong> from a pretrained network for small datasets; monitor the train vs validation curves; final evaluation on the test set with accuracy, a confusion matrix and F1.</p>"
  },
  {
   "kind": "final",
   "src": "April 2025 Q5",
   "q": "Automated Enforcement System (AES) for car number-plate detection: (a) how data augmentation can be applied; (b) illustrate all the processes in developing the system with reference to DL functionality; (c) how grid search tunes hyperparameters; (d) TWO metrics to validate performance.",
   "m": 20,
   "a": "<p><strong>(a) Data augmentation</strong> (on training images only): random rotation and perspective skew (cameras at angles), scaling/cropping (distance), brightness/contrast/gamma changes (day, night, glare), motion and Gaussian blur (speeding cars), noise and rain/fog overlays, and partial occlusion. This expands a limited dataset, covers real conditions and reduces overfitting.</p><p><strong>(b) Processes</strong> (draw as a flow): (1) <strong>Image acquisition</strong>: a camera triggered by a speed sensor captures frames. (2) <strong>Preprocessing</strong>: resize, normalise, denoise, augment for training. (3) <strong>Plate detection</strong>: a CNN object detector (e.g. YOLO or SSD: conv + pooling feature extraction, bounding-box regression and class heads) localises the plate. (4) <strong>Plate cropping and rectification</strong>. (5) <strong>Character recognition</strong>: a CNN (per-character classifier after segmentation) or CNN + LSTM with CTC loss reads the whole plate string. (6) <strong>Post-processing</strong>: validate against the Malaysian plate format, then look up the vehicle database and issue the summons. (7) <strong>Training loop</strong>: labelled images → forward pass → loss (localisation + classification) → backpropagation → validation → test. (8) <strong>Deployment and monitoring</strong>: edge device or server; retrain on new failure cases.</p><p><strong>(c) Grid search</strong>: define candidate values, e.g. learning rate {1e-2, 1e-3, 1e-4} × batch size {16, 32} × dropout {0.3, 0.5} × number of filters {32, 64}; train each combination and score it on the validation set (or with k-fold CV); pick the combination with the best validation mAP or accuracy; retrain and test once. It is exhaustive but expensive (24 combinations here), so random search is an efficient alternative.</p><p><strong>(d)</strong> (1) <strong>Precision and recall</strong> (F1) of plate detection and recognition: precision = correct plates among those reported (a false plate wrongly fines a driver); recall = plates read among all speeding cars. (2) <strong>Mean Average Precision (mAP)</strong> with IoU ≥ 0.5 for detection quality, or <strong>character / plate-level accuracy</strong> of the OCR output.</p>"
  },
  {
   "kind": "final",
   "src": "May 2024 Q5(a)",
   "q": "Elaborate how data augmentation can be applied as a feature-engineering option in image-classification problems.",
   "m": 2,
   "a": "<p>Data augmentation creates new, label-preserving training images by transforming existing ones: rotations, horizontal/vertical flips, random crops and zooms, shifts, brightness/contrast/colour jitter, noise and blur. The model sees more varied examples (positions, lighting, orientations) without new data collection, so it learns invariant features, generalises better and overfits less. It is applied on the fly to the <strong>training set only</strong>, never to the test set.</p>"
  }
 ]
});
