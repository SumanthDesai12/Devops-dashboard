# DevOps Learning Dashboard

A personal study dashboard for DevOps, Cloud and AIOps interview preparation —
**176 topics across 10 sections**, ordered basic to advanced, in one static site
with no build step.

## Sections & topic counts

| Section | Topics |
| --- | ---: |
| Linux | 18 |
| Git | 16 |
| Docker | 19 |
| Kubernetes | 20 |
| AWS | 24 |
| Terraform | 16 |
| CI/CD | 16 |
| Monitoring | 16 |
| SRE | 15 |
| AIOps & GenAI | 16 |
| **Total** | **176** |

## Features

- Clean home page with just the 10 technology cards (topic counts and
  progress) — topics appear only after clicking a technology, grouped
  Beginner → Intermediate → Advanced
- Search across topic names, summaries and commands (try `OIDC`, `docker run`, `HPA`)
- Each topic page has structured fields: summary, key points, a command/example
  with notes, common mistakes, a 30-second interview-answer guide, and a
  scenario question
- Mark topics **Weak / Learning / Done** — saved in your browser via `localStorage`
- Overall progress bar (done / total) and per-section counts
- Revision queue that automatically collects your Weak topics
- Responsive layout for phone and laptop; dark theme

## Tech stack

- Plain HTML, CSS and vanilla JavaScript — no framework, no build step
- `data.js` holds the topic catalogue; `app.js` renders the UI and manages
  progress in `localStorage`

## Project structure

```
devops-learning-dashboard/
├── index.html    # page structure
├── styles.css    # styling (responsive, dark theme)
├── app.js        # search, navigation, progress, revision queue
├── data.js       # 176 topics with structured study fields
├── README.md
└── .gitignore
```

## Run locally

No install needed. From the project folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

(On some systems the command is `python3 -m http.server 8000`. You can also just
open `index.html` directly in a browser.)

## Deploy with GitHub Pages

1. Push this repository to GitHub (public repo, branch `main`).
2. On GitHub, open the repo → **Settings** → **Pages**.
3. Under "Build and deployment", set **Source** to **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then **Save**.
5. After a minute or two the site is live at
   `https://<your-username>.github.io/devops-learning-dashboard/`

## Roadmap

- [ ] Deepen each topic: full explanations, argument-by-argument command breakdowns
- [ ] MCQ test per topic with instant feedback
- [ ] Personal notes per topic
- [ ] Hands-on lab links (Docker, Kubernetes, Terraform, AWS)
- [ ] Spaced-repetition revision based on Weak marks
- [ ] Export/import progress as JSON

## Honest note

This is a **learning project**, built as a personal study system while preparing
for DevOps / Cloud / SRE roles. Topic summaries are study scaffolding — short
structured prompts to learn from and expand — not production documentation.
Progress data never leaves your browser.
