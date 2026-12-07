/**
 * Samson Meskele — portfolio interactivity.
 * No frameworks: DOM APIs, IntersectionObserver, and the Clipboard API only.
 */

(function () {
  var root = document.documentElement;
  var KEY = "theme";
  var saved = localStorage.getItem(KEY);
  if (saved) root.setAttribute("data-theme", saved);

  function syncIcons() {
    var isLight = root.getAttribute("data-theme") === "light";
    document.querySelectorAll("[data-theme-icon]").forEach(function (el) {
      el.classList.toggle(
        "hidden",
        el.getAttribute("data-theme-icon") !== (isLight ? "light" : "dark"),
      );
    });
  }

  function syncLabel() {
    var isLight = root.getAttribute("data-theme") === "light";
    document.querySelectorAll("[data-theme-label]").forEach(function (el) {
      el.textContent = isLight ? "Switch to dark mode" : "Switch to light mode";
    });
  }

  // Capture the toggle button position to origin the circular reveal
  function setThemeOrigin() {
    var btn = document.querySelector("[data-theme-toggle]");
    if (!btn) {
      root.style.setProperty("--theme-x", "50%");
      root.style.setProperty("--theme-y", "50%");
      return;
    }
    var r = btn.getBoundingClientRect();
    var x = r.left + r.width / 2;
    var y = r.top + r.height / 2;
    root.style.setProperty("--theme-x", x + "px");
    root.style.setProperty("--theme-y", y + "px");
  }

  window.__toggleTheme = function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";

    function apply() {
      root.setAttribute("data-theme", next);
      localStorage.setItem(KEY, next);
      syncIcons();
      syncLabel();
    }

    setThemeOrigin();
    if (document.startViewTransition) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  };

  function boot() {
    syncIcons();
    syncLabel();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

// Mobile menu toggle
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-open");
  const iconClose = document.getElementById("icon-close");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    iconOpen?.classList.toggle("hidden", open);
    iconClose?.classList.toggle("hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    const isOpen = !menu.classList.contains("hidden");
    setOpen(!isOpen);
  });

  menu.querySelectorAll("a[data-nav-link]").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

// Scroll-spy: active nav link + "SHEET 0X/06" HUD badge
function initScrollSpy() {
  const sheetLabels = Array.from(
    document.querySelectorAll(".sheet-label-title"),
  );
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sheetCurrent = document.getElementById("sheet-current");
  if (!sections.length) return;

  const sheetNumbers = {
    top: "01",
    summary: "02",
    capabilities: "03",
    experience: "04",
    projects: "05",
    certificates: "06",
    contact: "07",
  };

  const setActive = (id) => {
    const section = document.getElementById(id);
    sheetLabels.forEach((label) => {
      label.classList.toggle("active", section?.contains(label) ?? false);
    });

    navLinks.forEach((link) => {
      const target = link.dataset.target;
      if (!target) return;
      link.classList.toggle("is-active", target === id);
    });
    if (sheetCurrent && sheetNumbers[id]) {
      sheetCurrent.textContent = sheetNumbers[id];
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
}

// Reveal-on-scroll
function initReveal() {
  const items = document.querySelectorAll(".reveal:not(.is-revealed)");
  if (!items.length) return;

  if (prefersReducedMotion) {
    items.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
  );

  items.forEach((el) => observer.observe(el));
}

// Hero entrance stagger
function initHeroStagger() {
  const items = document.querySelectorAll(".hero-item");
  items.forEach((el, i) => {
    el.style.animationDelay = `${0.15 + i * 0.09}s`;
  });
}

// Coordinate HUD — cursor readout, drafting-tool style
function initCoordinateHud() {
  const hero = document.getElementById("top");
  const readout = document.getElementById("hud-readout");
  if (!hero || !readout || prefersReducedMotion) return;

  let ticking = false;
  let lastX = 0;
  let lastY = 0;

  const format = (n) => String(Math.max(0, Math.round(n))).padStart(4, "0");

  const paint = () => {
    readout.textContent = `X: ${format(lastX)}  Y: ${format(lastY)}`;
    ticking = false;
  };

  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    lastX = e.clientX - rect.left;
    lastY = e.clientY - rect.top;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(paint);
    }
  });
}

// Copy-to-clipboard buttons
function initCopyButtons() {
  const buttons = document.querySelectorAll("[data-copy-value]");
  const toast = document.getElementById("copy-toast");
  if (!buttons.length) return;

  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("opacity-0", "pointer-events-none", "translate-y-2");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("opacity-0", "pointer-events-none", "translate-y-2");
    }, 1600);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy-value");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast("Copied to clipboard");
      } catch {
        showToast("Copy failed — select manually");
      }
    });
  });
}

// Back-to-top button
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  const toggle = () => {
    const show = window.scrollY > window.innerHeight * 0.8;
    btn.classList.toggle("opacity-0", !show);
    btn.classList.toggle("pointer-events-none", !show);
    btn.classList.toggle("translate-y-2", !show);
  };

  window.addEventListener("scroll", toggle, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });
  toggle();
}

// Sticky nav elevation on scroll
function initNavElevation() {
  const nav = document.getElementById("site-nav");
  if (!nav) return;
  const toggle = () =>
    nav.classList.toggle(
      "shadow-[0_8px_30px_-15px_rgba(0,0,0,0.6)]",
      window.scrollY > 8,
    );
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
}

// Footer year
function initYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
}

// Boot
function boot() {
  initMobileMenu();
  initScrollSpy();
  initReveal();
  initHeroStagger();
  initCoordinateHud();
  initCopyButtons();
  initBackToTop();
  initNavElevation();
  initYear();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
