/* Chapter 3 lesson: Image features */
ML.page("c3-image", {
 "story": {
  "t": "A picture is a 3-D array of numbers",
  "html": "<p>A traffic camera (AES) photographs a car. To the computer, that is a height × width × 3 array of red, green and blue intensities. Converting to grayscale cuts the data by a factor of 3; edge detectors and visual bags of words extract hand-made features; CNNs learn their own features automatically. Data augmentation (flips, rotations, brightness changes) creates new training images, so the model sees more conditions.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Core principle: <strong>any image can be represented as a matrix of numeric pixel values.</strong></p>"
  },
  {
   "t": "RGB images as 3-D arrays",
   "html": "<p>A colour image has three <strong>channels</strong> (Red, Green, Blue) and is stored as an array of shape <strong>(m, n, c)</strong>: m rows, n columns, and c channels. Use numpy indexing to extract each channel's 2-D matrix, which you can flatten into a 1-D feature vector.</p>"
  },
  {
   "t": "Grayscale conversion",
   "html": "<p>Working with three channels is cumbersome. Grayscale keeps the intensity in a single 2-D matrix, a form of dimensionality reduction for images:</p>\n$$Y = 0.2125\\,R + 0.7154\\,G + 0.0721\\,B$$\n<p>Y ranges from 0 (black, no intensity) to 1 (white, full intensity).</p>"
  },
  {
   "t": "Feature extraction approaches",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Raw pixels</span><p>Flatten the pixel matrix into a vector.</p></div>\n<div class=\"card\"><span class=\"tag\">Intensity histogram</span><p>Bin intensity values and use bin counts as features. The white Labrador image concentrates around 0.6–0.8 (high intensity).</p></div>\n<div class=\"card\"><span class=\"tag\">Aggregate statistics</span><p>Per-channel range (max − min), mean, median, variance, skewness, kurtosis.</p></div>\n<div class=\"card\"><span class=\"tag\">Edge detection</span><p><strong>Canny</strong> edge detector (John Canny) finds sharp intensity/brightness changes, i.e. areas of interest.</p></div>\n<div class=\"card\"><span class=\"tag\">HOG</span><p><strong>Histogram of Oriented Gradients</strong>, used extensively in <strong>object detection</strong>.</p></div>\n<div class=\"card\"><span class=\"tag\">SURF</span><p><strong>Speeded Up Robust Features</strong> (Herbert Bay, patented). Localised descriptors around interest points. Dense SURF gave 140 descriptors × 64 values.</p></div>\n</div>"
  },
  {
   "t": "Visual Bag of Words (VBOW)",
   "html": "<p>Text techniques applied to images: (1) extract SURF descriptors from many images, (2) <strong>cluster</strong> them, so that each cluster becomes a \"visual word\", (3) count how many of an image's descriptors fall in each cluster. An octopus image with visual words {eyes, tentacles, suckers} becomes the vector <strong>[1, 3, 5]</strong>. A new cat image's VBOW vector was closest to the cat image's vector.</p>"
  },
  {
   "t": "CNNs: automated feature extraction",
   "html": "<p>The deep learning paradigm shift: <strong>convolutional neural networks</strong> learn image features automatically instead of us hand-crafting them (see Chapter 8).</p>\n\n<div class=\"callout key\"><span class=\"ttl\">Final takeaways</span>Models need clean maths, not raw reality. <strong>Features beat algorithms.</strong> <strong>Domain knowledge is king</strong>: maths can't invent custom developer age bins, you have to.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "grayscale",
   "cap": "One pixel at a time: this is what grayscale conversion does to every pixel."
  }
 ],
 "scenarios": [
  {
   "q": "A 224 × 224 RGB image.",
   "ask": "How many raw values? After grayscale?",
   "a": "224 × 224 × 3 = <strong>150,528</strong>; grayscale 224 × 224 = <strong>50,176</strong>."
  },
  {
   "q": "Number-plate images taken at night and in rain are rare in the training set.",
   "ask": "Which technique helps?",
   "a": "<strong>Data augmentation</strong>: brightness/contrast changes, blur, noise, small rotations and crops on the <em>training</em> images."
  },
  {
   "q": "You have 500 labelled images and no GPU.",
   "ask": "Hand-crafted features or a CNN?",
   "a": "Hand-crafted features (edges, HOG, visual bag of words) with a simple classifier, or a <strong>pretrained CNN</strong> used as a feature extractor (transfer learning)."
  }
 ],
 "exam": [
  "RGB image = (H, W, 3) array; grayscale = (H, W); Y = 0.2125R + 0.7154G + 0.0721B.",
  "Data augmentation as feature engineering: rotate, flip, crop, zoom, shift, brightness/contrast. It reduces overfitting and is applied to training data only.",
  "Hand-crafted features (edges, VBOW) vs automated CNN features."
 ],
 "checks": [
  {
   "q": "A pixel has R = 0.5, G = 0.5, B = 0.5. Grayscale Y?",
   "a": "0.2125(0.5) + 0.7154(0.5) + 0.0721(0.5) = 0.5 × 1.0 = <strong>0.5</strong>. The weights sum to 1, so a neutral grey stays the same intensity."
  },
  {
   "q": "pixel R=1.0, G=1.0, B=1.0. Grayscale Y?",
   "a": "<p>0.2125 + 0.7154 + 0.0721 = <strong>1.0</strong> (white).</p>"
  }
 ]
});
