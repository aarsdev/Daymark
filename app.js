"use strict";

const $ = selector => document.querySelector(selector);

const app = $("#app");
const modal = $("#modal");
const config = window.DAYMARK_CONFIG;

const GUEST_KEY = "daymark.workspace.v1";

let db = null;
let user = null;
let cloudRevision = 0;
let cloudBlocked = false;
let pendingWrites = Promise.resolve();
let activeFilter = "all";
let toastTimer;
let switching = false;
let ready = false;

const ICONS = {
  desk:
    "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",

  library:
    "M4 4v16M8 4v16M12 4v16M16 5l5 14",

  review:
    "M4 7h14v13H4zM7 4h14v13M8 11h6M8 15h4",

  notes:
    "M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6" +
    "a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 3v18M11 8h6M11 12h5",

  search:
    "M18 18l4 4M19 10a8 8 0 1 1-16 0a8 8 0 0 1 16 0",

  arrow:
    "M4 12h16M14 6l6 6-6 6",

  back:
    "M20 12H4M10 6l-6 6 6 6",

  check:
    "M5 12l4 4L19 6",

  bookmark:
    "M6 3h12v18l-6-4-6 4z",

  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5" +
    "a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM7 3v4M17 3v4M3 10h18",

  close:
    "M6 6l12 12M18 6L6 18",

  plus:
    "M12 5v14M5 12h14",

  edit:
    "M4 16l12-12 4 4L8 20H4zM14 6l4 4",

  book:
    "M12 6Q7 2 3 5v14q4-3 9 1q5-4 9-1V5q-4-3-9 1zM12 6v14",

  spark:
    "M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z",

  trash:
    "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7",

  download:
    "M12 3v12M7 10l5 5 5-5M4 16v5h16v-5"
};

function icon(name, size = 19, filled = false) {
  return `
    <svg width="${size}" height="${size}"
         viewBox="0 0 24 24"
         fill="${filled ? "currentColor" : "none"}"
         stroke="currentColor"
         stroke-width="1.8"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">
      <path d="${ICONS[name] || ICONS.spark}"/>
    </svg>
  `;
}

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function uid() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) +
      Math.random().toString(36).slice(2);
}

function dateKey(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function dayAfter(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return dateKey(date);
}

function prettyDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function defaults() {
  return {
    name: "",
    goal: 3,
    completed: [],
    saved: [],
    notes: [],
    cards: [],
    activity: {},
    lastCourse: "space",
    attempts: 0,
    correct: 0
  };
}

function normalize(raw = {}) {
  if (!raw || typeof raw !== "object") {
    return defaults();
  }

  const fresh = defaults();

  return {
    ...fresh,

    name:
      typeof raw.name === "string"
        ? raw.name.slice(0, 40)
        : "",

    goal:
      Number.isInteger(raw.goal) &&
      raw.goal >= 1 &&
      raw.goal <= 20
        ? raw.goal
        : 3,

    completed:
      Array.isArray(raw.completed)
        ? raw.completed.filter(x => typeof x === "string")
        : [],

    saved:
      Array.isArray(raw.saved)
        ? raw.saved.filter(x => typeof x === "string")
        : [],

    notes:
      Array.isArray(raw.notes)
        ? raw.notes.filter(n =>
            n &&
            typeof n.id === "string" &&
            typeof n.title === "string" &&
            typeof n.body === "string"
          )
        : [],

    cards:
      Array.isArray(raw.cards)
        ? raw.cards.filter(c =>
            c &&
            typeof c.id === "string" &&
            typeof c.front === "string" &&
            typeof c.back === "string" &&
            typeof c.due === "string"
          )
        : [],

    activity:
      raw.activity && typeof raw.activity === "object"
        ? raw.activity
        : {},

    lastCourse:
      COURSES.some(c => c.id === raw.lastCourse)
        ? raw.lastCourse
        : "space",

    attempts:
      Number.isSafeInteger(raw.attempts)
        ? raw.attempts
        : 0,

    correct:
      Number.isSafeInteger(raw.correct)
        ? raw.correct
        : 0
  };
}

let state = defaults();

function toast(message) {
  clearTimeout(toastTimer);

  const el = $("#toast");
  el.textContent = message;
  el.classList.add("visible");

  toastTimer = setTimeout(() => {
    el.classList.remove("visible");
  }, 3200);
}

function warning(message = "") {
  $("#connection").textContent = message;
}

function showModal(title, body) {
  modal.innerHTML = `
    <div class="section-head">
      <h2>${esc(title)}</h2>
      <button class="icon-button"
              data-action="close"
              aria-label="Close">
        ${icon("close")}
      </button>
    </div>
    ${body}
  `;

  if (!modal.open) {
    modal.showModal();
  }

  modal.scrollTop = 0;

  const field = modal.querySelector(
    "input:not([type=file]), textarea"
  );

  if (field) field.focus();
}

function closeModal() {
  if (modal.open) modal.close();
}

function formError(message) {
  const el = modal.querySelector(".form-error");
  if (el) el.textContent = message;
}

/* ---------------- Storage ---------------- */

function loadGuest() {
  try {
    const raw = localStorage.getItem(GUEST_KEY);
    state = raw ? normalize(JSON.parse(raw)) : defaults();
  } catch {
    state = defaults();
    warning(
      "Local storage is unavailable or unreadable. " +
      "Export your work before leaving."
    );
  }
}

function persist() {
  const snapshot = JSON.parse(JSON.stringify(state));

  if (!user) {
    try {
      localStorage.setItem(
        GUEST_KEY,
        JSON.stringify(snapshot)
      );
    } catch {
      warning(
        "This browser could not save your workspace. " +
        "Export your data before closing this tab."
      );
    }

    return;
  }

  const owner = user.id;

  if (cloudBlocked) {
    warning(
      "Cloud saving is paused. Export your current work " +
      "before reloading to resolve the sync issue."
    );

    return;
  }

  pendingWrites = pendingWrites.then(async () => {
    if (
      cloudBlocked ||
      !user ||
      user.id !== owner
    ) return;

    const { data, error } = await db
      .from("workspaces")
      .update({
        payload: snapshot,
        revision: cloudRevision + 1,
        updated_at: new Date().toISOString()
      })
      .eq("user_id", owner)
      .eq("revision", cloudRevision)
      .select("revision")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      throw new Error(
        "Your workspace changed in another session."
      );
    }

    cloudRevision = data.revision;
  }).catch(error => {
    cloudBlocked = true;

    warning(
      "Cloud save paused: " + error.message +
      " Export your current work before reloading."
    );
  });
}

async function loadCloud(account) {
  await pendingWrites;

  const { data, error } = await db
    .from("workspaces")
    .select("payload,revision")
    .eq("user_id", account.id)
    .maybeSingle();

  if (error) throw error;

  if (data) {
    return {
      data: normalize(data.payload),
      revision: data.revision
    };
  }

  const initial = defaults();

  initial.name = String(
    account.user_metadata?.display_name || ""
  ).slice(0, 40);

  const result = await db
    .from("workspaces")
    .insert({
      user_id: account.id,
      payload: initial,
      revision: 0
    })
    .select("payload,revision")
    .single();

  if (result.error) throw result.error;

  return {
    data: normalize(result.data.payload),
    revision: result.data.revision
  };
}

async function activateSession(session) {
  if (switching) return;

  switching = true;
  ready = false;

  closeModal();

  app.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>Opening your workspace…</p>
    </div>
  `;

  try {
    await pendingWrites;

    warning();

    user = null;
    state = defaults();
    cloudBlocked = false;
    cloudRevision = 0;

    if (session?.user) {
      const cloud = await loadCloud(session.user);

      user = session.user;
      state = cloud.data;
      cloudRevision = cloud.revision;
    } else {
      loadGuest();
    }

    ready = true;
    render();
  } catch (error) {
    user = null;
    state = defaults();

    app.innerHTML = `
      <section class="panel empty">
        <h2>Could not open your cloud workspace</h2>
        <p>${esc(error.message)}</p>

        <div class="inline" style="justify-content:center">
          <button class="btn" data-action="retry-cloud">
            Retry
          </button>

          <button class="btn secondary"
                  data-action="logout">
            Return to local workspace
          </button>
        </div>
      </section>
    `;

    warning(
      "Your existing cloud data has not been overwritten."
    );
  } finally {
    switching = false;
  }
}

async function initialize() {
  $("#search-icon").innerHTML = icon("search", 18);

  if (!config.supabaseUrl || !config.supabaseKey) {
    await activateSession(null);
    return;
  }

  try {
    const module = await import(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
    );

    db = module.createClient(
      config.supabaseUrl,
      config.supabaseKey
    );

    const { data, error } = await db.auth.getSession();

    if (error) throw error;

    await activateSession(data.session);

    db.auth.onAuthStateChange((event, session) => {
      if (!["SIGNED_IN", "SIGNED_OUT"].includes(event)) {
        return;
      }

      setTimeout(() => {
        if (
          !switching &&
          (session?.user?.id || null) !== (user?.id || null)
        ) {
          activateSession(session);
        }
      }, 0);
    });

  } catch (error) {
    db = null;

    await activateSession(null);

    warning(
      "Cloud accounts are unavailable. " +
      "This is your separate local workspace."
    );
  }
}

/* ---------------- Learning state ---------------- */

function courseById(id) {
  return COURSES.find(c => c.id === id);
}

function lessonById(id) {
  for (const course of COURSES) {
    const lesson = course.lessons.find(l => l.id === id);

    if (lesson) return { course, lesson };
  }

  return null;
}

function completedCount(course) {
  return course.lessons.filter(l =>
    state.completed.includes(l.id)
  ).length;
}

function progressOf(course) {
  return Math.round(
    completedCount(course) / course.lessons.length * 100
  );
}

function nextLesson(course) {
  return course.lessons.find(l =>
    !state.completed.includes(l.id)
  );
}

function dueCards() {
  return state.cards
    .filter(c => c.due <= dateKey())
    .sort((a, b) => a.due.localeCompare(b.due));
}

function activityCount(date = dateKey()) {
  const value = state.activity[date];

  return Number.isSafeInteger(value)
    ? Math.max(0, value)
    : 0;
}

function recordActivity() {
  state.activity[dateKey()] = activityCount() + 1;
}

function recommendation() {
  const recent = courseById(state.lastCourse);

  if (recent && nextLesson(recent)) return recent;

  return COURSES.find(nextLesson) || COURSES[0];
}

function addCard(front, back, source = "", tomorrow = false) {
  const duplicate = state.cards.some(c =>
    c.front.trim().toLowerCase() === front.trim().toLowerCase() &&
    c.back.trim().toLowerCase() === back.trim().toLowerCase()
  );

  if (duplicate) return false;

  state.cards.push({
    id: uid(),
    front: front.trim(),
    back: back.trim(),
    source,
    due: tomorrow ? dayAfter(1) : dateKey(),
    interval: tomorrow ? 1 : 0,
    reviews: 0
  });

  return true;
}

/* ---------------- Shared UI ---------------- */

function pageHeading(title, description, extra = "") {
  return `
    <div class="page-heading">
      <div>
        <h1>${esc(title)}</h1>
        <p>${esc(description)}</p>
      </div>
      ${extra}
    </div>
  `;
}

function backLink(target, text) {
  return `
    <a href="#${target}" class="text-button back">
      ${icon("back", 17)}
      ${esc(text)}
    </a>
  `;
}

function empty(iconName, title, text, action = "") {
  return `
    <section class="panel empty">
      <div class="utility-icon">
        ${icon(iconName, 25)}
      </div>
      <h2>${esc(title)}</h2>
      <p>${esc(text)}</p>
      ${action}
    </section>
  `;
}

function progressBar(value) {
  return `
    <div class="progress"
         role="progressbar"
         aria-valuemin="0"
         aria-valuemax="100"
         aria-valuenow="${value}">
      <span style="width:${value}%"></span>
    </div>
  `;
}

function navigation(route) {
  const current = {
    course: "library",
    lesson: "library",
    note: "notes"
  }[route] || route;

  const items = [
    ["desk", "Desk"],
    ["library", "Library"],
    ["review", "Review"],
    ["notes", "Notebook"]
  ];

  const count = dueCards().length;

  $("#nav").innerHTML = items.map(([id, label]) => `
    <a href="#${id}"
       class="nav-item ${current === id ? "active" : ""}"
       ${current === id ? 'aria-current="page"' : ""}>
      ${icon(id, 18)}
      ${label}

      ${id === "review" && count
        ? `<span class="nav-count">${count}</span>`
        : ""}
    </a>
  `).join("");

  $("#avatar").textContent =
    (state.name || user?.email || "D")
      .trim()
      .charAt(0)
      .toUpperCase() || "D";
}

function courseCard(course) {
  const saved = state.saved.includes(course.id);
  const progress = progressOf(course);

  return `
    <article class="course-card">
      <a class="course-cover"
         href="#course/${course.id}"
         aria-label="Open ${esc(course.title)}">
        ${ART[course.art]}
      </a>

      <button class="icon-button save-course
                      ${saved ? "selected" : ""}"
              data-action="bookmark"
              data-id="${course.id}"
              aria-pressed="${saved}"
              aria-label="${saved ? "Unsave" : "Save"}
                          ${esc(course.title)}">
        ${icon("bookmark", 18, saved)}
      </button>

      <div class="course-content">
        <span class="small muted">
          ${esc(course.subject)}
        </span>

        <h3>
          <a href="#course/${course.id}">
            ${esc(course.title)}
          </a>
        </h3>

        <p>${esc(course.description)}</p>

        <div class="course-meta">
          <span>
            ${completedCount(course)} of
            ${course.lessons.length} lessons
          </span>
          <span>${progress}%</span>
        </div>

        ${progressBar(progress)}
      </div>
    </article>
  `;
}
