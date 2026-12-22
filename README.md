# Study hub: full-stack interview prep

A single-page study site covering JavaScript, React, TypeScript, Python, FastAPI, Postgres and Redis,
web APIs, system design, LLD, DSA, delivery, security, AI in apps, and behavioural interviews.

All 107 topics are written.
Each written topic has an intuition-first explanation, memory diagrams, a 30-second interview answer,
gotchas, where it shows up (real code, DSA, LLD, HLD), curated resources, and exercises with hidden
answers. A connection map links every topic to what it builds on, what it leads to, and where the same
idea appears elsewhere in the stack.

The page also has hover definitions for key terms, four colour themes, a built-in editor that runs
JavaScript, TypeScript, React (with a live preview), Python (via Pyodide) and SQL (real Postgres via PGlite),
per-topic notes, and progress tracking. Every runnable example on the site was run before it went in.

## Run it

It's static files with no build step: `index.html` (the page and half the topics), `topics-b.js`
(the other half, loaded by the page) and `sucrase.js` (the TypeScript/JSX compiler, loaded the first time
you run TS or React code). Deploy the repo to any static host (Vercel: framework preset "Other", no build
command, output directory `.`).

Progress, code and notes are saved in the browser's local storage.
