/**************************************************************
 * BOM Part 2 – Solutions
 * Covers: dialogs, timers, cookies, sessionStorage, localStorage
 * All outputs go to console.log
 **************************************************************/

/* =========================
 * Helpers (cookies + theme)
 * ========================= */

/**
 * Set a cookie with optional max-age (in seconds) and path.
 * Note: For production auth/session cookies, flags like
 * Secure/HttpOnly/SameSite are set server-side.
 */
function setCookie(name, value, { maxAge, path = "/" } = {}) {
  let c = `${name}=${encodeURIComponent(value)}; path=${path}`;
  if (typeof maxAge === "number") c += `; max-age=${maxAge}`;
  document.cookie = c;
}

/** Delete a cookie by overwriting with max-age=0 */
function deleteCookie(name, { path = "/" } = {}) {
  document.cookie = `${name}=; max-age=0; path=${path}`;
}

/** Return all cookies as a simple object { key: value } */
function getCookiesObject() {
  const out = {};
  const raw = document.cookie;
  if (!raw) return out;
  raw.split("; ").forEach((pair) => {
    const [k, v] = pair.split("=");
    out[k] = decodeURIComponent(v ?? "");
  });
  return out;
}

/** Apply theme (for demo) by toggling body class */
function applyTheme(theme) {
  document.body.classList.remove("dark", "light");
  if (theme === "dark" || theme === "light") {
    document.body.classList.add(theme);
  }
}

/* =========================
 * 1) Dialogs
 * ========================= */

/**
 * Task:
 * - alert: simple info
 * - confirm: log true/false
 * - prompt: ask name; if non-empty → greet; else log no name
 */

document.querySelector("#alertBtn").addEventListener("click", () => {
  // Simple alert
  alert("Hello from alert() – check the console after!");
  console.log("Alert displayed.");
});

document.querySelector("#confirmBtn").addEventListener("click", () => {
  const ok = confirm("Do you like JavaScript?");
  console.log("Confirm result:", ok);
});

document.querySelector("#promptBtn").addEventListener("click", () => {
  const name = prompt("Your name?");
  // Treat empty string as "no name" (truthy check)
  if (name) {
    console.log(`Hello, ${name}!`);
  } else {
    console.log("No name entered (empty or canceled).");
  }
});

/* =========================
 * 2) Timers (countdown)
 * ========================= */

/**
 * Task:
 * - Start 5→0 countdown using setInterval.
 * - Log each tick; on 0 → "Time's up!" and clearInterval.
 * - Provide a Stop button to abort.
 */

let countdownId = null;
let remaining = 0;

document
  .querySelector("#startCountdownBtn")
  .addEventListener("click", () => {
    // If a countdown is already running, stop it first
    if (countdownId !== null) {
      clearInterval(countdownId);
      countdownId = null;
    }

    remaining = 5;
    console.log("Starting countdown:", remaining);

    countdownId = setInterval(() => {
      console.log(remaining);
      remaining -= 1;

      if (remaining < 0) {
        clearInterval(countdownId);
        countdownId = null;
        console.log("Time's up!");
      }
    }, 1000);
  });

document
  .querySelector("#stopCountdownBtn")
  .addEventListener("click", () => {
    if (countdownId !== null) {
      clearInterval(countdownId);
      countdownId = null;
      console.log("Countdown stopped by user.");
    } else {
      console.log("No countdown to stop.");
    }
  });

/* =========================
 * 3) Cookies
 * ========================= */

/**
 * Task:
 * - Set cookie theme=dark with max-age=60 (1 min)
 * - Show cookies (key→value) or "none"
 * - Delete theme
 */

document.querySelector("#setCookieBtn").addEventListener("click", () => {
  setCookie("theme", "dark", { maxAge: 60, path: "/" });
  console.log("Cookie set: theme=dark (max-age=60).");
});

document.querySelector("#showCookiesBtn").addEventListener("click", () => {
  const obj = getCookiesObject();
  const keys = Object.keys(obj);
  if (keys.length === 0) {
    console.log("No cookies found.");
  } else {
    console.log("Cookies (key → value):");
    keys.forEach((k) => console.log(`  ${k} → ${obj[k]}`));
  }
});

document.querySelector("#deleteCookieBtn").addEventListener("click", () => {
  deleteCookie("theme", { path: "/" });
  console.log("Cookie deleted: theme.");
});

/* =========================
 * 4) sessionStorage
 * ========================= */

/**
 * Task:
 * - Save page=lessonBOM
 * - Show "page" or not found
 * - Clear all
 */

document.querySelector("#saveSessionBtn").addEventListener("click", () => {
  sessionStorage.setItem("page", "lessonBOM");
  console.log('sessionStorage: set "page" = "lessonBOM".');
});

document.querySelector("#showSessionBtn").addEventListener("click", () => {
  const val = sessionStorage.getItem("page");
  if (val) {
    console.log('sessionStorage "page":', val);
  } else {
    console.log('No sessionStorage key "page" found.');
  }
});

document.querySelector("#clearSessionBtn").addEventListener("click", () => {
  if (sessionStorage.length > 0) {
    sessionStorage.clear();
    console.log("sessionStorage cleared.");
  } else {
    console.log("sessionStorage already empty.");
  }
});

/* =========================
 * 5) localStorage (theme)
 * ========================= */

/**
 * Task:
 * - Dark/Light buttons save theme key.
 * - Show theme with if/else.
 * - Clear removes the key.
 * - Also apply body class for visual feedback.
 */

document.querySelector("#darkBtn").addEventListener("click", () => {
  localStorage.setItem("theme", "dark");
  applyTheme("dark");
  console.log('localStorage: set "theme" = "dark".');
});

document.querySelector("#lightBtn").addEventListener("click", () => {
  localStorage.setItem("theme", "light");
  applyTheme("light");
  console.log('localStorage: set "theme" = "light".');
});

document.querySelector("#showThemeBtn").addEventListener("click", () => {
  const theme = localStorage.getItem("theme");
  if (theme) {
    console.log('localStorage "theme":', theme);
  } else {
    console.log('No localStorage key "theme" found.');
  }
});

document.querySelector("#clearThemeBtn").addEventListener("click", () => {
  if (localStorage.getItem("theme")) {
    localStorage.removeItem("theme");
    applyTheme(null);
    console.log('localStorage key "theme" removed.');
  } else {
    console.log('Nothing to clear: no "theme" key.');
  }
});

/* Apply saved theme on load (nice UX touch) */
(function initThemeFromStorage() {
  const theme = localStorage.getItem("theme");
  if (theme) {
    applyTheme(theme);
    console.log("Applied saved theme on load:", theme);
  }
})();

/* =========================
 * Bonus 1: Mix setTimeout + setInterval
 * ========================= */

/**
 * Delayed start (2s) then run an interval 5 times.
 * Demonstrates combining setTimeout (delay) + setInterval (repeat).
 */

document.querySelector("#delayedStartBtn").addEventListener("click", () => {
  console.log("Waiting 2s before starting interval...");
  setTimeout(() => {
    let ticks = 0;
    const id = setInterval(() => {
      ticks += 1;
      console.log("Tick", ticks);
      if (ticks >= 5) {
        clearInterval(id);
        console.log("Done (5 ticks).");
      }
    }, 1000);
  }, 2000);
});

/* =========================
 * Bonus 2: Remember color (localStorage)
 * ========================= */

/**
 * Ask favorite color with prompt; save to localStorage.
 * Show + Clear helpers included.
 * Empty string or cancel → do not save.
 */

document
  .querySelector("#askColorAndRememberBtn")
  .addEventListener("click", () => {
    const color = prompt("Your favorite color?");
    if (color) {
      localStorage.setItem("favoriteColor", color);
      console.log('Saved favoriteColor =', color);
    } else {
      console.log("No color saved (empty or canceled).");
    }
  });

document
  .querySelector("#showRememberedColorBtn")
  .addEventListener("click", () => {
    const color = localStorage.getItem("favoriteColor");
    if (color) {
      console.log("favoriteColor:", color);
    } else {
      console.log("No favoriteColor saved.");
    }
  });

document.querySelector("#clearColorBtn").addEventListener("click", () => {
  if (localStorage.getItem("favoriteColor")) {
    localStorage.removeItem("favoriteColor");
    console.log("favoriteColor cleared.");
  } else {
    console.log("No favoriteColor to clear.");
  }
});
