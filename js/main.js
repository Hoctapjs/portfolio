/* =========================================================
   Portfolio interactions — no dependencies, no build step.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Language toggle (EN / VI) ---------- */
  var STORE_KEY = "portfolio-lang";
  var langToggle = document.getElementById("langToggle");

  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var val = el.getAttribute("data-" + lang);
      if (val !== null) el.innerHTML = val;
    });
    // toggle button highlight
    langToggle.querySelectorAll("span[data-lang]").forEach(function (s) {
      s.classList.toggle("is-active", s.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  var saved = "en";
  try { saved = localStorage.getItem(STORE_KEY) || "en"; } catch (e) {}
  applyLang(saved);

  langToggle.addEventListener("click", function () {
    var next = document.documentElement.lang === "en" ? "vi" : "en";
    applyLang(next);
  });

  /* ---------- Nav: scrolled state + mobile menu ---------- */
  var nav = document.getElementById("nav");
  var burger = document.getElementById("navBurger");
  var navLinks = document.getElementById("navLinks");

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") navLinks.classList.remove("open");
  });

  /* ---------- Active link highlight via IntersectionObserver ---------- */
  var sections = document.querySelectorAll("section[id]");
  var linkMap = {};
  navLinks.querySelectorAll("a").forEach(function (a) {
    linkMap[a.getAttribute("href").slice(1)] = a;
  });
  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.querySelectorAll("a").forEach(function (a) { a.classList.remove("active"); });
        var link = linkMap[entry.target.id];
        if (link) link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  sections.forEach(function (s) { navObserver.observe(s); });

  /* ---------- Reveal on scroll ---------- */
  var revealTargets = document.querySelectorAll(
    ".about__photo, .about__main, .about__side, .about__contacts," +
    ".divider__text, .feature-card, .proj-card, .thanks__center, .thanks__footer"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Hero floating particles ---------- */
  var pBox = document.getElementById("particles");
  if (pBox) {
    var COUNT = 14;
    for (var i = 0; i < COUNT; i++) {
      var p = document.createElement("i");
      var size = 3 + Math.random() * 5;
      p.style.left = Math.random() * 100 + "%";
      p.style.bottom = "-10px";
      p.style.width = p.style.height = size + "px";
      p.style.animationDuration = 9 + Math.random() * 10 + "s";
      p.style.animationDelay = -Math.random() * 12 + "s";
      pBox.appendChild(p);
    }
  }
})();
