/* Chapter 8 lesson: CNN architectures, MNIST & CIFAR-10 */
ML.page("c8-architectures", {
 "story": {
  "t": "From LeNet to today",
  "html": "<p>LeNet read handwritten cheques in the 1990s. AlexNet won ImageNet in 2012 with ReLU and GPUs, and then the field accelerated: VGG went deeper, GoogLeNet used Inception modules, and ResNet's skip connections trained 150+ layers. The building blocks never changed (convolution, activation, pooling, dense, softmax). What changed is how they are stacked, plus tricks such as dropout, batch normalisation and data augmentation that stop huge networks from overfitting.</p>"
 },
 "tabs": [
  {
   "t": "Milestone architectures",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Year</th><th>Network</th><th>Contribution</th></tr>\n<tr><td>1990s</td><td><strong>LeNet</strong> (Yann LeCun)</td><td>First successful CNNs: read zip codes and digits with convolution + subsampling</td></tr>\n<tr><td>2012</td><td><strong>AlexNet</strong> (Krizhevsky, Sutskever, Hinton)</td><td>Popularised CNNs in vision. Won ILSVRC 2012 with 16% top-5 error vs 26% for the runner-up. Deeper and bigger, with stacked conv layers, ReLU and GPU training</td></tr>\n<tr><td>2013</td><td><strong>ZFNet</strong> (Zeiler &amp; Fergus)</td><td>ILSVRC 2013 winner. Tuned AlexNet: bigger middle conv layers, smaller first-layer stride and filter size. Helped visualise learned features</td></tr>\n<tr><td>2014</td><td><strong>GoogLeNet</strong> (Szegedy et al.)</td><td>ILSVRC 2014 winner. The <strong>Inception module</strong> processes several receptive-field sizes in parallel. 4M parameters vs AlexNet's 60M. Average pooling instead of FC layers at the top</td></tr>\n<tr><td>2014</td><td><strong>VGGNet</strong> (Simonyan &amp; Zisserman)</td><td>Runner-up 2014. Showed that <strong>depth is critical</strong>: 16 CONV/FC layers, only 3×3 convolutions and 2×2 pooling throughout</td></tr>\n<tr><td>2015</td><td><strong>ResNet</strong> (Kaiming He et al.)</td><td>ILSVRC 2015 winner. <strong>Residual skip connections</strong> output F(x) + x, plus heavy batch normalisation. Made very deep networks trainable</td></tr>\n</table></div>\n<p class=\"small muted\">Study these as milestones, not as claims of current state-of-the-art performance.</p>"
  },
  {
   "t": "MNIST: handwritten digits",
   "html": "<p>28×28 grayscale, 60,000 train / 10,000 test, 10 classes.</p>\n<pre><code>from tensorflow.keras import Sequential\nfrom tensorflow.keras.layers import Input, Conv2D, MaxPooling2D, Flatten, Dense\n\nmodel = Sequential([\n    Input(shape=(28, 28, 1)),\n    Conv2D(16, 3, activation=\"relu\"),    # -> 26x26x16\n    MaxPooling2D(2),                     # -> 13x13x16\n    Conv2D(32, 3, activation=\"relu\"),    # -> 11x11x32\n    Flatten(),                           # -> 3872\n    Dense(64, activation=\"relu\"),\n    Dense(10, activation=\"softmax\")      # 10 digit probabilities\n])\nmodel.compile(optimizer=\"adam\", loss=\"sparse_categorical_crossentropy\", metrics=[\"accuracy\"])</code></pre>\n<ol class=\"steps\"><li><strong>Normalise</strong>: map pixel values to [0, 1] (divide by 255).</li><li><strong>Train</strong>: fit only on training images.</li><li><strong>Validate</strong>: monitor loss and accuracy.</li><li><strong>Test</strong>: evaluate <strong>once</strong> on the test set.</li></ol>\n<p>Accuracy = correct predictions / all predictions. Also inspect a <strong>confusion matrix</strong> and the misclassified digits, not just one score.</p>"
  },
  {
   "t": "CIFAR-10: ten object classes",
   "html": "<p>Airplane, automobile, bird, cat, deer, dog, frog, horse, ship, truck. 32×32×3, 50,000 train / 10,000 test. Collected by Krizhevsky, Nair and Hinton. It is harder than MNIST because of low resolution, varied backgrounds and similar-looking classes (cat vs dog).</p>\n<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Preprocess</span><p>Normalise RGB and keep a validation subset</p></div>\n<div class=\"card\"><span class=\"tag\">Augment</span><p>Flips, translations, mild colour changes</p></div>\n<div class=\"card\"><span class=\"tag\">Regularise</span><p>Dropout, early stopping, weight regularisation</p></div>\n<div class=\"card\"><span class=\"tag\">Evaluate</span><p>Track loss/accuracy and inspect per-class errors</p></div>\n</div>"
  },
  {
   "t": "Summary: RNN, LSTM and CNN side by side",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th></th><th>RNN</th><th>LSTM</th><th>CNN</th></tr>\n<tr><td>Main data</td><td>Ordered sequences</td><td>Ordered sequences</td><td>Spatial image data</td></tr>\n<tr><td>Core mechanism</td><td>Recurrent hidden state</td><td>Gated cell state</td><td>Shared convolution filters</td></tr>\n<tr><td>Key strength</td><td>Temporal context</td><td>Longer dependencies</td><td>Local spatial representations</td></tr>\n<tr><td>Example</td><td>Sequence prediction</td><td>Temperature forecasting</td><td>Image classification</td></tr>\n</table></div>\n<div class=\"callout key\"><span class=\"ttl\">Three big ideas</span><strong>RNN</strong>: sequence context through a hidden state. <strong>LSTM</strong>: gated memory (forget, input, output). <strong>CNN</strong>: local trainable filters extract spatial features. Model quality depends on data, architecture, training and evaluation, not just depth.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "cm3",
   "cap": "Evaluating a CNN classifier: a 3-class confusion matrix like the past-final AES and animal questions."
  }
 ],
 "scenarios": [
  {
   "q": "Training accuracy rises to 99%, validation plateaus at 75%, and validation loss rises after epoch 60.",
   "ask": "Interpret the curves.",
   "a": "<strong>Overfitting</strong> after about epoch 60: the gap between training and validation grows. Use early stopping at the lowest validation loss, dropout, augmentation and more data."
  },
  {
   "q": "Both training and validation accuracy stay at 60%.",
   "ask": "Interpret.",
   "a": "<strong>Underfitting</strong>: the model is too small or the learning rate badly set. Add capacity (more filters or layers), train longer, tune the learning rate."
  },
  {
   "q": "Number-plate detection (AES).",
   "ask": "Name TWO validation metrics.",
   "a": "<strong>Precision/recall</strong> (or F1) for plate detection and character recognition, and <strong>IoU / mAP</strong> for bounding-box localisation. Also the character-level accuracy of the recognised plate string."
  }
 ],
 "exam": [
  "Designing a CNN to avoid over/underfitting (9 marks): dataset (size, augmentation, train/val/test split), architecture (conv–ReLU–pool blocks, increasing filters, dropout, batch normalisation, softmax), techniques (early stopping, L2, learning-rate schedule, grid search over hyperparameters, transfer learning).",
  "Reading training curves (Aug 2023 Q5c): compare the train and validation accuracy and loss, find where they diverge, and name the fix.",
  "The full AES pipeline: image capture → preprocessing/augmentation → plate detection (CNN/YOLO) → character segmentation → OCR (CNN/LSTM) → database lookup → evaluation."
 ],
 "checks": [
  {
   "q": "A CNN classifies 63 images: 14 + 15 + 20 correct on the diagonal. Accuracy?",
   "a": "49/63 = <strong>77.8%</strong>."
  }
 ]
});
