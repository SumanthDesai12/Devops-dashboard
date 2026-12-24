"use strict";
/* DevOps Learning Dashboard — static copy of the Muse dashboard.
   The Muse dashboard is the source of truth for UI and text; this file
   mirrors its screens, wording and behaviour. The only difference is
   storage: progress, notes and quiz scores live in localStorage here
   instead of the Muse dashboard's database. */

const STORAGE_KEY = "devops-learning-dashboard-state-v2";
const LEGACY_KEY = "devops-learning-dashboard-progress-v1";
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

/* ---------- Icons (stroke style matching the Muse dashboard) ---------- */
const ICON_PATHS = {
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  git: '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
  container: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.2 4.2M14.2 14.2l4.2 4.2M18.4 5.6l-4.2 4.2M9.8 14.2l-4.2 4.2"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  workflow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  circle: '<circle cx="12" cy="12" r="10"/>',
  listChecks: '<path d="M3 17l2 2 4-4"/><path d="M3 7l2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
};
const TECH_ICONS = {
  linux: "terminal", git: "git", docker: "container", kubernetes: "wheel",
  aws: "cloud", terraform: "layers", cicd: "workflow", monitoring: "activity",
  sre: "shield", aiops: "brain",
};
function icon(name, size) {
  const s = size || 20;
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.book}</svg>`;
}

/* ---------- Data helpers ---------- */
const ALL = TECHNOLOGIES.flatMap((tech) =>
  tech.concepts.map((concept, index) => ({ tech, concept, index })));
const findConcept = (id) => ALL.find((r) => r.concept.id === id);
const findTech = (id) => TECHNOLOGIES.find((t) => t.id === id);

/* ---------- State (localStorage) ---------- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) || {};
  } catch (e) { /* fall through */ }
  // Carry over marks from the previous static version where ids still match.
  const migrated = {};
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY)) || {};
    for (const [id, status] of Object.entries(legacy)) {
      if (findConcept(id) && ["weak", "learning", "done"].includes(status)) {
        migrated[id] = { status, note: "", quizCorrect: 0, quizAttempts: 0, updatedAt: new Date(0).toISOString() };
      }
    }
  } catch (e) { /* ignore */ }
  return migrated;
}
let state = loadState();
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}
const rowOf = (id) => state[id];
const statusOf = (id) => (state[id] && state[id].status) || "none";
function upsert(id, patch) {
  const prev = state[id] || { status: "none", note: "", quizCorrect: 0, quizAttempts: 0 };
  state[id] = { ...prev, ...patch, updatedAt: new Date().toISOString() };
  saveState();
}

/* ---------- View state ---------- */
let view = { kind: "home" };
let searchQuery = "";
let confirmReset = false;
let openLevels = new Set(["Beginner"]);
let picked = null;
let showScenario = false;
let noteDraft = "";
let noteSaved = false;
let copiedCmd = null;

const app = document.getElementById("app");
const esc = (t) => String(t)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function statusIcon(status, size) {
  if (status === "done") return `<span class="status-done" role="img" aria-label="Done">${icon("checkCircle", size)}</span>`;
  if (status === "weak") return `<span class="status-weak" role="img" aria-label="Weak">${icon("alert", size)}</span>`;
  if (status === "learning") return `<span class="status-learning" role="img" aria-label="Learning">${icon("clock", size)}</span>`;
  return `<span class="status-none" role="img" aria-label="Not started">${icon("circle", size)}</span>`;
}
function progressBar(done, total, color) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  return `<div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${pct}% complete"><div style="width:${pct}%${color ? `;background:${color}` : ""}"></div></div>`;
}
function conceptRow(tech, concept, grouped, truncate) {
  const quiz = rowOf(concept.id);
  const meta = (grouped ? `${concept.minutes} min` : `${esc(tech.name)} · ${concept.minutes} min`) +
    (quiz && quiz.quizAttempts > 0 ? ` · quiz ${quiz.quizCorrect}/${quiz.quizAttempts}` : "");
  return `<li><button type="button" class="concept-row" data-open-concept="${esc(concept.id)}" aria-label="Open concept ${esc(concept.title)} in ${esc(tech.name)}">
    ${statusIcon(statusOf(concept.id))}
    <span class="main"><span class="title${truncate ? " truncate" : ""}">${esc(concept.title)}</span><span class="meta">${meta}</span></span>
    ${grouped ? "" : `<span class="mono level-pill level-${concept.level}">${concept.level.toUpperCase()}</span>`}
  </button></li>`;
}

/* ---------- Home ---------- */
function homeHtml() {
  const total = ALL.length;
  const done = ALL.filter((r) => statusOf(r.concept.id) === "done").length;
  const weak = ALL.filter((r) => statusOf(r.concept.id) === "weak");
  const learning = ALL.filter((r) => statusOf(r.concept.id) === "learning").length;
  const quizAttempts = Object.values(state).reduce((s, r) => s + (r.quizAttempts || 0), 0);
  const quizCorrect = Object.values(state).reduce((s, r) => s + (r.quizCorrect || 0), 0);

  const touched = Object.entries(state)
    .filter(([, r]) => r.status === "learning" || r.status === "weak")
    .sort((a, b) => String(b[1].updatedAt).localeCompare(String(a[1].updatedAt)));
  let continueRef = touched.length ? findConcept(touched[0][0]) : undefined;
  if (!continueRef) continueRef = ALL.find((r) => statusOf(r.concept.id) !== "done");

  const q = searchQuery.trim().toLowerCase();
  let results = [];
  if (q.length >= 2) {
    results = ALL.filter(({ tech, concept }) => {
      const haystack = [
        tech.name, concept.title, concept.summary, ...concept.points,
        ...(concept.detail
          ? [concept.detail.what, concept.detail.why, concept.detail.how,
             concept.detail.example, ...concept.detail.troubleshoot]
          : []),
        ...concept.commands.flatMap((c) => [c.cmd, c.does]),
      ].join(" ").toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    }).slice(0, 30);
  }

  const techCards = TECHNOLOGIES.map((tech) => {
    const tDone = tech.concepts.filter((c) => statusOf(c.id) === "done").length;
    const tWeak = tech.concepts.filter((c) => statusOf(c.id) === "weak").length;
    return `<button type="button" class="tech-card" data-open-tech="${esc(tech.id)}" aria-label="Open ${esc(tech.name)}, ${tech.concepts.length} topics, ${tDone} done">
      <span class="top">
        <span class="icon-tile" style="background:${tech.color}26;color:${tech.color}">${icon(TECH_ICONS[tech.id] || "book", 22)}</span>
        <span class="names"><span class="name">${esc(tech.name)}</span><span class="tagline">${esc(tech.tagline)}</span></span>
        <span class="chev">${icon("chevronRight", 18)}</span>
      </span>
      <span class="bottom">${progressBar(tDone, tech.concepts.length, tech.color)}<span class="count">${tech.concepts.length} topics · ${tDone} done</span></span>
      ${tWeak > 0 ? `<span class="weak-note">${icon("alert", 13)} ${tWeak} weak</span>` : ""}
    </button>`;
  }).join("");

  return `
  <header class="home-head">
    <h1>Study dashboard</h1>
    <p>${TECHNOLOGIES.length} technologies · ${total} topics, basic to advanced — each with a deep explanation, real example, commands, troubleshooting and tests.</p>
  </header>

  <section aria-label="Overall progress" class="progress-card">
    <div class="progress-top">
      <div>
        <p class="progress-big">${done}<span> / ${total} done</span></p>
        <p class="progress-sub">${learning} learning · ${weak.length} weak${quizAttempts > 0 ? ` · quiz ${quizCorrect}/${quizAttempts} correct` : ""}</p>
      </div>
      <p class="mono progress-pct">${total ? Math.round((done / total) * 100) : 0}%</p>
    </div>
    ${progressBar(done, total)}
    ${continueRef ? `<button type="button" class="continue-btn" data-open-concept="${esc(continueRef.concept.id)}">
      <span>${done === 0 && learning === 0 && weak.length === 0 ? "Start studying" : "Continue"}: ${esc(continueRef.tech.name)} · ${esc(continueRef.concept.title)}</span>
      ${icon("chevronRight", 20)}
    </button>` : ""}
    <button type="button" class="revision-btn${weak.length > 0 ? " has-weak" : ""}" data-open-revision>
      <span class="label">${icon("listChecks", 18)} ${weak.length > 0
        ? `Revision queue: ${weak.length} weak topic${weak.length === 1 ? "" : "s"}`
        : learning > 0 ? `Revision queue: ${learning} in progress` : "Revision queue"}</span>
      ${icon("chevronRight", 20)}
    </button>
  </section>

  <div class="search-wrap">
    <span class="search-icon">${icon("search", 18)}</span>
    <input id="searchInput" aria-label="Search concepts and commands" value="${esc(searchQuery)}" placeholder="Search concepts or commands, e.g. docker run -p">
    ${searchQuery ? `<button type="button" class="search-clear" data-clear-search aria-label="Clear search">${icon("x", 18)}</button>` : ""}
  </div>

  ${q.length >= 2 ? `
  <section aria-label="Search results" class="results">
    <p class="results-count">${results.length} result${results.length === 1 ? "" : "s"} for “${esc(searchQuery.trim())}”</p>
    <ul class="row-list">
      ${results.map(({ tech, concept }) => `<li><button type="button" class="concept-row" data-open-concept="${esc(concept.id)}">
        ${statusIcon(statusOf(concept.id))}
        <span class="main"><span class="title truncate">${esc(concept.title)}</span><span class="meta">${esc(tech.name)} · ${concept.level}</span></span>
        <span class="chev">${icon("chevronRight", 18)}</span>
      </button></li>`).join("")}
      ${results.length === 0 ? `<li class="empty-row">Nothing matches. Try a command or keyword like “volume”, “OIDC”, “rate”.</li>` : ""}
    </ul>
  </section>` : `
  <section aria-label="Technologies" class="tech-section">
    <div class="section-head"><h2>Technologies</h2><p>Tap one to open its topics</p></div>
    <div class="tech-grid">${techCards}</div>
  </section>`}

  <footer class="home-footer">
    ${confirmReset ? `<div class="reset-confirm">
      <span>Clear all progress, notes and quiz scores?</span>
      <button type="button" class="reset-yes" data-reset-yes>Yes, reset everything</button>
      <button type="button" class="reset-cancel" data-reset-cancel>Cancel</button>
    </div>` : `<button type="button" class="reset-link" data-reset>${icon("rotate", 15)} Reset all progress</button>`}
  </footer>`;
}

/* ---------- Technology ---------- */
function techHtml(techId) {
  const tech = findTech(techId);
  if (!tech) return `<button type="button" class="back-btn" data-back-home aria-label="All technologies">${icon("chevronLeft", 20)} All technologies</button><p class="not-found">Technology not found.</p>`;
  const done = tech.concepts.filter((c) => statusOf(c.id) === "done").length;
  const presentLevels = LEVELS.filter((level) => tech.concepts.some((c) => c.level === level));
  const allOpen = presentLevels.every((level) => openLevels.has(level));
  return `
  <button type="button" class="back-btn" data-back-home aria-label="All technologies">${icon("chevronLeft", 20)} All technologies</button>
  <header class="tech-head">
    <span class="icon-tile lg" style="background:${tech.color}26;color:${tech.color}">${icon(TECH_ICONS[tech.id] || "book", 26)}</span>
    <div><h1>${esc(tech.name)}</h1><p>${esc(tech.tagline)}</p></div>
  </header>
  <div class="tech-progress">${progressBar(done, tech.concepts.length, tech.color)}<span class="mono count">${done}/${tech.concepts.length}</span></div>
  <div class="topics-head"><h2>Topics</h2><button type="button" class="expand-btn" data-toggle-all>${allOpen ? "Collapse all" : "Expand all"}</button></div>
  ${presentLevels.map((level) => {
    const concepts = tech.concepts.filter((c) => c.level === level);
    const levelDone = concepts.filter((c) => statusOf(c.id) === "done").length;
    const open = openLevels.has(level);
    return `<section aria-label="${level} topics" class="level-group">
      <button type="button" class="level-toggle" data-toggle-level="${level}" aria-expanded="${open}" aria-label="${open ? "Collapse" : "Expand"} ${level} topics, ${concepts.length} topics, ${levelDone} done">
        <span class="mono level-pill level-${level}">${level.toUpperCase()}</span>
        <span class="meta">${concepts.length} topics · ${levelDone} done</span>
        <span class="chev">${icon("chevronDown", 18)}</span>
      </button>
      ${open ? `<ul class="row-list">${concepts.map((c) => conceptRow(tech, c, true, false)).join("")}</ul>` : ""}
    </section>`;
  }).join("")}`;
}

/* ---------- Revision ---------- */
function revisionHtml() {
  const weak = ALL.filter((r) => statusOf(r.concept.id) === "weak");
  const learning = ALL.filter((r) => statusOf(r.concept.id) === "learning");
  const group = (kind, label, rows) => rows.length === 0 ? "" : `
    <section aria-label="${label} concepts" class="revision-group ${kind}">
      <h2 class="mono">${label.toUpperCase()} · ${rows.length}</h2>
      <ul class="row-list">${rows.map(({ tech, concept }) => conceptRow(tech, concept, false, false)).join("")}</ul>
    </section>`;
  return `
  <button type="button" class="back-btn" data-back-home aria-label="Dashboard">${icon("chevronLeft", 20)} Dashboard</button>
  <h1 class="page-title">Revision queue</h1>
  <p class="page-sub">Concepts you marked weak or are still learning. Re-read, re-test, then mark done when it sticks.</p>
  ${weak.length === 0 && learning.length === 0 ? `
  <div class="revision-empty">
    <span class="icon">${icon("checkCircle", 32)}</span>
    <p class="big">Nothing in the queue</p>
    <p class="small">When a concept feels shaky, mark it weak and it will wait for you here.</p>
  </div>` : group("weak", "Weak", weak) + group("learning", "Learning", learning)}`;
}

/* ---------- Concept ---------- */
function conceptHtml(conceptId) {
  const ref = findConcept(conceptId);
  if (!ref) return `<p class="not-found">Concept not found.</p>`;
  const { tech, concept, index } = ref;
  const row = rowOf(concept.id);
  const status = statusOf(concept.id);
  const prev = tech.concepts[index - 1];
  const next = tech.concepts[index + 1];
  const revealed = picked !== null;

  return `<article>
  <button type="button" class="back-btn" data-back-tech="${esc(tech.id)}" aria-label="${esc(tech.name)}">${icon("chevronLeft", 20)} ${esc(tech.name)}</button>
  <div class="concept-meta">
    <span class="mono level-pill level-${concept.level}">${concept.level.toUpperCase()}</span>
    <span class="mono dim">${index + 1} of ${tech.concepts.length} · ${concept.minutes} min</span>
    ${row && row.quizAttempts > 0 ? `<span class="mono dim">quiz ${row.quizCorrect}/${row.quizAttempts}</span>` : ""}
  </div>
  <h1 class="concept-title">${esc(concept.title)}</h1>
  <p class="concept-summary">${esc(concept.summary)}</p>

  ${concept.detail ? `
  <section aria-label="Deep explanation" class="detail-section">
    <h2>${icon("book", 19)} Deep explanation</h2>
    <div class="deep-card">
      <div><h3 class="mono">WHAT IT IS</h3><p>${esc(concept.detail.what)}</p></div>
      <div><h3 class="mono">WHY IT MATTERS</h3><p>${esc(concept.detail.why)}</p></div>
      <div><h3 class="mono">HOW IT WORKS</h3><p>${esc(concept.detail.how)}</p></div>
    </div>
  </section>
  <section aria-label="Real production example" class="example-card">
    <h2>${icon("building", 18)} Real production example</h2>
    <p>${esc(concept.detail.example)}</p>
  </section>` : ""}

  <section aria-label="Key points" class="detail-section" style="margin-top:1.5rem">
    <h2>${icon("lightbulb", 19)} Key points</h2>
    <ul class="key-points">${concept.points.map((p) => `<li><span class="dot" style="background:${tech.color}"></span><span>${esc(p)}</span></li>`).join("")}</ul>
  </section>

  <section aria-label="Commands" class="detail-section">
    <h2>${icon("terminal", 19)} Commands</h2>
    <div class="commands">${concept.commands.map((command) => `
      <div class="command">
        <div class="cmd-row">
          <code class="mono"><span class="prompt">$ </span>${esc(command.cmd)}</code>
          <button type="button" class="copy-btn${copiedCmd === command.cmd ? " copied" : ""}" data-copy="${esc(command.cmd)}" aria-label="Copy command: ${esc(command.cmd)}">${icon(copiedCmd === command.cmd ? "check" : "copy", 17)}</button>
        </div>
        <p class="does">${esc(command.does)}</p>
        ${command.args && command.args.length ? `<dl>${command.args.map(([flag, meaning]) => `<div><dt class="mono">${esc(flag)}</dt><dd>${esc(meaning)}</dd></div>`).join("")}</dl>` : ""}
      </div>`).join("")}
    </div>
  </section>

  <section aria-label="Common mistakes" class="mistakes-card">
    <h2>${icon("alert", 18)} Common mistakes</h2>
    <ul>${concept.mistakes.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
  </section>

  ${concept.detail && concept.detail.troubleshoot.length ? `
  <section aria-label="Troubleshooting playbook" class="plain-card">
    <h2>${icon("wrench", 18)} Troubleshooting playbook</h2>
    <ol class="troubleshoot">${concept.detail.troubleshoot.map((step, i) => `<li><span class="mono num">${i + 1}</span><span class="step">${esc(step)}</span></li>`).join("")}</ol>
  </section>` : ""}

  <section aria-label="Interview answer" class="plain-card">
    <h2>${icon("mic", 18)} 30-second interview answer</h2>
    <p>“${esc(concept.interview)}”</p>
  </section>

  <section aria-label="Test yourself" class="detail-section">
    <h2>${icon("target", 19)} Test yourself</h2>
    <div class="quiz-card">
      <p class="quiz-q">${esc(concept.quiz.q)}</p>
      <div class="quiz-options">${concept.quiz.options.map((option, i) => {
        const isAnswer = i === concept.quiz.answer;
        const isPicked = i === picked;
        const cls = revealed && isAnswer ? " correct" : revealed && isPicked ? " wrong" : "";
        return `<button type="button" class="quiz-option${cls}" data-quiz="${i}" ${revealed ? "disabled" : ""} aria-label="Answer option: ${esc(option)}">
          <span class="mono letter">${String.fromCharCode(65 + i)}</span>
          <span class="opt">${esc(option)}</span>
          ${revealed && isAnswer ? `<span class="mark-good">${icon("checkCircle", 19)}</span>` : ""}
          ${revealed && isPicked && !isAnswer ? `<span class="mark-bad">${icon("x", 19)}</span>` : ""}
        </button>`;
      }).join("")}</div>
      ${revealed ? `<div class="quiz-result">
        <p class="verdict ${picked === concept.quiz.answer ? "good" : "bad"}">${picked === concept.quiz.answer ? "Correct." : "Not quite."}</p>
        <p class="why">${esc(concept.quiz.why)}</p>
        <button type="button" class="pill-btn outline" data-quiz-retry>${icon("rotate", 15)} Try again</button>
      </div>` : ""}
    </div>
    <div class="scenario-card">
      <p class="mono kicker">SCENARIO</p>
      <p class="q">${esc(concept.scenario.q)}</p>
      ${showScenario
        ? `<p class="a">${esc(concept.scenario.answer)}</p>`
        : `<button type="button" class="pill-btn filled" data-reveal-scenario>${icon("eye", 16)} Reveal answer</button>`}
    </div>
  </section>

  <section aria-label="Your note" class="detail-section">
    <h2 style="font-size:1.125rem">Your note</h2>
    <textarea id="noteInput" class="note-area" rows="3" maxlength="2000" aria-label="Your note for ${esc(concept.title)}" placeholder="Memory line, doubt, or example in your own words…">${esc(noteDraft)}</textarea>
    <button type="button" class="save-note" data-save-note ${noteDraft === ((row && row.note) || "") ? "disabled" : ""}>${noteSaved ? "Saved" : "Save note"}</button>
  </section>

  <section aria-label="Mark progress" class="mark-section">
    <h2>How solid is this?</h2>
    <div class="mark-grid">
      <button type="button" class="mark-btn weak${status === "weak" ? " active" : ""}" data-set-status="weak" aria-pressed="${status === "weak"}">${icon("alert", 17)} Weak</button>
      <button type="button" class="mark-btn learning${status === "learning" ? " active" : ""}" data-set-status="learning" aria-pressed="${status === "learning"}">${icon("clock", 17)} Learning</button>
      <button type="button" class="mark-btn done${status === "done" ? " active" : ""}" data-set-status="done" aria-pressed="${status === "done"}">${icon("checkCircle", 17)} Done</button>
    </div>
  </section>

  <nav aria-label="Previous and next concept" class="prev-next">
    ${prev ? `<button type="button" data-open-concept="${esc(prev.id)}"><span class="dir">${icon("chevronLeft", 14)} Previous</span><span class="t">${esc(prev.title)}</span></button>` : "<span></span>"}
    ${next ? `<button type="button" class="next" data-open-concept="${esc(next.id)}"><span class="dir">Next ${icon("chevronRight", 14)}</span><span class="t">${esc(next.title)}</span></button>` : ""}
  </nav>
  </article>`;
}

/* ---------- Render + events ---------- */
function render(keepScroll) {
  const y = window.scrollY;
  app.className = `page view-${view.kind}`;
  app.innerHTML =
    view.kind === "home" ? homeHtml() :
    view.kind === "tech" ? techHtml(view.techId) :
    view.kind === "revision" ? revisionHtml() :
    conceptHtml(view.conceptId);
  if (keepScroll) window.scrollTo(0, y);
  else window.scrollTo(0, 0);
  const search = document.getElementById("searchInput");
  if (search && document.activeElement !== search && searchQuery) {
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
}
function openTech(techId) {
  const tech = findTech(techId);
  // Only the first unfinished level starts open, so the topic list stays short.
  const firstOpen = tech
    ? LEVELS.find((level) => tech.concepts.some((c) => c.level === level && statusOf(c.id) !== "done")) || "Beginner"
    : "Beginner";
  openLevels = new Set([firstOpen]);
  view = { kind: "tech", techId };
  render();
}
function openConcept(conceptId) {
  picked = null;
  showScenario = false;
  noteSaved = false;
  copiedCmd = null;
  noteDraft = (rowOf(conceptId) && rowOf(conceptId).note) || "";
  view = { kind: "concept", conceptId };
  render();
}

app.addEventListener("click", (event) => {
  const el = event.target.closest("[data-open-tech],[data-open-concept],[data-open-revision],[data-back-home],[data-back-tech],[data-clear-search],[data-reset],[data-reset-yes],[data-reset-cancel],[data-toggle-level],[data-toggle-all],[data-copy],[data-quiz],[data-quiz-retry],[data-reveal-scenario],[data-save-note],[data-set-status]");
  if (!el) return;
  const d = el.dataset;
  if (d.openTech) openTech(d.openTech);
  else if (d.openConcept) openConcept(d.openConcept);
  else if ("openRevision" in d) { view = { kind: "revision" }; render(); }
  else if ("backHome" in d) { view = { kind: "home" }; render(); }
  else if (d.backTech) { view = { kind: "tech", techId: d.backTech }; render(); }
  else if ("clearSearch" in d) { searchQuery = ""; render(true); }
  else if ("reset" in d) { confirmReset = true; render(true); }
  else if ("resetCancel" in d) { confirmReset = false; render(true); }
  else if ("resetYes" in d) {
    state = {}; saveState();
    try { localStorage.removeItem(LEGACY_KEY); } catch (e) { /* ignore */ }
    confirmReset = false; render(true);
  }
  else if (d.toggleLevel) {
    if (openLevels.has(d.toggleLevel)) openLevels.delete(d.toggleLevel);
    else openLevels.add(d.toggleLevel);
    render(true);
  }
  else if ("toggleAll" in d) {
    const tech = findTech(view.techId);
    const present = tech ? LEVELS.filter((l) => tech.concepts.some((c) => c.level === l)) : [];
    openLevels = present.every((l) => openLevels.has(l)) ? new Set() : new Set(present);
    render(true);
  }
  else if (d.copy !== undefined && el.hasAttribute("data-copy")) {
    const cmd = d.copy;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(() => {
        copiedCmd = cmd; render(true);
        setTimeout(() => { if (copiedCmd === cmd) { copiedCmd = null; render(true); } }, 1600);
      }).catch(() => { copiedCmd = null; });
    }
  }
  else if (d.quiz !== undefined && el.hasAttribute("data-quiz")) {
    if (picked !== null) return;
    picked = Number(d.quiz);
    const ref = findConcept(view.conceptId);
    if (ref) {
      const row = rowOf(ref.concept.id) || { quizCorrect: 0, quizAttempts: 0 };
      upsert(ref.concept.id, {
        quizAttempts: (row.quizAttempts || 0) + 1,
        quizCorrect: (row.quizCorrect || 0) + (picked === ref.concept.quiz.answer ? 1 : 0),
      });
    }
    render(true);
  }
  else if ("quizRetry" in d) { picked = null; render(true); }
  else if ("revealScenario" in d) { showScenario = true; render(true); }
  else if ("saveNote" in d) {
    upsert(view.conceptId, { note: noteDraft });
    noteSaved = true; render(true);
  }
  else if (d.setStatus) {
    const current = statusOf(view.conceptId);
    upsert(view.conceptId, { status: current === d.setStatus ? "none" : d.setStatus });
    render(true);
  }
});

app.addEventListener("input", (event) => {
  if (event.target.id === "searchInput") {
    searchQuery = event.target.value;
    render(true);
  } else if (event.target.id === "noteInput") {
    noteDraft = event.target.value;
    noteSaved = false;
    const btn = app.querySelector("[data-save-note]");
    if (btn) {
      const saved = (rowOf(view.conceptId) && rowOf(view.conceptId).note) || "";
      btn.disabled = noteDraft === saved;
      btn.textContent = "Save note";
    }
  }
});

render();
