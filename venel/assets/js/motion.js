/* ═══════════════════════════════════════════════════════════
   LUCIEL VENEL HAIR — 2차 수정 모션 (2026-12-17)
   Lenis(부드러운 스크롤) + GSAP ScrollTrigger
   · 히어로 인트로(1.5초 이내, 스크롤 고정 없음) · 카피/버튼 등장
   · About 제목 Split Text · 철학 문단 Scroll Reveal
   · PC 룩북 마우스 패럴랙스(최대 8px) · 매장 갤러리 가로 패럴랙스
   · prefers-reduced-motion: 모든 모션 정지, 완성 화면만 표시
   금지: 마그네틱 버튼 / pin 고정 / 이미지 시퀀스 — 사용하지 않는다.
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var gsap = window.gsap || null;
  var ST = window.ScrollTrigger || null;

  /* ── 텍스트 분할 (글자 단위) ─────────────────────────── */
  function splitChars(el) {
    if (!el || el.dataset.splitDone === "1") return [];
    var label = el.getAttribute("aria-label") || el.textContent.trim();
    var chars = [];
    var frag = document.createDocumentFragment();
    function walk(node, out) {
      for (var i = 0; i < node.childNodes.length; i++) {
        var n = node.childNodes[i];
        if (n.nodeType === 3) {
          var parts = n.nodeValue.split("");
          for (var k = 0; k < parts.length; k++) {
            var ch = parts[k];
            var s = document.createElement("span");
            s.className = "split-char";
            s.setAttribute("aria-hidden", "true");
            s.textContent = ch === " " ? "\u00A0" : ch;
            out.appendChild(s);
            chars.push(s);
          }
        } else if (n.nodeType === 1) {
          if (n.tagName === "BR") { out.appendChild(n.cloneNode()); }
          else { var span = document.createElement("span"); span.className = "split-line"; walk(n, span); out.appendChild(span); }
        }
      }
    }
    walk(el, frag);
    el.setAttribute("aria-label", label);
    el.innerHTML = "";
    el.appendChild(frag);
    el.dataset.splitDone = "1";
    return chars;
  }

  /* ── Lenis 부드러운 스크롤 ──────────────────────────── */
  var lenis = null;
  function initLenis() {
    if (!window.Lenis || reduce.matches) return;
    lenis = new window.Lenis({
      duration: 1.05,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6
    });
    window.__idbLenis = lenis;
    if (gsap) {
      lenis.on("scroll", function () { if (ST) ST.update(); });
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (time) { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    /* 기존 코드의 scrollIntoView 호출을 Lenis 로 흘려보낸다 (앵커·폼 오류 안내 등) */
    var nativeSIV = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (opts) {
      if (!lenis) return nativeSIV.apply(this, arguments);
      var o = (opts && typeof opts === "object") ? opts : {};
      var off = -78;
      if (o.block === "center") {
        var h = this.offsetHeight || 0;
        off = -Math.max(0, (window.innerHeight - h) / 2);
      }
      lenis.scrollTo(this, { offset: off, duration: o.behavior === "instant" ? 0 : 1.05 });
    };
  }

  /* ── 히어로: 인트로 + 카피/버튼 ─────────────────────── */
  function heroMotion() {
    var hero = document.getElementById("hero");
    if (!hero) return;
    var motto = hero.querySelector("[data-split]");
    var title = hero.querySelector(".hero-title");
    var kicker = hero.querySelector(".hero-kicker");
    var cta = hero.querySelector(".hero-cta");

    if (reduce.matches || !gsap) {
      /* 완성된 화면만 즉시 표시 */
      return;
    }

    var chars = motto ? splitChars(motto) : [];
    var tl = gsap.timeline({ delay: 0.55, defaults: { ease: "power3.out" } });

    gsap.set([title, kicker], { opacity: 0, y: 14 });
    if (cta) gsap.set(cta, { opacity: 0, y: 12 });
    if (chars.length) gsap.set(chars, { opacity: 0, y: "0.55em" });

    tl.to(title, { opacity: 1, y: 0, duration: 0.7 }, 0.42)
      .to(kicker, { opacity: 1, y: 0, duration: 0.6 }, 0.5);
    if (chars.length) {
      tl.to(chars, { opacity: 1, y: 0, duration: 0.62, stagger: 0.022 }, 0.62);
    }
    if (cta) tl.to(cta, { opacity: 1, y: 0, duration: 0.55 }, 0.92);
  }

  /* ── About: 제목 Split Text + 철학 문단 Scroll Reveal ── */
  function aboutMotion() {
    if (reduce.matches || !gsap || !ST) return;
    var kr = document.querySelector("#about .about-head .h-kr");
    if (kr) {
      var chars = splitChars(kr);
      gsap.set(chars, { opacity: 0, y: "0.5em" });
      gsap.to(chars, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.018,
        scrollTrigger: { trigger: kr, start: "top 82%" }
      });
    }
    var paras = gsap.utils.toArray("#about .about-head .lead, #about .about-body p:not(.sig)");
    paras.forEach(function (p, i) {
      gsap.from(p, {
        opacity: 0, y: 26, duration: 0.9, ease: "power3.out", delay: i * 0.06,
        scrollTrigger: { trigger: p, start: "top 88%" }
      });
    });
  }

  /* ── 매장 갤러리 가로 패럴랙스 ──────────────────────── */
  function salonParallax() {
    if (reduce.matches || !gsap || !ST) return;
    var mosaic = document.querySelector(".salon-mosaic");
    if (!mosaic) return;
    var rows = mosaic.querySelectorAll(".sm-row");
    var wide = mosaic.querySelector(".sm-wide");
    if (!rows.length) return;
    gsap.fromTo(rows[0], { xPercent: 1.6 }, {
      xPercent: -1.6, ease: "none",
      scrollTrigger: { trigger: mosaic, start: "top bottom", end: "bottom top", scrub: 1 }
    });
    if (rows[1]) gsap.fromTo(rows[1], { xPercent: -1.8 }, {
      xPercent: 1.8, ease: "none",
      scrollTrigger: { trigger: mosaic, start: "top bottom", end: "bottom top", scrub: 1 }
    });
    if (wide) gsap.fromTo(wide, { xPercent: 1.2 }, {
      xPercent: -1.2, ease: "none",
      scrollTrigger: { trigger: mosaic, start: "top bottom", end: "bottom top", scrub: 1 }
    });
  }

  /* ── PC 전용 룩북 마우스 패럴랙스 (최대 8px) ─────────── */
  function heroParallax() {
    if (reduce.matches) return;
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    if (window.innerWidth < 1024) return;
    var hero = document.getElementById("hero");
    if (!hero) return;
    var figs = hero.querySelectorAll(".hero-set.is-active figure");
    if (!figs.length) return;

    /* 히어로 화면은 세트가 바뀌므로 항상 '현재 활성 세트'를 다시 찾는다 */
    function figures() {
      var f = hero.querySelectorAll(".hero-set.is-active figure");
      return f.length ? f : figs;
    }
    var depth = [6, 8, 5];
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

    function paint() {
      raf = 0;
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      var fs = figures();
      for (var i = 0; i < fs.length; i++) {
        var d = depth[i % depth.length];
        fs[i].style.transform = "translate3d(" + (cx * d).toFixed(2) + "px," + (cy * d).toFixed(2) + "px,0) scale(1.012)";
      }
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(paint);
    }
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;   /* -1 ~ 1 */
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(paint);
    }, { passive: true });
    hero.addEventListener("mouseleave", function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(paint);
    });
  }

  /* ── 히어로 [가까운 매장 찾기] ───────────────────────── */
  function heroButtons() {
    var near = document.getElementById("heroNear");
    if (near) {
      near.addEventListener("click", function (e) {
        e.preventDefault();
        var store = document.getElementById("store");
        if (typeof window.__idbLocate === "function") {
          window.__idbLocate();            /* 위치 정렬 실행 + #store 이동 */
        } else if (store) {
          store.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
        }
      });
    }
  }

  function boot() {
    initLenis();
    heroMotion();
    aboutMotion();
    salonParallax();
    heroParallax();
    heroButtons();
    if (ST && gsap) {
      ST.refresh();
      window.addEventListener("load", function () { ST.refresh(); });
    }
    reduce.addEventListener && reduce.addEventListener("change", function () {
      if (reduce.matches && lenis) { lenis.destroy(); lenis = null; window.__idbLenis = null; }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
