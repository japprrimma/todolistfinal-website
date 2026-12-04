/* ===== Taskly: auth.js (local accounts) ===== */
(() => {
  const read = (k, d) => {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch (e) {
      return d;
    }
  };
  const users = () => read("taskly:users", []);

  const hex = (buf) =>
    [...new Uint8Array(buf)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  const newSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));
  async function hash(pw, salt) {
    if (window.crypto && crypto.subtle) {
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey(
        "raw",
        enc.encode(pw),
        "PBKDF2",
        false,
        ["deriveBits"],
      );
      return hex(
        await crypto.subtle.deriveBits(
          {
            name: "PBKDF2",
            salt: enc.encode(salt),
            iterations: 100000,
            hash: "SHA-256",
          },
          key,
          256,
        ),
      );
    }
    // weak fallback for browsers without Web Crypto
    let h = 0;
    for (const c of salt + pw) h = (h * 31 + c.charCodeAt(0)) | 0;
    return String(h);
  }

  /* who is logged in? */
  let session = null;
  try {
    session = localStorage.getItem("taskly:session");
  } catch (e) {}
  const user = users().find((u) => u.id === session) || null;

  window.TASKLY_USER = user ? { id: user.id, name: user.name } : null;
  window.TASKLY_NS = user ? `taskly:u:${user.id}:` : "taskly:guest:";
  window.tasklyLogout = () => {
    try {
      localStorage.removeItem("taskly:session");
    } catch (e) {}
    location.reload();
  };

  if (user) return; // logged in: let the app start normally

  /* theme for the login screen (light by default) */
  let theme = "light";
  try {
    const t = localStorage.getItem("taskly:theme");
    if (t === "dark" || t === "light") theme = t;
  } catch (e) {}
  const setTheme = (t) => {
    theme = t;
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem("taskly:theme", t);
    } catch (e) {}
  };
  document.documentElement.setAttribute("data-theme", theme);

  /* not logged in: show the login screen */
  const ov = document.createElement("div");
  ov.className = "auth";
  ov.innerHTML = `
    <form class="auth-card" novalidate>
      <h1>Taskly</h1>
      <div class="auth-tabs">
        <button type="button" class="on" data-m="in">Log in</button>
        <button type="button" data-m="up">Sign up</button>
      </div>
      <label>Username<input id="aUser" autocomplete="username" maxlength="20"></label>
      <label>Password<input id="aPass" type="password" autocomplete="current-password"></label>
      <label id="aRow" hidden>Confirm password<input id="aPass2" type="password" autocomplete="new-password"></label>
      <p class="auth-err" id="aErr" role="alert"></p>
      <button class="auth-go" type="submit">Log in</button>
    </form>`;
  const SUN =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const tbtn = document.createElement("button");
  tbtn.type = "button";
  tbtn.className = "auth-theme";
  const paint = () => {
    tbtn.innerHTML = theme === "dark" ? SUN : MOON;
    tbtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
    );
    tbtn.title = tbtn.getAttribute("aria-label");
  };
  tbtn.onclick = () => {
    setTheme(theme === "dark" ? "light" : "dark");
    paint();
  };
  paint();
  ov.appendChild(tbtn);
  document.body.appendChild(ov);
  document.body.classList.add("locked");

  const $a = (id) => ov.querySelector("#" + id);
  let mode = "in";

  ov.querySelector(".auth-tabs").onclick = (e) => {
    const b = e.target.closest("[data-m]");
    if (!b) return;
    mode = b.dataset.m;
    ov.querySelectorAll(".auth-tabs button").forEach((x) =>
      x.classList.toggle("on", x === b),
    );
    $a("aRow").hidden = mode !== "up";
    $a("aPass").autocomplete =
      mode === "up" ? "new-password" : "current-password";
    ov.querySelector(".auth-go").textContent =
      mode === "up" ? "Create account" : "Log in";
    $a("aErr").textContent = "";
  };

  ov.querySelector("form").onsubmit = async (e) => {
    e.preventDefault();
    const err = (m) => ($a("aErr").textContent = m);
    const name = $a("aUser").value.trim(),
      pw = $a("aPass").value,
      id = name.toLowerCase(),
      list = users();

    if (!name || !pw) return err("Enter a username and password.");

    if (mode === "up") {
      if (!/^[\w.-]{3,20}$/.test(name))
        return err("Username: 3–20 letters, numbers, . _ -");
      if (pw.length < 6) return err("Password must be at least 6 characters.");
      if (pw !== $a("aPass2").value) return err("Passwords don't match.");
      if (list.some((u) => u.id === id)) return err("That username is taken.");
      const salt = newSalt();
      // first account inherits any tasks saved before logins existed
      if (!list.length)
        ["tasks", "lists", "stats", "settings"].forEach((k) => {
          try {
            const v = localStorage.getItem("taskly:" + k);
            if (v) localStorage.setItem(`taskly:u:${id}:${k}`, v);
          } catch (x) {}
        });
      list.push({ id, name, salt, hash: await hash(pw, salt) });
      try {
        localStorage.setItem("taskly:users", JSON.stringify(list));
      } catch (x) {
        return err("Couldn't save the account (storage is blocked).");
      }
    } else {
      const u = list.find((u) => u.id === id);
      if (!u || (await hash(pw, u.salt)) !== u.hash)
        return err("Wrong username or password.");
    }

    try {
      localStorage.setItem("taskly:session", id);
    } catch (x) {
      return err("Couldn't stay logged in (storage is blocked).");
    }
    try {
      const k = `taskly:u:${id}:settings`;
      const st = read(k, {});
      st.theme = theme;
      localStorage.setItem(k, JSON.stringify(st));
    } catch (x) {}
    location.reload();
  };

  $a("aUser").focus();
})();
