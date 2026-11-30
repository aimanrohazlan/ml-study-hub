/* Chapter 9 lesson: Confusion matrix & classification metrics */
ML.page("c9-classmetrics", {
 "story": {
  "t": "Which mistake hurts more?",
  "html": "<p>A bank's fraud model flags 35 transactions; 30 really are fraud (precision 85.7%). But 40 frauds happened and it caught only 30 (recall 75%). Is that good? For the bank, each missed fraud costs thousands, while each false alarm costs one annoyed customer call. So recall matters more here. The confusion matrix is just counting; the exam marks come from <strong>choosing the metric that matches the cost</strong>.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">A <strong>confusion matrix</strong> compares each predicted label with the actual label and tallies the results. It is not a metric itself, but every classification metric is built from it. It works for binary and multi-class problems.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th></th><th>Predicted positive</th><th>Predicted negative</th></tr>\n<tr><th>Actual positive</th><td><strong>TP</strong>: correctly flagged</td><td><strong>FN</strong>: missed (Type II)</td></tr>\n<tr><th>Actual negative</th><td><strong>FP</strong>: false alarm (Type I)</td><td><strong>TN</strong>: correctly ignored</td></tr></table></div>\n<p><strong>Positive = the class of interest</strong> (fraud, disease, spam), not necessarily the \"good\" outcome.</p>\n<div class=\"callout ex\"><span class=\"ttl\">Worked example: 100 transactions</span><p>TP = 30, FN = 10, FP = 5, TN = 55. These numbers are reused below.</p></div>"
  },
  {
   "t": "Accuracy",
   "html": "$$\\text{Accuracy}=\\frac{TP+TN}{TP+TN+FP+FN}=\\frac{30+55}{100}=0.85$$\n<p>Use when classes are roughly <strong>balanced</strong> and all errors cost about the same.</p>\n<div class=\"callout trap\"><span class=\"ttl\">Why 99% accuracy can be terrible</span><p>1,000 transactions, 10 fraudulent. A model that predicts \"legitimate\" every time scores 990/1000 = <strong>99% accuracy</strong> and <strong>0% fraud recall</strong>. It catches nothing.</p></div>"
  },
  {
   "t": "Precision and recall",
   "html": "$$\\text{Precision}=\\frac{TP}{TP+FP}=\\frac{30}{35}=0.8571\\qquad \\text{Recall}=\\frac{TP}{TP+FN}=\\frac{30}{40}=0.75$$\n<div class=\"vs\">\n<div><h5>Precision: reliability of alarms</h5><p>Of everything flagged positive, how much really is? Prioritise when <strong>false positives are expensive</strong>: blocking a legitimate card payment, marking a real email as spam.</p></div>\n<div><h5>Recall (sensitivity, TPR, hit rate)</h5><p>Of all real positives, how many did we catch? Prioritise when <strong>false negatives are expensive</strong>: missed fraud, missed disease, missed equipment fault.</p></div>\n</div>\n<p>Lowering the decision threshold usually <strong>raises recall</strong> and <strong>lowers precision</strong> (more alarms, more false ones).</p>"
  },
  {
   "t": "F1, specificity and NPV",
   "html": "$$F_1=2\\cdot\\frac{P\\cdot R}{P+R}=\\frac{2TP}{2TP+FP+FN}=\\frac{60}{75}=0.80$$\n<p>F1 is the <strong>harmonic mean</strong>: it is pulled towards the lower of P and R, so it penalises imbalance between them. It does not use TN.</p>\n$$\\text{Specificity}=\\frac{TN}{TN+FP}=\\frac{55}{60}=0.9167\\qquad \\text{NPV}=\\frac{TN}{TN+FN}=\\frac{55}{65}=0.8462$$\n<p>Specificity = recall of the <em>negative</em> class. NPV = how trustworthy a \"negative\" prediction is.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Metric</th><th>Formula</th><th class=\"num\">Fraud example</th></tr>\n<tr><td>Accuracy</td><td>(TP+TN)/N</td><td class=\"num\">85.00%</td></tr>\n<tr><td>Precision</td><td>TP/(TP+FP)</td><td class=\"num\">85.71%</td></tr>\n<tr><td>Recall / TPR</td><td>TP/(TP+FN)</td><td class=\"num\">75.00%</td></tr>\n<tr><td>Specificity</td><td>TN/(TN+FP)</td><td class=\"num\">91.67%</td></tr>\n<tr><td>NPV</td><td>TN/(TN+FN)</td><td class=\"num\">84.62%</td></tr>\n<tr><td>F1</td><td>2TP/(2TP+FP+FN)</td><td class=\"num\">80.00%</td></tr></table></div>\n<p>Choosing the metric is a <strong>business decision</strong>: what does each kind of error cost?</p>"
  },
  {
   "t": "Multi-class matrices (past-final favourite)",
   "html": "<p>Rows = actual, columns = predicted. <strong>Accuracy</strong> = sum of the diagonal / total. <strong>Balanced or not?</strong> Compare the row totals (actual class sizes). Per-class <strong>precision</strong> = diagonal ÷ column total; per-class <strong>recall</strong> = diagonal ÷ row total.</p>\n<div class=\"callout ex\"><span class=\"ttl\">Past final TABLE Q5 (Horse / Zebra / Dog)</span>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Actual \\ Pred</th><th class=\"num\">Horse</th><th class=\"num\">Zebra</th><th class=\"num\">Dog</th><th class=\"num\">Row total</th></tr>\n<tr><td>Horse</td><td class=\"num hl\">14</td><td class=\"num\">5</td><td class=\"num\">2</td><td class=\"num\">21</td></tr>\n<tr><td>Zebra</td><td class=\"num\">1</td><td class=\"num hl\">15</td><td class=\"num\">5</td><td class=\"num\">21</td></tr>\n<tr><td>Dog</td><td class=\"num\">1</td><td class=\"num\">0</td><td class=\"num hl\">20</td><td class=\"num\">21</td></tr></table></div>\n<p>Row totals 21 / 21 / 21 → the test sample is <strong>balanced</strong>. Accuracy = (14 + 15 + 20) / 63 = 49/63 = <strong>77.8%</strong>. Horse precision = 14/16 = 87.5%, recall = 14/21 = 66.7%. Dog precision = 20/27 = 74.1%, recall = 20/21 = 95.2%.</p></div>"
  }
 ],
 "widgets": [
  {
   "vis": "cmatrix",
   "cap": "Default: Lecture 11 fraud example. Try the lecture practice (TP 40, FN 10, FP 20, TN 130): you should get 85%, 66.7%, 80%, 72.7%."
  },
  {
   "vis": "cm3",
   "cap": "Past final TABLE Q5. Asked: balanced or not, accuracy, and three metrics you can derive."
  }
 ],
 "scenarios": [
  {
   "q": "A spam filter: marking a real email from your boss as spam is very bad; letting some spam through is tolerable.",
   "ask": "Optimise precision or recall?",
   "a": "<strong>Precision</strong>: keep false positives (real emails flagged as spam) low."
  },
  {
   "q": "A cancer screening test: missing a real case could be fatal.",
   "ask": "Optimise precision or recall?",
   "a": "<strong>Recall</strong> (sensitivity): minimise false negatives, even at the cost of more false alarms that a follow-up test clears."
  },
  {
   "q": "3-class matrix with row totals 9, 9 and 9 and diagonal 7, 6, 9.",
   "ask": "Balanced? Accuracy?",
   "a": "Equal row totals → <strong>balanced</strong>. Accuracy = (7 + 6 + 9)/27 = 22/27 = <strong>81.5%</strong>."
  }
 ],
 "exam": [
  "Memorise all six formulas and practise on TP 30, FN 10, FP 5, TN 55: 85%, 85.71%, 75%, 80%, 91.67%, 84.62%.",
  "For a multi-class matrix: accuracy = diagonal/total; balanced = compare row (actual) totals; per-class precision = diagonal/column, recall = diagonal/row.",
  "\"THREE metrics from the confusion matrix\": accuracy, precision, recall (also F1, specificity). Show the formula and one worked value for each."
 ],
 "checks": [
  {
   "q": "Lecture practice: TP = 40, FN = 10, FP = 20, TN = 130. Find accuracy, precision, recall and F1.",
   "a": "N = 200. Accuracy = 170/200 = <strong>85.0%</strong>. Precision = 40/60 = <strong>66.7%</strong>. Recall = 40/50 = <strong>80.0%</strong>. F1 = 80/(80 + 20 + 10) = 80/110 = <strong>72.7%</strong>."
  }
 ]
});
