/* ===== Taskly: script.js ===== */
const $ = (id) => document.getElementById(id);

/* ---------- icons ---------- */
const P = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  calendar:
    "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  mail: "M3 5h18v14H3zM3 7l9 6 9-6",
  briefcase: "M3 7h18v13H3zM9 7V4h6v3M3 13h18",
  cap: "M2 9l10-5 10 5-10 5zM6 11.5V16c3 2.5 9 2.5 12 0v-4.5",
  heart:
    "M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  folder: "M3 6h6l2 2h10v11H3z",
  puzzle:
    "M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4H4v-4h2a2 2 0 1 0 0-4H4V6h6z",
  share: "M4 20v-3a8 8 0 0 1 8-8h6M14 4l6 5-6 5",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  send: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  left: "M15 6l-6 6 6 6",
  right: "M9 6l6 6-6 6",
  down: "M6 9l6 6 6-6",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  play: "M7 4v16l13-8z",
  pause: "M8 5v14M16 5v14",
  x: "M6 6l12 12M18 6 6 18",
  check: "M5 12l5 5 9-10",
  pin: "M12 17v5M8 3h8l-1 7 3 4H6l3-4z",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5",
  moon: "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z",
};
const ic = (n, s) =>
  `<svg class="i" viewBox="0 0 24 24"${s ? ` style="width:${s}px;height:${s}px"` : ""} aria-hidden="true"><path d="${P[n]}"/></svg>`;
document.querySelectorAll("i[data-ic]").forEach((e) => {
  e.outerHTML = ic(e.dataset.ic);
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9dcb6"/><stop offset="1" stop-color="#f4ead2"/></linearGradient></defs><rect width="800" height="500" fill="url(#s)"/><circle cx="640" cy="130" r="58" fill="#fbf3dc"/><path d="M0 300 190 190 320 270 470 170 620 260 800 200V380H0z" fill="#c9c7a2"/><path d="M0 340 150 260 300 330 460 250 640 330 800 270V400H0z" fill="#a9ae82"/><path d="M0 380 200 330 420 380 640 340 800 380V500H0z" fill="#8f9a6b"/><path d="M0 420Q200 395 400 420T800 410V500H0z" fill="#d9d4b0" opacity=".75"/><path d="M0 460Q200 430 420 455T800 440V500H0z" fill="#6f8352"/><g fill="#5f7a47"><ellipse cx="50" cy="400" rx="26" ry="90" transform="rotate(-25 50 400)"/><ellipse cx="110" cy="440" rx="22" ry="70" transform="rotate(20 110 440)"/><ellipse cx="20" cy="330" rx="20" ry="60" transform="rotate(-10 20 330)"/><ellipse cx="740" cy="410" rx="26" ry="85" transform="rotate(28 740 410)"/><ellipse cx="690" cy="450" rx="22" ry="65" transform="rotate(-20 690 450)"/></g></svg>`;
document.documentElement.style.setProperty(
  "--land",
  'url("assets/serene-landscape.png")',
);

/* ---------- helpers ---------- */
const key = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (k) => new Date(k + "T00:00:00");
const us = (k) => {
  const d = parse(k);
  return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
};
const tm = (d) =>
  d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const T = () => key(new Date());
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const load = (k, d) => {
  try {
    const v = localStorage.getItem(TASKLY_NS + k);
    return v ? JSON.parse(v) : d;
  } catch (e) {
    return d;
  }
};
const store = (k, v) => {
  try {
    localStorage.setItem(TASKLY_NS + k, JSON.stringify(v));
  } catch (e) {}
};

function toast(m) {
  const t = $("toast");
  t.textContent = m;
  t.hidden = false;
  clearTimeout(toast.h);
  toast.h = setTimeout(() => (t.hidden = true), 2300);
}

/* ---------- state ---------- */
const COLORS = [
  "#5f625e",
  "#39a8df",
  "#9aa36f",
  "#ef7d6d",
  "#b07cc6",
  "#e0a526",
  "#3fb59b",
  "#d96a8a",
];
const ICONS = {
  Inbox: "mail",
  Work: "briefcase",
  Study: "cap",
  Health: "heart",
};
const DEFAULT_LISTS = ["Inbox", "Work", "Study", "Health"];
let lists = load("lists", [
  { name: "Inbox", color: COLORS[0] },
  { name: "Work", color: COLORS[1] },
  { name: "Study", color: COLORS[2] },
  { name: "Health", color: COLORS[3] },
]);
let settings = load("settings", { theme: "light" });
let stats = load("stats", { sessions: 0, minutes: 0 });
let tasks = load("tasks", null);
if (!tasks) tasks = [];
let filter = "All",
  showAll = false,
  selDay = null;
let mo = new Date().getMonth(),
  yr = new Date().getFullYear();
let due = { k: T(), mode: "now" },
  pinNew = false;
const colorOf = (n) =>
  (lists.find((l) => l.name === n) || { color: "#999" }).color;
const saveTasks = () => store("tasks", tasks);

/* ---------- theme ---------- */
function applyTheme() {
  const r = document.documentElement;
  settings.theme === "auto"
    ? r.removeAttribute("data-theme")
    : r.setAttribute("data-theme", settings.theme);
  try {
    localStorage.setItem(
      "taskly:theme",
      settings.theme === "dark" ? "dark" : "light",
    );
  } catch (e) {}
}

/* ---------- lists (sidebar + dropdown) ---------- */
function renderLists() {
  $("lists").innerHTML =
    `<div class="lrow"><button class="${filter === "All" ? "on" : ""}" data-f="All">${ic("list")}All<b></b></button></div>` +
    lists
      .map(
        (l) =>
          `<div class="lrow"><button class="${filter === l.name ? "on" : ""}" data-f="${esc(l.name)}">${ic(ICONS[l.name] || "list")}${esc(l.name)}<b style="background:${l.color}"></b></button>${DEFAULT_LISTS.includes(l.name) ? "" : `<button class="ldel" data-ldel="${esc(l.name)}" aria-label="Delete list ${esc(l.name)}">${ic("x", 14)}</button>`}</div>`,
      )
      .join("");
  const sel = $("list"),
    cur = sel.value;
  sel.innerHTML = lists.map((l) => `<option>${esc(l.name)}</option>`).join("");
  if (lists.some((l) => l.name === cur)) sel.value = cur;
}
$("lists").addEventListener("click", (e) => {
  const del = e.target.closest("[data-ldel]");
  if (del) {
    const n = del.dataset.ldel;
    lists = lists.filter((l) => l.name !== n);
    tasks.forEach((t) => {
      if (t.list === n) t.list = "Inbox";
    });
    if (filter === n) filter = "All";
    store("lists", lists);
    saveTasks();
    renderLists();
    render();
    toast(`List "${n}" deleted. Its tasks moved to Inbox`);
    return;
  }
  const b = e.target.closest("[data-f]");
  if (!b) return;
  filter = b.dataset.f;
  showAll = false;
  renderLists();
  render();
});
$("addList").onclick = () => {
  if ($("lists").querySelector(".lnew"))
    return $("lists").querySelector(".lnew").focus();
  const inp = document.createElement("input");
  inp.className = "lnew";
  inp.placeholder = "New list name";
  inp.maxLength = 20;
  inp.setAttribute("aria-label", "New list name");
  $("lists").prepend(inp);
  inp.focus();
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Escape") inp.remove();
    if (e.key !== "Enter") return;
    const n = inp.value.trim();
    if (!n) return inp.remove();
    if (lists.some((l) => l.name.toLowerCase() === n.toLowerCase()))
      return toast("That list already exists");
    lists.push({ name: n, color: COLORS[lists.length % COLORS.length] });
    store("lists", lists);
    renderLists();
    toast(`List "${n}" added`);
  });
  inp.addEventListener("blur", () => setTimeout(() => inp.remove(), 120));
};

/* ---------- clock ---------- */
function clock() {
  const d = new Date();
  $("clock").textContent = tm(d);
  $("date").textContent =
    `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
}

/* ---------- tasks ---------- */
function visible() {
  const q = $("q").value.trim().toLowerCase();
  return tasks
    .filter(
      (t) =>
        (filter === "All" || t.list === filter) &&
        (!selDay || t.date === selDay) &&
        (!q ||
          [t.title, t.list, us(t.date), t.time].some((v) =>
            (v || "").toLowerCase().includes(q),
          )),
    )
    .sort((a, b) => b.pin - a.pin || a.date.localeCompare(b.date));
}
function render() {
  const arr = visible(),
    full = showAll || view === "todo",
    shown = full ? arr : arr.slice(0, 3),
    td = T();
  $("remain").textContent = arr.filter((t) => !t.done).length + " left";
  $("tasks").innerHTML =
    (shown.length
      ? shown
          .map((t) => {
            const late = !t.done && t.date < td;
            return `<div class="task${t.done ? " d" : ""}">
        <button class="cb" data-tog="${t.id}" aria-label="Mark ${t.done ? "not done" : "done"}">${t.done ? ic("check") : ""}</button>
        <div class="tc"><span class="nm" data-edit="${t.id}" title="Double-click to edit">${esc(t.title)}</span><small><i style="background:${colorOf(t.list)}"></i>${esc(t.list)}</small></div>
        <div class="due${late ? " late" : ""}">${t.date === td && t.time ? t.time : us(t.date)}${ic("right", 16)}</div>
        <button class="ic${t.pin ? " on" : ""}" data-pin="${t.id}" aria-label="Pin task">${ic("pin", 18)}</button>
        <button class="ic" data-del="${t.id}" aria-label="Delete task">${ic("x", 18)}</button></div>`;
          })
          .join("")
      : `<div class="empty">${selDay ? "No tasks on this day." : "No tasks yet. Add one above."}</div>`) +
    (arr.length > 3 && view !== "todo"
      ? `<button class="more" data-more>${showAll ? "Show less" : `View all ${arr.length} tasks`}</button>`
      : "");
  $("doneCount").textContent =
    tasks.filter((t) => t.done).length + " tasks completed";
  const up = tasks
    .filter((t) => !t.done && t.date >= td)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 2);
  $("up").innerHTML = up.length
    ? up
        .map((t) => {
          const d = parse(t.date);
          return `<div class="ev"><b>${d.getDate()}<br>${d.toLocaleDateString("en-US", { month: "short" })}</b><span>${esc(t.title)}<small>${t.time || "All day"}</small></span></div>`;
        })
        .join("")
    : '<div class="empty" style="padding:8px;font-size:12px">Nothing coming up</div>';
  $("bellBtn").classList.toggle(
    "has",
    tasks.some((t) => !t.done && t.date <= td),
  );
  calendar();
}
function calendar() {
  const first = (new Date(yr, mo, 1).getDay() + 6) % 7,
    total = new Date(yr, mo + 1, 0).getDate(),
    td = T();
  $("mon").textContent = new Date(yr, mo).toLocaleDateString("en-US", {
    month: "long",
  });
  $("yr").textContent = yr;
  let o = "<span></span>".repeat(first);
  for (let d = 1; d <= total; d++) {
    const k = key(new Date(yr, mo, d)),
      ts = tasks.filter((t) => t.date === k).slice(0, 4);
    o += `<button data-day="${k}" class="${k === td ? "today " : ""}${k === selDay ? "sel" : ""}" aria-label="${new Date(yr, mo, d).toDateString()}, ${ts.length} tasks">${d}${ts.length ? `<span class="dots">${ts.map((t) => `<i style="background:${colorOf(t.list)}"></i>`).join("")}</span>` : ""}</button>`;
  }
  $("days").innerHTML = o;
}

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = $("title").value.trim();
  if (!title) return toast("Type a task name first");
  tasks.push({
    id: Date.now(),
    title,
    list: $("list").value,
    date: due.k,
    time: due.mode === "now" ? tm(new Date()) : "",
    done: false,
    pin: pinNew,
  });
  $("title").value = "";
  setPin(false);
  saveTasks();
  render();
  toast("Task added");
});
function setPin(v) {
  pinNew = v;
  $("pinNew").setAttribute("aria-pressed", v);
  $("pinNew").style.color = v ? "#d93a3a" : "";
}
$("pinNew").onclick = () => {
  setPin(!pinNew);
  toast(pinNew ? "Task will be pinned" : "Pin removed");
};

$("tasks").addEventListener("click", (e) => {
  const g = (a) => e.target.closest(`[data-${a}]`);
  let b;
  if ((b = g("tog"))) {
    const t = tasks.find((t) => t.id == b.dataset.tog);
    t.done = !t.done;
  } else if ((b = g("pin"))) {
    const t = tasks.find((t) => t.id == b.dataset.pin);
    t.pin = !t.pin;
  } else if ((b = g("del"))) {
    tasks = tasks.filter((t) => t.id != b.dataset.del);
    toast("Task deleted");
  } else if (g("more")) showAll = !showAll;
  else return;
  saveTasks();
  render();
});
/* double-click a task name to edit it */
$("tasks").addEventListener("dblclick", (e) => {
  const nm = e.target.closest("[data-edit]");
  if (!nm) return;
  const t = tasks.find((t) => t.id == nm.dataset.edit);
  const inp = document.createElement("input");
  inp.value = t.title;
  inp.maxLength = 160;
  inp.className = "editbox";
  inp.setAttribute("aria-label", "Edit task name");
  nm.replaceWith(inp);
  inp.focus();
  inp.select();
  let done = false;
  const finish = (ok) => {
    if (done) return;
    done = true;
    const v = inp.value.trim();
    if (ok && v) {
      t.title = v;
      saveTasks();
      toast("Task updated");
    }
    render();
  };
  inp.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") finish(true);
    if (ev.key === "Escape") finish(false);
  });
  inp.addEventListener("blur", () => finish(true));
});

$("q").addEventListener("input", render);
/* sidebar tabs: Dashboard shows everything, List shows only the to-do list, Calendar shows only the calendar */
let view = "dashboard";
$("nav").addEventListener("click", (e) => {
  const b = e.target.closest("[data-go]");
  if (!b) return;
  if (b.dataset.go === "msg") return toast("Messages are coming soon");
  document
    .querySelectorAll("#nav button")
    .forEach((x) => x.classList.toggle("on", x === b));
  view = { top: "dashboard", todo: "todo", cal: "cal" }[b.dataset.go];
  document.body.dataset.view = view;
  render();
  scrollTo({ top: 0, behavior: "smooth" });
});
$("chips").addEventListener("click", (e) => {
  const b = e.target.closest("[data-d]");
  if (!b) return;
  const m = b.dataset.d,
    d = new Date();
  document
    .querySelectorAll("[data-d]")
    .forEach((x) => x.classList.toggle("on", x === b));
  if (m === "custom") {
    $("cDate").hidden = false;
    $("cDate").focus();
    return;
  }
  $("cDate").hidden = true;
  $("cLabel").textContent = "Custom";
  if (m === "tom") d.setDate(d.getDate() + 1);
  if (m === "week") d.setDate(d.getDate() + 7);
  due = { k: key(d), mode: m };
});
$("cDate").addEventListener("change", (e) => {
  if (!e.target.value) return;
  due = { k: e.target.value, mode: "custom" };
  $("cLabel").textContent = us(due.k);
  $("cDate").hidden = true;
});
$("days").addEventListener("click", (e) => {
  const b = e.target.closest("[data-day]");
  if (!b) return;
  selDay = selDay === b.dataset.day ? null : b.dataset.day;
  showAll = false;
  render();
});
$("prev").onclick = () => {
  if (--mo < 0) {
    mo = 11;
    yr--;
  }
  calendar();
};
$("next").onclick = () => {
  if (++mo > 11) {
    mo = 0;
    yr++;
  }
  calendar();
};

/* ---------- popover panels (settings, bell, history) ---------- */
const pop = document.createElement("div");
pop.className = "pop";
pop.hidden = true;
document.body.appendChild(pop);
let popBtn = null;
function openPop(btn, html) {
  if (popBtn === btn && !pop.hidden) {
    pop.hidden = true;
    popBtn = null;
    return;
  }
  pop.innerHTML = html;
  pop.hidden = false;
  popBtn = btn;
  const r = btn.getBoundingClientRect();
  pop.style.top = r.bottom + 8 + "px";
  const w = pop.offsetWidth;
  pop.style.right = "auto";
  pop.style.left =
    Math.max(8, Math.min(r.right + 20 - w, innerWidth - w - 8)) + "px";
}
document.addEventListener("click", (e) => {
  if (
    !pop.hidden &&
    !pop.contains(e.target) &&
    !e.target.closest("[data-pbtn]")
  ) {
    pop.hidden = true;
    popBtn = null;
  }
});
document.querySelectorAll("[data-pbtn]").forEach(
  (b) =>
    (b.onclick = () => {
      const k = b.dataset.pbtn;
      if (k === "settings")
        openPop(
          b,
          `<h5>Settings</h5>
           <div class="prow"><span>Theme</span>
             <select data-theme-sel aria-label="Theme">
               <option value="auto">Auto</option>
               <option value="light">Light</option>
               <option value="dark">Dark</option>
             </select>
           </div>
           <button class="pbtn" data-act="clear">Clear completed tasks</button>
           <button class="pbtn danger" data-act="reset">Reset all data</button>`,
        );
      if (k === "profile")
        openPop(
          b,
          `<h5>${esc(TASKLY_USER ? TASKLY_USER.name : "Guest")}</h5>
           <p class="pl">Your tasks are saved on this device.</p>
           <button class="pbtn danger" data-act="logout">Log out</button>`,
        );
      if (k === "bell") {
        const td = T(),
          od = tasks.filter((t) => !t.done && t.date < td),
          dt = tasks.filter((t) => !t.done && t.date === td);
        const row = (t, c) =>
          `<div class="prow ${c}"><span>${esc(t.title)}</span><small>${t.date === td ? t.time || "Today" : us(t.date)}</small></div>`;
        openPop(
          b,
          `<h5>Notifications</h5>` +
            (od.length || dt.length
              ? (od.length
                  ? `<p class="pl">Overdue</p>${od.map((t) => row(t, "late")).join("")}`
                  : "") +
                (dt.length
                  ? `<p class="pl">Due today</p>${dt.map((t) => row(t, "")).join("")}`
                  : "")
              : `<p class="pl">You're all caught up.</p>`),
        );
      }
      if (k === "history")
        openPop(
          b,
          `<h5>Focus history</h5><div class="prow"><span>Sessions completed</span><b>${stats.sessions}</b></div><div class="prow"><span>Total focus minutes</span><b>${stats.minutes}</b></div>`,
        );
      const sel = pop.querySelector("[data-theme-sel]");
      if (sel) sel.value = settings.theme;
    }),
);
pop.addEventListener("change", (e) => {
  if (e.target.matches("[data-theme-sel]")) {
    settings.theme = e.target.value;
    store("settings", settings);
    applyTheme();
  }
});
pop.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  if (b.dataset.act === "logout") return tasklyLogout();
  if (b.dataset.act === "clear") {
    const n = tasks.filter((t) => t.done).length;
    tasks = tasks.filter((t) => !t.done);
    saveTasks();
    render();
    toast(n ? `${n} completed task(s) cleared` : "No completed tasks");
  }
  if (b.dataset.act === "reset") {
    if (!b.dataset.sure) {
      b.dataset.sure = 1;
      b.textContent = "Click again to confirm";
      return;
    }
    ["tasks", "lists", "stats", "settings"].forEach((k) => {
      try {
        localStorage.removeItem(TASKLY_NS + k);
      } catch (x) {}
    });
    location.reload();
  }
});

/* ---------- toolbar: export / import / share ---------- */
$("exportBtn").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" }),
  );
  a.download = "taskly-tasks.json";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Tasks exported");
};
const importInput = Object.assign(document.createElement("input"), {
  type: "file",
  accept: ".json,application/json",
  hidden: true,
});
document.body.appendChild(importInput);
$("importBtn").onclick = () => importInput.click();
importInput.onchange = async () => {
  try {
    const data = JSON.parse(await importInput.files[0].text());
    if (!Array.isArray(data)) throw 0;
    let n = 0;
    data.forEach((t, i) => {
      if (
        !t ||
        typeof t.title !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(t.date)
      )
        return;
      tasks.push({
        id: Date.now() + i,
        title: t.title.slice(0, 160),
        list: lists.some((l) => l.name === t.list) ? t.list : "Inbox",
        date: t.date,
        time: t.time || "",
        done: !!t.done,
        pin: !!t.pin,
      });
      n++;
    });
    saveTasks();
    render();
    toast(`${n} task(s) imported`);
  } catch (e) {
    toast("That file isn't a valid Taskly export");
  }
  importInput.value = "";
};
$("shareBtn").onclick = async () => {
  const txt =
    "My Taskly to-do list:\n" +
    (tasks
      .filter((t) => !t.done)
      .map((t) => `- ${t.title} (${t.list}, ${us(t.date)})`)
      .join("\n") || "Nothing left to do!");
  try {
    if (navigator.share)
      await navigator.share({ title: "My Taskly list", text: txt });
    else {
      await navigator.clipboard.writeText(txt);
      toast("List copied to clipboard");
    }
  } catch (e) {
    toast("Couldn't share the list here");
  }
};

/* ---------- focus timer ---------- */
let secs = 0,
  planned = 0,
  run = false,
  iv = null;
function beep() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(),
      o = c.createOscillator(),
      g = c.createGain();
    o.connect(g);
    g.connect(c.destination);
    o.frequency.value = 660;
    g.gain.setValueAtTime(0.2, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.8);
    o.start();
    o.stop(c.currentTime + 0.8);
  } catch (e) {}
}
function timer() {
  const m = String(Math.floor(secs / 60)).padStart(2, "0"),
    s = String(secs % 60).padStart(2, "0");
  $("mm").value = m;
  $("ss").value = s;
  $("go").innerHTML =
    ic(run ? "pause" : "play", 22) + (run ? "PAUSE" : "START");
  $("mm").disabled =
    $("ss").disabled =
    $("minus").disabled =
    $("plus").disabled =
      run;
  document.title = run ? `${m}:${s} · Taskly` : "Taskly";
}
$("go").onclick = () => {
  if (!run && secs === 0) return toast("Set a time first");
  run = !run;
  clearInterval(iv);
  if (run)
    iv = setInterval(() => {
      secs = Math.max(0, secs - 1);
      if (!secs) {
        run = false;
        clearInterval(iv);
        stats.sessions++;
        stats.minutes += Math.round(planned / 60);
        store("stats", stats);
        beep();
        toast("Focus session complete");
      }
      timer();
    }, 1000);
  timer();
};
const MAX_SECS = 90 * 60;
const setSecs = (v) => {
  if (v > MAX_SECS) toast("Maximum is 90 minutes");
  secs = Math.min(MAX_SECS, Math.max(0, v));
  planned = secs;
  timer();
};
$("minus").onclick = () => setSecs(secs - 300);
$("plus").onclick = () => setSecs(secs + 300);
["mm", "ss"].forEach((id) =>
  $(id).addEventListener("change", () => {
    const m = Number($("mm").value),
      s = Number($("ss").value);
    if (
      Number.isInteger(m) &&
      Number.isInteger(s) &&
      m >= 0 &&
      s >= 0 &&
      s < 60
    )
      setSecs(m * 60 + s);
    else {
      toast("Enter valid minutes and seconds");
      timer();
    }
  }),
);

/* ---------- shortcuts + start ---------- */
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)
  ) {
    e.preventDefault();
    $("q").focus();
  }
  if (e.key === "Escape") {
    pop.hidden = true;
    popBtn = null;
  }
});
if (TASKLY_USER)
  $("profileBtn").querySelector("span").textContent =
    TASKLY_USER.name[0].toUpperCase();
    
applyTheme();
renderLists();
clock();
setInterval(clock, 15000);
render();
timer();
