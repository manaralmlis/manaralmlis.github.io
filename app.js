/* Site logic — you normally don't need to edit this file. All content lives in content.js */
(function () {
  "use strict";
  var S = window.SITE;

  /* ---------- UI labels (both languages) ---------- */
  var UI = {
    en: {
      "nav.work": "Work", "nav.services": "Services", "nav.about": "About", "nav.contact": "Contact", "nav.cta": "Let's talk",
      "hero.view": "View my work", "hero.start": "Start a project", "hero.available": "Available for new projects",
      "work.eyebrow": "Portfolio", "work.title": "Selected work", "work.sub": "Hover to preview — click any project to watch it in full with sound. Use the arrows to browse.",
      "work.all": "All",
      "services.eyebrow": "What I do", "services.title": "Services",
      "about.eyebrow": "About me", "about.tools": "Tools I use",
      "clients.eyebrow": "Trusted by brands & creators",
      "testi.eyebrow": "Testimonials", "testi.title": "What clients say",
      "contact.eyebrow": "Start a project", "contact.title": "Let's make something <em>worth watching.</em>",
      "contact.sub": "Send a short brief and I'll get back to you on WhatsApp — usually within 24 hours.",
      "c.whatsapp": "WhatsApp", "c.instagram": "Instagram", "c.email": "Email", "c.location": "Based in",
      "form.title": "Quick project brief", "form.name": "Your name", "form.type": "Project type", "form.msg": "Tell me about your project",
      "form.send": "Send via WhatsApp", "form.note": "Opens WhatsApp with your brief ready to send.",
      "form.hello": "Hi Manar! I'd like to work with you.", "form.lname": "Name", "form.ltype": "Project", "form.other": "Other",
      "footer.top": "Back to top ↑", "badge.rec": "Now editing", "badge.years": "3+ years · 5 countries",
      "lb.client": "Client"
    },
    ar: {
      "nav.work": "الأعمال", "nav.services": "الخدمات", "nav.about": "عني", "nav.contact": "تواصل", "nav.cta": "تواصل معي",
      "hero.view": "شوف أعمالي", "hero.start": "ابدأ مشروعك", "hero.available": "متاح لمشاريع جديدة",
      "work.eyebrow": "معرض الأعمال", "work.title": "أعمال مختارة", "work.sub": "وقّف الماوس على أي فيديو لتشوف معاينة — واضغط عليه لتتفرج عليه كامل مع الصوت. قلّب بالأسهم.",
      "work.all": "الكل",
      "services.eyebrow": "شو بقدّم", "services.title": "الخدمات",
      "about.eyebrow": "عني", "about.tools": "البرامج اللي بشتغل عليها",
      "clients.eyebrow": "اشتغلت مع براندات وصنّاع محتوى",
      "testi.eyebrow": "آراء العملاء", "testi.title": "شو قالوا العملاء",
      "contact.eyebrow": "ابدأ مشروعك", "contact.title": "خلّينا نعمل شي <em>بيستاهل يتشاف.</em>",
      "contact.sub": "ابعتلي فكرة مختصرة عن مشروعك وبرد عليك على واتساب — عادةً خلال 24 ساعة.",
      "c.whatsapp": "واتساب", "c.instagram": "إنستغرام", "c.email": "الإيميل", "c.location": "الموقع",
      "form.title": "تفاصيل المشروع", "form.name": "اسمك", "form.type": "نوع المشروع", "form.msg": "احكيلي عن مشروعك",
      "form.send": "ابعت على واتساب", "form.note": "بيفتح واتساب والرسالة جاهزة للإرسال.",
      "form.hello": "مرحبا منار! حابب نشتغل سوا.", "form.lname": "الاسم", "form.ltype": "نوع المشروع", "form.other": "غير ذلك",
      "footer.top": "للأعلى ↑", "badge.rec": "قيد المونتاج", "badge.years": "+3 سنين · 5 دول",
      "lb.client": "العميل"
    }
  };

  var ICONS = {
    cut: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20M8.1 15.9 20 4"/></svg>',
    motion: '<svg viewBox="0 0 24 24"><path d="M3 12c3-6 6-6 9 0s6 6 9 0"/><circle cx="12" cy="12" r="1.5"/></svg>',
    camera: '<svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="4"/></svg>',
    ad: '<svg viewBox="0 0 24 24"><path d="M3 10v4h4l6 5V5L7 10z"/><path d="M17 8a5 5 0 0 1 0 8M20 5a9 9 0 0 1 0 14"/></svg>',
    vfx: '<svg viewBox="0 0 24 24"><path d="M12 2l2.4 5.6L20 10l-5.6 2.4L12 18l-2.4-5.6L4 10l5.6-2.4z"/><path d="M19 17l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>',
    color: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 3a9 9 0 0 1 0 18"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/><path d="M9.5 15l1.5-6h2l1.5 6M10 13h4"/></svg>'
  };
  var CLIP_COLORS = ["#ff7a1a", "#9b8cff", "#3ddc84", "#4fb3ff", "#ff5c8a", "#d4ff3a", "#ffc845"];
  var PLAY_SVG = '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>';

  /* ---------- helpers ---------- */
  var lang = "en";
  try { lang = localStorage.getItem("lang") || ""; } catch (e) {}
  if (lang !== "en" && lang !== "ar") lang = (navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function t(v) { if (v == null) return ""; if (typeof v === "string") return v; return v[lang] || v.en || ""; }
  function rich(v) { return esc(t(v)).replace(/\*(.+?)\*/g, '<em class="hl">$1</em>'); }
  function ui(k) { return UI[lang][k] || UI.en[k] || ""; }
  function get(path) { return path.split(".").reduce(function (o, k) { return o ? o[k] : undefined; }, S); }
  function waLink(text) { return "https://wa.me/" + S.whatsapp + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function catLabel(id) { var c = S.categories.filter(function (x) { return x.id === id; })[0]; return c ? t(c.label) : id; }
  function media(id, kind) { return "media/" + id + (kind === "preview" ? "-preview.mp4" : kind === "poster" ? ".jpg" : ".mp4"); }
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- render ---------- */
  var activeFilter = "all";

  function renderText() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
    $$("[data-brand]").forEach(function (el) { el.textContent = S.brand; });
    $$("[data-i18n]").forEach(function (el) { el.innerHTML = ui(el.getAttribute("data-i18n")); });
    $$("[data-c]").forEach(function (el) { el.innerHTML = rich(get(el.getAttribute("data-c"))); });
    $$("[data-wa]").forEach(function (el) { el.href = waLink(ui("form.hello")); });
    document.title = S.brand.replace(/\b\w+/g, function (w) { return w[0] + w.slice(1).toLowerCase(); }) + " — " + t(S.role);
  }

  function renderStats() {
    $("#stats").innerHTML = S.stats.map(function (s) {
      var v = esc(s.value).replace(/\+/g, "<em>+</em>");
      return '<div class="stat reveal"><b>' + v + "</b><span>" + esc(t(s.label)) + "</span></div>";
    }).join("");
  }

  function renderTrack() {
    var items = S.categories.concat(S.categories);
    var html = items.map(function (c, i) {
      var w = 90 + ((i * 37) % 80);
      return '<span class="clip" style="background:' + CLIP_COLORS[i % CLIP_COLORS.length] + ";min-width:" + w + 'px">' + esc(t(c.label)) + "</span>";
    }).join("");
    $("#track").innerHTML = '<div class="track-inner">' + html + html + "</div>";
  }

  function renderHero() {
    var box = $("#heroVisual");
    var ids = (S.hero.showcase || []).slice(0, 3);
    function phones() {
      box.innerHTML = '<div class="phones">' + ids.map(function (id) {
        return '<div class="phone" data-id="' + id + '"><video src="' + media(id, "preview") + '" poster="' + media(id, "poster") + '" muted loop playsinline preload="metadata"></video><span class="play">' + PLAY_SVG + "</span></div>";
      }).join("") + "</div>";
      bindHeroHover();
    }
    if (!S.photoHero) return phones();
    var img = new Image();
    img.onload = function () {
      box.innerHTML =
        '<div class="portrait"><img src="' + esc(S.photoHero) + '" alt=""><span class="portrait-name">' + esc(S.brand) + "</span></div>" +
        '<div class="float-reel r1" data-id="' + ids[0] + '"><video src="' + media(ids[0], "preview") + '" poster="' + media(ids[0], "poster") + '" muted loop playsinline preload="metadata"></video></div>' +
        '<div class="float-reel r2" data-id="' + (ids[1] || ids[0]) + '"><video src="' + media(ids[1] || ids[0], "preview") + '" poster="' + media(ids[1] || ids[0], "poster") + '" muted loop playsinline preload="metadata"></video></div>' +
        '<span class="badge b1"><span class="rec-dot"></span><span data-i18n="badge.rec">' + ui("badge.rec") + "</span></span>" +
        '<span class="badge b2" data-i18n="badge.years">' + ui("badge.years") + "</span>";
      bindHeroHover();
    };
    img.onerror = phones;
    img.src = S.photoHero;
  }

  function renderFilters() {
    var counts = {};
    S.works.forEach(function (w) { (w.tags || []).forEach(function (tg) { counts[tg] = (counts[tg] || 0) + 1; }); });
    var chips = [{ id: "all", label: ui("work.all"), n: S.works.length }].concat(
      S.categories.filter(function (c) { return counts[c.id]; }).map(function (c) { return { id: c.id, label: t(c.label), n: counts[c.id] }; })
    );
    $("#filters").innerHTML = chips.map(function (c) {
      return '<button class="chip' + (c.id === activeFilter ? " active" : "") + '" role="tab" data-f="' + c.id + '">' + esc(c.label) + "<small>" + c.n + "</small></button>";
    }).join("");
  }

  function renderGrid() {
    var featured = [], reels = [];
    S.works.forEach(function (w, i) { (w.wide ? featured : reels).push(cardHTML(w, i)); });
    $("#featured").innerHTML = featured.join("");
    $("#grid").innerHTML = reels.join("");
    applyFilter();
    bindPreviews();
  }

  function cardHTML(w, i) {
      var tags = (w.tags || []).map(function (tg) { return '<span class="tag">' + esc(catLabel(tg)) + "</span>"; }).join("");
      return '<button class="card' + (w.wide ? " wide" : "") + ' reveal" data-i="' + i + '" aria-label="' + esc(t(w.title)) + '">' +
        '<img src="' + media(w.id, "poster") + '" alt="" loading="lazy" decoding="async">' +
        '<span class="corner tl"></span><span class="corner br"></span>' +
        (w.client ? '<span class="client-chip">' + esc(w.client) + "</span>" : "") +
        '<span class="play">' + PLAY_SVG + "</span>" +
        '<span class="card-info"><h3>' + esc(t(w.title)) + "</h3>" + (w.wide ? "<p>" + esc(t(w.desc)) + "</p>" : "") + '<span class="tags">' + tags + "</span></span>" +
        "</button>";
  }

  function applyFilter() {
    $$(".card").forEach(function (c) {
      var w = S.works[+c.getAttribute("data-i")];
      var show = activeFilter === "all" || (w.tags || []).indexOf(activeFilter) > -1;
      c.classList.toggle("hide", !show);
      if (show) c.classList.add("in");
    });
    var track = $("#grid");
    track.style.scrollBehavior = "auto"; track.scrollLeft = 0; track.style.scrollBehavior = "";
    updateCarousel();
  }

  /* ---------- carousel ---------- */
  function carMetrics() {
    var tr = $("#grid"), max = tr.scrollWidth - tr.clientWidth;
    var pos = Math.abs(tr.scrollLeft);                       // distance travelled from the start edge
    var rtl = getComputedStyle(tr).direction === "rtl";
    return { tr: tr, max: max, pos: pos, rtl: rtl };
  }
  function updateCarousel() {
    var m = carMetrics();
    var atStart = m.pos <= 2, atEnd = m.pos >= m.max - 2;
    // left button moves view left, right button moves view right
    $("#carPrev").disabled = m.max <= 2 || (m.rtl ? atEnd : atStart);
    $("#carNext").disabled = m.max <= 2 || (m.rtl ? atStart : atEnd);
    var visible = $$("#grid .card:not(.hide)");
    var frac = m.max > 0 ? m.tr.clientWidth / m.tr.scrollWidth : 1;
    var bar = $("#carBar");
    bar.style.width = (frac * 100) + "%";
    bar.style.marginLeft = (m.max > 0 ? (m.pos / m.max) * (1 - frac) * 100 : 0) + "%";
    if (m.rtl) { bar.style.marginLeft = (m.max > 0 ? (1 - m.pos / m.max) * (1 - frac) * 100 : 0) + "%"; }
    var cw = visible[0] ? visible[0].getBoundingClientRect().width : 1;
    var first = Math.min(visible.length, Math.round(m.pos / (cw + 12)) + 1);
    $("#carCount").textContent = pad2(visible.length ? first : 0) + " / " + pad2(visible.length);
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function carScroll(dir) {
    var tr = $("#grid");
    tr.scrollBy({ left: dir * tr.clientWidth * 0.85, behavior: "smooth" });
  }
  $("#carPrev").addEventListener("click", function () { carScroll(-1); });
  $("#carNext").addEventListener("click", function () { carScroll(1); });
  $("#grid").addEventListener("scroll", function () { requestAnimationFrame(updateCarousel); }, { passive: true });
  window.addEventListener("resize", updateCarousel);

  function renderServices() {
    $("#servicesGrid").innerHTML = S.services.map(function (s, i) {
      return '<div class="service reveal"><span class="num">' + String(i + 1).padStart(2, "0") + '</span><div class="ico">' + (ICONS[s.icon] || ICONS.cut) + "</div><h3>" + esc(t(s.title)) + "</h3><p>" + esc(t(s.text)) + "</p></div>";
    }).join("");
  }

  function renderAbout() {
    var box = $("#aboutPhoto");
    var initial = (S.brand || "M").trim()[0];
    box.innerHTML = '<div class="mono">' + esc(initial) + '</div><span class="badge frame-tag"><span class="rec-dot"></span>' + esc(t(S.name)) + "</span>";
    if (S.photo) {
      var img = new Image();
      img.alt = t(S.name);
      img.onload = function () { box.querySelector(".mono").replaceWith(img); };
      img.src = S.photo;
    }
    $("#tools").innerHTML = S.tools.map(function (x) {
      return '<span class="tool"><b style="color:' + esc(x.color) + '">' + esc(x.short) + "</b>" + esc(x.name) + "</span>";
    }).join("");
  }

  function renderClients() {
    $("#clientList").innerHTML = S.clients.map(function (c) { return '<span class="client-name">' + esc(c) + "</span>"; }).join("");
    $("#countries").innerHTML = S.countries.map(function (c) { return '<span class="country">' + c.flag + " " + esc(t(c.name)) + "</span>"; }).join("");
    var sec = $("#testimonials");
    if (S.testimonials && S.testimonials.length) {
      sec.hidden = false;
      $("#testiGrid").innerHTML = S.testimonials.map(function (q) {
        return '<div class="quote reveal"><p>“' + esc(t(q.text)) + "”</p><b>" + esc(t(q.name)) + "</b><small>" + esc(t(q.role)) + "</small></div>";
      }).join("");
    } else sec.hidden = true;
  }

  function renderContact() {
    var L = [];
    L.push({ href: waLink(ui("form.hello")), icon: '<svg class="fill" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>', label: ui("c.whatsapp"), v: "+" + S.whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4") });
    if (S.instagram) L.push({ href: "https://instagram.com/" + S.instagram, icon: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>', label: ui("c.instagram"), v: "@" + S.instagram });
    if (S.email) L.push({ href: "mailto:" + S.email, icon: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>', label: ui("c.email"), v: S.email });
    L.push({ href: null, icon: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>', label: ui("c.location"), v: t(S.location) });
    $("#contactLinks").innerHTML = L.map(function (l) {
      var tag = l.href ? 'a href="' + esc(l.href) + '" target="_blank" rel="noopener"' : "div";
      return "<" + tag + ' class="c-link"><span class="ci">' + l.icon + "</span><span><small>" + esc(l.label) + '</small><span class="v">' + esc(l.v) + "</span></span></" + (l.href ? "a" : "div") + ">";
    }).join("");
    var opts = S.services.map(function (s) { return t(s.title); }).concat([ui("form.other")]);
    $("#typeSelect").innerHTML = opts.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("");
  }

  function renderAll() {
    renderText(); renderStats(); renderTrack(); renderFilters(); renderGrid();
    renderServices(); renderAbout(); renderClients(); renderContact();
    $("#year").textContent = new Date().getFullYear();
    observeReveal();
  }

  /* ---------- previews on cards ---------- */
  var cardObserver;
  function ensureVideo(card) {
    var v = card.querySelector("video");
    if (!v) {
      var w = S.works[+card.getAttribute("data-i")];
      v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto";
      v.src = media(w.id, "preview");
      card.insertBefore(v, card.children[1]);
    }
    return v;
  }
  function playCard(card) {
    if (reduced) return;
    var v = ensureVideo(card);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    card.classList.add("playing");
  }
  function stopCard(card) {
    var v = card.querySelector("video");
    if (v) v.pause();
    card.classList.remove("playing");
  }
  function bindPreviews() {
    if (cardObserver) cardObserver.disconnect();
    var cards = $$(".card");
    // Previews play only while the mouse is over a card. On phones nothing autoplays — a tap opens the full video.
    if (!canHover) return;
    cards.forEach(function (c) {
      c.addEventListener("mouseenter", function () { playCard(c); });
      c.addEventListener("mouseleave", function () { stopCard(c); });
    });
  }
  function bindHeroHover() {
    if (!canHover) return;
    $$("#heroVisual .phone, #heroVisual .float-reel").forEach(function (el) {
      var v = el.querySelector("video");
      el.addEventListener("mouseenter", function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); el.classList.add("playing"); });
      el.addEventListener("mouseleave", function () { v.pause(); el.classList.remove("playing"); });
    });
  }

  /* ---------- lightbox ---------- */
  var lb = $("#lightbox"), lbStage = $("#lbStage"), current = -1, lastFocus = null;
  function visibleIdx() { return $$(".card:not(.hide)").map(function (c) { return +c.getAttribute("data-i"); }); }
  function openLB(i) {
    current = i;
    var w = S.works[i];
    lbStage.className = "lb-stage " + (w.wide ? "h" : "v");
    lbStage.innerHTML = '<video src="' + media(w.id) + '" poster="' + media(w.id, "poster") + '" controls playsinline autoplay></video>';
    $("#lbTitle").textContent = t(w.title);
    $("#lbDesc").textContent = t(w.desc);
    $("#lbClient").textContent = w.client ? ui("lb.client") + " · " + w.client : "";
    $("#lbTags").innerHTML = '<span class="tags">' + (w.tags || []).map(function (tg) { return '<span class="tag">' + esc(catLabel(tg)) + "</span>"; }).join("") + "</span>";
    if (!lb.classList.contains("open")) {
      lastFocus = document.activeElement;
      lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      $$(".card video").forEach(function (v) { v.pause(); });
      $(".lb-close").focus();
    }
  }
  function closeLB() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    lbStage.innerHTML = ""; document.body.style.overflow = ""; current = -1;
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    var list = visibleIdx(); var pos = list.indexOf(current);
    if (pos < 0) return;
    var dir = lang === "ar" ? -d : d;
    openLB(list[(pos + dir + list.length) % list.length]);
  }

  /* ---------- reveal ---------- */
  var revealObs;
  function observeReveal() {
    if (!("IntersectionObserver" in window) || reduced) { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); return; }
    if (revealObs) revealObs.disconnect();
    revealObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal:not(.in)").forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (chip) {
      activeFilter = chip.getAttribute("data-f");
      $$(".chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
      applyFilter();
      return;
    }
    var card = e.target.closest(".card");
    if (card) { openLB(+card.getAttribute("data-i")); return; }
    var hero = e.target.closest("#heroVisual [data-id]");
    if (hero) {
      var idx = S.works.map(function (w) { return w.id; }).indexOf(hero.getAttribute("data-id"));
      if (idx > -1) { hero.querySelector("video").pause(); openLB(idx); }
      return;
    }
    if (e.target.closest("[data-close]")) { closeLB(); return; }
    if (e.target.closest(".mobile-menu a")) toggleMenu(false);
  });
  $("#lbPrev").addEventListener("click", function () { step(lang === "ar" ? 1 : -1); });
  $("#lbNext").addEventListener("click", function () { step(lang === "ar" ? -1 : 1); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowRight") step(lang === "ar" ? -1 : 1);
    if (e.key === "ArrowLeft") step(lang === "ar" ? 1 : -1);
  });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx == null) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 60) step(dx < 0 ? (lang === "ar" ? -1 : 1) : (lang === "ar" ? 1 : -1));
  });

  $("#langBtn").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    renderAll(); renderHeroLabels();
  });
  function renderHeroLabels() { $$("#heroVisual [data-i18n]").forEach(function (el) { el.textContent = ui(el.getAttribute("data-i18n")); }); }

  var menuBtn = $("#menuBtn"), menu = $("#mobileMenu");
  function toggleMenu(open) {
    if (open == null) open = !menu.classList.contains("open");
    menu.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", function () { toggleMenu(); });

  var nav = $(".nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  $("#brief").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim();
    if (!name) { f.name.classList.add("err"); f.name.focus(); return; }
    f.name.classList.remove("err");
    var msg = ui("form.hello") + "\n\n" + ui("form.lname") + ": " + name + "\n" + ui("form.ltype") + ": " + f.type.value + (f.msg.value.trim() ? "\n\n" + f.msg.value.trim() : "");
    window.open(waLink(msg), "_blank", "noopener");
  });

  /* running timecode */
  var t0 = performance.now(), tcEl = $("#timecode");
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick(now) {
    var f = Math.floor((now - t0) / (1000 / 30)), fr = f % 30, s = Math.floor(f / 30);
    tcEl.textContent = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60) + ":" + pad(fr);
    requestAnimationFrame(tick);
  }
  if (!reduced) requestAnimationFrame(tick);

  renderAll();
  renderHero();
})();
