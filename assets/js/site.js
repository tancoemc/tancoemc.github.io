/* Tanco Electromechanical — language switch, mobile menu.
   Both language trees are in the document; the switch toggles them in place,
   so the reader stays exactly where they were on the page. */
(function () {
  "use strict";

  var root = document.documentElement;
  var trees = document.querySelectorAll(".site");
  var buttons = document.querySelectorAll("[data-setlang]");
  var hdr = document.querySelector(".hdr");
  var menuBtn = document.querySelector(".menubtn");
  var STORE = "tanco.lang";

  function normalise(l) { return l === "ar" ? "ar" : "en"; }

  function saved() {
    try { return normalise(localStorage.getItem(STORE)); } catch (err) { return "en"; }
  }

  function remember(l) {
    try { localStorage.setItem(STORE, l); } catch (err) { /* private mode: ignore */ }
  }

  function activeTree() { return document.querySelector(".site.is-active"); }

  /* Which section is the reader in? Used to hold their place across the switch. */
  function anchor() {
    var active = activeTree();
    if (!active) return null;
    var sections = active.querySelectorAll("main [id]");
    var headerH = hdr ? hdr.getBoundingClientRect().height : 0;
    var best = null;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top - headerH <= 4) best = sections[i];
    }
    if (!best) return null;
    return { id: best.id, offset: best.getBoundingClientRect().top };
  }

  function apply(l, keepPlace) {
    var where = keepPlace ? anchor() : null;
    root.classList.remove("pre-ar");

    trees.forEach(function (t) {
      var on = t.getAttribute("data-tree") === l;
      t.classList.toggle("is-active", on);
      if (on) { t.removeAttribute("hidden"); } else { t.setAttribute("hidden", ""); }
    });

    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-setlang") === l ? "true" : "false");
    });

    root.setAttribute("lang", l);
    root.setAttribute("dir", l === "ar" ? "rtl" : "ltr");

    var t = activeTree();
    if (t) {
      var title = t.getAttribute("data-title");
      var desc = t.getAttribute("data-desc");
      if (title) document.title = title;
      if (desc) {
        var m = document.querySelector('meta[name="description"]');
        if (m) m.setAttribute("content", desc);
      }
    }

    if (where) {
      var id = l === "ar" ? where.id.replace(/-ar$/, "") + "-ar" : where.id.replace(/-ar$/, "");
      var target = document.getElementById(id);
      if (target) {
        var y = window.scrollY + target.getBoundingClientRect().top - where.offset;
        window.scrollTo(0, Math.max(0, y));
      }
    }
    remember(l);
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      apply(normalise(b.getAttribute("data-setlang")), true);
    });
  });

  if (menuBtn && hdr) {
    menuBtn.addEventListener("click", function () {
      var open = hdr.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    hdr.addEventListener("click", function (ev) {
      if (ev.target.closest && ev.target.closest(".nav a")) {
        hdr.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  var q;
  try { q = new URLSearchParams(window.location.search).get("lang"); } catch (err) { q = null; }
  apply(normalise(q || saved()), false);
})();
