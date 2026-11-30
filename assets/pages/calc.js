/* Worked calculations: t, p (problem), s (steps), a (answer), ch */
ML.page("calc", {
 "items": [
  {
   "ch": 2,
   "t": "Mean vs median imputation",
   "p": "Prices: 100, 120, NaN, 110, 1000. Impute the NaN.",
   "s": [
    "Mean of the known values = (100 + 120 + 110 + 1000)/4 = 1330/4 = 332.5",
    "Sorted known values: 100, 110, 120, 1000, so median = (110 + 120)/2 = 115",
    "1000 is about 9× the others, which makes it an outlier that drags the mean up"
   ],
   "a": "Impute <strong>115</strong> (median)."
  },
  {
   "ch": 4,
   "t": "Three scalers on video views",
   "p": "Views = 1, 5, 25, 300, 1295, 19000. Scale 19000 with min–max, z-score and robust.",
   "s": [
    "Min–max: (19000 − 1)/(19000 − 1) = 1",
    "Mean μ = 20626/6 = 3437.67. Population σ ≈ 6974.5. z = (19000 − 3437.67)/6974.5 ≈ 2.23",
    "Median = (25 + 300)/2 = 162.5. Q1 = 10, Q3 = 1046.25, so IQR = 1036.25",
    "Robust = (19000 − 162.5)/1036.25 ≈ 18.18"
   ],
   "a": "Min–max <strong>1.0</strong>, z ≈ <strong>2.23</strong>, robust ≈ <strong>18.2</strong> (the slide shows 18.43; it uses a slightly different quartile convention)."
  },
  {
   "ch": 3,
   "t": "TF-IDF by hand",
   "p": "3 documents. \"sky\" appears twice in Doc 1 and in 2 of the 3 documents. Compute tf-idf of \"sky\" in Doc 1 with idf = log₁₀(N/df).",
   "s": [
    "tf = 2",
    "idf = log₁₀(3/2) = log₁₀(1.5) ≈ 0.176",
    "tf-idf = 2 × 0.176"
   ],
   "a": "≈ <strong>0.352</strong>"
  },
  {
   "ch": 3,
   "t": "Cosine similarity",
   "p": "Doc A = [1, 2, 0], Doc B = [2, 1, 1]. Compute the cosine similarity.",
   "s": [
    "a·b = 1·2 + 2·1 + 0·1 = 4",
    "|a| = √(1 + 4 + 0) = √5 ≈ 2.236. |b| = √(4 + 1 + 1) = √6 ≈ 2.449",
    "cos = 4/(2.236 × 2.449) = 4/5.477"
   ],
   "a": "≈ <strong>0.730</strong>"
  },
  {
   "ch": 5,
   "t": "Gini split (piano)",
   "p": "Gender: Female 10 (0.2 play / 0.8 not), Male 20 (0.65/0.35). Compute the weighted Gini score and impurity.",
   "s": [
    "Female Σp² = 0.04 + 0.64 = 0.68",
    "Male Σp² = 0.4225 + 0.1225 = 0.545",
    "Weighted Σp² = (10/30)(0.68) + (20/30)(0.545) = 0.2267 + 0.3633 = 0.59",
    "Impurity = 1 − 0.59 = 0.41. The other splits score about 0.51 (impurity about 0.49)"
   ],
   "a": "Gender: score <strong>0.59</strong> / impurity <strong>0.41</strong>, so <strong>split on Gender</strong>."
  },
  {
   "ch": 5,
   "t": "Naïve Bayes: buy or not",
   "p": "P(Yes) = 6/10, P(No) = 4/10. Likelihoods Yes: 1/6, 3/6, 2/6, 3/6, 3/6, 4/6. No: 3/4, 1/4, 3/4, 2/4, 2/4, 2/4.",
   "s": [
    "Yes: (1·3·2·3·3·4)/6⁶ = 216/46656 = 0.004630",
    "× P(Yes) 0.6 = 0.00278",
    "No: (3·1·3·2·2·2)/4⁶ = 72/4096 = 0.017578",
    "× P(No) 0.4 = 0.00703"
   ],
   "a": "0.00703 &gt; 0.00278, so <strong>Buy = No</strong>."
  },
  {
   "ch": 5,
   "t": "KNN by hand",
   "p": "Training: A(1,1)=Red, B(2,1)=Red, C(4,3)=Blue, D(5,5)=Blue, E(3,2)=Red. Classify P(3,3) with k = 3.",
   "s": [
    "d(P,A) = √(4 + 4) = 2.83. d(P,B) = √(1 + 4) = 2.24",
    "d(P,C) = √(1 + 0) = 1.00. d(P,D) = √(4 + 4) = 2.83",
    "d(P,E) = √(0 + 1) = 1.00",
    "Sorted: C 1.00 (Blue), E 1.00 (Red), B 2.24 (Red), A 2.83, D 2.83",
    "k = 3 nearest: C, E, B gives 2 Red vs 1 Blue"
   ],
   "a": "Predict <strong>Red</strong>. (With k = 1 there is a C/E tie at distance 1, which shows why k and tie-breaking matter.)"
  },
  {
   "ch": 5,
   "t": "Logistic regression probability",
   "p": "z = −1 + 0.5x. Find P(class 1) for x = 4.",
   "s": [
    "z = −1 + 0.5 × 4 = 1",
    "σ(1) = 1/(1 + e⁻¹) = 1/(1 + 0.3679)"
   ],
   "a": "≈ <strong>0.731</strong>, so class 1."
  },
  {
   "ch": 6,
   "t": "Support, confidence, lift",
   "p": "Transactions: {milk,bread}, {bread,diaper,beer,eggs}, {milk,diaper,beer,cola}, {bread,milk,diaper,beer}, {bread,milk,diaper,cola}. Rule {diaper} → {beer}.",
   "s": [
    "supp(diaper) = 4/5 = 0.8",
    "supp(beer) = 3/5 = 0.6",
    "supp(diaper ∪ beer) = 3/5 = 0.6",
    "conf = 0.6/0.8 = 0.75",
    "lift = 0.75/0.6 = 1.25"
   ],
   "a": "Support <strong>0.6</strong>, confidence <strong>0.75</strong>, lift <strong>1.25</strong> (positive)."
  },
  {
   "ch": 6,
   "t": "One K-means iteration",
   "p": "1-D points 1, 2, 6, 8, 9. k = 2, initial centroids 1 and 6.",
   "s": [
    "Assign: 1 → c1. 2 → c1 (distance 1 vs 4). 6, 8, 9 → c2",
    "Update: c1 = (1 + 2)/2 = 1.5. c2 = (6 + 8 + 9)/3 = 7.67",
    "Reassign with the new centroids: no change, so converged"
   ],
   "a": "Clusters <strong>{1, 2}</strong> and <strong>{6, 8, 9}</strong>, centroids 1.5 and 7.67."
  },
  {
   "ch": 7,
   "t": "Q-learning update",
   "p": "α = 0.9, γ = 0.75, Q(s,a) = 2, r = 5, max Q(s′,·) = 8.",
   "s": [
    "Target = r + γ·maxQ′ = 5 + 0.75 × 8 = 11",
    "TD error = 11 − 2 = 9",
    "Q_new = 2 + 0.9 × 9"
   ],
   "a": "<strong>10.1</strong>"
  },
  {
   "ch": 7,
   "t": "Q-learning update (exercise)",
   "p": "α = 0.1, γ = 0.9, Q(s,a) = 0.5, r = −1, max Q(s′,·) = 2.",
   "s": [
    "Target = −1 + 0.9 × 2 = 0.8",
    "Error = 0.8 − 0.5 = 0.3",
    "Q_new = 0.5 + 0.1 × 0.3"
   ],
   "a": "<strong>0.53</strong>"
  },
  {
   "ch": 7,
   "t": "Taxi-v3 state count and encoding",
   "p": "Count the states and encode taxi (3,1), passenger at Y (2), destination R (0).",
   "s": [
    "States = 25 positions × 5 passenger locations × 4 destinations = 500",
    "Encode: (3 × 5 + 1) = 16, then 16 × 5 + 2 = 82, then 82 × 4 + 0 = 328"
   ],
   "a": "<strong>500</strong> states. Encoded state <strong>328</strong>."
  },
  {
   "ch": 8,
   "t": "RNN hidden state",
   "p": "x = 0.5, Wx = 0.8, h_prev = 0.2, Wh = 0.5, b = 0.1.",
   "s": [
    "z = 0.8 × 0.5 + 0.5 × 0.2 + 0.1 = 0.4 + 0.1 + 0.1 = 0.6",
    "h = tanh(0.6)"
   ],
   "a": "≈ <strong>0.537</strong>"
  },
  {
   "ch": 8,
   "t": "LSTM cell step",
   "p": "c_prev = 0.8, f = 0.9, i = 0.6, c̃ = 0.5, o = 0.7.",
   "s": [
    "Retain: f × c_prev = 0.72",
    "Add: i × c̃ = 0.30",
    "c_t = 1.02",
    "h_t = 0.7 × tanh(1.02) = 0.7 × 0.770"
   ],
   "a": "c<sub>t</sub> = <strong>1.02</strong>, h<sub>t</sub> ≈ <strong>0.539</strong>"
  },
  {
   "ch": 8,
   "t": "CNN output sizes",
   "p": "(a) 7×7, F = 3, S = 1, P = 0. (b) 32×32, F = 5, S = 1, P = 0. (c) 28×28 then 2×2 pool, stride 2.",
   "s": [
    "(a) (7 − 3)/1 + 1 = 5",
    "(b) (32 − 5)/1 + 1 = 28",
    "(c) (28 − 2)/2 + 1 = 14"
   ],
   "a": "<strong>5×5</strong>, <strong>28×28</strong>, <strong>14×14</strong>"
  },
  {
   "ch": 8,
   "t": "Conv vs dense parameters",
   "p": "32×32×3 image. (a) Dense layer of 100 units. (b) Conv layer of 32 filters, 3×3.",
   "s": [
    "(a) 3072 × 100 + 100 = 307,300",
    "(b) (3 × 3 × 3 + 1) × 32 = 28 × 32 = 896"
   ],
   "a": "Dense <strong>307,300</strong> vs conv <strong>896</strong>."
  },
  {
   "ch": 8,
   "t": "Max & average pooling",
   "p": "Input [[12,20,30,0],[8,12,2,0],[34,70,37,4],[112,100,25,12]], 2×2, stride 2.",
   "s": [
    "Windows: {12,20,8,12}, {30,0,2,0}, {34,70,112,100}, {37,4,25,12}",
    "Max: 20, 30, 112, 37",
    "Average: 52/4 = 13, 32/4 = 8, 316/4 = 79, 78/4 = 19.5"
   ],
   "a": "Max <strong>[[20,30],[112,37]]</strong>. Average <strong>[[13,8],[79,19.5]]</strong>."
  },
  {
   "ch": 8,
   "t": "Flatten shape tracking",
   "p": "32×32×1 input → 5×5 conv with 3 filters (valid) → 2×2 pool, stride 2 → flatten.",
   "s": [
    "Conv: 32 − 5 + 1 = 28, giving 28×28×3",
    "Pool: 28/2 = 14, giving 14×14×3",
    "Flatten: 14 × 14 × 3"
   ],
   "a": "<strong>588</strong> values"
  },
  {
   "ch": 8,
   "t": "Softmax",
   "p": "Scores z = [2, 1, 0]. Compute the softmax probabilities.",
   "s": [
    "e² = 7.389, e¹ = 2.718, e⁰ = 1",
    "Sum = 11.107",
    "Divide each by the sum"
   ],
   "a": "≈ <strong>[0.665, 0.245, 0.090]</strong>, so predict class 1."
  },
  {
   "ch": 5,
   "src": "Test 2 Q12",
   "t": "KNN by hand (Test 2 Q12)",
   "p": "Training: P1 (1, 2) Fail, P2 (4, 4) Pass, P3 (2, 3) Fail, P4 (6, 5) Pass, P5 (3, 5) Pass. Predict X = (3, 3), k = 3, Euclidean.",
   "s": [
    "d(P1) = √(4 + 1) = 2.236; d(P2) = √(1 + 1) = 1.414",
    "d(P3) = √(1 + 0) = 1.000; d(P4) = √(9 + 4) = 3.606; d(P5) = √(0 + 4) = 2.000",
    "Three nearest: P3 (Fail), P2 (Pass), P5 (Pass)"
   ],
   "a": "Pass 2 : Fail 1 → <strong>Pass</strong>."
  },
  {
   "ch": 5,
   "src": "Test 2 Q13",
   "t": "Naïve Bayes posterior (Test 2 Q13)",
   "p": "Buy = Yes: 6 (Promotion = Yes 5, Weekend = Yes 4); Buy = No: 4 (1, 3). Classify Promotion = Yes, Weekend = Yes.",
   "s": [
    "Priors: P(Yes) = 0.6, P(No) = 0.4",
    "Score(Yes) = 0.6 × 5/6 × 4/6 = 0.333",
    "Score(No) = 0.4 × 1/4 × 3/4 = 0.075"
   ],
   "a": "0.333 > 0.075 → <strong>Buy = Yes</strong> (81.6% after normalising)."
  },
  {
   "ch": 5,
   "src": "Test 2 Q14",
   "t": "Weighted Gini of two splits (Test 2 Q14)",
   "p": "Split A: (5, 1) | (1, 3). Split B: (4, 1) | (2, 3), counts as (Pass, Fail).",
   "s": [
    "A: Gini L = 1 − (5/6)² − (1/6)² = 0.278; Gini R = 1 − (1/4)² − (3/4)² = 0.375",
    "A weighted = 0.6(0.278) + 0.4(0.375) = 0.317",
    "B: 0.320 and 0.480 → weighted 0.5(0.320) + 0.5(0.480) = 0.400"
   ],
   "a": "<strong>Split A</strong> (0.317 < 0.400): purer children."
  },
  {
   "ch": 4,
   "src": "Test 2 Q11",
   "t": "Min-max and z-score of one value (Test 2 Q11)",
   "p": "Training values 20, 30, 40, 50, 60; x = 45; mean 40; SD 14.14.",
   "s": [
    "Min-max: (45 − 20)/(60 − 20) = 25/40",
    "Z-score: (45 − 40)/14.14"
   ],
   "a": "Min-max <strong>0.625</strong>; z <strong>0.354</strong>; with extreme outliers use the <strong>robust scaler</strong>."
  },
  {
   "ch": 5,
   "src": "Sept 2022 Q3(d)",
   "t": "MLP forward pass (past final)",
   "p": "x = (0.5, 0.8). To H₁: −4.8 (x₁), 5.1 (x₂), θ = −2.6. To H₂: 4.6, −5.2, θ = −3.2. To y: 5.9 (H₁), 5.2 (H₂), θ = −2.7. Sigmoid, net = Σwx + θ.",
   "s": [
    "H₁ net = −2.4 + 4.08 − 2.6 = −0.92 → σ = 0.2850",
    "H₂ net = 2.3 − 4.16 − 3.2 = −5.06 → σ = 0.0063",
    "y net = 0.2850(5.9) + 0.0063(5.2) − 2.7 = −0.9857"
   ],
   "a": "y = σ(−0.9857) = <strong>0.2717</strong>."
  },
  {
   "ch": 5,
   "src": "May 2024 Q3",
   "t": "Naïve Bayes posterior per outlook (golf data)",
   "p": "Rainy: Yes 2, No 3; Overcast: Yes 4, No 0; Sunny: Yes 3, No 2. Play: Yes 9, No 5.",
   "s": [
    "P(Yes|Rainy) = (2/9)(9/14)/(5/14) = 0.40; P(No|Rainy) = 0.60",
    "P(Yes|Overcast) = (4/9)(9/14)/(4/14) = 1.00; P(No|Overcast) = 0",
    "P(Yes|Sunny) = (3/9)(9/14)/(5/14) = 0.60; P(No|Sunny) = 0.40"
   ],
   "a": "Rainy → No; Overcast → Yes; Sunny → Yes. (The Overcast/No zero shows why Laplace smoothing exists.)"
  },
  {
   "ch": 6,
   "src": "May 2024 Q4(b)",
   "t": "Itemset supports and confidence",
   "p": "T1 {A,C,D}, T2 {B,C,D}, T3 {A,B,C,D}, T4 {B,D}, T5 {A,B,C,D}; min support 20%.",
   "s": [
    "Singles: A 60%, B 80%, C 80%, D 100%",
    "Pairs: AB 40%, AC 60%, AD 60%, BC 60%, BD 80%, CD 80%",
    "Triples: ABC 40%, ABD 40%, ACD 60%, BCD 60%; ABCD 40%",
    "Confidence examples: B→D = 4/4 = 100%; D→B = 4/5 = 80%; A→B = 2/3 = 66.7%"
   ],
   "a": "All <strong>15</strong> itemsets have support ≥ 40% ≥ 20%, so all are frequent."
  },
  {
   "ch": 6,
   "src": "Aug 2023 Q4(c)",
   "t": "Sequential pattern support",
   "p": "S1 ⟨a, abc, ac, d, cf⟩; S2 ⟨ad, c, bc, ae⟩; S3 ⟨ef, ab, df, c, b⟩; S4 ⟨e, g, ac, c, b, dc⟩. Support of ⟨{a},{b}⟩ and ⟨{a c},{d}⟩.",
   "s": [
    "⟨{a},{b}⟩: a then a later b in S1, S2, S3, S4 → 4/4",
    "⟨{a c},{d}⟩: an element containing a and c, then a later d: S1 (abc → d) ✓, S4 (ac → dc) ✓; S2, S3 ✗ → 2/4"
   ],
   "a": "<strong>100%</strong> and <strong>50%</strong>."
  },
  {
   "ch": 9,
   "src": "Lecture 11",
   "t": "All metrics from one confusion matrix",
   "p": "TP = 40, FN = 10, FP = 20, TN = 130.",
   "s": [
    "N = 200; Accuracy = 170/200",
    "Precision = 40/60; Recall = 40/50",
    "F1 = 2(40)/(80 + 20 + 10) = 80/110; Specificity = 130/150"
   ],
   "a": "Acc <strong>85.0%</strong>, P <strong>66.7%</strong>, R <strong>80.0%</strong>, F1 <strong>72.7%</strong>, Spec <strong>86.7%</strong>."
  },
  {
   "ch": 9,
   "src": "Sept 2023 Q5(c)",
   "t": "Multi-class confusion matrix",
   "p": "Horse [14, 5, 2], Zebra [1, 15, 5], Dog [1, 0, 20] (rows = actual).",
   "s": [
    "Row totals 21, 21, 21 → balanced",
    "Accuracy = (14 + 15 + 20)/63 = 49/63",
    "Column totals 16, 20, 27 → precision 87.5%, 75.0%, 74.1%; recall 66.7%, 71.4%, 95.2%"
   ],
   "a": "Balanced; accuracy <strong>77.8%</strong>."
  },
  {
   "ch": 9,
   "src": "Lecture 11",
   "t": "ROC points from scores",
   "p": "Ranked: 0.95 P, 0.80 N, 0.70 P, 0.30 N, 0.20 P (3 positives, 2 negatives).",
   "s": [
    "Each positive: TPR += 1/3; each negative: FPR += 1/2",
    "(0, 0) → (0, .33) → (.5, .33) → (.5, .67) → (1, .67) → (1, 1)",
    "AUC = 0.5 × 0.33 + 0.5 × 0.67"
   ],
   "a": "AUC = <strong>0.50</strong>."
  },
  {
   "ch": 9,
   "src": "Lecture 11",
   "t": "Regression metrics",
   "p": "Actual 10, 20, 30; predicted 12, 18, 33.",
   "s": [
    "Errors −2, +2, −3",
    "MAE = 7/3; MSE = (4 + 4 + 9)/3 = 17/3",
    "RMSE = √5.667"
   ],
   "a": "MAE <strong>2.333</strong>, MSE <strong>5.667</strong>, RMSE <strong>2.380</strong>."
  },
  {
   "ch": 9,
   "src": "Lecture 11",
   "t": "R² and silhouette",
   "p": "(a) Actual 2, 4, 6; predicted 3, 4, 5. (b) a = 2, b = 5.",
   "s": [
    "(a) ȳ = 4; SSE = 1 + 0 + 1 = 2; SST = 4 + 0 + 4 = 8",
    "(b) s = (5 − 2)/max(2, 5)"
   ],
   "a": "R² = 1 − 2/8 = <strong>0.75</strong>; s = <strong>0.60</strong>."
  }
 ]
});
