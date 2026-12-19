/* =====================================================================
   LULU Portfolio — Shared Interactive Logic
   Theme Switcher (Dark/Light), Mobile Nav, Scroll Reveal, Copy Email,
   Toast Notifications, Back-to-Top, Sparkle Burst Effect
   ===================================================================== */

(function () {
  "use strict";

  const THEME_KEY = "lulu-site-theme";
  const WORK_EMAIL = "lulu.lailamo@gmail.com";

  // 1) Theme Management (Dark default, persisted in localStorage)
  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggleBtns = document.querySelectorAll("[data-theme-toggle]");
    toggleBtns.forEach((btn) => {
      const label = btn.querySelector(".theme-label");
      const isDark = theme === "dark";
      btn.setAttribute("aria-label", isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن");
      btn.setAttribute("title", isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن");
      if (label) label.textContent = isDark ? "فاتح" : "داكن";
    });
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#110a1c" : "#cb6ce6");
    }
  }

  // Apply immediately
  applyTheme(getPreferredTheme());

  // 2) Toast helper (exposed globally)
  let toastTimer = null;
  window.luluToast = function (message) {
    let el = document.getElementById("lulu-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "lulu-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.innerHTML = '<span class="toast-dot"></span><span class="toast-msg"></span>';
      document.body.appendChild(el);
    }
    el.querySelector(".toast-msg").textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  };

  // 3) Sparkle burst on special clicks
  function spawnSparkles(x, y, count = 8) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#cb6ce6", "#ff94cc", "#7ee4f7", "#ffe680", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "sparkle-burst";
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 34 + Math.random() * 44;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.setProperty("--dx", dx.toFixed(1) + "px");
      s.style.setProperty("--dy", dy.toFixed(1) + "px");
      s.style.background = colors[i % colors.length];
      s.style.width = (7 + Math.random() * 7) + "px";
      s.style.height = s.style.width;
      s.style.boxShadow = "0 0 8px " + colors[i % colors.length];
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 700);
    }
  }
  window.luluSparkles = spawnSparkles;

  // 4) DOM Ready Setup
  document.addEventListener("DOMContentLoaded", () => {
    // Re-sync label after DOM loads
    applyTheme(document.documentElement.getAttribute("data-theme") || getPreferredTheme());

    // Theme toggle listeners
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const cur = document.documentElement.getAttribute("data-theme") || "dark";
        const next = cur === "dark" ? "light" : "dark";
        applyTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
        const rect = btn.getBoundingClientRect();
        spawnSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
        window.luluToast(next === "dark" ? "تم تفعيل الوضع الداكن 🌙" : "تم تفعيل الوضع الفاتح ☀️");
      });
    });

    // Mobile drawer menu
    const menuBtn = document.querySelector("[data-menu-toggle]");
    const mobileNav = document.querySelector(".mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          mobileNav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Active link highlighting
    const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".nav-links a, .mobile-nav a").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (href === currentFile || (currentFile === "" && href === "index.html")) {
        a.classList.add("active");
        a.setAttribute("aria-current", "page");
      }
    });

    // Sticky header shadow + back to top visibility
    const header = document.querySelector(".site-header");
    const toTop = document.querySelector(".to-top");
    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 16);
      if (toTop) toTop.classList.toggle("show", y > 360);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // Copy email buttons
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const email = btn.getAttribute("data-copy-email") || WORK_EMAIL;
        const done = () => {
          const r = btn.getBoundingClientRect();
          spawnSparkles(r.left + r.width / 2, r.top + r.height / 2, 8);
          window.luluToast("تم نسخ الإيميل: " + email);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done).catch(() => fallbackCopy(email, done));
        } else {
          fallbackCopy(email, done);
        }
      });
    });

    function fallbackCopy(text, cb) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      ta.remove();
      cb();
    }

    // Interactive sticker strip sparkle
    document.querySelectorAll(".sticker-strip img, .sticker.interactive").forEach((st) => {
      st.addEventListener("click", (e) => {
        spawnSparkles(e.clientX, e.clientY, 10);
      });
    });

    // Dynamic footer year
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });

    // Scroll reveal observer
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("visible"));
    }
  });
})();
