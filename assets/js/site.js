/* ============================================================
   윤꿀하우스 — 공통 스크립트
   ============================================================ */

/* ── ① 연락처 설정 : 실제 정보로 바꿔주세요 ───────────────── */
window.CONTACT = {
  email:        "",   // 예) hello@yoonkkulhouse.com
  kakao:        "",   // 예) https://pf.kakao.com/_xxxxxx
  instagram:    "",   // 예) https://instagram.com/yoonkkul
  formEndpoint: ""    // Formspree 등 폼 주소. 비워두면 메일 앱이 열립니다.
};

/* ── ② 지점 사진 데이터 ──────────────────────────────────── */
window.SPACES = {
  ahyeon:  { name: "아현",  photos: ["ahyeon-1","ahyeon-2","ahyeon-3"] },
  songpa:  { name: "송파",  photos: ["songpa-1","songpa-2"] },
  hongdae: { name: "홍대",  photos: ["hongdae-1","hongdae-2","hongdae-3"] },
  sangsu:  { name: "상수",  photos: ["sangsu-1","sangsu-2"] },
  hoegi:   { name: "회기",  photos: ["hoegi-1"] }
};

(function () {
  "use strict";
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var base = document.body.getAttribute("data-base") || "";

  /* ---------- 헤더 ---------- */
  var nav = $("#nav"), menu = $("#menu"), toggle = $("#navToggle");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("is-stuck", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
  }

  /* 드롭다운 */
  $$(".menu__link[aria-controls]").forEach(function (btn) {
    var item = btn.closest(".menu__item");
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      $$(".menu__item.is-open").forEach(function (o) {
        if (o !== item) {
          o.classList.remove("is-open");
          var b = $(".menu__link[aria-controls]", o);
          if (b) b.setAttribute("aria-expanded", "false");
        }
      });
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".menu__item--has")) {
      $$(".menu__item.is-open").forEach(function (o) {
        o.classList.remove("is-open");
        var b = $(".menu__link[aria-controls]", o);
        if (b) b.setAttribute("aria-expanded", "false");
      });
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    $$(".menu__item.is-open").forEach(function (o) {
      o.classList.remove("is-open");
      var b = $(".menu__link[aria-controls]", o);
      if (b) { b.setAttribute("aria-expanded", "false"); }
    });
  });

  /* ---------- 스크롤 등장 ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = $$(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 연도 ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- 연락처 반영 ---------- */
  var C = window.CONTACT;
  $$("[data-contact='mail']").forEach(function (el) {
    if (C.email) {
      el.setAttribute("href", "mailto:" + C.email);
      var d = $("[data-mail-addr]", el);
      if (d) d.textContent = C.email;
    } else { el.setAttribute("href", base + "contact.html"); }
  });
  $$("[data-contact='kakao']").forEach(function (el) {
    if (C.kakao) { el.setAttribute("href", C.kakao); } else { el.style.display = "none"; }
  });
  $$("[data-contact='instagram']").forEach(function (el) {
    if (C.instagram) { el.setAttribute("href", C.instagram); } else { el.style.display = "none"; }
  });

  /* ---------- 라이트박스 ---------- */
  var lb = $("#lightbox");
  if (lb) {
    var lbImg = $("#lbImg"), lbName = $("#lbName"), lbIdx = $("#lbIdx");
    var cur = { key: null, i: 0 }, lastFocus = null;

    var render = function () {
      var s = window.SPACES[cur.key];
      if (!s) return;
      lbImg.src = base + "assets/img/" + s.photos[cur.i] + "-lg.jpg";
      lbImg.alt = s.name + " 지점 사진 " + (cur.i + 1);
      lbName.textContent = s.name + " 지점";
      lbIdx.textContent = (cur.i + 1) + " / " + s.photos.length;
      var many = s.photos.length > 1;
      $("#lbPrev").style.display = many ? "grid" : "none";
      $("#lbNext").style.display = many ? "grid" : "none";
    };
    var open = function (key, i) {
      if (!window.SPACES[key]) return;
      lastFocus = document.activeElement;
      cur = { key: key, i: i || 0 };
      render();
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
      $("#lbClose").focus();
    };
    var close = function () {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };
    var move = function (d) {
      var s = window.SPACES[cur.key];
      cur.i = (cur.i + d + s.photos.length) % s.photos.length;
      render();
    };

    $$("[data-space]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        open(btn.getAttribute("data-space"), Number(btn.getAttribute("data-i") || 0));
      });
    });
    $("#lbClose").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", function () { move(-1); });
    $("#lbNext").addEventListener("click", function () { move(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    });
    var sx = 0;
    lb.addEventListener("touchstart", function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- 문의 폼 ---------- */
  var form = $("#inquiryForm");
  if (form) {
    var note = $("#formNote");
    var baseNote = note.textContent;

    /* 다른 페이지에서 넘어온 관심 항목 미리 선택 */
    var topic = new URLSearchParams(location.search).get("topic");
    if (topic) {
      var sel = $("#f-topic");
      $$("option", sel).forEach(function (o) { if (o.value === topic || o.textContent === topic) sel.value = o.value; });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form), d = {};
      fd.forEach(function (v, k) { d[k] = v; });

      if (!d.name || !d.contact || !d.message) {
        note.textContent = "이름, 연락처, 문의 내용을 채워주세요.";
        note.style.color = "#C0491F";
        return;
      }

      var body =
        "이름: " + d.name + "\n" +
        "연락처: " + d.contact + "\n" +
        "문의 항목: " + (d.topic || "-") + "\n" +
        "운영 중인 숙소: " + (d.count || "-") + "\n" +
        "숙소 링크: " + (d.link || "-") + "\n" +
        "희망 일정: " + (d.when || "-") + "\n\n" +
        d.message;

      if (window.CONTACT.formEndpoint) {
        note.textContent = "보내는 중입니다…";
        note.style.color = "";
        fetch(window.CONTACT.formEndpoint, {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(d)
        }).then(function (res) {
          if (!res.ok) throw new Error();
          form.reset();
          note.textContent = "잘 받았습니다. 영업일 기준 1~2일 안에 답장드릴게요.";
          note.style.color = "#2E7D4F";
        }).catch(function () {
          note.textContent = "전송이 되지 않았습니다. 잠시 뒤 다시 시도하시거나 카카오톡 채널로 남겨주세요.";
          note.style.color = "#C0491F";
        });
        return;
      }

      if (window.CONTACT.email) {
        window.location.href = "mailto:" + window.CONTACT.email +
          "?subject=" + encodeURIComponent("[윤꿀하우스] " + (d.topic || "문의") + " - " + d.name) +
          "&body=" + encodeURIComponent(body);
        note.textContent = "메일 앱이 열립니다. 열리지 않으면 카카오톡 채널로 남겨주세요.";
        note.style.color = "";
      } else {
        note.textContent = "문의 접수 주소가 아직 연결되지 않았습니다. (assets/js/site.js 의 CONTACT 설정)";
        note.style.color = "#C0491F";
      }
      setTimeout(function () { note.textContent = baseNote; note.style.color = ""; }, 9000);
    });
  }
})();
