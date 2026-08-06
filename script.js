/* =========================================================================
   Kuan-Yu Chen (Daniel) — site interactions
   - Mobile navigation toggle
   - Theme (light/dark) toggle with persistence
   - Publication topic filtering
   - Active-section highlighting in nav
   - Current year in footer
   ========================================================================= */
(function () {
  "use strict";

  var doc = document;

  /* ---- Footer year ---- */
  var yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- Mobile nav ---- */
  var navToggle = doc.getElementById("navToggle");
  var navMenu = doc.getElementById("navMenu");

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navMenu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });

    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---- Theme toggle ---- */
  var themeToggle = doc.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = doc.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      doc.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (err) {}
    });
  }

  /* ---- Publication filtering ---- */
  var filters = Array.prototype.slice.call(doc.querySelectorAll(".filter"));
  var pubs = Array.prototype.slice.call(doc.querySelectorAll(".pub"));
  var emptyMsg = doc.getElementById("pubsEmpty");

  function applyFilter(topic) {
    var visible = 0;
    pubs.forEach(function (pub) {
      var topics = (pub.getAttribute("data-topics") || "").split(/\s+/);
      var match = topic === "all" || topics.indexOf(topic) !== -1;
      pub.hidden = !match;
      if (match) visible++;
    });
    if (emptyMsg) emptyMsg.hidden = visible !== 0;
  }

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  /* ---- Active section highlight ---- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav__menu a[href^="#"]'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var el = doc.getElementById(id);
      return el ? { link: link, el: el } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            var active = link.getAttribute("href") === "#" + id;
            link.style.color = active ? "var(--text)" : "";
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s.el); });
  }
})();
