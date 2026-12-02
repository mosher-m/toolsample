# Workflow and LLM evaluation tools

Interactive demos of tools I've built for LLM evaluation, QA review, and workflow automation.

**Live site:** https://mosher-m.github.io/tools

Every demo here is a rebuilt mockup with fictional sample content and simplified logic. None of it contains client data, project specifications, or platform interfaces.

## The tools

| Tool | Original runs as | What it does |
| --- | --- | --- |
| Audit desk | Bookmarklet | Rates a task on seven quality dimensions, flags errors from a fixed taxonomy, and compiles consistent feedback to paste. |
| Review checklist | Bookmarklet | Walks a reviewer through each stage of a multi-step review, tracks progress, and turns unchecked items into notes. |
| Doc QA sidebar | Google Apps Script sidebar | Runs rule checks on a Google Doc draft and jumps to the sentence behind each finding. |
| QA checker | Web app on Netlify | Scores a response against its rubric with an LLM: batches the rubric to fit the context window, paces requests for rate limits, and switches provider on errors. |
| Screening parser | Browser tool | Turns a screening spec into rules, checks hard requirements automatically, and sends ambiguous cases to a person. |
| Duplicate filter | Chrome extension | Collapses near-duplicate messages in a busy team chat using in-browser embeddings (MiniLM via Transformers.js). |

## How the demos differ from the originals

- **QA checker** replays a pre-written run. It makes no live model calls.
- **Screening parser** uses a rule parser in place of the LLM step that reads the spec.
- **Duplicate filter** scores similarity by word overlap instead of embeddings.

## Files

```
index.html               page layout and copy
styles.css               shared styles, light and dark
js/common.js             small helpers used by every demo
js/audit-desk.js
js/review-checklist.js
js/doc-qa.js
js/qa-checker.js
js/screening-parser.js
js/duplicate-filter.js
```

Plain HTML, CSS, and JavaScript, with no build step or dependencies. Open `index.html` in a browser to run it locally.

Megan Mosher · megansmosher@gmail.com
