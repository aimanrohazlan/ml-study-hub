/* Chapter 2 lesson: Data formats, sources & types */
ML.page("c2-sources", {
 "story": {
  "t": "Data arrives in many shapes",
  "html": "<p>Sales arrive as CSV exports, branch info comes from an SQL database, prices are scraped from HTML pages, an API returns JSON, and customer reviews are free text. Before any model, you must recognise each format and know how to read it into a table. The type of each column (numeric, categorical, text, date) also decides how you will engineer it later.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Format</th><th>Structure</th><th>Typical use</th><th>Notes</th></tr>\n<tr><td><strong>CSV</strong></td><td>Tabular (rows &amp; columns), comma-delimited</td><td>Standard ML datasets, Excel exports</td><td>One of the oldest and most widely available formats. Naturally tabular, so best for pandas.</td></tr>\n<tr><td><strong>JSON</strong></td><td>Nested key–value pairs</td><td>Web APIs, NoSQL DBs</td><td>Lightweight alternative to XML. Maps to Python <code>dict</code>. Hierarchical, so it needs flattening for ML.</td></tr>\n<tr><td><strong>XML</strong></td><td>Tag-based tree</td><td>Legacy enterprise systems</td><td>Outdated but still used. Verbose, and needs specific parsers.</td></tr>\n<tr><td><strong>SQL</strong></td><td>Relational tables</td><td>Enterprise data warehouses</td><td>Accessed via SQL queries or an ORM.</td></tr>\n</table></div>"
  },
  {
   "t": "XML components",
   "html": "<ol><li><strong>Tag</strong>: markup in angle brackets &lt; &gt;</li><li><strong>Content</strong>: data not inside tag syntax</li><li><strong>Element</strong>: logical construct with start/end tag (with or without attributes) or an empty tag</li><li><strong>Attribute</strong>: key–value pairs inside a start or empty tag</li></ol>"
  },
  {
   "t": "HTML & web scraping",
   "html": "<p>HTML is a markup language like XML, used by browsers to render pages. Its components are elements and tags such as <code>&lt;html&gt;</code> (whole document) and <code>&lt;body&gt;</code> (main rendered content).</p>\n<div class=\"flow arrows\"><span>1. Crawl<small>bot queries server with URLs, fetches pages</small></span><span>2. Scrape<small>extract info using regex, XPath, specific tags</small></span></div>"
  },
  {
   "t": "SQL in Python: two ways",
   "html": "<div class=\"vs\">\n<div><h5>Direct SQL queries</h5><p><code>sqlalchemy</code>, <code>pyodbc</code> (MS SQL Server, MySQL, Oracle…), and <code>sqlite3</code> for lightweight SQLite. The most common approach.</p></div>\n<div><h5>ORM (Object Relational Mapper)</h5><p>Relational data is mapped to objects and classes. <code>sqlalchemy</code> provides a high-level ORM interface.</p></div>\n</div>"
  },
  {
   "t": "Data types matter",
   "html": "<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Type</th><th>Example</th><th>Required preprocessing</th></tr>\n<tr><td>Numeric</td><td>Age 25, Price 99.99</td><td>Scaling, normalisation</td></tr>\n<tr><td>Categorical</td><td>Colour Red, Size Medium</td><td>Label encoding, one-hot encoding</td></tr>\n<tr><td>Text</td><td>\"Great product, highly recommend!\"</td><td>Tokenisation, stopword removal, TF-IDF</td></tr>\n<tr><td>Datetime</td><td>2026-09-22 14:30:00</td><td>Extract day, month, duration</td></tr>\n</table></div>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Past finals ask you to list FOUR common data formats. Make sure you can name more than four.",
   "cfg": {
    "title": "Structured, semi-structured or unstructured?",
    "cats": [
     "Structured",
     "Semi-structured",
     "Unstructured"
    ],
    "items": [
     [
      "SQL table of transactions",
      0,
      "Fixed rows and columns with a schema."
     ],
     [
      "JSON response from a REST API",
      1,
      "Nested key-value pairs, flexible schema."
     ],
     [
      "XML product catalogue",
      1,
      "Tagged hierarchy."
     ],
     [
      "CSV export of sales",
      0,
      "Flat tabular file."
     ],
     [
      "Customer review text",
      2,
      "Free text."
     ],
     [
      "CCTV images of number plates",
      2,
      "Pixels, no predefined fields."
     ],
     [
      "HTML web page",
      1,
      "Tagged markup; scrape it to extract the fields."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "A theme park has Cust_ID, Name, Purchase (RM) and Payment Method.",
   "ask": "Classify each attribute's data type.",
   "a": "Cust_ID: identifier (drop for modelling); Name: text/identifier (drop); Purchase: <strong>numeric continuous</strong>; Payment Method: <strong>categorical nominal</strong> (E-wallet, Debit, Credit, Cash)."
  },
  {
   "q": "Competitor prices are only on a website.",
   "ask": "How do you collect them?",
   "a": "<strong>Web scraping</strong>: fetch the HTML (requests) and parse the tags (BeautifulSoup), respecting the site's terms; or use an API if one exists."
  },
  {
   "q": "Branch data lives in MySQL.",
   "ask": "Two ways to bring it into Python?",
   "a": "A database connector with a cursor (execute SQL and fetch rows), or <code>pandas.read_sql(query, connection)</code> directly into a DataFrame."
  }
 ],
 "exam": [
  "\"List FOUR data formats\": CSV, JSON, XML, HTML, SQL databases, Excel, text, images, audio, video.",
  "Data types: numeric (discrete, continuous), categorical (nominal, ordinal), binary, text, temporal, image.",
  "Univariate, bivariate and multivariate data: give a sample dataset for each (May 2022)."
 ],
 "checks": [
  {
   "q": "A dataset has columns age, gender, rating (poor/fair/good), is_member (0/1), signup_date. Classify each.",
   "a": "age: numeric; gender: categorical nominal; rating: categorical <strong>ordinal</strong>; is_member: <strong>binary</strong>; signup_date: temporal."
  },
  {
   "q": "a web API returns nested customer orders. Which format, and what extra step before ML?",
   "a": "<p>JSON. It's hierarchical, so you must <strong>flatten</strong> it into a table, e.g. with <code>pd.json_normalize</code>.</p>"
  }
 ]
});
