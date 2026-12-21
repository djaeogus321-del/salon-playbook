/* ═══════════════════════════════════════════════════════════════
   LUCIEL VENEL HAIR — 메인 페이지 스크립트 (2026-12-21 전면 개편)
   헤더·모바일 메뉴 · 스크롤 진행선 · 등장 · 히어로 슬라이더 ·
   룩북 필터 · 시술 스왑 · 매장 찾기(거리순) · 실적 카운트업 ·
   리뷰 마퀴 · 라이트박스 · 비공개 문의 폼(Google Forms)
   ═══════════════════════════════════════════════════════════════ */
(function(){
  "use strict";
  document.documentElement.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ── 헤더 스크롤 상태 + 진행선 ── */
  var head = document.getElementById("head");
  var progFill = document.querySelector("#scrollProgress i");
  var progTarget = 0, progCur = 0, progRaf = 0;
  function readProgress(){
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    progTarget = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || window.pageYOffset || 0) / max)) : 0;
  }
  function paintProgress(){
    progRaf = 0;
    if (!progFill) return;
    if (reduce.matches){ progCur = progTarget; }
    else {
      var d = progTarget - progCur;
      if (Math.abs(d) < 0.0008) progCur = progTarget; else progCur += d * 0.24;
    }
    progFill.style.transform = "scaleX(" + progCur.toFixed(4) + ")";
    if (progCur !== progTarget) progRaf = requestAnimationFrame(paintProgress);
  }
  var scrollRaf = 0;
  function onScrollFrame(){
    scrollRaf = 0;
    if (head) head.classList.toggle("is-scrolled", (window.scrollY || window.pageYOffset || 0) > 8);
    readProgress();
    if (!progRaf) progRaf = requestAnimationFrame(paintProgress);
  }
  function queueScroll(){ if (!scrollRaf) scrollRaf = requestAnimationFrame(onScrollFrame); }
  window.addEventListener("scroll", queueScroll, {passive:true});
  window.addEventListener("resize", queueScroll, {passive:true});
  window.addEventListener("load", queueScroll);
  onScrollFrame();

  /* ── 모바일 전체화면 메뉴 ── */
  var menuBtn = document.getElementById("menuBtn");
  var mnav = document.getElementById("mnav");
  var mnavClose = document.getElementById("mnavClose");
  function setMenu(open){
    if (!mnav) return;
    mnav.classList.toggle("is-open", open);
    mnav.setAttribute("aria-hidden", open ? "false" : "true");
    if (menuBtn){
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    }
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (menuBtn && mnav) menuBtn.addEventListener("click", function(){ setMenu(!mnav.classList.contains("is-open")); });
  if (mnavClose) mnavClose.addEventListener("click", function(){ setMenu(false); });
  if (mnav) mnav.addEventListener("click", function(e){ if (e.target.closest && e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") setMenu(false); });

  /* ── 등장 애니메이션 ── */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce.matches){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, {threshold:0.1, rootMargin:"0px 0px -5% 0px"});
    items.forEach(function(el){ io.observe(el); });
  } else {
    items.forEach(function(el){ el.classList.add("is-in"); });
  }

  /* ── 히어로 슬라이더 (3컷 크로스페이드 · 자동 6.5초) ── */
  var sets = Array.prototype.slice.call(document.querySelectorAll("#heroSets .hero-set"));
  var bars = Array.prototype.slice.call(document.querySelectorAll("#heroBars button"));
  var heroIdx = document.getElementById("heroIdx");
  var heroCap = document.getElementById("heroCap");
  var cur = 0, heroTimer = 0, HERO_MS = 6500;
  function pad2(n){ return (n < 10 ? "0" : "") + n; }
  function showSlide(i){
    if (!sets.length) return;
    cur = (i + sets.length) % sets.length;
    sets.forEach(function(s, k){ s.classList.toggle("is-active", k === cur); });
    bars.forEach(function(b, k){
      b.classList.toggle("is-active", k === cur);
      b.setAttribute("aria-selected", k === cur ? "true" : "false");
    });
    if (heroIdx) heroIdx.textContent = pad2(cur + 1);
    if (heroCap){
      var s = sets[cur];
      heroCap.innerHTML = "<b>" + (s.getAttribute("data-name") || "") + "</b><span>" + (s.getAttribute("data-branch") || "") + "</span>";
    }
  }
  function restartHero(){
    clearInterval(heroTimer);
    if (reduce.matches || !sets.length) return;
    heroTimer = setInterval(function(){ showSlide(cur + 1); }, HERO_MS);
  }
  if (sets.length){
    showSlide(0); restartHero();
    bars.forEach(function(b, k){ b.addEventListener("click", function(){ showSlide(k); restartHero(); }); });
    var heroEl = document.getElementById("hero");
    if (heroEl){
      heroEl.addEventListener("mouseenter", function(){ clearInterval(heroTimer); });
      heroEl.addEventListener("mouseleave", restartHero);
      var heroTx = 0;
      heroEl.addEventListener("touchstart", function(e){ heroTx = e.changedTouches[0].clientX; }, {passive:true});
      heroEl.addEventListener("touchend", function(e){
        var dx = e.changedTouches[0].clientX - heroTx;
        if (Math.abs(dx) > 44){ showSlide(cur + (dx < 0 ? 1 : -1)); restartHero(); }
      }, {passive:true});
    }
    document.addEventListener("visibilitychange", function(){
      if (document.hidden) clearInterval(heroTimer); else restartHero();
    });
  }

  /* ── 룩북 필터 ── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll("#collTabs .coll-tab"));
  var looks = Array.prototype.slice.call(document.querySelectorAll("#lookGrid .look"));
  tabs.forEach(function(t){
    t.addEventListener("click", function(){
      var cat = t.getAttribute("data-cat");
      tabs.forEach(function(x){ x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t ? "true" : "false"); });
      looks.forEach(function(l){
        var cats = (l.getAttribute("data-cat") || "").split(" ");
        var show = (cat === "all") || (cats.indexOf(cat) > -1);
        l.classList.toggle("is-hidden", !show);
        if (show) l.classList.add("is-in");
      });
    });
  });

  /* ── 시술 이미지 스왑 ── */
  var svcItems = Array.prototype.slice.call(document.querySelectorAll("#svcList .svc-item"));
  var svcImg = document.getElementById("svcImg");
  var svcName = document.getElementById("svcName");
  var svcFrame = document.getElementById("svcFrame");
  function pickSvc(el){
    if (!el || !svcImg) return;
    if (el.classList.contains("is-active")) return;
    svcItems.forEach(function(x){ x.classList.toggle("is-active", x === el); });
    var src = el.getAttribute("data-img");
    var name = el.getAttribute("data-name") || el.getAttribute("data-cat");
    if (svcFrame) svcFrame.classList.add("is-swapping");
    setTimeout(function(){
      svcImg.src = src;
      if (svcName) svcName.textContent = name;
      if (svcFrame) svcFrame.classList.remove("is-swapping");
    }, 180);
  }
  svcItems.forEach(function(el){
    el.addEventListener("mouseenter", function(){ pickSvc(el); });
    el.addEventListener("focus", function(){ pickSvc(el); });
    el.addEventListener("click", function(){ pickSvc(el); });
    el.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); pickSvc(el); } });
  });

  /* ── 매장 목록 (stores.json) ── */
  var listEl = document.getElementById("storeList");
  var countEl = document.getElementById("storeCount");
  var moreWrap = document.getElementById("moreWrap");
  var moreBtn = document.getElementById("moreBtn");
  var sidoEl = document.getElementById("fSido");
  var gugunEl = document.getElementById("fGugun");
  var qEl = document.getElementById("fQuery");
  var emptyEl = document.getElementById("storeEmpty");
  var STEP = 20;
  var stores = [], filtered = [], shown = STEP;
  var nearBtn = document.getElementById("nearBtn");
  var nearStatus = document.getElementById("nearStatus");
  var distanceSort = false;

  function opt(v, label){ var o = document.createElement("option"); o.value = v; o.textContent = label; return o; }
  function esc(s){
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function fmtKm(m){
    if (m == null) return "";
    if (m < 950) return Math.max(10, Math.round(m / 10) * 10) + "m";
    return (m / 1000).toFixed(m < 10000 ? 1 : 0) + "km";
  }
  function card(s){
    var dist = (s.dist != null) ? '<p class="dist">내 위치에서 ' + esc(fmtKm(s.dist)) + '</p>' : '';
    var acts = "";
    if (s.bookingUrl) acts += '<a class="is-primary" href="' + esc(s.bookingUrl) + '" target="_blank" rel="noopener">예약하기</a>';
    if (s.phone) acts += '<a href="tel:' + esc(String(s.phone).replace(/[^0-9+]/g,"")) + '">전화</a>';
    acts += '<a href="' + esc(s.placeUrl) + '" target="_blank" rel="noopener">플레이스</a>';
    if (s.slug) acts += '<a class="is-detail" href="' + esc("store/" + s.slug + "/") + '">자세히 →</a>';
    var tag = s.isNew ? ' <em class="s-new">NEW</em>' : '';
    var rev = (s.review && s.review.count) ? '<p class="rev">네이버 방문자 리뷰 <b>' + Number(s.review.count).toLocaleString('ko-KR') + '</b>개</p>' : '';
    return '<article class="s-card">'
      + dist
      + '<h3>' + esc(s.name) + tag + '</h3>'
      + '<p class="addr">' + esc(s.address) + '</p>'
      + '<p class="hrs">' + esc(s.hours) + '</p>'
      + rev
      + (s.phone ? '<p class="tel">' + esc(s.phone) + '</p>' : '')
      + '<div class="acts">' + acts + '</div>'
      + '</article>';
  }
  function render(){
    if (!listEl) return;
    var slice = filtered.slice(0, shown);
    listEl.innerHTML = slice.map(card).join("");
    countEl.innerHTML = (distanceSort ? "가까운 순 · " : "") + "매장 <b>" + filtered.length + "</b>곳"
      + (filtered.length > slice.length ? " · " + slice.length + "곳 표시 중" : "");
    if (emptyEl) emptyEl.hidden = filtered.length !== 0;
    if (moreWrap) moreWrap.hidden = filtered.length <= shown;
  }
  function apply(){
    var sido = sidoEl.value, gugun = gugunEl.value;
    var q = (qEl.value || "").trim().toLowerCase();
    filtered = stores.filter(function(s){
      if (sido && s.sido !== sido) return false;
      if (gugun && s.sigungu !== gugun) return false;
      if (q){
        var hay = (s.name + " " + s.address + " " + s.sigungu).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    if (distanceSort){
      filtered.sort(function(a, b){
        return (a.dist == null ? Infinity : a.dist) - (b.dist == null ? Infinity : b.dist);
      });
    }
    shown = STEP;
    render();
  }
  function fillGugun(){
    var sido = sidoEl.value, keep = gugunEl.value;
    gugunEl.innerHTML = "";
    gugunEl.appendChild(opt("", "시·군·구 전체"));
    var set = [];
    stores.forEach(function(s){
      if (sido && s.sido !== sido) return;
      if (s.sigungu && set.indexOf(s.sigungu) === -1) set.push(s.sigungu);
    });
    set.sort(function(a,b){ return a.localeCompare(b, "ko"); });
    set.forEach(function(g){ gugunEl.appendChild(opt(g, g)); });
    if (keep && set.indexOf(keep) !== -1) gugunEl.value = keep;
  }

  if (listEl){
    fetch("stores.json", {cache:"no-cache"}).then(function(r){
      if (!r.ok) throw new Error("stores");
      return r.json();
    }).then(function(data){
      stores = data.stores || [];
      var sido = [];
      stores.forEach(function(s){ if (sido.indexOf(s.sido) === -1) sido.push(s.sido); });
      var order = ["서울","경기","인천","강원","충북","충남","세종","대전","전북","전남","광주","경북","경남","대구","부산","울산","제주"];
      sido.sort(function(a,b){ return order.indexOf(a) - order.indexOf(b); });
      sido.forEach(function(s){ sidoEl.appendChild(opt(s, s)); });
      var total = document.getElementById("storeTotal");
      if (total) total.textContent = stores.length;
      fillGugun();
      apply();
      if (location.hash.length > 1){
        var anchor = document.getElementById(location.hash.slice(1));
        if (anchor){
          try { anchor.scrollIntoView({behavior:"instant", block:"start"}); }
          catch (err) { anchor.scrollIntoView(true); }
        }
      }
    }).catch(function(){
      listEl.innerHTML = '<p class="empty">매장 목록을 불러오지 못했습니다. 잠시 후 다시 열어 주세요.</p>';
      if (countEl) countEl.textContent = "";
      if (moreWrap) moreWrap.hidden = true;
    });

    sidoEl.addEventListener("change", function(){ fillGugun(); apply(); });
    gugunEl.addEventListener("change", apply);
    qEl.addEventListener("input", apply);
    moreBtn.addEventListener("click", function(){ shown += STEP; render(); });

    /* 내 위치로 찾기: 13개 지점 거리 계산 후 가까운 순 정렬 */
    function haversine(lat1, lon1, lat2, lon2){
      var R = 6371000, rad = Math.PI / 180;
      var dLat = (lat2 - lat1) * rad, dLon = (lon2 - lon1) * rad;
      var a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
              + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
      return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
    }
    function setStatus(msg, isErr){
      if (!nearStatus) return;
      nearStatus.textContent = msg || "";
      nearStatus.classList.toggle("is-error", !!isErr);
    }
    function locate(){
      if (!navigator.geolocation){
        setStatus("이 브라우저에서는 위치 기능을 사용할 수 없습니다. 시·도와 시·군·구로 찾아 주세요.", true);
        return;
      }
      if (nearBtn){ nearBtn.disabled = true; }
      setStatus("현재 위치를 확인하는 중입니다…");
      navigator.geolocation.getCurrentPosition(function(pos){
        var lat = pos.coords.latitude, lng = pos.coords.longitude;
        stores.forEach(function(s){
          s.dist = (typeof s.lat === "number" && typeof s.lng === "number")
            ? haversine(lat, lng, s.lat, s.lng) : null;
        });
        distanceSort = true;
        sidoEl.value = "";
        qEl.value = "";
        fillGugun();
        apply();
        if (nearBtn){ nearBtn.disabled = false; nearBtn.textContent = "내 위치로 다시 찾기"; }
        setStatus("현재 위치에서 가까운 순으로 " + stores.length + "곳을 정렬했습니다.");
        var sec = document.getElementById("store");
        if (sec) sec.scrollIntoView({behavior: reduce.matches ? "auto" : "smooth", block: "start"});
      }, function(err){
        if (nearBtn){ nearBtn.disabled = false; }
        if (err && err.code === 1){
          setStatus("위치 권한이 꺼져 있어 가까운 순으로 정렬하지 못했습니다. 주소창의 위치 권한을 ‘허용’으로 바꾼 뒤 다시 눌러 주세요.", true);
        } else if (err && err.code === 3){
          setStatus("위치 확인이 늦어지고 있습니다. 잠시 후 다시 눌러 주세요.", true);
        } else {
          setStatus("현재 위치를 확인하지 못했습니다. 잠시 후 다시 시도하거나 지역으로 찾아 주세요.", true);
        }
      }, {enableHighAccuracy: true, timeout: 12000, maximumAge: 60000});
    }
    if (nearBtn) nearBtn.addEventListener("click", locate);
    window.__venelLocate = locate;
  }

  /* ── 부드러운 앵커 이동 ── */
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click", function(e){
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      setMenu(false);
      t.scrollIntoView({behavior: reduce.matches ? "auto" : "smooth", block:"start"});
    });
  });

  /* ── 실적 숫자 카운트업 ── */
  var facts = document.getElementById("factsGrid");
  var cuEls = [];
  function buildCounters(){
    var bases = Array.prototype.slice.call(document.querySelectorAll("[data-countup]"));
    bases.forEach(function(b){
      b.innerHTML = b.innerHTML.replace(/[0-9][0-9,]*/g, function(m){
        var comma = m.indexOf(",") > -1;
        var to = parseInt(m.replace(/,/g, ""), 10);
        if (isNaN(to)) return m;
        return '<span class="cu-n" data-to="' + to + '"' + (comma ? ' data-comma="1"' : "") + '>0</span>';
      });
      Array.prototype.push.apply(cuEls, b.querySelectorAll(".cu-n"));
    });
  }
  function fmtNum(n, comma){ return comma ? n.toLocaleString("en-US") : String(n); }
  function runCounters(){
    if (!cuEls.length || facts.classList.contains("is-counted")) return;
    facts.classList.add("is-counted", "is-counting");
    if (reduce.matches){
      cuEls.forEach(function(el){ el.textContent = fmtNum(+el.getAttribute("data-to"), el.hasAttribute("data-comma")); });
      return;
    }
    var DUR = 1500, STAG = 70, t0 = 0;
    function tick(now){
      if (!t0) t0 = now;
      var moving = false;
      for (var i = 0; i < cuEls.length; i++){
        var el = cuEls[i];
        var to = +el.getAttribute("data-to");
        var comma = el.hasAttribute("data-comma");
        var p = (now - t0 - i * STAG) / DUR;
        if (p <= 0){ el.textContent = fmtNum(0, comma); moving = true; continue; }
        if (p >= 1){ el.textContent = fmtNum(to, comma); continue; }
        var e = 1 - Math.pow(1 - p, 4);
        el.textContent = fmtNum(Math.round(to * e), comma);
        moving = true;
      }
      if (moving) requestAnimationFrame(tick);
      else facts.classList.remove("is-counting");
    }
    requestAnimationFrame(tick);
  }
  if (facts){
    if (reduce.matches) runCounters();
    else {
      buildCounters();
      if ("IntersectionObserver" in window){
        var cuIO = new IntersectionObserver(function(en){
          en.forEach(function(x){ if (x.isIntersecting){ cuIO.disconnect(); runCounters(); } });
        }, {threshold:0.28});
        cuIO.observe(facts);
      } else { runCounters(); }
    }
  }

  /* ── 리뷰 마퀴: 이음매 없는 순환 + 일시정지 ── */
  var marquee = document.getElementById("vMarquee");
  var track = document.getElementById("vTrack");
  if (marquee && track){
    var cells = Array.prototype.slice.call(track.children);
    cells.forEach(function(c){
      var clone = c.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
    if (reduce.matches){
      marquee.style.maskImage = "none";
      marquee.style.webkitMaskImage = "none";
    } else {
      var pauseTimer = 0;
      function hold(){ clearTimeout(pauseTimer); marquee.classList.add("is-paused"); }
      function release(){ clearTimeout(pauseTimer); pauseTimer = setTimeout(function(){ marquee.classList.remove("is-paused"); }, 1200); }
      marquee.addEventListener("pointerdown", hold, {passive:true});
      marquee.addEventListener("pointerup", release);
      marquee.addEventListener("pointercancel", release);
      marquee.addEventListener("pointerleave", release);
      if ("IntersectionObserver" in window){
        var mqIO = new IntersectionObserver(function(en){
          en.forEach(function(x){ marquee.classList.toggle("is-off", !x.isIntersecting); });
        }, {threshold:0.02});
        mqIO.observe(marquee);
      }
      document.addEventListener("visibilitychange", function(){
        marquee.classList.toggle("is-off", document.hidden);
      });
    }
  }

  /* ── 룩북·매장 사진 라이트박스 ── */
  var lb = document.getElementById("lightbox");
  if (lb){
    var lbImg = document.getElementById("lbImg");
    var lbTitle = document.getElementById("lbTitle");
    var lbKind = document.getElementById("lbKind");
    var lbIdx = document.getElementById("lbIdx");
    var lbClose = document.getElementById("lbClose");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");
    var lbHint = document.getElementById("lbHint");
    var list = [], gi = 0, opener = null, lastFocus = null, lockedPad = "";

    function groupOf(el){
      if (el.closest("#lookGrid")) return {root: document.getElementById("lookGrid"), sel: ".look"};
      if (el.closest(".salon-mosaic")) return {root: el.closest(".salon-mosaic"), sel: ".sm-item"};
      return null;
    }
    function buildList(el){
      var g = groupOf(el);
      if (!g) return [];
      return Array.prototype.filter.call(g.root.querySelectorAll(g.sel), function(x){
        return !x.classList.contains("is-hidden") && x.offsetParent !== null && x.querySelector("img");
      });
    }
    function capOf(fig){
      var b = fig.querySelector(".look-cap b") || fig.querySelector(".sm-cap b");
      var s = fig.querySelector(".look-cap span") || fig.querySelector(".sm-cap span");
      return {t: b ? b.textContent.trim() : "", s: s ? s.textContent.trim() : ""};
    }
    function show(i){
      if (!list.length) return;
      gi = (i % list.length + list.length) % list.length;
      var fig = list[gi];
      var img = fig.querySelector("img");
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || "";
      var c = capOf(fig);
      lbTitle.textContent = c.t;
      lbKind.textContent = c.s;
      lbIdx.textContent = (gi + 1) + " / " + list.length;
      var single = list.length < 2;
      lbPrev.style.display = single ? "none" : "";
      lbNext.style.display = single ? "none" : "";
      lbHint.style.display = single ? "none" : "";
      [-1, 1].forEach(function(k){
        var n = list[(gi + k + list.length) % list.length].querySelector("img");
        if (n){ var pre = new Image(); pre.src = n.currentSrc || n.src; }
      });
    }
    function openLb(el){
      var l = buildList(el);
      var i = l.indexOf(el);
      if (i < 0) return;
      list = l;
      lastFocus = document.activeElement;
      opener = el;
      var sbw = window.innerWidth - document.documentElement.clientWidth;
      if (sbw > 0){ lockedPad = document.body.style.paddingRight; document.body.style.paddingRight = sbw + "px"; }
      document.body.classList.add("lb-lock");
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      show(i);
      try { lbClose.focus({preventScroll:true}); } catch (err) { lbClose.focus(); }
    }
    function closeLb(){
      if (!lb.classList.contains("is-open")) return;
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lb-lock");
      document.body.style.paddingRight = lockedPad;
      lockedPad = "";
      var back = opener || lastFocus;
      if (back && back.focus) { try { back.focus({preventScroll:true}); } catch (err) { back.focus(); } }
      opener = null;
    }
    function step(d){
      if (!list.length) return;
      var fresh = buildList(list[gi]);
      if (fresh.length){
        var at = fresh.indexOf(list[gi]);
        if (at > -1){ list = fresh; gi = at; }
      }
      show(gi + d);
    }

    Array.prototype.forEach.call(document.querySelectorAll("#lookGrid .look, .salon-mosaic .sm-item"), function(fig){
      var img = fig.querySelector("img");
      if (!img) return;
      fig.setAttribute("role", "button");
      fig.setAttribute("tabindex", "0");
      var c = capOf(fig);
      fig.setAttribute("aria-label", (c.t || img.alt || "사진") + " 크게 보기");
      fig.addEventListener("keydown", function(e){
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar"){
          e.preventDefault();
          openLb(fig);
        }
      });
    });

    document.addEventListener("click", function(e){
      var fig = e.target && e.target.closest ? e.target.closest("#lookGrid .look, .salon-mosaic .sm-item") : null;
      if (fig){ openLb(fig); return; }
      if (e.target === lb) closeLb();
    }, true);

    if (lbClose) lbClose.addEventListener("click", function(e){ e.stopPropagation(); closeLb(); });
    if (lbPrev) lbPrev.addEventListener("click", function(e){ e.stopPropagation(); step(-1); });
    if (lbNext) lbNext.addEventListener("click", function(e){ e.stopPropagation(); step(1); });

    var sx = 0, sy = 0, swiping = false, moved = false;
    function onDown(e){
      if (e.target.closest(".lb-btn, .lb-close")) return;
      swiping = true; moved = false;
      sx = e.clientX; sy = e.clientY;
    }
    function onMove(e){
      if (!swiping) return;
      if (Math.abs(e.clientX - sx) > 6 || Math.abs(e.clientY - sy) > 6) moved = true;
      if (moved) lb.classList.add("is-swiping");
    }
    function onUp(e){
      lb.classList.remove("is-swiping");
      if (!swiping) return;
      swiping = false;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.1){
        if (dx < 0) step(1); else step(-1);
        return;
      }
      if (!moved && e.target === lb) closeLb();
    }
    lb.addEventListener("pointerdown", onDown);
    lb.addEventListener("pointermove", onMove, {passive:true});
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", function(){ swiping = false; lb.classList.remove("is-swiping"); });
    lb.addEventListener("dragstart", function(e){ e.preventDefault(); });
    lbImg.addEventListener("dragstart", function(e){ e.preventDefault(); });

    document.addEventListener("keydown", function(e){
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape"){ e.preventDefault(); closeLb(); }
      else if (e.key === "ArrowRight"){ e.preventDefault(); step(1); }
      else if (e.key === "ArrowLeft"){ e.preventDefault(); step(-1); }
    });

    var tabsEl = document.getElementById("collTabs");
    if (tabsEl) tabsEl.addEventListener("click", function(){ setTimeout(function(){ if (list.length && gi > -1) show(gi); }, 30); });

    var lbCta = document.getElementById("lbCta");
    if (lbCta) lbCta.addEventListener("click", function(e){
      e.stopPropagation();
      closeLb();
      var store = document.getElementById("store");
      if (store) setTimeout(function(){
        store.scrollIntoView({behavior: reduce.matches ? "auto" : "smooth", block: "start"});
      }, 80);
    });
  }
})();

/* 비공개 고객 문의 폼 → Google Forms(formResponse). 다른 방문객에게는 어떤 문의도 표시되지 않는다. */
(function(){
  "use strict";
  var form = document.getElementById("contactForm");
  if (!form) return;
  var done = document.getElementById("contactDone");
  var resetBtn = document.getElementById("ctReset");
  var storeSel = document.getElementById("ctStore");
  var submitBtn = document.getElementById("ctSubmit");
  var formErr = document.getElementById("ctFormErr");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* 루씨엘 브넬헤어 전용 Google Form (아이드블랑 문의 양식과 별도 · 2026-12-21 생성) */
  var FORM_ACTION = "https://docs.google.com/forms/d/e/1FAIpQLScjsAsagxX863TqaGUqlSBETYsDrA2DpX34Cqu2KHKcDTyiYw/formResponse";
  var ENTRY = {
    brand: "entry.1330691450",
    type: "entry.1300499584",
    store: "entry.1037204907",
    date: "entry.62992010",
    name: "entry.1179094890",
    contact: "entry.2084486863",
    title: "entry.431880324",
    body: "entry.1998447507",
    agree: "entry.1815613508"
  };
  var BRAND_VALUE = "루씨엘 브넬헤어";
  var AGREE_VALUE = "개인정보 수집·이용에 동의합니다";
  var BUSY = false;
  var submitLabel = submitBtn ? submitBtn.querySelector(".ct-btn-label") : null;

  function setSubmitting(on){
    BUSY = !!on;
    if (!submitBtn) return;
    submitBtn.disabled = !!on;
    submitBtn.classList.toggle("is-loading", !!on);
    submitBtn.setAttribute("aria-busy", on ? "true" : "false");
    if (form) form.setAttribute("aria-busy", on ? "true" : "false");
    var label = on ? "접수 중…" : "비공개로 접수하기";
    if (submitLabel) submitLabel.textContent = label;
    else submitBtn.textContent = label;
  }

  if (storeSel){
    fetch("stores.json", {cache:"no-cache"}).then(function(r){
      if (!r.ok) throw new Error("stores");
      return r.json();
    }).then(function(data){
      var last = storeSel.options[storeSel.options.length - 1];
      (data.stores || []).forEach(function(s){
        if (!s || !s.name) return;
        var o = document.createElement("option");
        o.value = s.name; o.textContent = s.name;
        storeSel.insertBefore(o, last);
      });
    }).catch(function(){ /* 목록을 못 불러와도 '본사/기타'로 접수 가능 */ });
  }

  function field(name){ return form.querySelector('[data-field="' + name + '"]'); }
  function val(id){ var el = document.getElementById(id); return el ? el.value.trim() : ""; }
  function checkedType(){
    var c = form.querySelector('input[name="ctype"]:checked');
    return c ? c.value : "";
  }
  function looksLikeContact(s){
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return true;
    if (!/^[0-9+\-().\s]{8,}$/.test(s)) return false;
    var d = s.replace(/[^0-9]/g, "");
    return d.length >= 9 && d.length <= 15;
  }
  function setInvalid(name, on, msg){
    var f = field(name); if (!f) return;
    f.classList.toggle("is-invalid", !!on);
    var err = f.querySelector(".ct-err");
    if (err && msg) err.textContent = msg;
    var controls = f.querySelectorAll("input, select, textarea");
    for (var i = 0; i < controls.length; i++){
      if (on) controls[i].setAttribute("aria-invalid", "true");
      else controls[i].removeAttribute("aria-invalid");
    }
  }
  function clearErrors(){
    ["type","store","name","contact","title","body","agree"].forEach(function(n){ setInvalid(n, false); });
    if (formErr) formErr.classList.remove("is-on");
  }
  function clearField(e){
    var t = e.target;
    var f = t && t.closest ? t.closest(".ct-f") : null;
    if (f && f.classList.contains("is-invalid")){
      f.classList.remove("is-invalid");
      var controls = f.querySelectorAll("input, select, textarea");
      for (var i = 0; i < controls.length; i++) controls[i].removeAttribute("aria-invalid");
    }
  }
  form.addEventListener("input", clearField);
  form.addEventListener("change", clearField);

  form.addEventListener("submit", function(e){
    e.preventDefault();
    if (BUSY) return;
    clearErrors();
    var bad = [];

    if (!checkedType()){ setInvalid("type", true, "문의 유형을 선택해 주세요."); bad.push("type"); }
    if (!val("ctStore")){ setInvalid("store", true, "방문하신 지점을 선택해 주세요."); bad.push("store"); }
    if (!val("ctName")){ setInvalid("name", true, "성함을 입력해 주세요."); bad.push("name"); }
    var contact = val("ctContact");
    if (!contact){ setInvalid("contact", true, "휴대폰 번호 또는 이메일을 입력해 주세요."); bad.push("contact"); }
    else if (!looksLikeContact(contact)){ setInvalid("contact", true, "휴대폰 번호 또는 이메일 형식으로 입력해 주세요."); bad.push("contact"); }
    if (!val("ctTitle")){ setInvalid("title", true, "제목을 입력해 주세요."); bad.push("title"); }
    if (!val("ctBody")){ setInvalid("body", true, "문의 내용을 입력해 주세요."); bad.push("body"); }
    if (!document.getElementById("ctAgree").checked){ setInvalid("agree", true, "개인정보 수집·이용에 동의해 주세요."); bad.push("agree"); }

    if (bad.length){
      var first = field(bad[0]);
      if (first){
        first.scrollIntoView({behavior: reduce.matches ? "auto" : "smooth", block:"center"});
        var el = first.querySelector("input, select, textarea");
        if (el) try { el.focus({preventScroll:true}); } catch (err) { el.focus(); }
      }
      return;
    }

    var p = {};
    p[ENTRY.brand] = BRAND_VALUE;
    p[ENTRY.type] = checkedType();
    p[ENTRY.store] = val("ctStore");
    var date = val("ctDate");
    if (date){
      var d = date.split("-");
      if (d.length === 3){
        p[ENTRY.date + "_year"] = d[0];
        p[ENTRY.date + "_month"] = String(parseInt(d[1], 10));
        p[ENTRY.date + "_day"] = String(parseInt(d[2], 10));
      }
    }
    p[ENTRY.name] = val("ctName");
    p[ENTRY.contact] = val("ctContact");
    p[ENTRY.title] = val("ctTitle");
    p[ENTRY.body] = val("ctBody");
    p[ENTRY.agree] = AGREE_VALUE;

    setSubmitting(true);

    var body = Object.keys(p).map(function(k){
      return encodeURIComponent(k) + "=" + encodeURIComponent(p[k]);
    }).join("&");

    fetch(FORM_ACTION, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"},
      body: body
    }).then(function(){
      showDone();
    }).catch(function(){
      sendByIframe(p);
    });
  });

  function sendByIframe(p){
    var name = "ctSink";
    var ifr = document.getElementById(name);
    if (!ifr){
      ifr = document.createElement("iframe");
      ifr.name = name; ifr.id = name; ifr.title = "문의 접수";
      ifr.style.display = "none";
      document.body.appendChild(ifr);
    }
    var finished = false;
    function finish(ok){
      if (finished) return;
      finished = true;
      if (ok) showDone(); else failSubmit();
    }
    ifr.onload = function(){ finish(true); };
    var f = document.createElement("form");
    f.method = "POST"; f.action = FORM_ACTION; f.target = name;
    f.style.display = "none"; f.acceptCharset = "UTF-8";
    Object.keys(p).forEach(function(k){
      var i = document.createElement("input");
      i.type = "hidden"; i.name = k; i.value = p[k];
      f.appendChild(i);
    });
    document.body.appendChild(f);
    try { f.submit(); } catch (err) { finish(false); return; }
    setTimeout(function(){ if (f.parentNode) f.parentNode.removeChild(f); }, 20000);
    setTimeout(function(){ if (!finished){ ifr.onload = null; finish(true); } }, 12000);
  }

  function failSubmit(){
    setSubmitting(false);
    if (formErr) formErr.classList.add("is-on");
    if (submitBtn) try { submitBtn.focus({preventScroll:true}); } catch (err) { submitBtn.focus(); }
  }

  function showDone(){
    setSubmitting(false);
    form.reset();
    clearErrors();
    form.hidden = true;
    done.hidden = false;
    done.scrollIntoView({behavior: reduce.matches ? "auto" : "smooth", block:"center"});
    try { done.focus({preventScroll:true}); } catch (err) { done.focus(); }
  }

  if (resetBtn){
    resetBtn.addEventListener("click", function(){
      done.hidden = true;
      form.hidden = false;
      clearErrors();
      form.scrollIntoView({behavior: reduce.matches ? "auto" : "smooth", block:"center"});
      var first = form.querySelector('input[name="ctype"]');
      if (first) try { first.focus({preventScroll:true}); } catch (err) { first.focus(); }
    });
  }
})();
