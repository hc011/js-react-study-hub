# Study hub: full-stack interview prep

Live site: https://js-react-study-hub.vercel.app

Free interview prep for full-stack developers: 107 topics across JavaScript, React, TypeScript, Python, FastAPI, Postgres and Redis, web and APIs, system design, LLD and machine coding, DSA patterns, tooling, security, AI in apps and behavioural rounds. 932 exercises with worked answers, 583 interview questions with model answers, and a built-in editor that runs JavaScript, TypeScript, React, Python and SQL (a real Postgres) in the browser.

Every runnable example and exercise answer is executed before it's published: JavaScript in Node 22, Python 3.13, TypeScript, React 19 and a real Postgres database.

## Files

A plain static site; there's no build step on the host. Every file sits at the root so clean URLs work (`/closures` serves `closures.html`).

- `index.html`: home. `map.html`: the connection map. `about.html`, `privacy.html`, `contact.html`, `404.html`
- `<topic-id>.html`: one page per topic
- `dsa-problems.html`: the DSA problem list (99 questions with links, done ticks, notes and hidden explanations)
- `app.css`, `app.js`: shared styles and script (curriculum, glossary, editor and runners)
- `sucrase.js`: the TypeScript/JSX compiler, loaded the first time TS or React code runs
- `sitemap.xml`, `robots.txt`, `vercel.json` (clean URLs)

Old links like `/#closures` redirect to `/closures`.

## Request a topic or report a mistake

https://forms.gle/eSCR5EKRYJ2NFTyT8
