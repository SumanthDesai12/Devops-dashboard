"use strict";
/* DevOps Learning Dashboard — static app, progress in localStorage.
   Home shows only the 10 technology cards; topics appear after
   clicking a technology (grouped Beginner / Intermediate / Advanced),
   or in search results while searching. */
const STORAGE_KEY = "devops-learning-dashboard-progress-v1";
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

let view = "home"; // "home" | "section" | "search" | "detail"
let activeSection = null;
let searchQuery = "";
let currentTopicId = null;
let detailReturn = { view: "home", section: null };
let viewBeforeSearch = { view: "home", section: null };

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
let progress = loadProgress(); // { topicId: "weak" | "learning" | "done" }

const $ = (id) => document.getElementById(id);

function topicsInSection(section) {
  return TOPICS.filter((t) => t.section === section);
}
function countByStatus(topics, status) {
  return topics.filter((t) => progress[t.id] === status).length;
}
function matchesSearch(topic) {
  const haystack = [topic.title, topic.section, topic.level, topic.summary,
    topic.what, topic.why, topic.how, topic.example,
    (topic.keyPoints || []).join(" "),
    (topic.commands || []).map((c) => c.cmd).join(" ")]
    .join(" ")
    .toLowerCase();
  return searchQuery.toLowerCase().split(/\s+/).every((word) => haystack.includes(word));
}
function statusPill(status) {
  if (!status) return "";
  const label = status[0].toUpperCase() + status.slice(1);
  return `<span class="pill ${status}">${label}</span>`;
}
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function topicRow(topic, showSection) {
  const meta = showSection ? `${escapeHtml(topic.section)} · ${escapeHtml(topic.level)}` : escapeHtml(topic.level);
  return `
    <button type="button" class="topic-row" data-topic="${topic.id}">
      <span class="topic-row-main">
        <span class="topic-row-title">${escapeHtml(topic.title)}</span>
        <span class="topic-row-meta">${meta}</span>
      </span>
      ${statusPill(progress[topic.id])}
    </button>`;
}
function bindTopicButtons(container) {
  container.querySelectorAll("[data-topic]").forEach((el) => {
    el.addEventListener("click", () => openTopic(el.dataset.topic));
  });
}

/* ---------- Home ---------- */
function renderHome() {
  // Continue: first Weak topic, else first Learning topic. Hidden if neither.
  const next =
    TOPICS.find((t) => progress[t.id] === "weak") ||
    TOPICS.find((t) => progress[t.id] === "learning");
  const card = $("continueCard");
  if (next) {
    card.hidden = false;
    card.innerHTML = `
      <div>
        <p class="eyebrow">Continue · ${escapeHtml(next.section)} · ${escapeHtml(next.level)}</p>
        <h2>${escapeHtml(next.title)}</h2>
        <p class="muted">Marked ${escapeHtml(progress[next.id])} — pick it back up.</p>
      </div>
      <button type="button" class="primary" data-topic="${next.id}">Continue</button>`;
    bindTopicButtons(card);
  } else {
    card.hidden = true;
    card.innerHTML = "";
  }

  // Revision queue: only when there are Weak topics.
  const weak = TOPICS.filter((t) => progress[t.id] === "weak");
  $("revisionSection").hidden = weak.length === 0;
  $("revisionCount").textContent = weak.length;
  $("revisionList").innerHTML = weak
    .map((t) => `<li><button type="button" data-topic="${t.id}">${escapeHtml(t.title)}</button> <span class="muted">(${escapeHtml(t.section)})</span></li>`)
    .join("");
  bindTopicButtons($("revisionList"));

  // The 10 technology cards — counts and progress only, no topics.
  $("techGrid").innerHTML = SECTIONS.map((name) => {
    const topics = topicsInSection(name);
    const done = countByStatus(topics, "done");
    const learning = countByStatus(topics, "learning");
    const weakCount = countByStatus(topics, "weak");
    const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;
    const bits = [`${done}/${topics.length} done`];
    if (learning) bits.push(`${learning} learning`);
    if (weakCount) bits.push(`${weakCount} weak`);
    return `
      <button type="button" class="tech-card" data-section="${escapeHtml(name)}">
        <span class="tech-card-head">
          <span class="tech-card-name">${escapeHtml(name)}</span>
          <span class="tech-card-count">${topics.length} topics</span>
        </span>
        <span class="progress-bar"><span class="progress-fill" style="width:${pct}%"></span></span>
        <span class="tech-card-meta">${bits.join(" · ")}${pct ? ` · ${pct}%` : ""}</span>
      </button>`;
  }).join("");
  $("techGrid").querySelectorAll("[data-section]").forEach((el) => {
    el.addEventListener("click", () => showSection(el.dataset.section));
  });
}

/* ---------- One technology ---------- */
function renderSection() {
  const topics = topicsInSection(activeSection);
  const done = countByStatus(topics, "done");
  $("sectionTitle").textContent = activeSection;
  $("sectionMeta").textContent =
    `${topics.length} topics · ${done} done · ordered basic to advanced`;
  $("sectionTopics").innerHTML = LEVELS.map((level) => {
    const inLevel = topics.filter((t) => t.level === level);
    if (!inLevel.length) return "";
    return `
      <h3 class="level-heading">${level} <span class="muted">(${inLevel.length})</span></h3>
      <div class="topic-rows">${inLevel.map((t) => topicRow(t, false)).join("")}</div>`;
  }).join("");
  bindTopicButtons($("sectionTopics"));
}

/* ---------- Search ---------- */
function renderSearch() {
  const visible = TOPICS.filter(matchesSearch);
  $("searchTitle").textContent = `Search: "${searchQuery}"`;
  $("searchMeta").textContent = `${visible.length} topic${visible.length === 1 ? "" : "s"} found`;
  $("searchEmpty").hidden = visible.length > 0;
  $("searchResults").innerHTML =
    `<div class="topic-rows">${visible.map((t) => topicRow(t, true)).join("")}</div>`;
  bindTopicButtons($("searchResults"));
}

/* ---------- Progress header ---------- */
function renderProgress() {
  const done = countByStatus(TOPICS, "done");
  const pct = TOPICS.length ? Math.round((done / TOPICS.length) * 100) : 0;
  $("progressText").textContent = `${done} / ${TOPICS.length} done`;
  $("progressPct").textContent = `${pct}%`;
  $("progressFill").style.width = pct + "%";
}

/* ---------- View switching ---------- */
function setView(next) {
  view = next;
  $("homeView").hidden = next !== "home";
  $("sectionView").hidden = next !== "section";
  $("searchView").hidden = next !== "search";
  $("topicDetail").hidden = next !== "detail";
  renderProgress();
}
function showHome() {
  activeSection = null;
  currentTopicId = null;
  renderHome();
  setView("home");
}
function showSection(name) {
  activeSection = name;
  currentTopicId = null;
  renderSection();
  setView("section");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function showSearch() {
  currentTopicId = null;
  renderSearch();
  setView("search");
}

function openTopic(id) {
  const topic = TOPICS.find((t) => t.id === id);
  if (!topic) return;
  if (view !== "detail") detailReturn = { view, section: activeSection };
  currentTopicId = id;
  $("detailSection").textContent = topic.section;
  $("detailLevel").textContent = topic.level;
  $("detailTitle").textContent = topic.title;
  $("detailSummary").textContent = topic.summary;
  $("detailWhat").textContent = topic.what || "";
  $("detailWhy").textContent = topic.why || "";
  $("detailHow").textContent = topic.how || "";
  $("detailExample").textContent = topic.example || "";
  $("detailKeyPoints").innerHTML = (topic.keyPoints || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("");
  $("detailCommands").innerHTML = (topic.commands || []).map((c) => `
    <div class="command-block">
      <pre><code>${escapeHtml(c.cmd)}</code></pre>
      ${(c.args && c.args.length) ? `<table class="args-table"><tbody>${c.args.map((a) =>
        `<tr><td><code>${escapeHtml(a.arg)}</code></td><td>${escapeHtml(a.meaning)}</td></tr>`).join("")}</tbody></table>` : ""}
    </div>`).join("");
  $("detailMistakes").innerHTML = (topic.mistakes || []).map((m) => `<li>${escapeHtml(m)}</li>`).join("");
  $("detailTroubleshooting").innerHTML = (topic.troubleshooting || []).map((m) => `<li>${escapeHtml(m)}</li>`).join("");
  $("detailInterview").textContent = topic.interview;
  $("detailScenario").textContent = topic.scenario;
  $("backBtn").textContent =
    detailReturn.view === "section" ? `← Back to ${detailReturn.section}` :
    detailReturn.view === "search" ? "← Back to search" : "← Back to technologies";
  renderStatusButtons();
  setView("detail");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderStatusButtons() {
  const status = progress[currentTopicId] || "";
  document.querySelectorAll(".status-btn").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.status === status && status !== "");
  });
  $("detailStatus").textContent = status
    ? `Marked as ${status}. Weak topics appear in your revision queue.`
    : "Not marked yet.";
}

document.querySelectorAll(".status-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!currentTopicId) return;
    if (btn.dataset.status) progress[currentTopicId] = btn.dataset.status;
    else delete progress[currentTopicId];
    saveProgress(progress);
    renderStatusButtons();
    renderProgress();
  });
});

$("search").addEventListener("input", (event) => {
  const wasSearching = searchQuery !== "";
  searchQuery = event.target.value.trim();
  if (searchQuery) {
    if (!wasSearching && view !== "detail") {
      viewBeforeSearch = { view, section: activeSection };
    }
    showSearch();
  } else if (viewBeforeSearch.view === "section" && viewBeforeSearch.section) {
    showSection(viewBeforeSearch.section);
  } else {
    showHome();
  }
});
$("sectionBackBtn").addEventListener("click", showHome);
$("backBtn").addEventListener("click", () => {
  if (detailReturn.view === "section" && detailReturn.section) showSection(detailReturn.section);
  else if (detailReturn.view === "search" && searchQuery) showSearch();
  else showHome();
});
$("resetBtn").addEventListener("click", () => {
  if (window.confirm("Reset all progress, including Weak/Learning/Done marks?")) {
    progress = {};
    saveProgress(progress);
    showHome();
  }
});

showHome();
