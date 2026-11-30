/* Chapter 9 lesson: ROC curves, AUC & precision–recall */
ML.page("c9-roc", {
 "story": {
  "t": "Turning the dial on a smoke alarm",
  "html": "<p>Make a smoke alarm very sensitive and it catches every fire, but it also goes off when you make toast. Make it insensitive and the toast is fine, but small fires slip by. Each sensitivity setting is one <strong>threshold</strong>; each threshold gives one (FPR, TPR) point. Join all the points and you have the <strong>ROC curve</strong>. The better alarm is the one whose curve hugs the top-left corner: many fires caught, few false alarms.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">The <strong>ROC curve</strong> (Receiver Operating Characteristic, a radar-era idea) shows how well a <strong>scoring classifier</strong> separates signal from noise across <em>every</em> threshold, by plotting TPR against FPR.</p>\n$$TPR=\\frac{TP}{TP+FN}\\ (\\text{recall})\\qquad FPR=\\frac{FP}{FP+TN}=1-\\text{specificity}$$\n<p>A scoring classifier outputs a probability or score per class; a label is obtained by thresholding it.</p>"
  },
  {
   "t": "Building the curve from scores",
   "html": "<ol class=\"steps\"><li>Sort the examples by score, highest first.</li><li>Start at (0, 0).</li><li>Walk down the list, lowering the threshold past one example at a time: a <strong>positive</strong> moves the point <strong>up</strong> by 1/P; a <strong>negative</strong> moves it <strong>right</strong> by 1/N.</li><li>Finish at (1, 1).</li></ol>\n<div class=\"callout ex\"><span class=\"ttl\">Lecture example: 3 positives, 2 negatives</span>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Rank</th><th>Actual</th><th class=\"num\">Score</th><th class=\"num\">(FPR, TPR)</th></tr>\n<tr><td>1</td><td>Positive</td><td class=\"num\">0.95</td><td class=\"num\">(0.00, 0.33)</td></tr>\n<tr><td>2</td><td>Negative</td><td class=\"num\">0.80</td><td class=\"num\">(0.50, 0.33)</td></tr>\n<tr><td>3</td><td>Positive</td><td class=\"num\">0.70</td><td class=\"num\">(0.50, 0.67)</td></tr>\n<tr><td>4</td><td>Negative</td><td class=\"num\">0.30</td><td class=\"num\">(1.00, 0.67)</td></tr>\n<tr><td>5</td><td>Positive</td><td class=\"num\">0.20</td><td class=\"num\">(1.00, 1.00)</td></tr></table></div>\n<p>Each positive adds 1/3 to TPR; each negative adds 1/2 to FPR. Area under these steps: 0.5 × 0.33 + 0.5 × 0.67 = <strong>AUC = 0.50</strong>, no better than chance for this tiny sample.</p></div>"
  },
  {
   "t": "Reading ROC curves",
   "html": "<div class=\"cards\">\n<div class=\"card\"><span class=\"tag\">Perfect</span><p>Shoots straight up to TPR = 1 at FPR = 0, then across. AUC = 1.</p></div>\n<div class=\"card\"><span class=\"tag\">Better</span><p>Bowed towards the <strong>top-left corner</strong>: more true positives for each false positive. Larger AUC.</p></div>\n<div class=\"card\"><span class=\"tag\">Random</span><p>The diagonal TPR = FPR. AUC = 0.5. A curve below it is worse than guessing (labels flipped).</p></div>\n</div>\n<p><strong>AUC</strong> summarises ranking quality in one number: the probability that a random positive gets a higher score than a random negative.</p>"
  },
  {
   "t": "Choosing a threshold (e.g. a medical test)",
   "html": "<p>To <strong>maximise TPR while keeping FPR low</strong>, pick the point on the ROC curve closest to the top-left corner (0, 1), or the point that maximises <strong>Youden's J = TPR − FPR</strong>. For a screening test where missing a patient is very costly, move further right along the curve (accept more FPR to raise TPR further), then confirm positives with a second, more specific test.</p>"
  },
  {
   "t": "Precision–recall curves",
   "html": "<p>Plot precision against recall as the threshold changes. They are more informative than ROC when <strong>positives are rare</strong>, because FPR stays tiny when there are huge numbers of negatives, so ROC can look flattering. For highly imbalanced problems, report PR metrics alongside ROC-AUC and the confusion matrix.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "roc",
   "cap": "Default is the lecture's 5-example table. Try \"0.9,1 / 0.8,1 / 0.7,1 / 0.3,0 / 0.2,0\" to see a perfect AUC of 1."
  }
 ],
 "scenarios": [
  {
   "q": "Three ROC curves: one on the diagonal, one bowed up, one hugging the top-left corner.",
   "ask": "Rank them.",
   "a": "Top-left (best, AUC near 1) > bowed (good, AUC about 0.7–0.9) > diagonal (<strong>random</strong>, AUC = 0.5)."
  },
  {
   "q": "A medical test must find almost every patient with the disease.",
   "ask": "How do you choose the threshold from the ROC curve?",
   "a": "Choose a point with <strong>high TPR</strong> (e.g. ≥ 0.95), taking the lowest FPR among those. Balanced alternative: maximise Youden's J = TPR − FPR. Confirm positives with a second test."
  },
  {
   "q": "Fraud is 0.1% of transactions; the ROC-AUC is 0.97, yet most flagged cases are false alarms.",
   "ask": "How is that possible?",
   "a": "With huge numbers of negatives, even a small FPR means many false positives, so <strong>precision is low</strong>. Use a <strong>precision–recall curve</strong> for rare positives."
  }
 ],
 "exam": [
  "ROC = TPR (y-axis) against FPR (x-axis) across thresholds. Top-left = better; diagonal = random; AUC summarises it.",
  "Be able to build the points from a sorted score table: a positive moves up by 1/P, a negative moves right by 1/N.",
  "For imbalanced data, recommend PR curves plus the confusion matrix alongside ROC-AUC."
 ],
 "checks": [
  {
   "q": "Scores: 0.9 (+), 0.8 (+), 0.6 (−), 0.4 (+), 0.3 (−). At threshold 0.5, give TPR and FPR.",
   "a": "Predicted positive: 0.9, 0.8, 0.6 → TP = 2, FP = 1. P = 3, N = 2. TPR = 2/3 = <strong>0.667</strong>, FPR = 1/2 = <strong>0.5</strong>."
  }
 ]
});
