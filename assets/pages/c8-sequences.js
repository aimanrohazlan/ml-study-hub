/* Chapter 8 lesson: Preparing sequences: windows & tensors */
ML.page("c8-sequences", {
 "story": {
  "t": "Turning a time series into training rows",
  "html": "<p>An LSTM cannot eat one long column of daily sales. You slide a window: days 1–7 predict day 8, days 2–8 predict day 9, and so on. Each window is one training sample. Stack them into a 3-D tensor of (samples, time steps, features) and the LSTM is ready. Get this shape wrong and the code fails; get the split wrong (shuffling time) and the evaluation lies.</p>"
 },
 "tabs": [
  {
   "t": "Four LSTM regression implementation variants",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">1 · Basic regression</span><p>Predict continuous targets from a prepared sequence.</p></div>\n<div class=\"card\"><span class=\"tag\">2 · Sliding windows</span><p>Convert one series into many input → next-value pairs.</p></div>\n<div class=\"card\"><span class=\"tag\">3 · Multiple time steps</span><p>Specify (samples, time steps, features) for the input tensor.</p></div>\n<div class=\"card\"><span class=\"tag\">4 · Stateful LSTM</span><p>Carry the recurrent state between aligned batches, and reset it explicitly when needed.</p></div>\n</div>\n<p class=\"small muted\">Sliding windows and time-step dimensions are related data-preparation choices, not different networks.</p>"
  },
  {
   "t": "Sliding-window method",
   "html": "<p>With <strong>window size = 3</strong>, the three prior observations predict the next value. Series: 10, 12, 15, 18, 20, 23.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Input window</th><th>Target</th></tr>\n<tr><td>10, 12, 15</td><td>18</td></tr><tr><td>12, 15, 18</td><td>20</td></tr><tr><td>15, 18, 20</td><td>23</td></tr></table></div>"
  },
  {
   "t": "LSTM input tensor: (samples, time steps, features)",
   "html": "<p><code>X.shape = (100, 5, 3)</code> means <strong>100</strong> independent training sequences, each <strong>5</strong> time steps long, with <strong>3</strong> numeric features measured at every step.</p>\n<pre><code>model = Sequential([\n    Input(shape=(5, 3)),       # (time steps, features); samples is the batch axis\n    LSTM(32),\n    Dense(1)                   # regression output\n])\nmodel.compile(optimizer=\"adam\", loss=\"mse\")</code></pre>"
  },
  {
   "t": "Evaluating a forecasting model",
   "html": "<div class=\"two\">\n<div class=\"card\"><h5>MAE</h5>$$\\frac1n\\sum|y_i-\\hat y_i|$$<p class=\"small\">Average absolute error, in the target's units.</p></div>\n<div class=\"card\"><h5>RMSE</h5>$$\\sqrt{\\frac1n\\sum(y_i-\\hat y_i)^2}$$<p class=\"small\">Penalises large errors more.</p></div>\n</div>\n<div class=\"callout trap\"><span class=\"ttl\">Forecasting discipline</span><strong>Split chronologically</strong> (train on the past, test on the future, no shuffling). Fit scalers on training data only. Avoid any <strong>future information leakage</strong>.</div>"
  }
 ],
 "widgets": [
  {
   "vis": "window"
  }
 ],
 "scenarios": [
  {
   "q": "365 days of sales, window = 7, predict the next day.",
   "ask": "How many samples?",
   "a": "365 − 7 = <strong>358</strong> samples."
  },
  {
   "q": "Three features per day, window 14.",
   "ask": "Input tensor shape for 500 samples?",
   "a": "<strong>(500, 14, 3)</strong> = (samples, time steps, features)."
  },
  {
   "q": "The team shuffles the windows before the train/test split.",
   "ask": "Problem?",
   "a": "Future windows leak into training. Split <strong>chronologically</strong> (train on earlier dates, test on later)."
  }
 ],
 "exam": [
  "Sliding window: inputs are the last n steps, the target is the next value.",
  "Tensor shape (samples, time steps, features). Explain each dimension.",
  "Evaluate forecasts with RMSE/MAE on a chronological hold-out."
 ],
 "checks": [
  {
   "q": "Series of length 100, window 10, forecast horizon 1. Number of samples? With 2 features, tensor shape?",
   "a": "100 − 10 = <strong>90</strong> samples; shape <strong>(90, 10, 2)</strong>."
  },
  {
   "q": "a series has 50 values and window size 4. How many training pairs?",
   "a": "<p>50 − 4 = <strong>46</strong> pairs (each needs 4 inputs plus 1 target).</p>"
  }
 ]
});
