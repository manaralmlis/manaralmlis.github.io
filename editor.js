/* Edit mode: the real site, editable in place. Loaded only when the URL has ?edit */
(function () {
  "use strict";
  var P = window.Portfolio;
  if (!P) return;

  /* ======================= config & state ======================= */
  var DEFAULT_REPO = { owner: "manaralmlis", repo: "manaralmlis.github.io", branch: "main" };
  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  };
  var cfg = { token: LS.get("pf.token") || "", owner: DEFAULT_REPO.owner, repo: DEFAULT_REPO.repo, branch: DEFAULT_REPO.branch };

  var data = null, baseJSON = "", pending = {}, toDelete = {};

  var FONTS = {
    "Alexandria": "300;400;500;600;700;800", "Cairo": "300;400;500;600;700;800", "Tajawal": "300;400;500;700;800",
    "Almarai": "300;400;700;800", "IBM Plex Sans Arabic": "300;400;500;600;700", "Readex Pro": "300;400;500;600;700",
    "Noto Kufi Arabic": "300;400;500;600;700;800", "El Messiri": "400;500;600;700", "Rubik": "300;400;500;600;700;800",
    "Changa": "300;400;500;600;700;800", "Reem Kufi": "400;500;600;700", "Marhey": "300;400;500;600;700", "Lalezar": "400"
  };
  var WEIGHT_NAMES = { 300: "خفيف", 400: "عادي", 500: "متوسط", 600: "شبه عريض", 700: "عريض", 800: "عريض جداً" };
  var DEFAULT_THEME = {
    fontHeading: "Alexandria", fontBody: "Alexandria", headingWeight: 700, accent: "#ff7a1a", bg: "#0b0b0c", surface: "#16161a",
    text: "#f4f1ea", muted: "#9a978f", baseSize: 100, headingScale: 100, mobileScale: 100, cardTitleScale: 100, radius: 18,
    buttonRadius: 999, spacing: 100, reelsPerRow: 4, reelsPerRowMobile: 1.7, playIcon: "top-end", showClient: true, grain: true, timeline: true, layout: "grid", gridPerRow: 6, gridPerRowMobile: 3
  };
  var PRESETS = [
    { name: "أحمر الـCV", accent: "#e3182d", bg: "#0d0a0b", surface: "#171113", text: "#f6f2f1", muted: "#a39a9b" },
    { name: "برتقالي ليلي", accent: "#ff7a1a", bg: "#0b0b0c", surface: "#16161a", text: "#f4f1ea", muted: "#9a978f" },
    { name: "ذهبي", accent: "#e6b450", bg: "#0c0b09", surface: "#17150f", text: "#f5efe2", muted: "#a39a86" },
    { name: "أحمر سينمائي", accent: "#ff3b3b", bg: "#0b0909", surface: "#171212", text: "#f6eeee", muted: "#a39191" },
    { name: "أزرق", accent: "#4fa3ff", bg: "#090b10", surface: "#121620", text: "#eef2fa", muted: "#8d97a8" },
    { name: "أخضر", accent: "#3ddc84", bg: "#080b09", surface: "#111713", text: "#ecf5ef", muted: "#8ea395" },
    { name: "بنفسجي", accent: "#9b7bff", bg: "#0b0a10", surface: "#15131e", text: "#f0eefa", muted: "#9893a8" },
    { name: "فاتح", accent: "#ff6a00", bg: "#f5f2ec", surface: "#ffffff", text: "#151412", muted: "#6c685f" }
  ];
  var SECTION_NAMES = { hero: "الواجهة (أول الصفحة)", stats: "الأرقام", work: "الأعمال (الفيديوهات)", services: "الخدمات", about: "نبذة عني", clients: "العملاء والدول", testimonials: "آراء العملاء", contact: "التواصل" };
  var ICON_NAMES = { cut: "مقص (مونتاج)", motion: "موجة (موشن)", camera: "كاميرا", ad: "مكبّر صوت (إعلان)", vfx: "نجمة (مؤثرات)", color: "دائرة (تلوين)", ai: "شريحة (ذكاء اصطناعي)" };
  var HIDDEN_LABELS = {
    "form.hello": "أول جملة برسالة الواتساب", "form.lname": "الرسالة: كلمة الاسم", "form.ltype": "الرسالة: كلمة المشروع",
    "form.other": "خيار: أخرى (بنوع المشروع)", "lb.client": "كلمة: العميل (تحت الفيديو)", "badge.rec": "شارة على الصورة: قيد المونتاج",
    "badge.years": "شارة على الصورة: السنوات والدول", "c.whatsapp": "كلمة: واتساب", "c.instagram": "كلمة: إنستغرام", "c.email": "كلمة: الإيميل", "c.location": "كلمة: الموقع"
  };

  /* ======================= helpers ======================= */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function getPath(o, p) { return p.split(".").reduce(function (x, k) { return x == null ? undefined : x[k]; }, o); }
  function setPath(o, p, v) {
    var ks = p.split(".");
    for (var i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[ks[i]]; }
    o[ks[ks.length - 1]] = v;
  }
  function clean(p) { return String(p || "").split("?")[0].split("#")[0]; }
  function uid() { return "v" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function mb(n) { return (n / 1048576).toFixed(1) + " MB"; }
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else el.setAttribute(k, v === true ? "" : v);
    });
    (kids || []).forEach(function (c) { if (c == null || c === false) return; el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  var ICO = {
    up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12l7 7 7-7"/></svg>',
    right: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left: '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    del: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    image: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
    brush: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="16" cy="10" r="1.3"/><path d="M12 21a3 3 0 0 1 0-6h2"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M12 16V4M6 10l6-6 6 6M4 20h16"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    undo: '<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
  };
  function mini(name, title, onclick, cls) { return h("button", { type: "button", class: "ed-mini " + (cls || ""), title: title, "aria-label": title, html: ICO[name], onclick: onclick }); }
  var toastTimer, toastEl = h("div", { class: "ed-toast ed-ui" });
  function toast(msg, isErr) { toastEl.textContent = msg; toastEl.className = "ed-toast ed-ui show" + (isErr ? " err" : ""); clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.className = "ed-toast ed-ui"; }, 3800); }

  /* ======================= re-render & dirty state ======================= */
  P.setResolver(function (p) { var c = clean(p); return pending[c] ? pending[c].url : p; });
  var renderTimer;
  function rerender(now) { clearTimeout(renderTimer); if (now) P.render(); else renderTimer = setTimeout(function () { P.render(); }, 140); }
  function changed(render) { refreshBar(); if (render) rerender(render === "now"); sendPhone(); }
  function referencedPaths() {
    var s = {};
    (data.works || []).forEach(function (w) { ["video", "preview", "poster"].forEach(function (k) { if (w[k]) s[clean(w[k])] = true; }); });
    if (data.photo) s[clean(data.photo)] = true;
    if (data.photoHero) s[clean(data.photoHero)] = true;
    return s;
  }
  function dirtyCount() {
    if (!data) return 0;
    var refs = referencedPaths();
    var n = Object.keys(pending).filter(function (p) { return refs[p]; }).length + Object.keys(toDelete).length;
    if (JSON.stringify(data) !== baseJSON) n++;
    return n;
  }

  /* ======================= top bar ======================= */
  var pubBtn = h("button", { type: "button", class: "ed-btn acc", onclick: function () { publish(); } }, [h("span", { html: ICO.send }), h("span", { class: "l", text: "نشر التحديث" }), h("span", { class: "s", text: "نشر" }), h("span", { class: "ed-badge", hidden: true })]);
  var undoBtn = h("button", { type: "button", class: "ed-btn ed-hide-m", hidden: true, onclick: discard }, [h("span", { html: ICO.undo }), h("span", { text: "إلغاء التعديلات" })]);
  var cleanBtn = h("button", { type: "button", class: "ed-btn", onclick: function () { var on = document.body.classList.toggle("ed-clean"); cleanBtn.classList.toggle("on", on); cleanBtn.querySelector(".l").textContent = on ? "رجوع للتعديل" : "شكل الموقع"; cleanBtn.querySelector(".s").textContent = on ? "تعديل" : "معاينة"; } }, [h("span", { html: ICO.eye }), h("span", { class: "l", text: "شكل الموقع" }), h("span", { class: "s", text: "معاينة" })]);
  var acctBtn = h("button", { type: "button", class: "ed-btn ed-acct", title: "ربط الحساب", onclick: function () { openLogin(); } }, [h("span", { html: ICO.user }), h("span", { text: "الحساب" })]);
  var langBtn = h("button", { type: "button", class: "ed-btn", title: "تعديل النسخة العربية أو الإنجليزية", onclick: function () { P.setLang(P.lang === "ar" ? "en" : "ar"); try { localStorage.setItem("lang", P.lang); } catch (e) {} } }, [h("span", { html: ICO.globe }), h("span", { class: "lng", text: "English" })]);
  var bar = h("div", { class: "ed-bar ed-ui" }, [
    h("div", { class: "ed-title" }, [h("i"), "وضع التعديل"]),
    h("button", { type: "button", class: "ed-btn add", onclick: function () { pickVideos(); } }, [h("span", { html: ICO.plus }), h("span", { class: "l", text: "إضافة فيديو" }), h("span", { class: "s", text: "فيديو" })]),
    h("button", { type: "button", class: "ed-btn", onclick: function () { openDrawer("design"); } }, [h("span", { html: ICO.brush }), h("span", { text: "التصميم" })]),
    h("button", { type: "button", class: "ed-btn", onclick: function () { openDrawer("more"); } }, [h("span", { html: ICO.edit }), h("span", { class: "l", text: "الأقسام والقوائم" }), h("span", { class: "s", text: "الأقسام" })]),
    langBtn, h("span", { class: "ed-sp" }), cleanBtn, undoBtn, acctBtn, pubBtn
  ]);
  function refreshBar() {
    var n = dirtyCount();
    var badge = pubBtn.querySelector(".ed-badge"); badge.hidden = !n; badge.textContent = n;
    pubBtn.disabled = !n;
    undoBtn.hidden = !n;
    acctBtn.classList.toggle("connected", !!cfg.token);
    langBtn.querySelector(".lng").textContent = P.lang === "ar" ? "English" : "عربي";
  }

  /* ======================= live phone preview (desktop) ======================= */
  var phoneFrame = h("iframe", { title: "معاينة الموبايل", src: "./?phone" });
  var phoneDevice = h("div", { class: "ed-ph-device" }, [phoneFrame]);
  var phoneStage = h("div", { class: "ed-ph-stage" }, [phoneDevice]);
  var phonePane = h("aside", { class: "ed-phonepane ed-ui" }, [h("div", { class: "ed-ph-head" }, [h("span", { class: "ed-ph-dot" }), h("b", { text: "معاينة الموبايل" }), "— بتتحدّث مع كل تعديل"]), phoneStage]);
  var phoneReady = false, phoneTimer;
  phoneFrame.addEventListener("load", function () { try { var d = phoneFrame.contentDocument; d.head.appendChild(Object.assign(d.createElement("style"), { textContent: "html{scrollbar-width:none}::-webkit-scrollbar{display:none}.reveal{opacity:1!important;transform:none!important;transition:none!important}" })); } catch (err) {} });
  function fitPhone() { var s = Math.min(1, (phoneStage.clientHeight - 4) / 844, (phoneStage.clientWidth - 24) / 390); phoneDevice.style.transform = "translateX(-50%) scale(" + s + ")"; }
  window.addEventListener("resize", fitPhone);
  function phoneData() {
    var d = clone(data);
    function sw(v) { var c = clean(v); return pending[c] ? pending[c].url : (typeof published !== "undefined" && published[c]) ? published[c].url : v; }
    (d.works || []).forEach(function (w) { ["video", "preview", "poster"].forEach(function (k) { if (w[k]) w[k] = sw(w[k]); }); });
    if (d.photo) d.photo = sw(d.photo); if (d.photoHero) d.photoHero = sw(d.photoHero);
    return d;
  }
  function sendPhone() {
    clearTimeout(phoneTimer);
    phoneTimer = setTimeout(function () {
      if (!phoneReady || !data || phonePane.hidden || !phoneFrame.contentWindow) return;
      phoneFrame.contentWindow.postMessage({ type: "portfolio-preview", data: phoneData(), lang: P.lang }, location.origin);
    }, 200);
  }
  window.addEventListener("message", function (ev) { if (ev.origin === location.origin && ev.data && ev.data.type === "portfolio-ready" && ev.source === phoneFrame.contentWindow) { phoneReady = true; sendPhone(); } });
  var phoneOn = LS.get("pf.phone") !== "0";
  function setPhone(on) { phoneOn = on; LS.set("pf.phone", on ? "1" : "0"); phonePane.hidden = !on; document.body.classList.toggle("ed-split", on); phoneBtn.classList.toggle("on", on); if (on) { fitPhone(); sendPhone(); } }
  var phoneBtn = h("button", { type: "button", class: "ed-btn ed-phbtn", title: "إظهار/إخفاء معاينة الموبايل", onclick: function () { setPhone(!phoneOn); } }, [h("span", { html: '<svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>' }), h("span", { class: "l", text: "معاينة موبايل" })]);
  bar.insertBefore(phoneBtn, cleanBtn);

  /* ======================= inline text editing ======================= */
  var EDITABLE = "[data-c],[data-i18n],[data-edit],[data-raw]";
  function readEl(el) {
    var c = el.cloneNode(true);
    $$("em.hl", c).forEach(function (e) { e.replaceWith("*" + e.textContent + "*"); });
    return c.textContent.replace(/ /g, " ").replace(/\s*\n\s*/g, " ");
  }
  function keyOf(el) {
    if (el.hasAttribute("data-i18n")) return { kind: "label", key: el.getAttribute("data-i18n") };
    if (el.hasAttribute("data-raw")) return { kind: "raw", key: el.getAttribute("data-raw") };
    var p = el.getAttribute("data-c") || el.getAttribute("data-edit");
    return p ? { kind: "bi", key: p } : null;
  }
  function writeEl(el) {
    var k = keyOf(el); if (!k || !data) return;
    var v = readEl(el), L = P.lang;
    if (k.kind === "label") { if (!data.labels) data.labels = {}; if (!data.labels[L]) data.labels[L] = {}; data.labels[L][k.key] = v; }
    else if (k.kind === "raw") setPath(data, k.key, v);
    else {
      var cur = getPath(data, k.key);
      if (cur && typeof cur === "object") cur[L] = v;
      else { var o = { ar: cur || "", en: cur || "" }; o[L] = v; setPath(data, k.key, o); }
    }
    changed(/^works\./.test(k.key));   // video names are edited in the player, so the cards behind it can refresh live
  }
  function decorate() {
    $$(EDITABLE).forEach(function (el) {
      if (el.closest(".ed-ui") || el.closest(".card")) return;
      if (el.getAttribute("contenteditable") !== "true") { el.setAttribute("contenteditable", "true"); el.spellcheck = false; }
    });
    decorateCards(); decoratePhotos();
    refreshBar();
  }
  document.addEventListener("input", function (e) {
    var el = e.target.closest && e.target.closest("[contenteditable=true]");
    if (el && !el.closest(".ed-ui")) { el._edDirty = true; writeEl(el); }
  });
  document.addEventListener("focusout", function (e) {
    var el = e.target.closest && e.target.closest("[contenteditable=true]");
    if (!el || el.closest(".ed-ui") || !el._edDirty) return;
    el._edDirty = false;
    var k = keyOf(el); if (!k) return;
    var attr = k.kind === "label" ? "data-i18n" : k.kind === "raw" ? "data-raw" : (el.hasAttribute("data-c") ? "data-c" : "data-edit");
    var html = k.kind === "label" ? P.rich(data.labels[P.lang][k.key]) : P.rich(getPath(data, k.key));
    $$("[" + attr + '="' + k.key + '"]').forEach(function (x) { if (x !== el || k.kind !== "raw") x.innerHTML = html; });
    if (/^works\./.test(k.key) || /^(services|stats)\./.test(k.key)) rerender();
  }, true);
  document.addEventListener("keydown", function (e) {
    var el = e.target.closest && e.target.closest("[contenteditable=true]");
    if (el && e.key === "Enter") { e.preventDefault(); el.blur(); }
  });
  // editable text inside links/buttons must not navigate or submit
  document.addEventListener("click", function (e) {
    if (document.body.classList.contains("ed-clean")) return;
    var el = e.target.closest("[contenteditable=true]");
    if (el && el.closest("a,button,label")) e.preventDefault();
  }, true);
  document.addEventListener("paste", function (e) {
    var el = e.target.closest && e.target.closest("[contenteditable=true]");
    if (!el || el.closest(".ed-ui")) return;
    e.preventDefault();
    document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain").replace(/\s*\n\s*/g, " "));
  });
  function setCleanEditable() { var off = document.body.classList.contains("ed-clean"); $$("[contenteditable]").forEach(function (el) { if (!el.closest(".ed-ui")) el.setAttribute("contenteditable", off ? "false" : "true"); }); }
  new MutationObserver(setCleanEditable).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  /* ======================= video cards ======================= */
  function heroIds() { if (!data.hero) data.hero = {}; if (!Array.isArray(data.hero.showcase)) data.hero.showcase = []; return data.hero.showcase; }
  function sameKind(w) { return data.works.filter(function (x) { return !!x.wide === !!w.wide; }); }
  function tool(icon, title, fn, cls) {
    return h("button", { type: "button", class: "ed-tool " + (cls || ""), title: title, "aria-label": title, html: ICO[icon], onclick: function (e) { e.preventDefault(); e.stopPropagation(); fn(); } });
  }
  function decorateCards() {
    var rtl = document.documentElement.dir === "rtl";
    $$(".card[data-i]").forEach(function (card) {
      var old = card.querySelector(".ed-tools"); if (old) old.remove();
      var i = +card.getAttribute("data-i"), w = data.works[i]; if (!w) return;
      var list = sameKind(w), pos = list.indexOf(w), star = heroIds().indexOf(w.id) > -1;
      var before = tool(rtl ? "right" : "left", "تقديم (لقبل)", function () { moveWork(w, -1); });
      var after = tool(rtl ? "left" : "right", "تأخير (لبعد)", function () { moveWork(w, 1); });
      before.disabled = pos === 0; after.disabled = pos === list.length - 1;
      card.appendChild(h("div", { class: "ed-tools ed-ui" }, [
        tool("edit", "تعديل الاسم والوصف", function () { P.open(i); setTimeout(function () { var t = $("#lbTitle"); t.focus(); }, 80); }),
        tool("image", "تغيير الغلاف", function () { pickCover(w); }),
        tool("star", star ? "شيله من الواجهة" : "حطّه بالواجهة", function () { toggleHero(w); }, "star" + (star ? " on" : "")),
        rtl ? before : after, rtl ? after : before,
        tool("del", "حذف الفيديو", function () { deleteWork(w); }, "del")
      ]));
      card.classList.toggle("ed-new", !!pending[clean(w.video)]);
      var oldNum = card.querySelector(".ed-num"); if (oldNum) oldNum.parentNode.removeChild(oldNum);
      card.appendChild(h("button", { type: "button", class: "ed-num ed-ui", title: "اكبس لتغيّر رقم مكانه", text: String(pos + 1), onclick: function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        var n = parseInt(prompt("حط رقم المكان الجديد لهالفيديو (من 1 لـ " + list.length + "):", String(pos + 1)), 10);
        if (!n || n < 1 || n > list.length || n === pos + 1) return;
        moveTo(w, list[n - 1], n - 1 > pos);
      } }));
    });
    var grid = $("#grid");
    if (grid && !$(".ed-add", grid)) {
      var add = h("div", { class: "ed-add ed-ui", role: "button", tabindex: "0", onclick: function () { pickVideos(); } }, [h("span", { class: "plus", text: "+" }), "إضافة فيديو", h("small", { text: "طولي أو عرضي · اسحبه لهون أو اضغط" })]);
      ["dragenter", "dragover"].forEach(function (ev) { add.addEventListener(ev, function (e) { e.preventDefault(); add.classList.add("drag"); }); });
      ["dragleave", "drop"].forEach(function (ev) { add.addEventListener(ev, function () { add.classList.remove("drag"); }); });
      add.addEventListener("drop", function (e) { e.preventDefault(); addVideos(e.dataTransfer.files); });
      grid.insertBefore(add, grid.firstChild);
      grid.style.scrollBehavior = "auto"; grid.scrollLeft = 0; grid.style.scrollBehavior = "";
    }
  }
  function toggleHero(w) {
    var ids = heroIds(), at = ids.indexOf(w.id);
    if (at > -1) ids.splice(at, 1);
    else { if (ids.length >= 3) { toast("الواجهة بتعرض 3 فيديوهات بالحد الأقصى — شيل النجمة عن واحد أول"); return; } ids.push(w.id); }
    toast(at > -1 ? "انشال من الواجهة" : "انحط بالواجهة (أول الصفحة)");
    changed("now");
  }
  // put w right before (or after) target, both of the same kind
  function moveTo(w, target, after) {
    if (!target || target === w) return;
    data.works.splice(data.works.indexOf(w), 1);
    var at = data.works.indexOf(target) + (after ? 1 : 0);
    data.works.splice(at, 0, w);
    changed("now");
  }

  /* drag to reorder: mouse = press and drag; touch = hold a moment, then drag */
  var drag = null, suppressClick = false;
  function cardAt(x, y, kindWide) {
    var el = document.elementFromPoint(x, y); el = el && el.closest(".card[data-i]");
    if (!el) return null; var w = data.works[+el.getAttribute("data-i")];
    return w && !!w.wide === kindWide ? el : null;
  }
  function clearMarks() { $$(".ed-drop-a,.ed-drop-b").forEach(function (c) { c.classList.remove("ed-drop-a", "ed-drop-b"); }); }
  function startDrag() {
    var c = drag.card, r = c.getBoundingClientRect();
    drag.on = true; c.classList.add("ed-dragging"); document.body.classList.add("ed-sorting");
    drag.ghost = c.cloneNode(true); drag.ghost.classList.add("ed-ghost"); drag.ghost.removeAttribute("data-i");
    Object.assign(drag.ghost.style, { width: r.width + "px", height: r.height + "px" });
    drag.dx = drag.x - r.left; drag.dy = drag.y - r.top; document.body.appendChild(drag.ghost); moveGhost(drag.x, drag.y);
    if (navigator.vibrate) try { navigator.vibrate(15); } catch (err) {}
  }
  function moveGhost(x, y) { drag.ghost.style.transform = "translate(" + (x - drag.dx) + "px," + (y - drag.dy) + "px) rotate(-2deg) scale(1.04)"; }
  function onMove(x, y) {
    moveGhost(x, y); clearMarks(); drag.target = null;
    var t = cardAt(x, y, drag.wide); if (!t || t === drag.card) return;
    var r = t.getBoundingClientRect(), rtl = document.documentElement.dir === "rtl";
    var firstHalf = drag.wide ? y < r.top + r.height / 2 : (rtl ? x > r.left + r.width / 2 : x < r.left + r.width / 2);
    drag.target = t; drag.after = !firstHalf; t.classList.add(firstHalf ? "ed-drop-b" : "ed-drop-a");
    if (y < 130) window.scrollBy(0, -14); else if (y > innerHeight - 70) window.scrollBy(0, 14);
  }
  function endDrag(commit) {
    if (!drag) return;
    clearTimeout(drag.hold);
    if (drag.on) {
      drag.card.classList.remove("ed-dragging"); document.body.classList.remove("ed-sorting");
      if (drag.ghost.parentNode) drag.ghost.parentNode.removeChild(drag.ghost);
      clearMarks();
      suppressClick = true; setTimeout(function () { suppressClick = false; }, 250);
      if (commit && drag.target) { var w = data.works[+drag.card.getAttribute("data-i")], t = data.works[+drag.target.getAttribute("data-i")]; moveTo(w, t, drag.after); toast("انتقل الفيديو ✓"); }
    }
    drag = null;
  }
  document.addEventListener("pointerdown", function (ev) {
    if (document.body.classList.contains("ed-clean") || ev.button > 0 || !data) return;
    var c = ev.target.closest && ev.target.closest(".card[data-i]");
    if (!c || ev.target.closest("[contenteditable=true]")) return;   // tool buttons still work: a real drag swallows their click
    var w = data.works[+c.getAttribute("data-i")]; if (!w) return;
    drag = { card: c, wide: !!w.wide, x: ev.clientX, y: ev.clientY, touch: ev.pointerType !== "mouse", on: false };
    if (drag.touch) drag.hold = setTimeout(function () { if (drag) startDrag(); }, 380);
  });
  document.addEventListener("pointermove", function (ev) {
    if (!drag) return;
    if (!drag.on) {
      var moved = Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y);
      if (drag.touch) { if (moved > 10) endDrag(false); return; }   // finger moved early = normal scrolling
      if (moved < 7) return;
      startDrag();
    }
    ev.preventDefault(); onMove(ev.clientX, ev.clientY);
  });
  document.addEventListener("touchmove", function (ev) { if (drag && drag.on) { ev.preventDefault(); var t = ev.touches[0]; onMove(t.clientX, t.clientY); } }, { passive: false });
  document.addEventListener("pointerup", function () { endDrag(true); });
  document.addEventListener("pointercancel", function () { if (drag && !drag.on) endDrag(false); });
  document.addEventListener("touchend", function () { if (drag && drag.on) endDrag(true); });
  document.addEventListener("click", function (ev) { if (suppressClick) { ev.preventDefault(); ev.stopPropagation(); } }, true);
  document.addEventListener("dragstart", function (ev) { if (ev.target.closest && ev.target.closest(".card")) ev.preventDefault(); });
  document.addEventListener("contextmenu", function (ev) { if (drag && ev.target.closest && ev.target.closest(".card")) ev.preventDefault(); });

  function moveWork(w, d) {
    var list = sameKind(w), other = list[list.indexOf(w) + d]; if (!other) return;
    var a = data.works.indexOf(w), b = data.works.indexOf(other);
    data.works[a] = other; data.works[b] = w;
    changed("now");
  }
  function markDelete(path) {
    var p = clean(path); if (!p) return;
    if (pending[p]) { URL.revokeObjectURL(pending[p].url); delete pending[p]; return; }
    if (/^media\//.test(p)) toDelete[p] = true;
  }
  function deleteWork(w) {
    if (!confirm("حذف \"" + ((w.title && w.title[P.lang]) || "الفيديو") + "\" من الموقع؟")) return;
    data.works.splice(data.works.indexOf(w), 1);
    var ids = heroIds(), at = ids.indexOf(w.id); if (at > -1) ids.splice(at, 1);
    ["video", "preview", "poster"].forEach(function (k) { if (w[k]) markDelete(w[k]); });
    changed("now"); toast("انحذف — بيروح من الموقع لما تكبس نشر التحديث");
  }

  /* ---------- media in the browser ---------- */
  function loadVideoMeta(url) {
    return new Promise(function (res, rej) {
      var v = document.createElement("video");
      v.preload = "auto"; v.muted = true; v.playsInline = true; v.src = url;
      v.onloadedmetadata = function () { res(v); };
      v.onerror = function () { rej(new Error("الملف ما بينقرأ كفيديو — جرّب MP4")); };
    });
  }
  function grabFrame(v, at, maxW) {
    return new Promise(function (res) {
      function draw() {
        var s = Math.min(1, (maxW || 540) / v.videoWidth);
        var c = document.createElement("canvas"); c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s);
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        c.toBlob(function (b) { res(b); }, "image/jpeg", 0.84);
      }
      if (at == null) return draw();
      v.onseeked = function () { v.onseeked = null; setTimeout(draw, 80); };
      v.currentTime = Math.min(at, Math.max(0, v.duration - 0.1));
    });
  }
  function addPending(path, blob) { var url = URL.createObjectURL(blob); pending[path] = { blob: blob, url: url }; delete toDelete[path]; return url; }
  async function prepareVideo(file) {
    if (!/^video\//.test(file.type) && !/\.(mp4|webm|mov|m4v)$/i.test(file.name)) throw new Error(file.name + ": هاد مو فيديو");
    if (file.size > 95 * 1048576) throw new Error(file.name + " حجمه " + mb(file.size) + " — الحد الأقصى 95 ميغا. صغّره أول (مثلاً بـ HandBrake).");
    var tmp = URL.createObjectURL(file), v = await loadVideoMeta(tmp);
    var poster = await grabFrame(v, v.duration * 0.3, v.videoWidth > v.videoHeight ? 960 : 540);
    URL.revokeObjectURL(tmp);
    return { wide: v.videoWidth > v.videoHeight, poster: poster, ext: /\.webm$/i.test(file.name) ? "webm" : "mp4" };
  }
  var fileInput = h("input", { type: "file", accept: "video/mp4,video/webm,video/quicktime,.mp4,.mov,.webm", multiple: true, hidden: true, class: "ed-ui" });
  fileInput.addEventListener("change", function () { addVideos(fileInput.files); fileInput.value = ""; });
  function pickVideos() { fileInput.click(); }
  async function addVideos(files) {
    files = Array.prototype.slice.call(files || []); if (!files.length) return;
    var added = 0;
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      try {
        toast("عم جهّز " + f.name + "…");
        var info = await prepareVideo(f), id = uid();
        var vPath = "media/" + id + "." + info.ext, pPath = "media/" + id + ".jpg";
        addPending(vPath, f); addPending(pPath, info.poster);
        var name = f.name.replace(/\.[^.]+$/, "");
        data.works.unshift({ id: id, title: { ar: name, en: name }, desc: { ar: "", en: "" }, client: "", wide: info.wide, video: vPath, preview: "", poster: pPath });
        added++;
        if (f.size > 50 * 1048576) toast(f.name + " حجمه " + mb(f.size) + " — رح يشتغل، بس الأفضل تصغّره ليفتح أسرع عالموبايل");
      } catch (err) { toast(err.message, true); }
    }
    if (!added) return;
    changed("now");
    var work = document.getElementById("work"); if (work) work.scrollIntoView({ behavior: "smooth" });
    var g = $("#grid"); if (g) g.scrollLeft = 0;
    toast(added > 1 ? "انضافوا " + added + " فيديوهات — اكبس ✎ عليهم لتغيّر الأسماء" : "انضاف الفيديو أول واحد — اكبس ✎ عليه لتغيّر اسمه");
  }

  /* ---------- cover picker ---------- */
  var coverFor = null;
  var coverVideo = h("video", { controls: true, playsinline: true, muted: true, preload: "auto" });
  var coverFile = h("input", { type: "file", accept: "image/*", hidden: true });
  var coverModal = modal("اختار غلاف الفيديو", [
    h("p", { text: "وقّف الفيديو على اللقطة اللي بدك ياها وكبس \"استعمل هاللقطة\"، أو ارفع صورة من جهازك." }),
    h("div", { class: "ed-cover" }, [coverVideo]),
    h("div", { class: "ed-actions" }, [
      h("button", { type: "button", class: "ed-btn acc", text: "استعمل هاللقطة", onclick: async function () {
        try { coverVideo.pause(); setCover(await grabFrame(coverVideo, null, coverVideo.videoWidth > coverVideo.videoHeight ? 960 : 540)); }
        catch (e) { toast("ما قدرت آخد اللقطة — ارفع صورة بدالها", true); }
      } }),
      h("label", { class: "ed-btn" }, ["رفع صورة", coverFile])
    ])
  ]);
  coverFile.addEventListener("change", async function () { var f = coverFile.files[0]; coverFile.value = ""; if (f) setCover(await resizeImage(f, 960)); });
  function pickCover(w) { coverFor = w; coverVideo.src = pending[clean(w.video)] ? pending[clean(w.video)].url : w.video; show(coverModal); }
  function setCover(blob) {
    var w = coverFor; if (!w) return;
    if (w.poster) markDelete(w.poster);
    w.poster = "media/" + w.id + "-c" + Date.now().toString(36) + ".jpg";
    addPending(w.poster, blob); hide(coverModal); changed("now"); toast("تغيّر الغلاف");
  }
  function resizeImage(file, maxSide) {
    return new Promise(function (res, rej) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var s = Math.min(1, maxSide / Math.max(img.width, img.height));
        var c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        c.toBlob(function (b) { res(b); }, "image/jpeg", 0.88);
      };
      img.onerror = function () { rej(new Error("الصورة ما انقرت")); };
      img.src = url;
    });
  }

  /* ---------- photos ---------- */
  function photoButton(key, label) {
    return h("button", { type: "button", class: "ed-photo-btn ed-ui", html: ICO.image + "<span>" + label + "</span>", onclick: function (e) { e.preventDefault(); e.stopPropagation(); uploadPhoto(key); } });
  }
  function uploadPhoto(key) {
    var inp = h("input", { type: "file", accept: "image/*" });
    inp.addEventListener("change", async function () {
      var f = inp.files[0]; if (!f) return;
      var file = key === "photo" ? "media/photo.jpg" : "media/photo-hero.jpg";
      var blob = await resizeImage(f, 1400);
      if (pending[file]) URL.revokeObjectURL(pending[file].url);
      addPending(file, blob);
      data[key] = file + "?v=" + Date.now().toString(36);
      changed("now"); toast("انضافت الصورة");
    });
    inp.click();
  }
  function decoratePhotos() {
    var hv = $("#heroVisual");
    if (hv && !$(".ed-photo-btn", hv)) hv.appendChild(photoButton("photoHero", $(".portrait", hv) ? "تغيير صورة الواجهة" : "حط صورتك هون"));
    var ab = $("#aboutPhoto");
    if (ab) {
      if (ab.hidden) {
        ab.hidden = false; ab.parentNode.classList.remove("no-photo");
        ab.innerHTML = ""; ab.appendChild(h("div", { class: "about-ed-slot ed-ui" }, [photoButton("photo", "إضافة صورتك هون")]));
      } else if (!$(".ed-photo-btn", ab)) ab.appendChild(photoButton("photo", "تغيير الصورة"));
    }
  }
  // hero / about images load asynchronously and replace their box — put the buttons back
  ["#heroVisual", "#aboutPhoto"].forEach(function (sel) {
    var el = $(sel); if (!el) return;
    new MutationObserver(function () { if (data && !$(".ed-photo-btn", el)) decoratePhotos(); }).observe(el, { childList: true, attributes: true, attributeFilter: ["hidden"] });
  });

  /* ======================= drawer (design / sections / lists) ======================= */
  var drawerBody = h("div", { class: "ed-drawer-body" });
  var drawerTitle = h("b");
  var drawer = h("aside", { class: "ed-drawer ed-ui" }, [
    h("div", { class: "ed-drawer-head" }, [drawerTitle, h("button", { type: "button", class: "ed-x", text: "✕", onclick: closeDrawer })]), drawerBody
  ]);
  var drawerMode = null;
  function openDrawer(mode) {
    if (drawer.classList.contains("open") && drawerMode === mode) return closeDrawer();
    drawerMode = mode; drawerTitle.textContent = mode === "design" ? "التصميم" : "الأقسام والقوائم";
    drawerBody.innerHTML = ""; (mode === "design" ? designPanel() : morePanel()).forEach(function (el) { drawerBody.appendChild(el); });
    drawerBody.scrollTop = 0; drawer.classList.add("open");
  }
  function redrawDrawer() { var keep = drawerBody.scrollTop, opens = $$("details", drawerBody).map(function (d) { return d.open; }); drawerBody.innerHTML = ""; (drawerMode === "design" ? designPanel() : morePanel()).forEach(function (el) { drawerBody.appendChild(el); }); $$("details", drawerBody).forEach(function (d, i) { if (opens[i] != null) d.open = opens[i]; }); drawerBody.scrollTop = keep; }
  function closeDrawer() { drawer.classList.remove("open"); }

  function group(title, sub, kids, open) {
    return h("details", { class: "ed-group", open: open || null }, [h("summary", null, [title, sub ? h("small", { text: sub }) : null]), h("div", { class: "ed-gbody" }, kids)]);
  }
  function fld(label, control, hint) { return h("label", { class: "ed-fld" }, [h("span", null, [label]), control, hint ? h("p", { class: "ed-hint", text: hint }) : null]); }
  function input(path, opts) {
    opts = opts || {};
    var el = h(opts.multi ? "textarea" : "input", { type: opts.multi ? null : "text", rows: opts.multi ? (opts.rows || 3) : null, dir: opts.dir || null, spellcheck: "false" });
    el.value = getPath(data, path) == null ? "" : getPath(data, path);
    el.addEventListener("input", function () { setPath(data, path, el.value); changed(true); });
    return el;
  }
  function text(label, path, opts) { return fld(label, input(path, opts), opts && opts.hint); }
  function bi(label, path, opts) {
    opts = opts || {};
    var cur = getPath(data, path);
    if (typeof cur !== "object" || cur === null) setPath(data, path, { ar: cur || "", en: cur || "" });
    return h("div", { class: "ed-fld" }, [h("span", null, [label]), h("div", { class: "ed-bi" }, [
      input(path + ".ar", { multi: opts.multi, rows: opts.rows }), input(path + ".en", { multi: opts.multi, rows: opts.rows, dir: "ltr" })
    ])]);
  }
  function toggle(label, path, def) {
    if (/_mono$/.test(path)) {
      var real = path.replace(/_mono$/, ""), cb0 = h("input", { type: "checkbox", checked: getPath(data, real) === "mono" || null });
      cb0.addEventListener("change", function () { setPath(data, real, cb0.checked ? "mono" : "multi"); changed(true); });
      return h("label", { class: "ed-toggle" }, [h("span", { text: label }), cb0, h("span", { class: "ed-sw" })]);
    }
    var cur = getPath(data, path); if (cur == null) cur = def;
    var cb = h("input", { type: "checkbox", checked: cur !== false || null });
    cb.addEventListener("change", function () { setPath(data, path, cb.checked); changed(true); });
    return h("label", { class: "ed-toggle" }, [h("span", { text: label }), cb, h("span", { class: "ed-sw" })]);
  }
  function range(label, path, min, max, step, unit, def) {
    var cur = getPath(data, path); if (cur == null) cur = def;
    var out = h("output", { text: cur + unit });
    var r = h("input", { type: "range", min: min, max: max, step: step, value: cur });
    r.addEventListener("input", function () { var v = parseFloat(r.value); setPath(data, path, v); out.textContent = v + unit; changed(true); });
    return h("div", { class: "ed-fld" }, [h("span", null, [label, h("button", { type: "button", class: "ed-reset", text: "افتراضي", onclick: function () { r.value = def; r.dispatchEvent(new Event("input")); } })]), h("div", { class: "ed-range" }, [r, out])]);
  }
  function color(label, path) {
    var c = h("input", { type: "color", value: getPath(data, path) || "#000000" });
    c.addEventListener("input", function () { setPath(data, path, c.value); changed(true); });
    return h("label", { class: "ed-color" }, [c, h("span", { text: label })]);
  }
  function select(label, path, options) {
    var s = h("select");
    Object.keys(options).forEach(function (k) { s.appendChild(h("option", { value: k, text: options[k] })); });
    s.value = String(getPath(data, path) == null ? "" : getPath(data, path));
    s.addEventListener("change", function () { setPath(data, path, /^\d+$/.test(s.value) ? +s.value : s.value); changed(true); if (path === "theme.layout") redrawDrawer(); });
    return fld(label, s);
  }
  function listEditor(path, o) {
    var arr = getPath(data, path); if (!Array.isArray(arr)) { arr = []; setPath(data, path, arr); }
    var box = h("div", { class: "ed-list" });
    function draw() {
      box.innerHTML = "";
      arr.forEach(function (item, i) {
        var up = mini("up", "لفوق", function () { mv(i, -1); }), dn = mini("down", "لتحت", function () { mv(i, 1); });
        up.disabled = i === 0; dn.disabled = i === arr.length - 1;
        var body = h("div", { class: "ed-item-body", hidden: true }, o.fields(path + "." + i));
        var ttl = h("div", { class: "ttl", text: o.title(item) || "—", style: { cursor: "pointer" }, onclick: function () { body.hidden = !body.hidden; } });
        box.appendChild(h("div", { class: "ed-item" }, [h("div", { class: "ed-item-head" }, [ttl, mini("edit", "تعديل", function () { body.hidden = !body.hidden; }), up, dn,
          mini("del", "حذف", function () { if (confirm("حذف هالعنصر؟")) { arr.splice(i, 1); draw(); changed(true); } }, "del")]), body]));
      });
      box.appendChild(h("button", { type: "button", class: "ed-addrow", text: "+ " + o.add, onclick: function () { arr.push(o.make()); draw(); box.querySelectorAll(".ed-item-body")[arr.length - 1].hidden = false; changed(true); } }));
    }
    function mv(i, d) { var j = i + d, t = arr[i]; arr[i] = arr[j]; arr[j] = t; draw(); changed(true); }
    draw(); return box;
  }

  var adminFonts = {};
  function loadPreviewFont(name) {
    if (adminFonts[name]) return; adminFonts[name] = true;
    document.head.appendChild(h("link", { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(name).replace(/%20/g, "+") + ":wght@" + FONTS[name].split(";").slice(-1)[0] + "&display=swap&text=" + encodeURIComponent("مونتاج Edit") }));
  }

  function designPanel() {
    if (!data.theme) data.theme = clone(DEFAULT_THEME);
    var th = data.theme; Object.keys(DEFAULT_THEME).forEach(function (k) { if (th[k] == null) th[k] = DEFAULT_THEME[k]; });
    function fontPicker(key) {
      return h("div", { class: "ed-fonts" }, Object.keys(FONTS).map(function (name) {
        loadPreviewFont(name);
        return h("button", { type: "button", class: "ed-font" + (th[key] === name ? " on" : ""), onclick: function () {
          th[key] = name; var ws = FONTS[name].split(";").map(Number);
          if (key === "fontHeading" && ws.indexOf(th.headingWeight) < 0) th.headingWeight = ws[ws.length - 1] >= 700 ? 700 : ws[ws.length - 1];
          changed(true); redrawDrawer();
        } }, [h("b", { text: "مونتاج Edit", style: { fontFamily: '"' + name + '"' } }), h("small", { text: name })]);
      }));
    }
    var weights = {}; FONTS[th.fontHeading].split(";").forEach(function (w) { weights[w] = WEIGHT_NAMES[w] + " (" + w + ")"; });
    var pill = h("input", { type: "checkbox", checked: th.buttonRadius >= 999 || null });
    var btnRange = range("استدارة الأزرار", "theme.buttonRadius", 0, 30, 1, "px", 12); btnRange.hidden = th.buttonRadius >= 999;
    pill.addEventListener("change", function () { th.buttonRadius = pill.checked ? 999 : 12; changed(true); redrawDrawer(); });
    var phone = h("div", { class: "ed-phone" }, ["top-start", "top-end", "center", "bottom-end"].map(function (k) {
      return h("button", { type: "button", "data-pos": k, class: th.playIcon === k ? "on" : "", title: k, onclick: function () { th.playIcon = k; changed(true); redrawDrawer(); } });
    }));
    var hideIcon = h("input", { type: "checkbox", checked: th.playIcon === "hidden" || null });
    hideIcon.addEventListener("change", function () { th.playIcon = hideIcon.checked ? "hidden" : "top-end"; changed(true); redrawDrawer(); });
    return [
      group("الخطوط", th.fontHeading, [h("p", { class: "ed-sub", text: "خط العناوين" }), fontPicker("fontHeading"), select("سماكة العناوين", "theme.headingWeight", weights), h("p", { class: "ed-sub", text: "خط النصوص" }), fontPicker("fontBody")], true),
      group("الأحجام", "بالنسبة المئوية", [
        range("حجم الخط العام", "theme.baseSize", 80, 130, 1, "%", 100),
        range("حجم العناوين", "theme.headingScale", 60, 150, 1, "%", 100),
        range("حجم الخط على الموبايل", "theme.mobileScale", 80, 120, 1, "%", 100),
        range("حجم أسماء الفيديوهات", "theme.cardTitleScale", 60, 160, 1, "%", 100),
        range("المسافات بين الأقسام", "theme.spacing", 40, 160, 1, "%", 100)
      ]),
      group("الألوان", null, [
        h("div", { class: "ed-presets" }, PRESETS.map(function (pr) { return h("button", { type: "button", class: "ed-preset", onclick: function () { ["accent", "bg", "surface", "text", "muted"].forEach(function (k) { th[k] = pr[k]; }); changed(true); redrawDrawer(); } }, [h("i", { style: { background: pr.bg, borderColor: pr.accent } }), pr.name]); })),
        h("div", { class: "ed-colors" }, [color("اللون المميز", "theme.accent"), color("الخلفية", "theme.bg"), color("الصناديق", "theme.surface"), color("النص", "theme.text"), color("النص الثانوي", "theme.muted")])
      ]),
      group("الأشكال", "الصناديق والأزرار", [range("استدارة زوايا الصناديق والفيديوهات", "theme.radius", 0, 40, 1, "px", 18), h("label", { class: "ed-toggle" }, [h("span", { text: "أزرار دائرية بالكامل" }), pill, h("span", { class: "ed-sw" })]), btnRange]),
      group("بطاقات الفيديو", null, [
        h("div", { class: "ed-fld" }, [h("span", { text: "مكان أيقونة التشغيل ▶ — اضغط النقطة اللي بدك ياها" }), h("div", { class: "ed-pos" }, [phone, h("label", { class: "ed-toggle", style: { flex: 1 } }, [h("span", { text: "إخفاء الأيقونة" }), hideIcon, h("span", { class: "ed-sw" })])])]),
        select("طريقة عرض الفيديوهات الطولية", "theme.layout", { grid: "شبكة (صفوف تحت بعض)", carousel: "كاروسيل (أسهم يمين ويسار)" }),
        th.layout === "carousel" ? range("عدد الفيديوهات الظاهرة — كمبيوتر", "theme.reelsPerRow", 2, 6, 1, "", 4) : range("عدد الفيديوهات بالصف — كمبيوتر", "theme.gridPerRow", 3, 10, 1, "", 6),
        th.layout === "carousel" ? range("عدد الفيديوهات الظاهرة — موبايل", "theme.reelsPerRowMobile", 1, 3, 0.1, "", 1.7) : range("عدد الفيديوهات بالصف — موبايل", "theme.gridPerRowMobile", 2, 4, 1, "", 3),
        toggle("إظهار اسم العميل على الفيديو", "theme.showClient", true)
      ]),
      group("لمسات", null, [toggle("حبيبات الفيلم فوق الصفحة", "theme.grain", true), toggle("شريط التايملاين تحت الواجهة", "theme.timeline", true),
        toggle("التايملاين بألوان الموقع (بدل الألوان المتعددة)", "theme.clipStyle_mono", false),
        h("button", { type: "button", class: "ed-danger", text: "رجّع كل التصميم للأصل", onclick: function () { if (confirm("ترجيع كل إعدادات التصميم للأصل؟")) { data.theme = clone(DEFAULT_THEME); changed(true); redrawDrawer(); } } })])
    ];
  }

  function morePanel() {
    if (!Array.isArray(data.sections)) data.sections = Object.keys(SECTION_NAMES).map(function (id) { return { id: id, on: true }; });
    var secs = h("div");
    data.sections.forEach(function (s, i) {
      var cb = h("input", { type: "checkbox", checked: s.on !== false || null });
      cb.addEventListener("change", function () { s.on = cb.checked; changed("now"); redrawDrawer(); });
      var up = mini("up", "لفوق", function () { sw(i, -1); }), dn = mini("down", "لتحت", function () { sw(i, 1); });
      up.disabled = i === 0; dn.disabled = i === data.sections.length - 1;
      secs.appendChild(h("div", { class: "ed-srow" + (s.on === false ? " off" : "") }, [h("b", { text: SECTION_NAMES[s.id] || s.id }), up, dn, h("label", { class: "ed-toggle" }, [cb, h("span", { class: "ed-sw" })])]));
    });
    function sw(i, d) { var a = data.sections, j = i + d, t = a[i]; a[i] = a[j]; a[j] = t; changed("now"); redrawDrawer(); var el = document.getElementById(a[j].id); if (el) el.scrollIntoView({ behavior: "smooth" }); }
    if (!data.labels) data.labels = { ar: {}, en: {} };
    var labelKids = Object.keys(HIDDEN_LABELS).map(function (k) {
      function li(l) { if (!data.labels[l]) data.labels[l] = {}; var el = h("input", { type: "text", dir: l === "en" ? "ltr" : null }); el.value = data.labels[l][k] || ""; el.addEventListener("input", function () { data.labels[l][k] = el.value; changed(true); }); return el; }
      return h("div", { class: "ed-fld" }, [h("span", { text: HIDDEN_LABELS[k] }), h("div", { class: "ed-bi" }, [li("ar"), li("en")])]);
    });
    return [
      group("ترتيب الأقسام وإخفاؤها", null, [h("p", { class: "ed-hint", text: "بالأسهم بتغيّر الترتيب، وبالمفتاح بتخفي القسم." }), secs], true),
      group("التواصل والاسم", null, [
        text("اسم البراند (اللوغو)", "brand", { dir: "ltr" }),
        text("رقم الواتساب", "whatsapp", { dir: "ltr", hint: "مع رمز الدولة، مثلاً 963952651066" }),
        text("إنستغرام", "instagram", { dir: "ltr", hint: "اسم الحساب بدون @" }),
        text("الإيميل (اختياري)", "email", { dir: "ltr" })
      ]),
      group("الأرقام", "إضافة وحذف", [listEditor("stats", { title: function (s) { return s.value + " — " + ((s.label || {}).ar || ""); }, fields: function (b) { return [text("الرقم", b + ".value", { dir: "ltr" }), bi("الوصف", b + ".label")]; }, make: function () { return { value: "0", label: { ar: "جديد", en: "New" } }; }, add: "إضافة رقم" })]),
      group("الخدمات", "إضافة وحذف وأيقونات", [listEditor("services", { title: function (s) { return (s.title || {}).ar; }, fields: function (b) { return [select("الأيقونة", b + ".icon", ICON_NAMES), bi("الاسم", b + ".title"), bi("الوصف", b + ".text", { multi: true, rows: 2 })]; }, make: function () { return { icon: "cut", title: { ar: "خدمة جديدة", en: "New service" }, text: { ar: "", en: "" } }; }, add: "إضافة خدمة" })]),
      group("البرامج", null, [listEditor("tools", { title: function (t) { return t.name; }, fields: function (b) { return [h("div", { class: "ed-row2" }, [text("الاختصار", b + ".short", { dir: "ltr" }), text("الاسم", b + ".name", { dir: "ltr" })]), color("لون الاختصار", b + ".color")]; }, make: function () { return { short: "Ab", name: "New", color: "#9999ff" }; }, add: "إضافة برنامج" })]),
      group("العملاء", null, [listEditor("clients", { title: function (c) { return c; }, fields: function (b) { return [input(b, { dir: "ltr" })]; }, make: function () { return "Client"; }, add: "إضافة عميل" })]),
      group("الدول", null, [listEditor("countries", { title: function (c) { return (c.flag || "") + " " + ((c.name || {}).ar || ""); }, fields: function (b) { return [text("العلم (إيموجي)", b + ".flag"), bi("اسم الدولة", b + ".name")]; }, make: function () { return { flag: "🏳️", name: { ar: "دولة", en: "Country" } }; }, add: "إضافة دولة" })]),
      group("آراء العملاء", "القسم بيظهر بس إذا في آراء", [listEditor("testimonials", { title: function (q) { return q.name; }, fields: function (b) { return [text("اسم العميل", b + ".name"), bi("صفته", b + ".role"), bi("الرأي", b + ".text", { multi: true, rows: 3 })]; }, make: function () { return { name: "اسم العميل", role: { ar: "", en: "" }, text: { ar: "رأي العميل", en: "Client quote" } }; }, add: "إضافة رأي" })]),
      group("نصوص ما بتنكبس مباشرة", "رسالة الواتساب والشارات", labelKids)
    ];
  }

  /* ======================= modals ======================= */
  function modal(title, kids) {
    var m = h("div", { class: "ed-modal ed-ui", hidden: true }, [h("div", { class: "ed-mcard" }, [h("button", { type: "button", class: "ed-x", text: "✕", onclick: function () { hide(m); } }), h("h2", { text: title })].concat(kids))]);
    m.addEventListener("click", function (e) { if (e.target === m && m !== pubModal) hide(m); });
    return m;
  }
  function show(m) { m.hidden = false; }
  function hide(m) { m.hidden = true; if (m === coverModal) coverVideo.pause(); }

  var tokenInput = h("input", { type: "password", placeholder: "github_pat_…", autocomplete: "off", dir: "ltr" });
  var loginMsg = h("p", { class: "ed-msg" });
  var logoutBtn = h("button", { type: "button", class: "ed-btn", text: "فصل الحساب عن هالجهاز", onclick: function () { cfg.token = ""; LS.set("pf.token", null); refreshBar(); hide(loginModal); toast("انفصل الحساب"); } });
  var loginModal = modal("ربط حسابك بـ GitHub", [
    h("p", { text: "مرة وحدة بس على كل جهاز. هالمفتاح بيسمح لوضع التعديل ينشر التعديلات على موقعك، وبيضل محفوظ على جهازك بس." }),
    h("ol", { html:
      '<li>افتح <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">صفحة إنشاء مفتاح جديد</a> (لازم تكون مسجّل دخول بحساب GitHub تبعك).</li>' +
      '<li><b>Token name</b>: اكتب أي اسم، مثلاً <code>portfolio</code>. و<b>Expiration</b>: اختار <code>No expiration</code> أو مدة طويلة.</li>' +
      '<li><b>Repository access</b>: اختار <code>Only select repositories</code> وبعدين اختار <code>manaralmlis.github.io</code>.</li>' +
      '<li><b>Permissions</b> ← <b>Repository permissions</b> ← <b>Contents</b>: غيّرها لـ <code>Read and write</code>.</li>' +
      '<li>انزل لتحت واكبس <b>Generate token</b>، انسخ المفتاح والصقه هون:</li>' }),
    tokenInput, loginMsg,
    h("div", { class: "ed-actions" }, [h("button", { type: "button", class: "ed-btn acc", text: "ربط الحساب", onclick: connect }), logoutBtn])
  ]);
  function openLogin() { tokenInput.value = ""; logoutBtn.hidden = !cfg.token; loginMsg.className = "ed-msg" + (cfg.token ? " ok" : ""); loginMsg.textContent = cfg.token ? "الحساب مربوط ✓ — إذا بدك تغيّر المفتاح الصق واحد جديد." : ""; show(loginModal); setTimeout(function () { tokenInput.focus(); }, 50); }
  async function connect() {
    var tok = tokenInput.value.trim();
    if (!tok) { loginMsg.className = "ed-msg err"; loginMsg.textContent = "الصق المفتاح أول."; return; }
    loginMsg.className = "ed-msg"; loginMsg.textContent = "عم اتأكد…";
    try {
      var r = await fetch("https://api.github.com/repos/" + cfg.owner + "/" + cfg.repo, { headers: ghHeaders(tok) });
      if (r.status === 401) throw new Error("المفتاح غلط أو منتهي.");
      if (r.status === 404) throw new Error("المفتاح ما إلو صلاحية على مستودع manaralmlis.github.io. تأكد من خطوة Repository access.");
      var j = await r.json();
      if (!j.permissions || !j.permissions.push) throw new Error("المفتاح ما فيه صلاحية كتابة. خلّي Contents = Read and write.");
      cfg.token = tok; LS.set("pf.token", tok);
      loginMsg.className = "ed-msg ok"; loginMsg.textContent = "تمام، انربط الحساب ✓";
      refreshBar(); setTimeout(function () { hide(loginModal); if (dirtyCount()) publish(); }, 700);
    } catch (err) { loginMsg.className = "ed-msg err"; loginMsg.textContent = err.message || "صار خطأ بالاتصال."; }
  }

  var pubTimeline = h("ol", { class: "ed-timeline", hidden: true });
  var pubTitle = h("h2"), pubText = h("p"), pubBarIn = h("span"), pubOpen = h("a", { class: "ed-btn acc", href: "./", target: "_blank", text: "افتح الموقع" });
  var pubClose = h("button", { type: "button", class: "ed-btn", text: "تمام", onclick: function () { hide(pubModal); } });
  var pubActions = h("div", { class: "ed-actions", hidden: true }, [pubOpen, pubClose]);
  var pubModal = h("div", { class: "ed-modal ed-ui", hidden: true }, [h("div", { class: "ed-mcard" }, [pubTitle, pubText, h("div", { class: "ed-progress" }, [pubBarIn]), pubTimeline, pubActions])]);

  /* ======================= GitHub publish ======================= */
  function ghHeaders(tok) { return { Authorization: "Bearer " + (tok || cfg.token), Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }; }
  async function gh(path, opts) {
    opts = opts || {};
    var r = await fetch("https://api.github.com/repos/" + cfg.owner + "/" + cfg.repo + path, { method: opts.method || "GET", headers: Object.assign(ghHeaders(), opts.body ? { "Content-Type": "application/json" } : {}), body: opts.body ? JSON.stringify(opts.body) : undefined });
    if (!r.ok) {
      var msg = "GitHub " + r.status; try { msg += ": " + (await r.json()).message; } catch (e) {}
      if (r.status === 401) msg = "المفتاح منتهي أو غلط — اربط الحساب من جديد (زر الحساب).";
      throw new Error(msg);
    }
    return r.status === 204 ? null : r.json();
  }
  function blobToBase64(blob) { return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result).split(",")[1] || ""); }; fr.onerror = function () { rej(fr.error); }; fr.readAsDataURL(blob); }); }
  function utf8ToBase64(s) { return btoa(unescape(encodeURIComponent(s))); }

  async function publish() {
    if (document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
    if (!dirtyCount()) { toast("ما في تعديلات جديدة"); return; }
    if (LOCAL) return publishLocal();
    if (!cfg.token) { show(remoteModal); return; }
    var refs = referencedPaths();
    var uploads = Object.keys(pending).filter(function (p) { return refs[p]; });
    var deletes = Object.keys(toDelete).filter(function (p) { return !refs[p]; });
    var total = uploads.length + 2, done = 0;
    function step() { done++; pubBarIn.style.width = Math.min(100, Math.round(done / total * 100)) + "%"; }
    pubTitle.textContent = "عم ينشر…"; pubText.textContent = "لا تسكّر الصفحة."; pubActions.hidden = true; pubBarIn.style.width = "4%"; show(pubModal);
    try {
      var ref = await gh("/git/ref/heads/" + cfg.branch), head = await gh("/git/commits/" + ref.object.sha); step();
      var tree = [];
      for (var i = 0; i < uploads.length; i++) {
        var p = uploads[i], f = pending[p].blob;
        pubText.textContent = "عم يرفع " + (i + 1) + " من " + uploads.length + " (" + mb(f.size) + ")…";
        var b = await gh("/git/blobs", { method: "POST", body: { content: await blobToBase64(f), encoding: "base64" } });
        tree.push({ path: p, mode: "100644", type: "blob", sha: b.sha }); step();
      }
      pubText.textContent = "عم يحفظ التعديلات…";
      var cb = await gh("/git/blobs", { method: "POST", body: { content: utf8ToBase64(JSON.stringify(data, null, 2) + "\n"), encoding: "base64" } });
      tree.push({ path: "content.json", mode: "100644", type: "blob", sha: cb.sha });
      if (deletes.length) {
        var full = await gh("/git/trees/" + head.tree.sha + "?recursive=1"), have = {};
        (full.tree || []).forEach(function (e) { have[e.path] = true; });
        deletes.filter(function (p) { return have[p]; }).forEach(function (p) { tree.push({ path: p, mode: "100644", type: "blob", sha: null }); });
      }
      var nt = await gh("/git/trees", { method: "POST", body: { base_tree: head.tree.sha, tree: tree } });
      var commit = await gh("/git/commits", { method: "POST", body: { message: "تحديث من وضع التعديل", tree: nt.sha, parents: [ref.object.sha] } });
      await gh("/git/refs/heads/" + cfg.branch, { method: "PATCH", body: { sha: commit.sha } });
      step(); pubBarIn.style.width = "100%";
      pendingKeep(); toDelete = {}; baseJSON = JSON.stringify(data);
      pubTitle.textContent = "انتشر التحديث ✓";
      pubText.textContent = "الموقع بيتحدّث لحاله خلال دقيقة أو دقيقتين. العملاء بيشوفوا النسخة الجديدة على نفس الرابط.";
      pubOpen.hidden = false; pubActions.hidden = false; refreshBar(); decorate();
    } catch (err) {
      pubTitle.textContent = "ما زبط النشر"; pubText.textContent = err.message || String(err);
      pubOpen.hidden = true; pubActions.hidden = false;
    }
  }
  /* publish through the local editor app (this computer is already logged in to GitHub: no key) */
  var LOCAL = false;
  function fmtTime(ms) { var s = Math.max(0, Math.round(ms / 1000)); return s < 60 ? s + " ث" : Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " د"; }
  function drawTimeline(j) {
    pubTimeline.hidden = false; pubTimeline.innerHTML = "";
    var now = Date.now();
    (j.stages || []).forEach(function (s) {
      var icon = s.state === "done" ? "✓" : s.state === "skip" ? "–" : s.state === "err" ? "✕" : s.state === "run" ? "" : "";
      var t = s.startedAt ? fmtTime((s.endedAt || now) - s.startedAt) : "";
      pubTimeline.appendChild(h("li", { class: "st-" + s.state }, [h("span", { class: "dot", text: icon }),
        h("div", {}, [h("b", { text: s.label }), s.detail ? h("small", { text: s.detail }) : null]), h("time", { text: t })]));
    });
    var doneCount = (j.stages || []).filter(function (s) { return s.state === "done" || s.state === "skip"; }).length;
    pubBarIn.style.width = Math.max(6, Math.round(doneCount / (j.stages || [1]).length * 100)) + "%";
  }
  async function watchJob() {
    for (;;) {
      var j = await (await fetch("/api/job", { cache: "no-store" })).json();
      drawTimeline(j);
      pubText.textContent = j.done ? "" : "فيك تكمّل شغلك؛ بس خلي برنامج التعديل مفتوح لحتى يخلص. مضى " + fmtTime(Date.now() - j.startedAt);
      if (j.done) return j;
      await new Promise(function (r) { setTimeout(r, 1500); });
    }
  }
  async function publishLocal() {
    var refs = referencedPaths();
    var uploads = Object.keys(pending).filter(function (p) { return refs[p]; });
    var deletes = Object.keys(toDelete).filter(function (p) { return !refs[p]; });
    pubTitle.textContent = "عم ينشر…"; pubText.textContent = "عم يجهّز الملفات…"; pubTimeline.hidden = true; pubActions.hidden = true; pubBarIn.style.width = "4%"; show(pubModal);
    try {
      var files = [];
      for (var i = 0; i < uploads.length; i++) {
        pubText.textContent = "عم يجهّز " + (i + 1) + " من " + uploads.length + "…";
        files.push({ path: uploads[i], base64: await blobToBase64(pending[uploads[i]].blob) });
      }
      var r = await fetch("/api/publish", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: JSON.stringify(data, null, 2) + "\n", files: files, deletes: deletes }) });
      var j = await r.json();
      if (!r.ok || !j.ok) throw new Error(j.error || ("خطأ " + r.status));
      // the files are on this computer now: the rest (compress, upload, GitHub build) is tracked on the timeline
      pendingKeep(); toDelete = {}; baseJSON = JSON.stringify(data); refreshBar(); decorate();
      pubActions.hidden = false; pubOpen.hidden = true;
      var res = await watchJob();
      if (res.error) throw new Error(res.error);
      try { var fresh = await (await fetch("content.json?x=" + Date.now(), { cache: "no-store" })).json(); data = fresh; baseJSON = JSON.stringify(data); P.set(data); } catch (e2) {}
      pubBarIn.style.width = "100%";
      pubTitle.textContent = "انتشر التحديث ✓ والموقع محدّث";
      pubOpen.href = "https://manaralmlis.github.io/"; pubOpen.hidden = false; pubActions.hidden = false;
    } catch (err) {
      pubTitle.textContent = "ما زبط النشر";
      pubText.textContent = (err.message || String(err)) + " — تأكد إنك متصل بالإنترنت وجرّب مرة تانية.";
      pubOpen.hidden = true; pubActions.hidden = false;
    }
  }
  // if a publish is still running (page reopened), show its timeline
  function resumeJob() {
    fetch("/api/job", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.stages || j.done) return;
      pubTitle.textContent = "في نشر شغّال…"; pubActions.hidden = false; pubOpen.hidden = true; show(pubModal);
      watchJob().then(function (res) { pubTitle.textContent = res.error ? "ما زبط النشر" : "انتشر التحديث ✓ والموقع محدّث"; if (!res.error) { pubOpen.href = "https://manaralmlis.github.io/"; pubOpen.hidden = false; } });
    }).catch(function () {});
  }
  var remoteModal = modal("النشر بيصير من كمبيوترك", [
    h("p", { text: "لتنشر بدون أي مفتاح، افتح وضع التعديل من أيقونة \"تعديل الموقع\" بمجلد سيفي على الكمبيوتر. هي بتنشر بحسابك المسجّل على الكمبيوتر مباشرة." }),
    h("p", { text: "التعديلات اللي عملتها هون ما رح تنحفظ إذا سكّرت الصفحة." }),
    h("div", { class: "ed-actions" }, [h("button", { type: "button", class: "ed-btn acc", text: "تمام", onclick: function () { hide(remoteModal); } }),
      h("button", { type: "button", class: "ed-btn", text: "عندي مفتاح (متقدم)", onclick: function () { hide(remoteModal); openLogin(); } })])
  ]);

  // after publishing, uploaded files now exist on the server, but keep the local copies for this session so previews don't reload
  var published = {};
  function pendingKeep() { Object.keys(pending).forEach(function (p) { published[p] = pending[p]; }); pending = {}; P.setResolver(function (p) { var c = clean(p); return pending[c] ? pending[c].url : published[c] ? published[c].url : p; }); }

  function discard() {
    if (!confirm("بدك تلغي كل التعديلات اللي ما انتشرت؟")) return;
    Object.keys(pending).forEach(function (p) { URL.revokeObjectURL(pending[p].url); });
    pending = {}; toDelete = {}; data = JSON.parse(baseJSON); P.set(data); closeDrawer(); toast("رجع كل شي متل ما هو على الموقع");
  }
  window.addEventListener("beforeunload", function (e) { if (dirtyCount()) { e.preventDefault(); e.returnValue = ""; } });

  /* ======================= boot ======================= */
  [bar, drawer, coverModal, loginModal, remoteModal, pubModal, toastEl, fileInput].forEach(function (el) { document.body.appendChild(el); });
  document.body.classList.add("editing");
  if (!matchMedia("(hover: hover)").matches) document.body.classList.add("ed-touch");
  [["#lbTitle", "اسم المشروع"], ["#lbDesc", "اكتب وصف قصير للمشروع (اختياري)…"]].forEach(function (s) { var el = $(s[0]); if (el) { el.setAttribute("contenteditable", "true"); el.setAttribute("data-ph", s[1]); el.spellcheck = false; } });
  document.addEventListener("portfolio:render", function () { if (data) { decorate(); sendPhone(); } });
  document.body.appendChild(phonePane); setPhone(phoneOn);

  async function start() {
    var json = null;
    try { var pr = await fetch("/api/ping", { cache: "no-store" }); LOCAL = pr.ok && (await pr.json()).local === true; } catch (e) {}
    if (LOCAL) { acctBtn.hidden = true; data = P.data; baseJSON = JSON.stringify(data); decorate(); resumeJob(); toast("اكبس على أي كلام لتعدّله. لما تخلص اكبس نشر التحديث."); return; }
    if (cfg.token) {
      try {
        var r = await fetch("https://api.github.com/repos/" + cfg.owner + "/" + cfg.repo + "/contents/content.json?ref=" + cfg.branch + "&t=" + Date.now(), { headers: Object.assign(ghHeaders(), { Accept: "application/vnd.github.raw+json" }) });
        if (r.ok) json = await r.text();
      } catch (e) {}
    }
    if (json) { data = JSON.parse(json); baseJSON = JSON.stringify(data); P.set(data); }
    else { data = P.data; baseJSON = JSON.stringify(data); decorate(); }
    toast(cfg.token ? "اكبس على أي كلام لتعدّله. لما تخلص اكبس نشر التحديث." : "أهلين! اكبس على أي كلام بالصفحة لتعدّله مباشرة.");
  }
  (function wait() { if (P.data) start(); else setTimeout(wait, 60); })();
})();
