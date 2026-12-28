/* Tanco Electromechanical — mobile menu and language preference.
   Each language is a real document at its own address, so the language
   switch is a plain link and works with JavaScript off. */
(function () {
  "use strict";

  var hdr = document.querySelector(".hdr");
  var menuBtn = document.querySelector(".menubtn");
  var STORE = "tanco.lang";

  /* Remember the choice when the reader follows the switch, so the next
     visit can start in the language they last read. */
  document.querySelectorAll("[data-setlang]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { localStorage.setItem(STORE, a.getAttribute("data-setlang")); } catch (e) {}
    });
  });

  try {
    localStorage.setItem(STORE, document.documentElement.lang === "ar" ? "ar" : "en");
  } catch (e) {}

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
})();
