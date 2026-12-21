/* LUCIEL VENEL HAIR — 분리 페이지 공통 스크립트 (2026-12-17 STEP 2)
   헤더 상태 · 전체화면 메뉴(스태거) · 스크롤 등장. prefers-reduced-motion 을 존중한다. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* 헤더 스크롤 상태 */
  var head = document.getElementById("head");
  function onScrollHead() {
    if (head) head.classList.toggle("is-scrolled", (window.scrollY || window.pageYOffset) > 8);
  }
  onScrollHead();
  window.addEventListener("scroll", onScrollHead, { passive: true });

  /* 전체화면 모바일 메뉴 */
  var menuBtn = document.getElementById("menuBtn");
  var mnav = document.getElementById("mnav");
  var mnavClose = document.getElementById("mnavClose");
  function setMenu(open) {
    if (!mnav) return;
    mnav.classList.toggle("is-open", open);
    mnav.setAttribute("aria-hidden", open ? "false" : "true");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    }
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (menuBtn && mnav) {
    menuBtn.addEventListener("click", function () {
      setMenu(!mnav.classList.contains("is-open"));
    });
  }
  if (mnavClose) mnavClose.addEventListener("click", function () { setMenu(false); });
  if (mnav) mnav.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* 스크롤 등장 */
  var items = document.querySelectorAll(".reveal");
  if (items.length) {
    if (!("IntersectionObserver" in window) || reduce.matches) {
      for (var i = 0; i < items.length; i++) items[i].classList.add("is-in");
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      for (var j = 0; j < items.length; j++) io.observe(items[j]);
    }
  }
})();
