// script.js — Anderston Group funnel
// Lightweight: UTM capture, GHL iframe param pass-through, sticky CTA, FAQ accordion.
(function () {
  "use strict";

  var TRACK_KEYS = [
    "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
    "fbclid", "gclid", "ttclid", "msclkid"
  ];
  var STORE_KEY = "anderston_attribution";

  // ---------- 1. Capture UTMs / click IDs into sessionStorage ----------
  function readStored() {
    try { return JSON.parse(sessionStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function capture() {
    var stored = readStored();
    var params = new URLSearchParams(window.location.search);
    var changed = false;
    TRACK_KEYS.forEach(function (key) {
      var val = params.get(key);
      if (val) { stored[key] = val; changed = true; }
    });
    if (changed) {
      try { sessionStorage.setItem(STORE_KEY, JSON.stringify(stored)); } catch (e) {}
    }
    return stored;
  }

  var attribution = capture();

  function withParams(url) {
    var keys = Object.keys(attribution);
    if (!keys.length) return url;
    try {
      var u = new URL(url, window.location.href);
      keys.forEach(function (k) {
        if (!u.searchParams.has(k)) u.searchParams.set(k, attribution[k]);
      });
      return u.toString();
    } catch (e) { return url; }
  }

  // ---------- 2. Pass values into the GHL form ----------
  // GHL forms read query params from the iframe src into matching hidden fields.
  // If values don't show in GHL, add hidden fields with these exact names in the form builder.
  var ghl = document.getElementById("inline-CYOqh5xNotoSwlq3rIlR");
  if (ghl && Object.keys(attribution).length) {
    var current = ghl.getAttribute("src");
    var updated = withParams(current);
    if (updated !== current) ghl.setAttribute("src", updated);
  }

  // ---------- 3. Keep params on internal links (landing → thank-you / legal) ----------
  document.querySelectorAll('a[href$=".html"], a[href*=".html?"]').forEach(function (a) {
    a.setAttribute("href", withParams(a.getAttribute("href")));
  });

  // ---------- 4. Sticky mobile CTA (after hero, hidden over the form) ----------
  var sticky = document.querySelector("[data-sticky-cta]");
  var hero = document.querySelector(".hero");
  var form = document.getElementById("enquire");

  if (sticky && hero && "IntersectionObserver" in window) {
    var pastHero = false;
    var formVisible = false;

    function update() {
      var show = pastHero && !formVisible;
      sticky.classList.toggle("is-visible", show);
      sticky.setAttribute("aria-hidden", show ? "false" : "true");
      sticky.querySelectorAll("a").forEach(function (a) {
        a.tabIndex = show ? 0 : -1;
      });
    }

    new IntersectionObserver(function (entries) {
      pastHero = !entries[0].isIntersecting;
      update();
    }, { threshold: 0 }).observe(hero);

    if (form) {
      new IntersectionObserver(function (entries) {
        formVisible = entries[0].isIntersecting;
        update();
      }, { threshold: 0.15 }).observe(form);
    }
  }

  // ---------- 5. FAQ accordion ----------
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) panel.hidden = open;
    });
  });

  // ---------- 6. Footer year ----------
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
