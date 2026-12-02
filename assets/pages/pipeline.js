/* ML pipeline decision tree (Lectures 1–11): the data and its interactive widget, loaded on demand.
   Data: nested nodes { id, label, tag: 'S'|'U'|'B'|'RL', lecture: [n], type: 'step'|'question'|'leaf', detail, formula, answer, children }.
   A child of a question carries `answer`: the option that leads to it. */
(function () {
    'use strict';

    /* ---------- Data ---------- */
    const node = (type, label, tag, lecture, detail, extra) => Object.assign({ type, label, tag, lecture, detail: detail || '', formula: '', children: [] }, extra);
    const St = (label, tag, lec, detail, children) => node('step', label, tag, lec, detail, { children });
    const Q = (label, tag, lec, children) => node('question', label, tag, lec, 'Pick an answer to follow the path.', { children });
    const L = (label, tag, lec, detail, formula) => node('leaf', label, tag, lec, detail, { formula: formula || '' });
    const ans = (answer, n) => Object.assign(n, { answer });

    const tree = St('ML pipeline (TEB3123)', 'B', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 'From a business problem to a deployed, monitored model.', [
        St('1 · Understand the problem', 'B', [1, 2], 'Define the goal, the task type and the process before touching data.', [
            L('What is ML: T, P, E', 'B', [1], 'A program learns from experience E with respect to task T and performance measure P if its performance on T, measured by P, improves with E (Mitchell).'),
            L('Learning type', 'B', [1], 'Supervised (labelled data), unsupervised (no labels) or reinforcement (rewards). It decides the model branch in step 8.'),
            St('Frameworks', 'B', [1, 2], 'Process models that structure an ML project.', [
                L('CRISP-DM', 'B', [1, 2], 'Business understanding → data understanding → data preparation → modeling → evaluation → deployment. Iterative, tool-neutral.'),
                L('SEMMA', 'B', [1], 'Sample → Explore → Modify → Model → Assess. SAS; technical steps only, no deployment.'),
                L('KDD', 'B', [1], 'Selection → preprocessing → transformation → data mining → interpretation/evaluation → knowledge.')
            ])
        ]),
        St('2 · Collect data', 'B', [2], 'Retrieve data from files, the web, APIs and databases.', [
            L('CSV', 'B', [2], 'Flat comma-separated table: pd.read_csv().'),
            L('JSON', 'B', [2], 'Nested key–value data, typical of web APIs: pd.read_json() / json.loads().'),
            L('XML', 'B', [2], 'Tagged hierarchical data: elements, attributes, text.'),
            L('HTML', 'B', [2], 'Web pages; scrape tables or tags (requests + BeautifulSoup, pd.read_html()).'),
            L('SQL', 'B', [2], 'Relational databases: a cursor with execute(), or pd.read_sql(query, conn).')
        ]),
        St('3 · Clean / wrangle', 'B', [2], 'Make the data correct and consistent.', [
            St('Inspect', 'B', [2], 'Look before modelling.', [
                L('Types (dtypes)', 'B', [2], 'df.info() / df.dtypes: catch numbers stored as text; typecast with astype().'),
                L('describe()', 'B', [2], 'Count, mean, std, min, quartiles, max of numeric columns; spot impossible values.'),
                L('Null counts', 'B', [2], 'df.isnull().sum(): missing values per column.')
            ]),
            Q('How to handle missing values?', 'B', [2], [
                ans('Few rows affected', L('Remove', 'B', [2], 'Drop rows (or mostly-empty columns) with dropna().')),
                ans('Fill a value', St('Impute', 'B', [2], 'Replace missing values with a statistic.', [
                    L('Mean', 'B', [2], 'Numeric, roughly symmetric data. Shrinks variance.'),
                    L('Median', 'B', [2], 'Numeric, skewed data or outliers.'),
                    L('Mode', 'B', [2], 'Categorical data: the most frequent value.')
                ])),
                ans('Ordered in time', L('Forward fill (ffill)', 'B', [2], 'Carry the last observed value forward: time series.'))
            ]),
            L('Duplicates: drop', 'B', [2], 'df.duplicated() finds repeated rows; df.drop_duplicates() removes them.'),
            St('Visualise', 'B', [2], 'Pick the chart from the question you ask.', [
                L('Line', 'B', [2], 'Trend over time.'),
                L('Bar', 'B', [2], 'Compare categories.'),
                L('Histogram', 'B', [2], 'Distribution of one numeric variable.'),
                L('Pie', 'B', [2], 'Parts of a whole (few categories).'),
                L('Box', 'B', [2], 'Median, IQR and outliers (beyond 1.5 × IQR).'),
                L('Scatter', 'B', [2], 'Relationship between two numeric variables.')
            ])
        ]),
        St('4 · Split train / test', 'S', [2, 11], 'Hold data back to measure generalisation.', [
            L('Test set scored against y', 'S', [2, 11], 'Keep a test set aside; predictions on it are compared with the true labels y, once, at the end.'),
            L('Fit every later step on train only', 'S', [2, 11], 'Scalers, imputers, encoders and selectors are fitted on training data, then applied to test data. Otherwise: data leakage.')
        ]),
        St('5 · Feature engineering', 'B', [3, 4], 'Turn raw data into features a model can use.', [
            Q('What type is the feature?', 'B', [3, 4], [
                ans('Numeric', St('Numeric', 'B', [3], 'Reshape numbers to suit the model.', [
                    Q('Skewed?', 'B', [3], [
                        ans('Yes', St('Power transforms', 'B', [3], 'Compress a long right tail.', [
                            L('Log transform', 'B', [3], 'Squeezes large values; use log(1 + x) when zeros occur.', 'x′ = log(1 + x)'),
                            L('Box-Cox', 'B', [3], 'Power transform with a fitted λ; needs x > 0.', 'x′ = (x^λ − 1)/λ, λ ≠ 0;  log x, λ = 0')
                        ])),
                        ans('No', L('Keep as is', 'B', [3], 'No transform needed; scale it in step 6.'))
                    ]),
                    Q('Need groups?', 'B', [3], [
                        ans('Yes', St('Binning', 'B', [3], 'Continuous values become intervals.', [
                            L('Fixed-width binning', 'B', [3], 'Equal-width ranges, e.g. ages 0–9, 10–19, …'),
                            L('Quantile binning', 'B', [3], 'Equal counts per bin (quartiles, deciles); robust to skew.')
                        ])),
                        ans('No', L('Keep continuous', 'B', [3], 'Use the raw numeric value.'))
                    ]),
                    Q('Only yes/no matters?', 'B', [3], [
                        ans('Yes', L('Binarization', 'B', [3], 'Count becomes presence: plays > 0 → 1, else 0.')),
                        ans('No', L('Keep counts', 'B', [3], 'The magnitude carries information.'))
                    ]),
                    Q('Curves or interactions?', 'B', [3], [
                        ans('Yes', L('Polynomial features', 'B', [3], 'Add squares and products so a linear model can fit curves and interactions.', 'x₁, x₂ → x₁², x₁x₂, x₂²')),
                        ans('No', L('Linear terms only', 'B', [3], 'Keep the original features.'))
                    ]),
                    L('Rounding', 'B', [3], 'Remove false precision, e.g. 0.6732 → 0.67.')
                ])),
                ans('Categorical', St('Categorical', 'B', [3], 'Turn categories into numbers without a false order.', [
                    Q('Has order?', 'B', [3], [
                        ans('Yes', L('Ordinal encoding', 'B', [3], 'Ordered integer codes: Low = 0, Medium = 1, High = 2.')),
                        ans('No, few values', St('One-hot family', 'B', [3], 'One column per category.', [
                            L('One-hot', 'B', [3], 'k binary columns; exactly one is 1.'),
                            L('Dummy (k − 1)', 'B', [3], 'Drop one column; the reference category is all zeros. Avoids the dummy trap in linear models.'),
                            L('Effect (−1)', 'B', [3], 'Like dummy, but the reference category is coded −1 in every column.')
                        ])),
                        ans('No, many values', L('Feature hashing', 'B', [3], 'Hash categories into m buckets: fixed width, but collisions (two categories share a bucket) can occur.', 'bucket = hash(value) mod m'))
                    ])
                ])),
                ans('Text', St('Text', 'B', [4], 'Turn documents into vectors.', [
                    L('Preprocess', 'B', [4], 'Lowercase, remove punctuation and stop words, tokenise, stem or lemmatise.'),
                    L('Bag of Words (BoW)', 'B', [4], 'Word counts per document; order is lost.'),
                    L('n-grams', 'B', [4], 'Counts of word sequences ("not good") keep some order.'),
                    L('TF-IDF', 'B', [4], 'Up-weights distinctive words, down-weights words found in every document.', 'tfidf = tf × log(N / df)'),
                    L('Document similarity', 'B', [4], 'Cosine of the angle between two document vectors.', 'cos(A, B) = A·B / (‖A‖ ‖B‖)'),
                    L('Document clustering', 'B', [4], 'Cluster the TF-IDF vectors (e.g. by cosine similarity) to group documents.'),
                    L('LDA topic models', 'B', [4], 'Latent Dirichlet Allocation: each document is a mix of topics; each topic a mix of words.'),
                    L('Word2Vec embeddings', 'B', [4], 'Dense word vectors; similar words lie close together.')
                ])),
                ans('Temporal', St('Temporal', 'B', [4], 'Extract calendar and clock features.', [
                    L('Year / month / day', 'B', [4], 'Date parts; capture seasonality.'),
                    L('Weekday', 'B', [4], 'Day of week; also a weekend flag.'),
                    L('Hour', 'B', [4], 'Time of day as a number.'),
                    L('Time-of-day bins', 'B', [4], 'Morning, afternoon, evening, night.'),
                    L('UTC', 'B', [4], 'Convert time zones to UTC before extracting features.'),
                    L('Epoch', 'B', [4], 'Seconds since 1970-01-01; dates become one continuous number.')
                ])),
                ans('Image', St('Image', 'B', [4], 'Pixels to features.', [
                    L('Grayscale', 'B', [4], 'Three channels become one intensity: (H, W, 3) → (H, W).', 'Y = 0.2125R + 0.7154G + 0.0721B'),
                    L('Pixel / histogram features', 'B', [4], 'Raw intensities or colour histograms as features.'),
                    L('Canny edges', 'B', [4], 'Edge detector: gradients, non-max suppression, hysteresis thresholds.'),
                    L('Visual Bag of Words', 'B', [4], 'Local descriptors clustered into "visual words", then counted per image.'),
                    L('CNN learns features', 'S', [4, 10], 'Convolution layers learn the features automatically from labelled images.')
                ]))
            ])
        ]),
        St('6 · Feature scaling', 'B', [5], 'Put features on comparable ranges.', [
            Q('Model uses distance or gradients (KNN, SVM, K-means, PCA, ANN)?', 'B', [5], [
                ans('No', L('No scaling needed', 'B', [5], 'Trees and random forests split on thresholds within one feature; scale does not matter.')),
                ans('Yes', Q('Many outliers?', 'B', [5], [
                    ans('Yes', L('Robust scaler', 'B', [5], 'Median and IQR are not dragged by outliers.', 'x′ = (x − median) / IQR')),
                    ans('No', Q('Need a 0–1 range?', 'B', [5], [
                        ans('Yes', L('Min–max scaler', 'B', [5], 'Bounded [0, 1]; sensitive to outliers.', 'x′ = (x − min) / (max − min)')),
                        ans('No', L('Standard scaler (z-score)', 'B', [5], 'Mean 0, standard deviation 1.', 'z = (x − μ) / σ'))
                    ]))
                ]))
            ])
        ]),
        St('7 · Reduce features', 'B', [5, 8], 'Fewer, better features: faster training, less overfitting.', [
            Q('Keep original columns?', 'B', [5, 8], [
                ans('Yes: selection', St('Selection (keep some originals)', 'B', [5, 8], 'Choose a subset of the original features.', [
                    St('Filter', 'B', [5, 8], 'Statistics computed without a model.', [
                        L('Thresholding (min_df / max_df)', 'B', [5], 'Drop words that are too rare or too common across documents.'),
                        L('Variance threshold', 'B', [5, 8], 'Drop near-constant features (unsupervised).'),
                        L('Missing value ratio', 'B', [8], 'Drop features with too many missing values.'),
                        L('High correlation', 'B', [8], 'Of two highly correlated features, keep one.'),
                        L('Chi-square / ANOVA (SelectKBest)', 'S', [5], 'Univariate tests of each feature against the target y; keep the top k.')
                    ]),
                    St('Wrapper', 'S', [5, 8], 'Search subsets by training models.', [
                        L('RFE', 'S', [5], 'Recursive Feature Elimination: train, drop the weakest feature, repeat.'),
                        L('Backward elimination', 'S', [5, 8], 'Start with all features; remove the one whose loss hurts least.'),
                        L('Forward selection', 'S', [5, 8], 'Start with none; add the feature that helps most.')
                    ]),
                    St('Embedded', 'S', [5, 8], 'Selection happens during training.', [
                        L('Tree / random forest importance', 'S', [5, 8], 'Keep features with high importance scores.'),
                        L('Lasso (L1)', 'S', [5], 'Shrinks some coefficients to exactly 0.', 'min Σ(y − ŷ)² + α Σ|β|')
                    ])
                ])),
                ans('No: extraction', St('Extraction (new columns)', 'B', [8], 'New features learned without y.', [
                    Q('Goal?', 'B', [8], [
                        ans('Compress', St('Compress', 'B', [8], 'Fewer columns that keep the information.', [
                            L('PCA', 'B', [8], 'Orthogonal components of maximum variance; standardise first.'),
                            L('ICA', 'B', [8], 'Statistically independent source signals (cocktail-party problem).'),
                            L('Factor analysis', 'B', [8], 'Hidden factors that explain correlated variables.')
                        ])),
                        ans('Curved data', L('ISOMAP', 'B', [8], 'Non-linear: preserves geodesic distances along the data manifold.')),
                        ans('2-D plot', St('Visualise', 'B', [8], 'Non-linear maps for plotting.', [
                            L('t-SNE', 'B', [8], 'Preserves local neighbourhoods; slow; loses global structure.'),
                            L('UMAP', 'B', [8], 'Faster than t-SNE; keeps more global structure.')
                        ]))
                    ])
                ]))
            ])
        ]),
        St('8 · Model', 'B', [6, 7, 8, 9, 10], 'Choose the learning family from what the data contains.', [
            Q('What does the data have?', 'B', [6, 7, 8, 9, 10], [
                ans('Labels', St('Supervised', 'S', [6, 7, 10], 'Learn a mapping x → y from labelled examples.', [
                    Q('Predict a number or a class?', 'S', [6, 7, 10], [
                        ans('Number', St('Regression', 'S', [6], 'Continuous target; fitted by least squares.', [
                            L('Linear regression', 'S', [6], 'One input, best-fit straight line.', 'ŷ = mx + c;  minimise Σ(y − ŷ)²'),
                            L('Multiple regression', 'S', [6], 'Several inputs.', 'ŷ = b₀ + b₁x₁ + b₂x₂ + … + bₙxₙ'),
                            L('Polynomial regression', 'S', [6], 'Curved fit; still linear in its coefficients.', 'ŷ = b₀ + b₁x + b₂x² + …')
                        ])),
                        ans('Class', St('Classification', 'S', [6, 7], 'Discrete target.', [
                            L('Logistic regression', 'S', [6], 'Sigmoid turns a score into P(class 1); threshold 0.5.', 'σ(z) = 1 / (1 + e^(−z))'),
                            L('Decision tree', 'S', [6], 'IF–THEN splits chosen by the lowest weighted Gini of the children.', 'Gini = 1 − Σpᵢ²;  split = Σ (nⱼ/n) Giniⱼ'),
                            L('Random forest', 'S', [6], 'Bootstrap samples + random feature subsets per tree; majority vote (or average for regression).'),
                            L('SVM', 'S', [7], 'Maximum-margin hyperplane; C trades margin width against errors. Kernels: linear, polynomial, RBF.', 'poly K = (x·y + c)^d;  RBF K = exp(−γ‖x − y‖²)'),
                            L('Naïve Bayes', 'S', [7], 'Bayes with class-conditional independence; fix zero frequencies with Laplace smoothing.', 'P(c|X) ∝ P(c) Π P(xᵢ|c)'),
                            L('KNN', 'S', [7], 'Lazy, non-parametric: majority vote of the k nearest points by Euclidean distance; scale first.', 'd = √Σ(pᵢ − qᵢ)²'),
                            L('ANN', 'S', [7], 'Weighted sum + activation per neuron, trained by backpropagation. XOR needs a hidden layer.', 'net = Σwx + θ;  out = σ(net)')
                        ])),
                        ans('Images / sequences', St('Deep learning', 'S', [10], 'Many layers learn features end-to-end.', [
                            L('CNN', 'S', [10], 'Convolution → ReLU → pooling → flatten → dense → softmax.', 'output = (n − f + 2p)/s + 1'),
                            L('RNN', 'S', [10], 'Hidden state carries memory across time steps; suffers vanishing gradients on long sequences.'),
                            L('LSTM', 'S', [10], 'Cell state plus forget, input and output gates keep long-term memory.', 'c_t = f_t·c_{t−1} + i_t·c̃_t')
                        ]))
                    ])
                ])),
                ans('No labels', St('Unsupervised', 'U', [8], 'Find structure in x alone.', [
                    St('Group', 'U', [8], 'Which points belong together?', [
                        L('K-means', 'U', [8], 'Choose k → assign each point to the nearest centroid → update centroids to the means → repeat.'),
                        L('Hierarchical clustering', 'U', [8], 'Agglomerative (merge, bottom-up) or divisive (split, top-down); read the dendrogram.')
                    ]),
                    St('Co-occur', 'U', [8], 'Which items appear together?', [
                        L('Association rules', 'U', [8], 'Lift > 1 positive, = 1 independent, < 1 negative association.', 'conf(X→Y) = sup(X∪Y)/sup(X);  lift = conf/sup(Y)'),
                        L('Apriori', 'U', [8], 'Grow frequent itemsets level by level; prune any set with an infrequent subset.'),
                        L('FP-Growth', 'U', [8], 'Builds an FP-tree; finds frequent itemsets without generating candidates.')
                    ])
                ])),
                ans('Rewards only', St('Reinforcement learning', 'RL', [9], 'Learn by acting. Skips steps 2–7: the agent generates its own data.', [
                    L('Agent, state, action, reward, policy', 'RL', [9], 'The agent observes a state, takes an action, receives a reward; the policy maps states to actions.'),
                    L('Q-learning', 'RL', [9], 'Model-free, off-policy temporal-difference update.', 'Q(s,a) ← Q(s,a) + α[r + γ max Q(s′,a′) − Q(s,a)]'),
                    L('ε-greedy', 'RL', [9], 'Explore a random action with probability ε; otherwise exploit the best Q.'),
                    L('Taxi-v3', 'RL', [9], '500 states, 6 actions. Rewards: +20 correct drop-off, −1 per step, −10 illegal pickup/drop-off.')
                ]))
            ])
        ]),
        St('9 · Evaluate', 'B', [11], 'Measure how well the model generalises.', [
            Q('Model type?', 'B', [11], [
                ans('Any: set-up first', St('Set-up', 'S', [11], 'How the scores are obtained.', [
                    L('Train / validation / test', 'S', [11], 'Train fits parameters, validation tunes, test is the final unbiased check.'),
                    L('k-fold cross-validation', 'S', [11], 'k runs, each fold validated once; report the mean score.'),
                    L('Over/underfit diagnosis', 'S', [11], 'Train high, validation low → overfit. Both low → underfit.'),
                    L('Data leakage', 'S', [11], 'Test information reaching training (e.g. scaling before the split) inflates scores.')
                ])),
                ans('Classification', St('Classification metrics', 'S', [11], 'Built from the confusion matrix.', [
                    L('Confusion matrix', 'S', [11], 'TP, FN, FP, TN: actual vs predicted.'),
                    L('Accuracy', 'S', [11], 'Misleading on imbalanced classes.', '(TP + TN) / N'),
                    L('Precision', 'S', [11], 'Reliability of positive predictions.', 'TP / (TP + FP)'),
                    L('Recall', 'S', [11], 'Coverage of actual positives (TPR, sensitivity).', 'TP / (TP + FN)'),
                    L('F1', 'S', [11], 'Harmonic mean of precision and recall.', '2PR / (P + R)'),
                    L('Specificity', 'S', [11], 'Recall of the negative class.', 'TN / (TN + FP)'),
                    L('NPV', 'S', [11], 'Reliability of negative predictions.', 'TN / (TN + FN)'),
                    L('ROC / AUC', 'S', [11], 'TPR vs FPR across thresholds; AUC 0.5 = random, 1 = perfect.', 'FPR = FP / (FP + TN)'),
                    L('PR curve', 'S', [11], 'Precision vs recall across thresholds; better than ROC for rare positives.')
                ])),
                ans('Regression', St('Regression metrics', 'S', [11], 'Summaries of the residuals y − ŷ.', [
                    L('R²', 'S', [11], 'Variance explained versus predicting the mean; can be negative.', 'R² = 1 − SSres / SStot'),
                    L('MSE', 'S', [11], 'Mean squared error; punishes big misses.', 'MSE = Σ(y − ŷ)² / n'),
                    L('RMSE', 'S', [11], 'Back in the target\'s units.', 'RMSE = √MSE'),
                    L('MAE', 'S', [11], 'Average absolute error.', 'MAE = Σ|y − ŷ| / n'),
                    L('MAPE', 'S', [11], 'Average percentage error; undefined when y = 0.', 'MAPE = (100%/n) Σ|(y − ŷ)/y|')
                ])),
                ans('Clustering', St('Clustering metrics', 'U', [11], 'Judge discovered groups.', [
                    St('Internal (no labels)', 'U', [11], 'Compactness and separation.', [
                        L('Silhouette', 'U', [11], '−1 wrong cluster, 0 boundary, +1 well separated.', 's = (b − a) / max(a, b)'),
                        L('Calinski–Harabasz', 'U', [11], 'Between- over within-cluster dispersion; higher is better.', 'CH = [Tr(B)/(k − 1)] / [Tr(W)/(N − k)]')
                    ]),
                    St('External (true labels)', 'U', [11], 'Compare clusters with reference classes.', [
                        L('Homogeneity', 'U', [11], 'Each cluster holds only one class.'),
                        L('Completeness', 'U', [11], 'Each class sits in one cluster.'),
                        L('V-measure', 'U', [11], 'Harmonic mean of homogeneity and completeness.', 'V = 2HC / (H + C)')
                    ])
                ]))
            ])
        ]),
        L('10 · Deploy and monitor', 'B', [2], 'Serve the model, monitor performance and drift, retrain. Loop back to step 1.')
    ]);

    /* Stable ids from the label path, so saved expand/collapse state survives edits elsewhere in the tree. */
    const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    (function assignIds(n, prefix) {
        n.id = prefix ? prefix + '/' + slug(n.label) : 'root';
        n.children.forEach(c => assignIds(c, n.id));
    })(tree, '');

    ML.page('pipeline', { tree });

    /* ---------- Widget ---------- */
    const TAGS = { S: 'Supervised only', U: 'Unsupervised only', B: 'Both', RL: 'Reinforcement' };
    const PATHS = { all: null, S: ['S', 'B'], U: ['U', 'B'], RL: ['RL'] };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const KEY = 'pipeline-tree';

    ML.vis.pipeline = el => {
        const byId = {}, parent = {};
        (function index(n, p) { byId[n.id] = n; parent[n.id] = p; n.children.forEach(c => index(c, n)); })(tree, null);
        const withKids = Object.values(byId).filter(n => n.children.length);

        let saved = {};
        try { saved = JSON.parse(ML.store.pref(KEY) || '{}') || {}; } catch (e) { saved = {}; }
        const st = {
            collapsed: new Set(Array.isArray(saved.collapsed) ? saved.collapsed : withKids.filter(n => n !== tree).map(n => n.id)),
            path: PATHS.hasOwnProperty(saved.path) ? saved.path : 'all',
            lectures: new Set(Array.isArray(saved.lectures) ? saved.lectures : []),
            decision: false, picks: {}, q: '', panel: null
        };
        const save = () => ML.store.pref(KEY, JSON.stringify({ collapsed: [...st.collapsed], path: st.path, lectures: [...st.lectures] }));

        el.classList.add('pt');
        el.innerHTML = `
        <div class="pt-bar">
          <div class="pt-row">
            <button type="button" class="btn" data-pt="expand">Expand all</button>
            <button type="button" class="btn" data-pt="collapse">Collapse all</button>
            <button type="button" class="btn" data-pt="fit">Fit to screen</button>
            <button type="button" class="btn" data-pt="decision" aria-pressed="false">Decision mode: off</button>
            <button type="button" class="btn ghost" data-pt="reset" hidden>Reset path</button>
          </div>
          <div class="pt-row" role="group" aria-label="Learning path">
            ${[['all', 'All'], ['S', 'Supervised path'], ['U', 'Unsupervised path'], ['RL', 'RL']].map(([k, t]) => `<button type="button" class="chip" data-ptpath="${k}">${t}</button>`).join('')}
          </div>
          <div class="pt-row" role="group" aria-label="Lectures">
            <span class="pt-lab">Lectures</span>
            ${Array.from({ length: 11 }, (_, i) => `<button type="button" class="chip" data-ptlec="${i + 1}" aria-pressed="false">L${i + 1}</button>`).join('')}
            <button type="button" class="chip ghostchip" data-ptlec="none">Any</button>
          </div>
          <div class="pt-row">
            <input class="search pt-search" type="search" placeholder="Search nodes (e.g. TF-IDF, silhouette, Gini)…" aria-label="Search the tree">
            <span class="pt-legend">${Object.entries(TAGS).map(([k, t]) => `<span class="pt-tag t-${k}">${k}</span> ${t}`).join(' ')}</span>
          </div>
        </div>
        <div class="pt-view" tabindex="0" aria-label="Pipeline tree. Drag to pan, wheel or pinch to zoom."><div class="pt-canvas"></div></div>
        <p class="small muted pt-hint">Click a step or question to expand or collapse it; click a leaf for its definition and formula. Drag to pan, scroll or pinch to zoom.</p>
        <aside class="pt-panel" hidden aria-live="polite"></aside>`;
        const $ = s => el.querySelector(s);
        const view = $('.pt-view'), canvas = $('.pt-canvas'), panel = $('.pt-panel');

        /* ----- filtering, search and decision path ----- */
        function selfMatch(n) {
            const tags = PATHS[st.path];
            if (tags && !tags.includes(n.tag)) return false;
            return !st.lectures.size || n.lecture.some(l => st.lectures.has(l));
        }
        const memo = new Map();
        const visible = n => {
            if (n === tree) return true;
            if (!memo.has(n.id)) memo.set(n.id, selfMatch(n) || n.children.some(visible));
            return memo.get(n.id);
        };
        const hit = n => !!st.q && (n.label + ' ' + n.detail + ' ' + n.formula).toLowerCase().includes(st.q);
        const hitBelow = new Map();
        const hasHitBelow = n => {
            if (!hitBelow.has(n.id)) hitBelow.set(n.id, n.children.some(c => hit(c) || hasHitBelow(c)));
            return hitBelow.get(n.id);
        };
        const expanded = n => !st.collapsed.has(n.id) || hasHitBelow(n);
        /* A node is dimmed when some question above it has a picked answer on a different branch. */
        function dimmed(n) {
            if (!st.decision) return false;
            for (let c = n, p = parent[n.id]; p; c = p, p = parent[p.id]) if (p.type === 'question' && st.picks[p.id] && st.picks[p.id] !== c.id) return true;
            return false;
        }
        function onPath(n) {
            if (!st.decision || dimmed(n)) return false;
            if (st.picks[n.id]) return true;
            for (let p = parent[n.id]; p; p = parent[p.id]) if (st.picks[p.id]) return true;
            return false;
        }

        function nodeHtml(n) {
            if (!visible(n)) return '';
            const kids = n.children.filter(visible);
            const open = kids.length > 0 && expanded(n);
            const cls = ['pt-card', 'k-' + n.type, hit(n) ? 'hit' : '', dimmed(n) ? 'dim' : '', onPath(n) ? 'on' : '', st.panel === n.id ? 'sel' : ''].join(' ');
            const marker = n.children.length ? `<span class="pt-pm" aria-hidden="true">${open ? '−' : '+'}</span>` : '';
            const picks = st.decision && n.type === 'question' ? `<span class="pt-answers">${n.children.filter(visible).map(c => `<button type="button" class="pt-ans${st.picks[n.id] === c.id ? ' picked' : ''}" data-pick="${esc(n.id)}" data-child="${esc(c.id)}">${esc(c.answer)}</button>`).join('')}</span>` : '';
            const card = `<div class="${cls}" data-id="${esc(n.id)}" role="button" tabindex="0" ${n.children.length ? `aria-expanded="${open}"` : ''}>
                ${n.answer ? `<span class="pt-via">${esc(n.answer)} →</span>` : ''}
                <span class="pt-head">${marker}<span class="pt-tag t-${n.tag}" title="${TAGS[n.tag]}">${n.tag}</span>${n.type === 'question' ? '<span class="pt-q">Q</span>' : ''}<span class="pt-label">${esc(n.label)}</span></span>
                <span class="pt-meta">L${n.lecture.join(', L')}${!open && kids.length ? ` · ${kids.length} hidden` : ''}</span>${picks}</div>`;
            return `<div class="pt-branch">${card}${open ? `<div class="pt-kids">${kids.map(nodeHtml).join('')}</div>` : ''}</div>`;
        }

        function draw() {
            memo.clear(); hitBelow.clear();
            canvas.innerHTML = nodeHtml(tree);
            el.querySelectorAll('[data-ptpath]').forEach(b => b.classList.toggle('on', b.dataset.ptpath === st.path));
            el.querySelectorAll('[data-ptlec]').forEach(b => {
                const on = b.dataset.ptlec === 'none' ? !st.lectures.size : st.lectures.has(Number(b.dataset.ptlec));
                b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
            });
            const d = $('[data-pt="decision"]');
            d.textContent = 'Decision mode: ' + (st.decision ? 'on' : 'off'); d.setAttribute('aria-pressed', String(st.decision));
            $('[data-pt="reset"]').hidden = !st.decision;
        }

        function showPanel(n) {
            st.panel = n ? n.id : null;
            if (!n) { panel.hidden = true; draw(); return; }
            panel.innerHTML = `<button type="button" class="pt-close" data-pt="close" aria-label="Close">×</button>
                <p class="eyebrow"><span class="pt-tag t-${n.tag}">${n.tag}</span> ${TAGS[n.tag]} · Lecture ${n.lecture.join(', ')}</p>
                <h4>${esc(n.label)}</h4><p>${esc(n.detail)}</p>${n.formula ? `<div class="pt-formula">${esc(n.formula)}</div>` : ''}
                <p class="small muted">Path: ${pathOf(n).map(p => esc(p.answer ? p.answer + ' → ' + p.label : p.label)).join(' › ')}</p>`;
            panel.hidden = false; draw();
        }
        const pathOf = n => { const a = []; for (let p = n; p; p = parent[p.id]) a.unshift(p); return a.slice(1); };

        /* ----- pan & zoom ----- */
        const v = { x: 16, y: 16, k: 1 };
        const apply = () => { canvas.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.k})`; };
        function zoomAt(px, py, f) {
            const k = Math.min(2.5, Math.max(0.05, v.k * f));
            v.x = px - (px - v.x) * (k / v.k); v.y = py - (py - v.y) * (k / v.k); v.k = k; apply();
        }
        function fit() {
            const w = canvas.offsetWidth, h = canvas.offsetHeight, vw = view.clientWidth, vh = view.clientHeight;
            v.k = Math.max(0.05, Math.min((vw - 24) / w, (vh - 24) / h, 1));
            v.x = Math.max(12, (vw - w * v.k) / 2); v.y = (vh - h * v.k) / 2; apply();
        }
        const ptrs = new Map(); let moved = false, pinch = null;
        const local = e => { const r = view.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
        view.addEventListener('pointerdown', e => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            ptrs.set(e.pointerId, local(e)); moved = false; pinch = null;
        });
        window.addEventListener('pointermove', e => {
            if (!ptrs.has(e.pointerId) || !el.isConnected) return;
            const prev = ptrs.get(e.pointerId), cur = local(e);
            ptrs.set(e.pointerId, cur);
            if (ptrs.size === 1) {
                if (!moved && Math.hypot(cur.x - prev.x, cur.y - prev.y) < 1) return;
                moved = true; v.x += cur.x - prev.x; v.y += cur.y - prev.y; apply();
            } else if (ptrs.size === 2) {
                const [a, b] = [...ptrs.values()], dist = Math.hypot(a.x - b.x, a.y - b.y), mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
                if (pinch) { zoomAt(mid.x, mid.y, dist / pinch.dist); v.x += mid.x - pinch.mid.x; v.y += mid.y - pinch.mid.y; apply(); }
                pinch = { dist, mid }; moved = true;
            }
        });
        const up = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) setTimeout(() => { moved = false; }, 0); };
        window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
        view.addEventListener('wheel', e => { e.preventDefault(); const p = local(e); zoomAt(p.x, p.y, Math.exp(-e.deltaY * 0.0015)); }, { passive: false });

        /* ----- events ----- */
        function toggle(n) {
            if (!n.children.length) return showPanel(n);
            if (st.collapsed.has(n.id) || !expanded(n)) st.collapsed.delete(n.id); else st.collapsed.add(n.id);
            save(); draw();
        }
        el.addEventListener('click', e => {
            if (moved) { e.preventDefault(); e.stopPropagation(); return; }
            const b = e.target.closest('button, .pt-card');
            if (!b || !el.contains(b)) return;
            const d = b.dataset;
            if (d.pick) {
                const q = d.pick;
                st.picks[q] = st.picks[q] === d.child ? undefined : d.child;
                if (st.picks[q]) { st.collapsed.delete(q); st.collapsed.delete(d.child); }
                draw(); return;
            }
            if (d.ptpath) { st.path = d.ptpath; save(); draw(); return; }
            if (d.ptlec) {
                if (d.ptlec === 'none') st.lectures.clear();
                else { const l = Number(d.ptlec); if (st.lectures.has(l)) st.lectures.delete(l); else st.lectures.add(l); }
                save(); draw(); return;
            }
            if (d.pt === 'expand') { st.collapsed.clear(); save(); draw(); return; }
            if (d.pt === 'collapse') { withKids.forEach(n => { if (n !== tree) st.collapsed.add(n.id); }); save(); draw(); fit(); return; }
            if (d.pt === 'fit') { fit(); return; }
            if (d.pt === 'decision') { st.decision = !st.decision; if (!st.decision) st.picks = {}; draw(); return; }
            if (d.pt === 'reset') { st.picks = {}; draw(); return; }
            if (d.pt === 'close') { showPanel(null); return; }
            if (d.id) toggle(byId[d.id]);
        });
        el.addEventListener('keydown', e => {
            const c = e.target.closest && e.target.closest('.pt-card');
            if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(byId[c.dataset.id]); }
            if (e.key === 'Escape' && !panel.hidden) showPanel(null);
        });
        $('.pt-search').addEventListener('input', e => { st.q = e.target.value.trim().toLowerCase(); draw(); });

        draw(); fit();
    };
})();
