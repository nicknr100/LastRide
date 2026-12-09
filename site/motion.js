// Homepage motion (JA and EN): train opening (once per visit, decided by the
// script in the page head), hero timeline line, and sections revealed on scroll.
// With reduced motion everything is shown at once.
(function () {
  "use strict";
  var root = document.documentElement;
  var ja = root.lang === "ja";
  var reduce = root.classList.contains("m-reduce");

  var TRAIN =
    '<svg viewBox="0 0 92 32" aria-hidden="true">' +
    '<path d="M4 6h66c9 0 16 7 19 15l1 3v2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#f0a23a"/>' +
    '<path d="M70 9c6 0 11 4 14 10H66V9z" fill="#1b1b1b"/>' +
    '<rect x="10" y="10" width="11" height="8" rx="1.5" fill="#1b1b1b"/><rect x="25" y="10" width="11" height="8" rx="1.5" fill="#1b1b1b"/>' +
    '<rect x="40" y="10" width="11" height="8" rx="1.5" fill="#1b1b1b"/><rect x="55" y="10" width="7" height="8" rx="1.5" fill="#1b1b1b"/>' +
    '<rect x="4" y="21" width="82" height="2" fill="#c9821f"/>' +
    '<circle cx="86" cy="23" r="2" fill="#fff6d8"/>' +
    '<circle cx="16" cy="28" r="3" fill="#2a2826"/><circle cx="30" cy="28" r="3" fill="#2a2826"/>' +
    '<circle cx="62" cy="28" r="3" fill="#2a2826"/><circle cx="76" cy="28" r="3" fill="#2a2826"/></svg>';

  // ---------- Opening (html.m-opening, set in the page head) ----------
  var opening = root.classList.contains("m-opening");
  if (opening) {
    var open = document.createElement("div");
    open.className = "m-open";
    open.setAttribute("aria-hidden", "true");
    open.innerHTML =
      '<div class="m-open-slide"><div class="m-open-cover"></div><div class="m-open-track"></div>' +
      '<div class="m-open-train">' + TRAIN + "</div></div>" +
      '<div class="m-open-logo"><img src="/favicon.png" alt="">' +
      (ja ? "<span>帰り時</span><b>LASTRIDE</b>" : "<b>LASTRIDE</b><span>帰り時</span>") + "</div>";
    document.body.appendChild(open);
    root.classList.add("m-open-ready");
    setTimeout(function () { open.classList.add("done"); }, 2300);
  }

  // ---------- Hero: how far the amber line draws (to 出る時間です / Leave now) ----------
  var tl = document.querySelector(".tl");
  var now = tl && tl.querySelector("li.now");
  function placeNow() {
    if (!tl || !now) return;
    var top = tl.getBoundingClientRect().top;
    var r = now.getBoundingClientRect();
    tl.style.setProperty("--m-now", Math.max(0, r.top + r.height / 2 - top - 24) + "px");
  }

  function measure() { placeNow(); }

  // ---------- Reveal on scroll ----------
  function mark(selector, stagger) {
    [].forEach.call(document.querySelectorAll(selector), function (el, i) {
      el.setAttribute("data-reveal", "");
      if (stagger) el.style.setProperty("--i", i % stagger);
    });
  }
  mark(".sec .sec-head");
  mark(".step-card", 3);
  mark(".show-phone");
  mark(".show-text");
  mark(".tile", 3);
  mark(".coverage");
  mark(".plan", 2);
  mark(".faq details", 5);
  mark(".faq-more");
  mark(".closing-card");

  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    [].forEach.call(document.querySelectorAll("[data-reveal]"), function (el) { io.observe(el); });
  } else {
    [].forEach.call(document.querySelectorAll("[data-reveal]"), function (el) { el.classList.add("is-in"); });
  }

  measure();
  addEventListener("resize", measure);
  addEventListener("load", measure);
})();
