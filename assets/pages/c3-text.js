/* Chapter 3 lesson: Text features: BoW, TF-IDF & embeddings */
ML.page("c3-text", {
 "story": {
  "t": "Turning reviews into numbers",
  "html": "<p>Visitor reviews such as \"Very innovative project with a clear explanation\" must become vectors before a classifier can read them. <strong>Bag of Words</strong> counts words; <strong>TF-IDF</strong> down-weights words that appear everywhere (\"project\", \"the\") and boosts the distinctive ones (\"innovative\", \"confusing\"). Embeddings like word2vec go further and place \"good\" near \"great\". Clean the text first, or \"Project!\" and \"project\" become different words.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Text is hard because it is completely unstructured. We must turn sentences into numeric vectors.</p>"
  },
  {
   "t": "Preprocessing first",
   "html": "<p>1 tokenisation and lowercasing · 2 remove special characters · 3 contraction expansion · 4 remove stopwords · 5 correct spellings · 6 stemming · 7 lemmatisation.</p>"
  },
  {
   "t": "Bag of Words (BoW)",
   "html": "<p>Each document becomes a vector of size <strong>N</strong> = number of distinct words in the corpus, holding <strong>term frequencies</strong>. It's a \"bag\" because it ignores word position, syntax and semantics. Code: <code>CountVectorizer(min_df=0., max_df=1.)</code>.</p>"
  },
  {
   "t": "Bag of n-grams",
   "html": "<p>An n-gram is a sequence of n contiguous tokens. For \"machine learning model\":</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\"><tr><th>Unigrams</th><td>\"machine\", \"learning\", \"model\"</td></tr><tr><th>Bigrams</th><td>\"machine learning\", \"learning model\"</td></tr><tr><th>Trigrams</th><td>\"machine learning model\"</td></tr></table></div>\n<p>N-grams keep local word order and capture negations: \"not good\" is one bigram, whereas BoW splits it into \"not\" and \"good\". Use <code>ngram_range=(2,2)</code>. Up to order 3 is usually enough.</p>"
  },
  {
   "t": "TF-IDF",
   "html": "<p>Problem with BoW on big corpora: words frequent across <em>all</em> documents overshadow the others. TF-IDF adds a normalising factor. Words that occur everywhere are <strong>penalised</strong>, and words that distinguish documents get <strong>more weight</strong>. It was developed for ranking search-engine results.</p>\n$$\\text{tfidf}(t,d) = \\text{tf}(t,d)\\times \\text{idf}(t), \\qquad \\text{idf}(t)=\\log\\frac{N}{\\text{df}(t)}$$\n<p class=\"small muted\">t = term, N = total documents, df(t) = number of documents containing t. scikit-learn's <code>TfidfVectorizer</code> uses a smoothed version, idf = ln((1+N)/(1+df)) + 1, then L2-normalises each vector.</p>"
  },
  {
   "t": "Document similarity: cosine similarity",
   "html": "$$\\cos\\theta = \\frac{\\mathbf a\\cdot\\mathbf b}{\\lVert\\mathbf a\\rVert\\,\\lVert\\mathbf b\\rVert}$$\n<p>Vectors with similar orientation have an angle near 0°, so cos = 1 (very similar). An angle near 90° gives cos = 0 (not similar). Other metrics: BM25, Hellinger-Bhattacharya, Jaccard. Use it in search engines, document clustering and information retrieval. In the lecture, documents 0, 1, 4 were similar (animals) and 2, 3, 5 were similar (weather), and <strong>K-means</strong> recovered these groups without labels.</p>"
  },
  {
   "t": "Topic modelling: LDA",
   "html": "<p><strong>Latent Dirichlet Allocation</strong> is a generative probabilistic model. Each document is a <em>mixture of topics</em>, and each topic is a collection of weighted words. Each latent topic has a Dirichlet prior (similar to pLSI). The lecture found two topics, animals and weather.</p>"
  },
  {
   "t": "Word embeddings: word2vec",
   "html": "<p>Each word becomes a dense numeric vector <strong>learned from context</strong>. Words used in similar contexts (\"king\", \"queen\") get nearby vectors. word2vec is a popular neural-network-based model. Unlike BoW/TF-IDF, embeddings capture <strong>semantic meaning</strong>.</p>"
  }
 ],
 "widgets": [
  {
   "vis": "tfidf"
  }
 ],
 "scenarios": [
  {
   "q": "Three reviews; the word \"project\" appears in all three.",
   "ask": "Its IDF?",
   "a": "IDF = log(3/3) = <strong>0</strong>: it carries no distinguishing information, so TF-IDF zeroes it out."
  },
  {
   "q": "You need \"not good\" to be different from \"good\".",
   "ask": "Which representation helps?",
   "a": "<strong>Bag of n-grams</strong> (bigrams capture \"not good\"), or contextual embeddings."
  },
  {
   "q": "Feedback text must be classified Positive or Negative.",
   "ask": "FE for text, and FE for the numeric \"review length\"?",
   "a": "Text: <strong>TF-IDF</strong> vectors after cleaning. Numeric: <strong>scaling</strong> (z-score) or a log transform / binning of review length."
  }
 ],
 "exam": [
  "Four preprocessing steps: lowercase; remove punctuation, numbers and stop words; tokenise; stem or lemmatise.",
  "BoW vs TF-IDF (4 marks): BoW = raw counts, simple, but common words dominate and order is lost; TF-IDF = tf × log(N/df), down-weights common words and highlights distinctive ones. Both are sparse and ignore word order.",
  "Mention embeddings (word2vec) for semantic similarity and cosine similarity for comparing documents."
 ],
 "checks": [
  {
   "q": "4 documents. \"innovative\" appears 2 times in doc 1 (10 words) and occurs in 1 document overall. TF-IDF (natural log)?",
   "a": "TF = 2/10 = 0.2. IDF = ln(4/1) = 1.386. TF-IDF = 0.2 × 1.386 = <strong>0.277</strong>."
  },
  {
   "q": "a word appears in all 6 documents. What is its IDF with idf = log(N/df)?",
   "a": "<p>log(6/6) = log 1 = <strong>0</strong>. Its TF-IDF is 0 everywhere, because it doesn't help tell documents apart.</p>"
  },
  {
   "q": "why can BoW not tell \"good, not bad\" from \"bad, not good\"?",
   "a": "<p>Both contain the same words with the same counts. BoW ignores order. Bigrams (\"not bad\" vs \"not good\") would separate them.</p>"
  }
 ]
});
