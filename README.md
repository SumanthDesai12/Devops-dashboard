# DevOps Learning Dashboard

A personal study dashboard for DevOps, Cloud and AIOps interview preparation —
**176 topics across 10 technologies**, ordered basic to advanced, in one static
site with no build step.

> **Source of truth:** the Muse dashboard (DevOps Learning Dashboard space).
> This GitHub / laptop copy is synced to it — same UI, same technology cards,
> same topic titles, order, levels and deep text. Change content in the Muse
> dashboard first, then regenerate `data.js` from it; don't hand-edit topic
> text here. The only difference is storage: progress, notes and quiz scores
> are saved in your browser (`localStorage`) here, so they don't sync with the
> Muse dashboard.

## Technologies & topic counts

| Technology | Topics |
| --- | ---: |
| Linux | 18 |
| Git & GitHub | 16 |
| Docker | 19 |
| Kubernetes | 20 |
| AWS Cloud | 24 |
| Terraform | 16 |
| CI/CD | 16 |
| Monitoring & Observability | 16 |
| SRE | 15 |
| AIOps & GenAI | 16 |
| **Total** | **176** |

## Features

- Clean home page: overall progress, Continue / Start studying, revision
  queue, search, and just the 10 technology cards — topics appear only after
  opening a technology, grouped Beginner → Intermediate → Advanced
  (collapsible, with Expand all / Collapse all)
- Search across concepts and commands (try `OIDC`, `docker run -p`, `volume`)
- Each of the 176 topics is a deep dive: summary, deep explanation
  (what it is, why it matters, how it works), a real production example,
  key points, commands with copy button and every argument explained,
  common mistakes, an ordered troubleshooting playbook, a 30-second
  interview answer, an MCQ test with instant feedback, and a scenario
  question with reveal-answer
- Mark topics **Weak / Learning / Done**, add a personal note per topic, and
  track quiz scores — all saved in your browser via `localStorage`
- Revision queue that collects your Weak and Learning topics
- Previous / next topic navigation, light and dark mode following your
  system setting, responsive phone-first layout

## Tech stack

- Plain HTML, CSS and vanilla JavaScript — no framework, no build step
- `data.js` holds the topic catalogue (generated from the Muse dashboard);
  `app.js` renders the UI and manages progress in `localStorage`

## Project structure

```
devops-learning-dashboard/
├── index.html    # page shell
├── styles.css    # styling (mirrors the Muse dashboard theme)
├── app.js        # screens, search, quiz, notes, progress, revision queue
├── data.js       # 176 topics, generated from the Muse dashboard
├── README.md
└── .gitignore
```

## Run locally

No install needed. From the project folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

(On some systems the command is `python3 -m http.server 8000`. You can also
just open `index.html` directly in a browser. After pulling an update, hard
refresh with Ctrl+Shift+R so the browser doesn't serve a cached old version.)

## Deploy with GitHub Pages

1. Push this repository to GitHub (public repo, branch `main`).
2. On GitHub, open the repo → **Settings** → **Pages**.
3. Under "Build and deployment", set **Source** to **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then **Save**.
5. After a minute or two the site is live at
   `https://<your-username>.github.io/devops-learning-dashboard/`

## Roadmap

- [x] Deepen each topic: full explanations, argument-by-argument command breakdowns
- [x] MCQ test per topic with instant feedback
- [x] Personal notes per topic
- [x] Sync UI and content with the Muse dashboard (source of truth)
- [ ] Hands-on lab links (Docker, Kubernetes, Terraform, AWS)
- [ ] Spaced-repetition revision based on Weak marks
- [ ] Export/import progress as JSON

## Honest note

This is a **learning project**, built as a personal study system while
preparing for DevOps / Cloud / SRE roles. Topic content is written as a
personal study system — deep explanations to learn from and revise — not
official vendor documentation; always verify commands against current docs
before production use. Progress data never leaves your browser.
