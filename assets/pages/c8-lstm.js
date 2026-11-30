/* Chapter 8 lesson: Long Short-Term Memory (LSTM) */
ML.page("c8-lstm", {
 "story": {
  "t": "A memory with gates",
  "html": "<p>An LSTM adds a separate <strong>cell state</strong>, a conveyor belt of memory that runs through the sequence, plus three gates that decide what to forget, what to write, and what to output at each step. That lets it remember that a student's quiz scores started dropping three weeks ago, or that delivery demand always spikes on Friday nights, across long sequences where a plain RNN would forget.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">LSTM is an improved RNN designed for <strong>long-range dependencies</strong>. It has an explicit <strong>memory cell state c</strong> surrounded by <strong>gates</strong> that control when information enters memory, when it is forgotten, and when it is output.</p>\n\n<div class=\"vs\">\n<div><h5>Basic RNN</h5><p>A single hidden state summarises the past, which makes long-range learning hard.</p></div>\n<div><h5>LSTM</h5><p><strong>Cell state c</strong> (long-term memory) + <strong>hidden state h</strong> (working output). Learned gates decide what to retain, add and expose.</p></div>\n</div>\n<div class=\"callout key\"><span class=\"ttl\">Key point</span>The cell-state update is <strong>additive</strong>, which lets information and gradients flow across many steps. LSTMs <strong>mitigate, rather than eliminate</strong>, the vanishing-gradient problem.</div>"
  },
  {
   "t": "The gates",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Gate</th><th>Equation</th><th>Role</th></tr>\n<tr><td><strong>Forget</strong> f<sub>t</sub></td><td>$f_t=\\sigma(W_f x_t+U_f h_{t-1}+b_f)$</td><td>How much of the <strong>previous cell state</strong> to keep (0 = forget, 1 = keep)</td></tr>\n<tr><td><strong>Input</strong> i<sub>t</sub></td><td>$i_t=\\sigma(W_i x_t+U_i h_{t-1}+b_i)$</td><td>How much candidate content to write</td></tr>\n<tr><td>Candidate c̃<sub>t</sub></td><td>$\\tilde c_t=\\tanh(W_c x_t+U_c h_{t-1}+b_c)$</td><td>Possible new content, in (−1, 1)</td></tr>\n<tr><td><strong>Output</strong> o<sub>t</sub></td><td>$o_t=\\sigma(W_o x_t+U_o h_{t-1}+b_o)$</td><td>Which parts of the cell to <strong>expose</strong> as h</td></tr>\n</table></div>\n$$c_t=f_t\\odot c_{t-1}+i_t\\odot\\tilde c_t\\qquad\\qquad h_t=o_t\\odot\\tanh(c_t)$$\n<p>⊙ = element-wise multiplication. Gates use <strong>sigmoid</strong> (0–1 valves). The candidate and output squashing use <strong>tanh</strong>.</p>\n<div class=\"callout trap\"><span class=\"ttl\">Exam trap</span>The output gate does <strong>not</strong> modify the long-term cell state c. It only filters which parts of c become visible as the hidden state h (working memory).</div>\n\n<div class=\"callout ex\"><span class=\"ttl\">Worked LSTM calculation (one scalar cell)</span>\nc<sub>t−1</sub> = 0.8, f = 0.9, i = 0.6, c̃ = 0.5, o = 0.7.\n<ol><li><strong>Retain</strong>: f × c<sub>t−1</sub> = 0.9 × 0.8 = 0.72</li><li><strong>Add</strong>: i × c̃ = 0.6 × 0.5 = 0.30</li><li><strong>Cell</strong>: c<sub>t</sub> = 0.72 + 0.30 = <strong>1.02</strong></li><li><strong>Hidden</strong>: h<sub>t</sub> = 0.7 × tanh(1.02) ≈ 0.7 × 0.770 ≈ <strong>0.539</strong></li></ol></div>"
  },
  {
   "t": "RNN vs LSTM",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th></th><th>Basic RNN</th><th>LSTM</th></tr>\n<tr><td>Mechanism</td><td>Recurrent hidden state</td><td>Gated cell state + hidden state</td></tr>\n<tr><td>Memory handling</td><td>Implicit in hidden state</td><td>Explicit forget/input/output gates</td></tr>\n<tr><td>Long-range patterns</td><td>Often harder to train</td><td>Designed to mitigate this</td></tr>\n<tr><td>Complexity</td><td>Fewer operations per step</td><td>More parameters and gate operations</td></tr>\n<tr><td>Typical use</td><td>Short/moderate sequences</td><td>Longer dependencies, forecasting</td></tr>\n</table></div>\n<p class=\"small muted\">An LSTM can learn longer-range dependencies more effectively, but it is not guaranteed to outperform an RNN.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "lstm"
  }
 ],
 "scenarios": [
  {
   "q": "Food-delivery platform: predict order demand per area for the next hour.",
   "ask": "How does an LSTM help?",
   "a": "It takes sequences of past orders, weather, time features and events; the gates retain weekly and daily patterns, and it outputs demand forecasts to pre-position riders and set delivery-time estimates."
  },
  {
   "q": "Smart learning platform: time on modules and submission timings per week.",
   "ask": "How does an LSTM spot fatigue?",
   "a": "It reads each student's weekly sequence (time spent, quiz scores, submission delays); the cell state tracks trends such as declining engagement over several weeks, and the final hidden state feeds a sigmoid that outputs P(fatigue). It is trained on labelled past cases."
  },
  {
   "q": "The forget gate outputs 0 for an element.",
   "ask": "Effect?",
   "a": "That element of the cell state is <strong>erased</strong>; an output of 1 keeps it fully."
  }
 ],
 "exam": [
  "Gates: forget (what to drop from the cell), input (what new info to store), output (what to expose as the hidden state); all use sigmoid.",
  "In application questions (5 marks), cover: the input sequence features → windowing → LSTM layers → output → what decision it supports → evaluation (RMSE, accuracy).",
  "LSTM vs RNN: LSTM handles long-term dependencies and mitigates vanishing gradients."
 ],
 "checks": [
  {
   "q": "Forget gate f = 0.8, old cell c = 5, input gate i = 0.5, candidate c̃ = 2. New cell state?",
   "a": "c_new = f·c + i·c̃ = 0.8(5) + 0.5(2) = 4 + 1 = <strong>5.0</strong>."
  }
 ]
});
