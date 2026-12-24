"use strict";
/* DevOps Learning Dashboard — static app, progress in localStorage. */
const STORAGE_KEY = "devops-learning-dashboard-progress-v1";

let activeSection = "All";
let searchQuery = "";
let currentTopicId = null;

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
  return section === "All" ? TOPICS : TOPICS.filter((t) => t.section === section);
}
function matchesSearch(topic) {
  if (!searchQuery) return true;
  const haystack = [topic.title, topic.section, topic.level, topic.summary, topic.command]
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

function renderNav() {
  const nav = $("sectionNav");
  const names = ["All", ...SECTIONS];
  nav.innerHTML = names.map((name) => {
    const count = topicsInSection(name).length;
    const done = topicsInSection(name).filter((t) => progress[t.id] === "done").length;
    const active = name === activeSection ? " active" : "";
    return `<button type="button" data-section="${escapeHtml(name)}" class="${active.trim()}">${escapeHtml(name)} <span class="count">${done}/${count}</span></button>`;
  }).join("");
  nav.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSection = btn.dataset.section;
      showList();
    });
  });
}

function renderProgress() {
  const done = TOPICS.filter((t) => progress[t.id] === "done").length;
  const pct = TOPICS.length ? Math.round((done / TOPICS.length) * 100) : 0;
  $("progressText").textContent = `${done} / ${TOPICS.length} done`;
  $("progressPct").textContent = `${pct}%`;
  $("progressFill").style.width = pct + "%";
}

function renderRevision() {
  const weak = TOPICS.filter((t) => progress[t.id] === "weak");
  $("revisionCount").textContent = weak.length;
  $("revisionList").innerHTML = weak.length
    ? weak.map((t) => `<li><button type="button" data-topic="${t.id}">${escapeHtml(t.title)}</button> <span class="muted">(${escapeHtml(t.section)})</span></li>`).join("")
    : `<li class="muted">Nothing weak right now. Mark a topic Weak and it lands here.</li>`;
  $("revisionList").querySelectorAll("button[data-topic]").forEach((btn) => {
    btn.addEventListener("click", () => openTopic(btn.dataset.topic));
  });
}

function renderList() {
  const visible = topicsInSection(activeSection).filter(matchesSearch);
  $("listTitle").textContent = searchQuery ? `Search: "${searchQuery}"` : (activeSection === "All" ? "All topics" : activeSection);
  $("listMeta").textContent = `${visible.length} topic${visible.length === 1 ? "" : "s"} · ordered basic to advanced`;
  $("emptyState").hidden = visible.length > 0;
  $("topicList").innerHTML = visible.map((t) => `
    <button type="button" class="topic-card" data-topic="${t.id}">
      <span class="eyebrow">${escapeHtml(t.section)} · ${escapeHtml(t.level)}</span>
      <h3>${escapeHtml(t.title)}</h3>
      <p>${escapeHtml(t.summary)}</p>
      <p style="margin-top:.6rem">${statusPill(progress[t.id])}</p>
    </button>`).join("");
  $("topicList").querySelectorAll("[data-topic]").forEach((card) => {
    card.addEventListener("click", () => openTopic(card.dataset.topic));
  });
}

function showList() {
  currentTopicId = null;
  $("topicDetail").hidden = true;
  $("topicListView").hidden = false;
  renderNav(); renderProgress(); renderRevision(); renderList();
}

function openTopic(id) {
  const topic = TOPICS.find((t) => t.id === id);
  if (!topic) return;
  currentTopicId = id;
  $("topicListView").hidden = true;
  $("topicDetail").hidden = false;
  $("detailSection").textContent = topic.section;
  $("detailLevel").textContent = topic.level;
  $("detailTitle").textContent = topic.title;
  $("detailSummary").textContent = topic.summary;
  $("detailKeyPoints").innerHTML = topic.keyPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
  $("detailCommand").textContent = topic.command;
  $("detailCommandNote").textContent = topic.commandNote;
  $("detailMistakes").innerHTML = topic.mistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
  $("detailInterview").textContent = topic.interview;
  $("detailScenario").textContent = topic.scenario;
  renderStatusButtons();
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
    renderStatusButtons(); renderNav(); renderProgress(); renderRevision();
  });
});

$("search").addEventListener("input", (event) => {
  searchQuery = event.target.value.trim();
  if (searchQuery) activeSection = "All";
  showList();
});
$("backBtn").addEventListener("click", showList);
$("resetBtn").addEventListener("click", () => {
  if (window.confirm("Reset all progress, including Weak/Learning/Done marks?")) {
    progress = {};
    saveProgress(progress);
    showList();
  }
});

showList();
