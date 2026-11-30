# Machine Learning Study Hub (TEB3123)

A static study website covering Chapters 1–9 (Lectures 1–11), built for the final exam.

Every lesson follows the same pattern:
**big story → concept tabs → interactive widget → scenario cards → exam lens → quick check → prev/next**.

Each chapter also has full revision notes, exam-style questions with model answers (★ = real past final-exam questions), and an MCQ self-check. Global pages: Final Exam Question Map, Test 2 Worked Answers, Cheat Sheet, Formula Sheet, Worked Calculations, Common Confusions, MCQ Simulator and Final Exam Strategy.

## Open it
Double-click `index.html`. It runs straight from the folder; no build step or server is needed. You need an internet connection for the fonts and the KaTeX maths renderer.

## How loading works
Only the table of contents (`assets/js/manifest.js`, about 11 KB) loads up front. Each page is its own file in `assets/pages/` and loads the first time you open it. The widgets (`assets/js/visuals.js`) load the first time a page needs one. After a page renders, the next page is prefetched in the background, so **Next →** opens instantly.

## Where things live
| File | What it holds |
|---|---|
| `assets/js/manifest.js` | Chapters, lesson titles and question counts (the navigation) |
| `assets/pages/c<N>-<lesson>.js` | One lesson: `story`, `tabs`, `widgets`, `scenarios`, `exam`, `checks` |
| `assets/pages/c<N>-notes.js` / `-subjective.js` / `-mcq.js` | Chapter notes, exam-style questions, MCQs |
| `assets/pages/pastyear.js`, `test2.js`, `cheat.js`, `formulas.js`, `calc.js`, `traps.js`, `strategy.js` | Global pages |
| `assets/js/visuals.js` | Interactive widgets (`ML.vis.<name>(el, cfg)`) |
| `assets/js/app.js` | Router, lazy loading, lesson layout, progress and quiz engine |
| `assets/css/main.css` | Styling (light and dark themes) |

To add an MCQ, append `{ "q": "Question", "o": ["A", "B", "C", "D"], "a": <index of correct option>, "e": "Explanation" }` to `items` in a chapter's `c<N>-mcq.js`. If you add a lesson or change a question count, update `manifest.js` to match.

Progress (learned lessons, scores, mistake bank, answer drafts) is stored in the browser's localStorage, so it is per device and per browser.
