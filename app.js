/* Site logic. All content + design settings come from content.json (edited from admin.html). */
(function () {
  "use strict";
  var S = null;
  var EDIT = /[?&]edit\b/.test(location.search);
  var resolve = function (p) { return p; };   // editor swaps unsaved uploads for local previews

  /* ---------- UI labels (both languages) ---------- */
  var UI = {
    en: {
      "nav.work": "Work", "nav.services": "Services", "nav.about": "About", "nav.contact": "Contact", "nav.cta": "Let's talk",
      "hero.view": "View my work", "hero.start": "Start a project", "hero.available": "Available for new projects",
      "work.eyebrow": "Portfolio", "work.title": "Selected work", "work.sub": "Hover to preview — click any project to watch it in full with sound. Use the arrows to browse.",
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
      "nav.work": "الأعمال", "nav.services": "الخدمات", "nav.about": "نبذة عني", "nav.contact": "تواصل", "nav.cta": "تواصل معي",
      "hero.view": "استعرض أعمالي", "hero.start": "ابدأ مشروعك", "hero.available": "متاح لمشاريع جديدة",
      "work.eyebrow": "معرض الأعمال", "work.title": "أعمال مختارة", "work.sub": "مرّر المؤشر فوق أي فيديو لمعاينته، واضغط عليه لمشاهدته كاملاً مع الصوت. استخدم الأسهم للتنقّل.",
      "services.eyebrow": "ماذا أقدّم", "services.title": "الخدمات",
      "about.eyebrow": "نبذة عني", "about.tools": "البرامج التي أعمل عليها",
      "clients.eyebrow": "عملت مع علامات تجارية وصنّاع محتوى",
      "testi.eyebrow": "آراء العملاء", "testi.title": "ماذا قال العملاء",
      "contact.eyebrow": "ابدأ مشروعك", "contact.title": "لنصنع معاً محتوى <em>يستحق المشاهدة.</em>",
      "contact.sub": "أرسل لي فكرة مختصرة عن مشروعك، وسأردّ عليك عبر واتساب خلال 24 ساعة عادةً.",
      "c.whatsapp": "واتساب", "c.instagram": "إنستغرام", "c.email": "البريد الإلكتروني", "c.location": "الموقع",
      "form.title": "تفاصيل المشروع", "form.name": "الاسم", "form.type": "نوع المشروع", "form.msg": "حدّثني عن مشروعك",
      "form.send": "إرسال عبر واتساب", "form.note": "سيفتح واتساب والرسالة جاهزة للإرسال.",
      "form.hello": "مرحباً منار، أودّ العمل معك على مشروع.", "form.lname": "الاسم", "form.ltype": "نوع المشروع", "form.other": "أخرى",
      "footer.top": "للأعلى ↑", "badge.rec": "قيد المونتاج", "badge.years": "+3 سنوات · 5 دول",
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
  /* Google fonts that support Arabic + Latin, with the weights each one offers */
  var FONTS = {
    "Alexandria": "300;400;500;600;700;800", "Cairo": "300;400;500;600;700;800", "Tajawal": "300;400;500;700;800",
    "Almarai": "300;400;700;800", "IBM Plex Sans Arabic": "300;400;500;600;700", "Readex Pro": "300;400;500;600;700",
    "Noto Kufi Arabic": "300;400;500;600;700;800", "El Messiri": "400;500;600;700", "Rubik": "300;400;500;600;700;800",
    "Changa": "300;400;500;600;700;800", "Reem Kufi": "400;500;600;700", "Marhey": "300;400;500;600;700", "Lalezar": "400"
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
  function t(v) { if (v == null) return ""; if (typeof v === "string") return v; return v[lang] || v.en || v.ar || ""; }
  function rich(v) { return esc(t(v)).replace(/\*(.+?)\*/g, '<em class="hl">$1</em>'); }
  function ui(k) { var L = S && S.labels; return (L && L[lang] && L[lang][k]) || UI[lang][k] || UI.en[k] || ""; }
  function get(path) { return path.split(".").reduce(function (o, k) { return o ? o[k] : undefined; }, S); }
  function waLink(text) { return "https://wa.me/" + String(S.whatsapp || "").replace(/\D/g, "") + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function workById(id) { return S.works.filter(function (w) { return w.id === id; })[0]; }
  function src(w, kind) {
    if (!w) return "";
    if (kind === "preview") return resolve(w.preview || w.video);
    if (kind === "poster") return resolve(w.poster || "");
    return resolve(w.video);
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- theme (design settings) ---------- */
  function hexToRgb(h) {
    h = String(h || "").replace("#", "");
    if (h.length === 3) h = h.replace(/./g, "$&$&");
    var n = parseInt(h, 16); if (isNaN(n)) return [255, 122, 26];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mix(hex, toWhite) {
    var c = hexToRgb(hex);
    return "rgb(" + c.map(function (v) { return Math.round(v + (255 - v) * toWhite); }).join(",") + ")";
  }
  function shade(hex, amt) {
    var c = hexToRgb(hex);
    return "rgb(" + c.map(function (v) { return Math.max(0, Math.min(255, Math.round(v + amt))); }).join(",") + ")";
  }
  var loadedFonts = {};
  function loadFont(name) {
    if (!name || loadedFonts[name] || !FONTS[name]) return;
    loadedFonts[name] = true;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(name).replace(/%20/g, "+") + ":wght@" + FONTS[name] + "&display=swap";
    document.head.appendChild(l);
  }
  function applyTheme() {
    var th = S.theme || {}, r = document.documentElement.style;
    var accent = th.accent || "#ff7a1a", rgb = hexToRgb(accent);
    loadFont(th.fontHeading); loadFont(th.fontBody);
    var set = function (k, v) { r.setProperty(k, v); };
    set("--accent", accent);
    set("--accent-2", mix(accent, 0.3));
    set("--on-accent", (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255 > 0.55 ? "#140a02" : "#ffffff");
    set("--accent-glow", "rgba(" + rgb.join(",") + ",.35)");
    set("--accent-soft", "rgba(" + rgb.join(",") + ",.12)");
    set("--bg", th.bg || "#0b0b0c");
    set("--bg-2", shade(th.bg || "#0b0b0c", 6));
    set("--surface", th.surface || "#16161a");
    set("--surface-2", shade(th.surface || "#16161a", 7));
    var bgc = hexToRgb(th.bg || "#0b0b0c"), light = (bgc[0] * 299 + bgc[1] * 587 + bgc[2] * 114) / 1000 > 150;
    var ink = light ? "0,0,0" : "255,255,255";
    set("--line", "rgba(" + ink + ",.08)");
    set("--line-2", "rgba(" + ink + ",.14)");
    set("--nav-bg", "rgba(" + bgc.join(",") + ",.78)");
    set("--menu-bg", "rgba(" + bgc.join(",") + ",.97)");
    set("--dim", light ? "#8a877f" : "#6b6963");
    document.body.classList.toggle("light", light);
    set("--text", th.text || "#f4f1ea");
    set("--muted", th.muted || "#9a978f");
    set("--f-display", '"' + (th.fontHeading || "Alexandria") + '", system-ui, sans-serif');
    set("--f-body", '"' + (th.fontBody || "Alexandria") + '", system-ui, sans-serif');
    set("--hw", th.headingWeight || 700);
    set("--fs", (th.baseSize || 100) / 100);
    set("--hs", (th.headingScale || 100) / 100);
    set("--ms", (th.mobileScale || 100) / 100);
    set("--cts", (th.cardTitleScale || 100) / 100);
    set("--radius", (th.radius != null ? th.radius : 18) + "px");
    set("--radius-sm", Math.round((th.radius != null ? th.radius : 18) * 0.66) + "px");
    set("--btn-radius", (th.buttonRadius != null ? th.buttonRadius : 999) + "px");
    set("--sp", (th.spacing || 100) / 100);
    set("--per", th.reelsPerRow || 4);
    set("--per-m", th.reelsPerRowMobile || 1.7);
    set("--gd", th.gridPerRow || 6);
    set("--gm", th.gridPerRowMobile || 3);
    var b = document.body;
    b.setAttribute("data-play", th.playIcon || "top-end");
    b.classList.toggle("no-client", th.showClient === false);
    b.classList.toggle("no-grain", th.grain === false);
    b.classList.toggle("no-timeline", th.timeline === false);
    b.classList.toggle("layout-grid", th.layout !== "carousel");
    var meta = $('meta[name="theme-color"]'); if (meta) meta.content = th.bg || "#0b0b0c";
  }
  function applySections() {
    var list = S.sections || [];
    list.forEach(function (s, i) {
      var el = document.querySelector('[data-section="' + s.id + '"]');
      if (!el) return;
      el.style.order = i;
      el.classList.toggle("section-off", s.on === false);
    });
    $$(".nav-links a, .mobile-menu a[href^='#']").forEach(function (a) {
      var id = a.getAttribute("href").slice(1), s = list.filter(function (x) { return x.id === id; })[0];
      a.style.display = s && s.on === false ? "none" : "";
    });
  }

  /* ---------- render ---------- */
  function renderText() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
    $$("[data-brand]").forEach(function (el) { el.textContent = S.brand; });
    $$("[data-i18n]").forEach(function (el) { el.innerHTML = ui(el.getAttribute("data-i18n")); });
    $$("[data-c]").forEach(function (el) { el.innerHTML = rich(get(el.getAttribute("data-c"))); });
    $$("[data-wa]").forEach(function (el) { el.href = waLink(ui("form.hello")); });
    document.title = t(S.name) + " — " + t(S.role);
  }

  function renderStats() {
    $("#stats").innerHTML = (S.stats || []).map(function (s, i) {
      var v = esc(s.value).replace(/\+/g, "<em>+</em>");
      return '<div class="stat reveal"><b data-raw="stats.' + i + '.value">' + v + '</b><span data-edit="stats.' + i + '.label">' + esc(t(s.label)) + "</span></div>";
    }).join("");
  }

  function renderTrack() {
    var items = (S.services || []).map(function (s) { return t(s.title); });
    items = items.concat(items);
    var html = items.map(function (label, i) {
      var w = 90 + ((i * 37) % 80);
      var mono = S.theme && S.theme.clipStyle === "mono";
      var style = mono ? (i % 3 === 0 ? "background:var(--accent);color:#fff" : "background:var(--surface-2);color:var(--text);box-shadow:inset 0 0 0 1px var(--line-2)") : "background:" + CLIP_COLORS[i % CLIP_COLORS.length];
      return '<span class="clip" style="' + style + ";min-width:" + w + 'px">' + esc(label) + "</span>";
    }).join("");
    $("#track").innerHTML = '<div class="track-inner">' + html + html + "</div>";
  }

  function renderHero() {
    var box = $("#heroVisual");
    var works = (S.hero.showcase || []).map(workById).filter(Boolean).slice(0, 3);
    if (!works.length) works = S.works.filter(function (w) { return !w.wide; }).slice(0, 3);
    function videoTag(w) { return '<video src="' + esc(src(w, "preview")) + '" poster="' + esc(src(w, "poster")) + '" muted loop playsinline preload="none"></video>'; }
    function phones() {
      box.innerHTML = '<div class="phones">' + works.map(function (w) {
        return '<div class="phone" data-id="' + esc(w.id) + '">' + videoTag(w) + '<span class="play">' + PLAY_SVG + "</span></div>";
      }).join("") + "</div>";
      bindHeroHover();
    }
    if (!S.photoHero) return phones();
    var heroSrc = resolve(S.photoHero);
    var img = new Image();
    img.onload = function () {
      var a = works[0], b2 = works[1] || works[0];
      box.innerHTML =
        '<div class="portrait" data-photo="photoHero"><img src="' + esc(heroSrc) + '" alt=""><span class="portrait-name">' + esc(S.brand) + "</span></div>" +
        (a ? '<div class="float-reel r1" data-id="' + esc(a.id) + '">' + videoTag(a) + "</div>" : "") +
        (b2 ? '<div class="float-reel r2" data-id="' + esc(b2.id) + '">' + videoTag(b2) + "</div>" : "") +
        '<span class="badge b1"><span class="rec-dot"></span><span data-i18n="badge.rec">' + ui("badge.rec") + "</span></span>" +
        '<span class="badge b2" data-i18n="badge.years">' + ui("badge.years") + "</span>";
      bindHeroHover();
    };
    img.onerror = phones;
    img.src = heroSrc;
  }

  function cardHTML(w, i) {
    return '<button class="card' + (w.wide ? " wide" : "") + ' reveal in" data-i="' + i + '" aria-label="' + esc(t(w.title)) + '">' +
      (src(w, "poster") ? '<img src="' + esc(src(w, "poster")) + '" alt="" loading="lazy" decoding="async">' : "") +
      '<span class="corner tl"></span><span class="corner br"></span>' +
      (w.client ? '<span class="client-chip" data-raw="works.' + i + '.client">' + esc(w.client) + "</span>" : "") +
      '<span class="play">' + PLAY_SVG + "</span>" +
      '<span class="card-info"><h3 data-edit="works.' + i + '.title">' + esc(t(w.title)) + "</h3></span>" +
      "</button>";
  }

  function renderGrid() {
    var featured = [], reels = [];
    S.works.forEach(function (w, i) { (w.wide ? featured : reels).push(cardHTML(w, i)); });
    $("#featured").innerHTML = featured.join("");
    $("#grid").innerHTML = reels.join("");
    var track = $("#grid");
    track.style.scrollBehavior = "auto"; track.scrollLeft = 0; track.style.scrollBehavior = "";
    updateCarousel();
    bindPreviews();
  }

  /* ---------- carousel ---------- */
  function updateCarousel() {
    var tr = $("#grid"), max = tr.scrollWidth - tr.clientWidth, pos = Math.abs(tr.scrollLeft);
    var rtl = getComputedStyle(tr).direction === "rtl";
    var atStart = pos <= 2, atEnd = pos >= max - 2;
    $("#carPrev").disabled = max <= 2 || (rtl ? atEnd : atStart);
    $("#carNext").disabled = max <= 2 || (rtl ? atStart : atEnd);
    var cards = $$("#grid .card");
    var frac = max > 0 ? tr.clientWidth / tr.scrollWidth : 1, prog = max > 0 ? pos / max : 0;
    var bar = $("#carBar");
    bar.style.width = (frac * 100) + "%";
    bar.style.marginLeft = ((rtl ? 1 - prog : prog) * (1 - frac) * 100) + "%";
    var cw = cards[0] ? cards[0].getBoundingClientRect().width : 1;
    var first = Math.min(cards.length, Math.round(pos / (cw + 12)) + 1);
    $("#carCount").textContent = pad2(cards.length ? first : 0) + " / " + pad2(cards.length);
  }
  function carScroll(dir) { var tr = $("#grid"); tr.scrollBy({ left: dir * tr.clientWidth * 0.85, behavior: "smooth" }); }
  $("#carPrev").addEventListener("click", function () { carScroll(-1); });
  $("#carNext").addEventListener("click", function () { carScroll(1); });
  $("#grid").addEventListener("scroll", function () { requestAnimationFrame(updateCarousel); }, { passive: true });
  window.addEventListener("resize", function () { if (S) updateCarousel(); });

  function renderServices() {
    $("#servicesGrid").innerHTML = (S.services || []).map(function (s, i) {
      return '<div class="service reveal"><span class="num">' + pad2(i + 1) + '</span><div class="ico">' + (ICONS[s.icon] || ICONS.cut) + "</div><h3 data-edit=\"services." + i + ".title\">" + esc(t(s.title)) + "</h3><p data-edit=\"services." + i + ".text\">" + esc(t(s.text)) + "</p></div>";
    }).join("");
  }

  function renderAbout() {
    // Photo box only appears when the photo file exists; otherwise the text takes the full width.
    var box = $("#aboutPhoto"), grid = box.parentNode;
    box.hidden = true; grid.classList.add("no-photo"); box.innerHTML = "";
    if (S.photo) {
      var img = new Image();
      img.alt = t(S.name);
      img.onload = function () {
        box.innerHTML = '<span class="badge frame-tag"><span class="rec-dot"></span>' + esc(t(S.name)) + "</span>";
        box.insertBefore(img, box.firstChild);
        box.hidden = false; grid.classList.remove("no-photo");
      };
      img.src = resolve(S.photo);
    }
    $("#tools").innerHTML = (S.tools || []).map(function (x, i) {
      return '<span class="tool"><b style="color:' + esc(x.color) + '">' + esc(x.short) + '</b><span data-raw="tools.' + i + '.name">' + esc(x.name) + "</span></span>";
    }).join("");
  }

  function renderClients() {
    $("#clientList").innerHTML = (S.clients || []).map(function (c, i) { return '<span class="client-name" data-raw="clients.' + i + '">' + esc(c) + "</span>"; }).join("");
    $("#countries").innerHTML = (S.countries || []).map(function (c, i) { return '<span class="country">' + esc(c.flag || "") + ' <span data-edit="countries.' + i + '.name">' + esc(t(c.name)) + "</span></span>"; }).join("");
    var sec = $("#testimonials");
    var list = S.testimonials || [];
    sec.classList.toggle("is-empty", !list.length);
    $("#testiGrid").innerHTML = list.map(function (q, i) {
      return '<div class="quote reveal"><p data-edit="testimonials.' + i + '.text">' + esc(t(q.text)) + '</p><b data-raw="testimonials.' + i + '.name">' + esc(t(q.name)) + '</b><small data-edit="testimonials.' + i + '.role">' + esc(t(q.role)) + "</small></div>";
    }).join("");
  }

  function renderContact() {
    var L = [], num = String(S.whatsapp || "").replace(/\D/g, "");
    if (num) L.push({ href: waLink(ui("form.hello")), icon: '<svg class="fill" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>', label: ui("c.whatsapp"), v: "+" + num.replace(/^(\d{3})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4") });
    if (S.instagram) L.push({ href: "https://instagram.com/" + String(S.instagram).replace(/^@/, ""), icon: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>', label: ui("c.instagram"), v: "@" + String(S.instagram).replace(/^@/, "") });
    if (S.email) L.push({ href: "mailto:" + S.email, icon: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>', label: ui("c.email"), v: S.email });
    L.push({ href: null, icon: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>', label: ui("c.location"), v: t(S.location) });
    $("#contactLinks").innerHTML = L.map(function (l) {
      var open = l.href ? 'a href="' + esc(l.href) + '" target="_blank" rel="noopener"' : "div";
      return "<" + open + ' class="c-link"><span class="ci">' + l.icon + "</span><span><small>" + esc(l.label) + '</small><span class="v">' + esc(l.v) + "</span></span></" + (l.href ? "a" : "div") + ">";
    }).join("");
    var opts = (S.services || []).map(function (s) { return t(s.title); }).concat([ui("form.other")]);
    $("#typeSelect").innerHTML = opts.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("");
  }

  function renderAll() {
    applyTheme(); applySections();
    renderText(); renderStats(); renderTrack(); renderGrid();
    renderServices(); renderAbout(); renderClients(); renderContact();
    renderHero();
    $("#year").textContent = new Date().getFullYear();
    observeReveal();
    document.dispatchEvent(new CustomEvent("portfolio:render"));
  }
  window.Portfolio = {
    edit: EDIT,
    get data() { return S; },
    set: function (d) { S = d; renderAll(); },
    render: function () { renderAll(); },
    get lang() { return lang; },
    setLang: function (l) { lang = l; renderAll(); },
    setResolver: function (fn) { resolve = fn || function (p) { return p; }; },
    rich: rich, t: t, open: function (i) { openLB(i); }, closeLightbox: function () { closeLB(); }
  };

  /* ---------- previews: play only while hovered ---------- */
  function ensureVideo(card) {
    var v = card.querySelector("video");
    if (!v) {
      var w = S.works[+card.getAttribute("data-i")];
      v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto";
      v.src = src(w, "preview");
      card.insertBefore(v, card.children[1] || null);
    }
    return v;
  }
  function playCard(card) {
    if (reduced) return;
    var v = ensureVideo(card);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    card.classList.add("playing");
  }
  function stopCard(card) { var v = card.querySelector("video"); if (v) v.pause(); card.classList.remove("playing"); }
  function bindPreviews() {
    if (!canHover) return;   // phones: nothing autoplays, a tap opens the full video
    $$(".card").forEach(function (c) {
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
  function order() { return S.works.map(function (w, i) { return { w: w, i: i }; }).filter(function (x) { return !x.w.wide; }).concat(S.works.map(function (w, i) { return { w: w, i: i }; }).filter(function (x) { return x.w.wide; })).map(function (x) { return x.i; }); }
  function openLB(i) {
    current = i;
    var w = S.works[i];
    lbStage.className = "lb-stage " + (w.wide ? "h" : "v");
    lbStage.innerHTML = '<video src="' + esc(src(w)) + '" poster="' + esc(src(w, "poster")) + '" controls playsinline autoplay></video>';
    $("#lbTitle").textContent = t(w.title); $("#lbTitle").setAttribute("data-edit", "works." + i + ".title");
    $("#lbDesc").textContent = t(w.desc); $("#lbDesc").setAttribute("data-edit", "works." + i + ".desc");
    $("#lbClient").textContent = w.client ? ui("lb.client") + " · " + w.client : "";
    if (!lb.classList.contains("open")) {
      lastFocus = document.activeElement;
      lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      $$("video").forEach(function (v) { if (!lbStage.contains(v)) v.pause(); });
      $(".lb-close").focus();
    }
  }
  function closeLB() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    lbStage.innerHTML = ""; document.body.style.overflow = ""; current = -1;
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    var list = order(), pos = list.indexOf(current);
    if (pos < 0) return;
    openLB(list[(pos + d + list.length) % list.length]);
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
    if (EDIT && (e.target.closest("[contenteditable=true]") || e.target.closest(".ed-ui"))) return;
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
    if (e.target && e.target.isContentEditable) return;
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
    renderAll();
  });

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
  function tick(now) {
    var f = Math.floor((now - t0) / (1000 / 30)), fr = f % 30, s = Math.floor(f / 30);
    tcEl.textContent = pad2(Math.floor(s / 3600)) + ":" + pad2(Math.floor(s / 60) % 60) + ":" + pad2(s % 60) + ":" + pad2(fr);
    requestAnimationFrame(tick);
  }
  if (!reduced) requestAnimationFrame(tick);

  /* ---------- boot ---------- */
  var inPanel = window.parent !== window;
  window.addEventListener("message", function (e) {
    if (e.origin !== location.origin || !e.data) return;
    if (e.data.type === "portfolio-preview") {
      S = e.data.data;
      if (e.data.lang && e.data.lang !== lang) lang = e.data.lang;
      renderAll();
      if (e.data.scrollTo) { var el = document.getElementById(e.data.scrollTo); if (el) el.scrollIntoView({ behavior: "smooth" }); }
    }
  });
  var lastJSON = "";
  fetch("content.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (txt) { lastJSON = txt; var data = JSON.parse(txt); if (!S) { S = data; renderAll(); } if (inPanel) window.parent.postMessage({ type: "portfolio-ready" }, location.origin); })
    .catch(function (err) { console.error("Could not load content.json", err); });

  /* visitors who keep the page open get new content by themselves (checked every minute while the tab is visible) */
  function checkForUpdate() {
    if (EDIT || inPanel || document.hidden || !lastJSON || lb.classList.contains("open")) return;
    fetch("content.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : null; }).then(function (txt) {
      if (!txt || txt === lastJSON) return;
      lastJSON = txt;
      try { S = JSON.parse(txt); renderAll(); } catch (e) {}
    }).catch(function () {});
  }
  setInterval(checkForUpdate, 60000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) checkForUpdate(); });
})();
