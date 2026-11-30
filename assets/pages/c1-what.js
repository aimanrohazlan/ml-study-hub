/* Chapter 1 lesson: What machine learning is */
ML.page("c1-what", {
 "story": {
  "t": "Writing rules vs learning them",
  "html": "<p>Try writing rules to catch spam: \"if the email contains <em>FREE</em>, block it\". Spammers switch to <em>FR3E</em>, and you write another rule, then another. A machine learning filter turns the job around: you give it thousands of emails already labelled spam or not, and it <strong>learns the rules from the data</strong>. When spammers change tactics, you retrain on new examples instead of rewriting code. That shift from hand-written rules to learned patterns is the whole subject.</p>"
 },
 "tabs": [
  {
   "t": "Core idea",
   "html": "<p class=\"lead\">Machine learning (ML) is the science (and art) of programming computers so they can <strong>learn from data</strong> instead of following rules a human wrote out one by one.</p>"
  },
  {
   "t": "Two definitions you must be able to quote",
   "html": "<div class=\"two\">\n  <div class=\"card\"><span class=\"tag\">General · Arthur Samuel, 1959</span><p>\"The field of study that gives computers the ability to learn <strong>without being explicitly programmed</strong>.\"</p></div>\n  <div class=\"card\"><span class=\"tag\">Engineering · Tom Mitchell, 1997</span><p>\"A computer program is said to learn from <strong>experience E</strong> with respect to some <strong>task T</strong> and some <strong>performance measure P</strong>, if its performance on T, as measured by P, improves with experience E.\"</p></div>\n</div>"
  },
  {
   "t": "Traditional programming vs machine learning",
   "html": "<div class=\"vs\">\n  <div><h5>Traditional programming</h5><p><strong>Rules + Data → Output</strong></p><p class=\"small\">The programmer writes the rule explicitly, e.g. <code>IF temperature &gt; 30 THEN turn fan ON</code>.</p></div>\n  <div><h5>Machine learning</h5><p><strong>Data + desired outcome → Learned model</strong></p><p class=\"small\">The algorithm discovers the relationship from examples. The \"rule\" is the trained model.</p></div>\n</div>"
  },
  {
   "t": "The T-E-P formulation",
   "html": "<p>A system learns when <strong>performance P</strong> on <strong>task T</strong> improves through <strong>experience E</strong>.</p>\n<div class=\"tbl-wrap\"><table class=\"tbl\">\n<tr><th>Letter</th><th>Meaning</th><th>House-price example</th></tr>\n<tr><td><strong>T</strong> – Task</td><td>The real-world problem, stated as concretely as possible as an ML task (classification, regression…)</td><td>Predict house price</td></tr>\n<tr><td><strong>E</strong> – Experience</td><td>Consuming data samples so the algorithm learns patterns. Can be historical data in one go or fresh data as it arrives</td><td>Historical house sales data</td></tr>\n<tr><td><strong>P</strong> – Performance</td><td>A quantitative metric of how well T is done. Measured on training data <em>and</em> on unseen validation/test data</td><td>Prediction accuracy / error</td></tr>\n</table></div>\n\n<div class=\"callout key\"><span class=\"ttl\">Key idea</span>As the model learns from more appropriate data (E), its performance (P) on the task (T) should improve. If P doesn't improve with E, the system isn't learning.</div>\n\n<details class=\"check\"><summary>Check yourself: a spam filter improves as users flag more emails. Identify T, E and P.</summary>\n<div><p><strong>T</strong>: classify emails as spam / not spam. <strong>E</strong>: the emails users have flagged (labelled examples). <strong>P</strong>: the proportion of emails correctly classified (accuracy) on new emails.</p></div></details>\n\n<details class=\"check\"><summary>Check yourself: why is \"IF temperature &gt; 30 THEN fan ON\" not machine learning?</summary>\n<div><p>The rule was written by a human. Nothing is learned from data, and the program will not improve with more experience.</p></div></details>"
  }
 ],
 "widgets": [
  {
   "vis": "sorter",
   "cap": "Mitchell's definition: name the Task, the Experience and the Performance measure.",
   "cfg": {
    "title": "T, E or P?",
    "sub": "For a spam filter that learns from labelled emails, classify each phrase.",
    "cats": [
     "Task T",
     "Experience E",
     "Performance P"
    ],
    "items": [
     [
      "Classifying incoming emails as spam or not spam",
      0,
      "What the program must do."
     ],
     [
      "10,000 past emails labelled by users",
      1,
      "The data it learns from."
     ],
     [
      "Percentage of emails correctly classified",
      2,
      "How improvement is measured."
     ],
     [
      "Users clicking \"report spam\"",
      1,
      "New labelled experience."
     ],
     [
      "Recall on spam emails",
      2,
      "A performance measure."
     ],
     [
      "Predicting the next move in a chess game",
      0,
      "A task (for a chess program)."
     ]
    ]
   }
  }
 ],
 "scenarios": [
  {
   "q": "A bank hard-codes \"flag any transfer over RM50,000\".",
   "ask": "Traditional programming or ML?",
   "a": "<strong>Traditional programming</strong>: a human wrote the rule (data + rules → answers). ML would learn which patterns signal fraud from labelled past transactions (data + answers → rules)."
  },
  {
   "q": "A program gets better at recommending songs as it logs more listening sessions.",
   "ask": "Identify T, E and P.",
   "a": "T = recommending songs; E = logged listening sessions and skips; P = the click-through or listen-through rate of recommendations."
  },
  {
   "q": "A thermostat follows a fixed schedule written by the owner.",
   "ask": "Is this machine learning?",
   "a": "<strong>No.</strong> Its performance does not improve with experience. A smart thermostat that learns the owner's habits would be ML."
  }
 ],
 "exam": [
  "Quote both definitions: Samuel (the ability to learn without being explicitly programmed) and Mitchell (T, E, P).",
  "Traditional programming: data + rules → output. ML: data + output → rules (a model).",
  "Have one example ready with T, E and P all labelled; examiners give a mark for each."
 ],
 "checks": [
  {
   "q": "A spam filter correctly classifies 1,840 of 2,000 test emails. What is P (as accuracy), and which part of T-E-P are the 2,000 emails?",
   "a": "P = 1,840/2,000 = <strong>92%</strong>. The test emails are used to <em>measure</em> P; the labelled training emails are E."
  }
 ]
});
