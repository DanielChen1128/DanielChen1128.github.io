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

  /* ---- Header height as a CSS variable (keeps mobile menu aligned) ---- */
  var headerEl = doc.querySelector(".site-header");
  function syncHeaderHeight() {
    if (headerEl) {
      doc.documentElement.style.setProperty("--header-h", headerEl.offsetHeight + "px");
    }
  }
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);

  /* ---- Mobile nav ---- */
  var navToggle = doc.getElementById("navToggle");
  var navMenu = doc.getElementById("navMenu");
  var mobileMQ = window.matchMedia("(max-width: 980px)");

  function isOpen() {
    return navMenu && navMenu.classList.contains("is-open");
  }

  // When collapsed on mobile, hide the menu from tab order and assistive tech.
  function syncMenuA11y() {
    if (!navMenu) return;
    var collapsedHidden = mobileMQ.matches && !isOpen();
    if (collapsedHidden) {
      navMenu.setAttribute("inert", "");
      navMenu.setAttribute("aria-hidden", "true");
    } else {
      navMenu.removeAttribute("inert");
      navMenu.removeAttribute("aria-hidden");
    }
  }

  function openMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    syncMenuA11y();
    var firstLink = navMenu.querySelector("a, button");
    if (firstLink) firstLink.focus();
  }

  function closeMenu(returnFocus) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    syncMenuA11y();
    if (returnFocus && mobileMQ.matches) navToggle.focus();
  }

  if (navToggle && navMenu) {
    syncMenuA11y();

    navToggle.addEventListener("click", function () {
      if (isOpen()) closeMenu(); else openMenu();
    });

    navMenu.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) closeMenu(true);
    });

    // Reset state when crossing the mobile/desktop breakpoint.
    var onMQChange = function () { closeMenu(); syncMenuA11y(); syncHeaderHeight(); };
    if (mobileMQ.addEventListener) mobileMQ.addEventListener("change", onMQChange);
    else if (mobileMQ.addListener) mobileMQ.addListener(onMQChange);
  }

  /* ---- Theme toggle ---- */
  var themeToggle = doc.getElementById("themeToggle");
  function syncThemePressed() {
    if (!themeToggle) return;
    var dark = doc.documentElement.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
    themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  if (themeToggle) {
    syncThemePressed();
    themeToggle.addEventListener("click", function () {
      var current = doc.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      doc.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (err) {}
      syncThemePressed();
    });
  }

  /* ---- Return to the true document top (the header itself is sticky) ---- */
  Array.prototype.slice.call(doc.querySelectorAll('a[href="#top"]')).forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    });
  });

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
      filters.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  /* ---- Conference map pins: hover/focus on desktop, tap to toggle on touch ---- */
  var mapPins = Array.prototype.slice.call(doc.querySelectorAll(".map-pin"));
  function closePins(except) {
    mapPins.forEach(function (pin) {
      if (pin !== except) pin.classList.remove("is-open");
    });
  }
  mapPins.forEach(function (pin) {
    var button = pin.querySelector(".map-pin__button");
    if (!button) return;
    button.addEventListener("click", function (e) {
      e.stopPropagation();
      closePins(pin);
      pin.classList.toggle("is-open");
    });
  });
  if (mapPins.length) {
    doc.addEventListener("click", function (e) {
      if (!e.target.closest(".map-pin")) closePins();
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePins();
    });
  }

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
            if (link.getAttribute("href") === "#" + id) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s.el); });
  }
})();
