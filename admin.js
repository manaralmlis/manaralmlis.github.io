/* Portfolio control panel — edits content.json, uploads media, and publishes to GitHub in one commit. */
(function () {
  "use strict";

  /* ======================= config & state ======================= */
  var DEFAULT_REPO = { owner: "manaralmlis5-blip", repo: "portfolio", branch: "main" };
  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  };
  var cfg = {
    token: LS.get("pf.token") || "",
    owner: LS.get("pf.owner") || DEFAULT_REPO.owner,
    repo: LS.get("pf.repo") || DEFAULT_REPO.repo,
    branch: DEFAULT_REPO.branch
  };

  var data = null;            // working copy of content.json
  var baseJSON = "";          // last loaded / published content.json
  var pending = {};           // repo path -> { blob, url }  files waiting to be published
  var toDelete = {};          // repo path -> true           files to remove on publish
  var tab = "content";
  var previewLang = "ar";
  var frameReady = false;
  var openVideo = null;       // id of expanded video row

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
    buttonRadius: 999, spacing: 100, reelsPerRow: 4, reelsPerRowMobile: 1.7, playIcon: "top-end", showClient: true, grain: true, timeline: true
  };
  var PRESETS = [
    { name: "برتقالي ليلي", accent: "#ff7a1a", bg: "#0b0b0c", surface: "#16161a", text: "#f4f1ea", muted: "#9a978f" },
    { name: "ذهبي", accent: "#e6b450", bg: "#0c0b09", surface: "#17150f", text: "#f5efe2", muted: "#a39a86" },
    { name: "أحمر سينمائي", accent: "#ff3b3b", bg: "#0b0909", surface: "#171212", text: "#f6eeee", muted: "#a39191" },
    { name: "أزرق", accent: "#4fa3ff", bg: "#090b10", surface: "#121620", text: "#eef2fa", muted: "#8d97a8" },
    { name: "أخضر نيون", accent: "#3ddc84", bg: "#080b09", surface: "#111713", text: "#ecf5ef", muted: "#8ea395" },
    { name: "بنفسجي", accent: "#9b7bff", bg: "#0b0a10", surface: "#15131e", text: "#f0eefa", muted: "#9893a8" },
    { name: "فاتح", accent: "#ff6a00", bg: "#f5f2ec", surface: "#ffffff", text: "#151412", muted: "#6c685f" }
  ];
  var SECTION_NAMES = { hero: "الواجهة (أول الصفحة)", stats: "الأرقام", work: "الأعمال (الفيديوهات)", services: "الخدمات", about: "نبذة عني", clients: "العملاء والدول", testimonials: "آراء العملاء", contact: "التواصل" };
  var ICON_NAMES = { cut: "مقص (مونتاج)", motion: "موجة (موشن)", camera: "كاميرا", ad: "مكبّر صوت (إعلان)", vfx: "نجمة (مؤثرات)", color: "دائرة (تلوين)", ai: "شريحة (ذكاء اصطناعي)" };
  var LABEL_NAMES = {
    "nav.work": "القائمة: الأعمال", "nav.services": "القائمة: الخدمات", "nav.about": "القائمة: نبذة عني", "nav.contact": "القائمة: تواصل", "nav.cta": "زر التواصل بالأعلى",
    "hero.view": "زر: استعرض أعمالي", "hero.start": "زر: ابدأ مشروعك", "hero.available": "عبارة: متاح لمشاريع",
    "work.eyebrow": "الأعمال: عنوان صغير", "work.title": "الأعمال: العنوان", "work.sub": "الأعمال: الوصف",
    "services.eyebrow": "الخدمات: عنوان صغير", "services.title": "الخدمات: العنوان",
    "about.eyebrow": "نبذة: عنوان صغير", "about.tools": "نبذة: عنوان البرامج",
    "clients.eyebrow": "العملاء: العنوان", "testi.eyebrow": "الآراء: عنوان صغير", "testi.title": "الآراء: العنوان",
    "contact.eyebrow": "التواصل: عنوان صغير", "contact.title": "التواصل: العنوان الكبير", "contact.sub": "التواصل: الوصف",
    "c.whatsapp": "كلمة: واتساب", "c.instagram": "كلمة: إنستغرام", "c.email": "كلمة: الإيميل", "c.location": "كلمة: الموقع",
    "form.title": "الفورم: العنوان", "form.name": "الفورم: الاسم", "form.type": "الفورم: نوع المشروع", "form.msg": "الفورم: الرسالة",
    "form.send": "الفورم: زر الإرسال", "form.note": "الفورم: ملاحظة", "form.hello": "أول جملة برسالة الواتساب", "form.lname": "الرسالة: كلمة الاسم",
    "form.ltype": "الرسالة: كلمة المشروع", "form.other": "خيار: أخرى", "footer.top": "الفوتر: للأعلى", "badge.rec": "شارة: قيد المونتاج",
    "badge.years": "شارة: السنوات والدول", "lb.client": "كلمة: العميل"
  };

  /* ======================= helpers ======================= */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function getPath(obj, path) { return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj); }
  function setPath(obj, path, val) {
    var ks = path.split("."), o = obj;
    for (var i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[ks[i]]; }
    o[ks[ks.length - 1]] = val;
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
    del: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24"><path d="M12 16V4M6 10l6-6 6 6M4 20h16"/></svg>'
  };
  function icoBtn(name, title, onclick, cls) { return h("button", { type: "button", class: "mini " + (cls || ""), title: title, "aria-label": title, html: ICO[name], onclick: onclick }); }

  var toastTimer;
  function toast(msg, isErr) {
    var t = $("#toast"); t.textContent = msg; t.className = "toast show" + (isErr ? " err" : "");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.className = "toast"; }, 3600);
  }

  /* ======================= dirty state & preview ======================= */
  function dirtyCount() {
    var n = Object.keys(pending).filter(function (p) { return isReferenced(p); }).length + Object.keys(toDelete).length;
    if (JSON.stringify(data) !== baseJSON) n++;
    return n;
  }
  function refreshStatus() {
    var n = data ? dirtyCount() : 0;
    var s = $("#status");
    s.innerHTML = "";
    s.appendChild(h("span", { class: "pill" + (n ? " dirty" : "") }, [h("i"), n ? "في تعديلات ما انتشرت بعد" : "كل شي منشور"]));
    if (!cfg.token) s.appendChild(h("span", { text: "· الحساب غير مربوط" }));
    $("#discardBtn").hidden = !n;
    $("#publishBtn").disabled = !n;
    $("#accountBtn").classList.toggle("connected", !!cfg.token);
  }
  var previewTimer;
  function changed(scrollTo) {
    refreshStatus();
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function () { sendPreview(scrollTo); }, 120);
  }
  function previewData() {
    var d = clone(data);
    function swap(v) { var p = clean(v); return pending[p] ? pending[p].url : v; }
    (d.works || []).forEach(function (w) { ["video", "preview", "poster"].forEach(function (k) { if (w[k]) w[k] = swap(w[k]); }); });
    if (d.photo) d.photo = swap(d.photo);
    if (d.photoHero) d.photoHero = swap(d.photoHero);
    return d;
  }
  function sendPreview(scrollTo) {
    var f = $("#preview");
    if (!frameReady || !data || !f.contentWindow) return;
    f.contentWindow.postMessage({ type: "portfolio-preview", data: previewData(), lang: previewLang, scrollTo: scrollTo || null }, location.origin);
  }
  window.addEventListener("message", function (e) {
    if (e.origin !== location.origin || !e.data) return;
    if (e.data.type === "portfolio-ready") { frameReady = true; sendPreview(); }
  });

  /* ======================= form building blocks ======================= */
  function scrollGroup(section) { return function () { sendPreview(section); }; }
  function group(title, sub, kids, opts) {
    opts = opts || {};
    var d = h("details", { class: "group", open: opts.open || null }, [
      h("summary", null, [title, sub ? h("small", { text: sub }) : null]),
      h("div", { class: "body" }, kids)
    ]);
    if (opts.section) d.addEventListener("toggle", function () { if (d.open) sendPreview(opts.section); });
    return d;
  }
  function input(path, opts) {
    opts = opts || {};
    var tag = opts.multi ? "textarea" : "input";
    var el = h(tag, { type: opts.multi ? null : "text", rows: opts.multi ? (opts.rows || 3) : null, dir: opts.dir || null, placeholder: opts.ph || null, spellcheck: "false" });
    el.value = getPath(data, path) == null ? "" : getPath(data, path);
    el.addEventListener("input", function () { setPath(data, path, opts.number ? el.value : el.value); if (opts.oninput) opts.oninput(el.value); changed(); });
    return el;
  }
  function fld(label, control, hint) {
    return h("label", { class: "fld" }, [h("span", null, [label]), control, hint ? h("p", { class: "hint", text: hint }) : null]);
  }
  function text(label, path, opts) { return fld(label, input(path, opts), opts && opts.hint); }
  function bi(label, path, opts) {
    opts = opts || {};
    if (typeof getPath(data, path) !== "object" || getPath(data, path) === null) setPath(data, path, { en: getPath(data, path) || "", ar: getPath(data, path) || "" });
    return h("div", { class: "fld" }, [
      h("span", null, [label]),
      h("div", { class: "bi" }, [
        h("div", { class: "lang", "data-l": "ع" }, [input(path + ".ar", { multi: opts.multi, rows: opts.rows, oninput: opts.oninput })]),
        h("div", { class: "lang", "data-l": "EN" }, [input(path + ".en", { multi: opts.multi, rows: opts.rows, dir: "ltr", oninput: opts.oninput })])
      ]),
      opts.hint ? h("p", { class: "hint", text: opts.hint }) : null
    ]);
  }
  function toggle(label, path, def) {
    var cur = getPath(data, path); if (cur == null) cur = def;
    var cb = h("input", { type: "checkbox", checked: cur !== false || null });
    cb.addEventListener("change", function () { setPath(data, path, cb.checked); changed(); });
    return h("label", { class: "toggle" }, [h("span", { text: label }), cb, h("span", { class: "sw" })]);
  }
  function range(label, path, min, max, step, unit, def) {
    var cur = getPath(data, path); if (cur == null) cur = def;
    var out = h("output", { text: cur + (unit || "") });
    var r = h("input", { type: "range", min: min, max: max, step: step, value: cur });
    r.addEventListener("input", function () { var v = parseFloat(r.value); setPath(data, path, v); out.textContent = v + (unit || ""); changed(); });
    var reset = h("button", { type: "button", class: "reset-mini", text: "افتراضي", onclick: function () { r.value = def; r.dispatchEvent(new Event("input")); } });
    return h("div", { class: "fld" }, [h("span", null, [label, reset]), h("div", { class: "range" }, [r, out])]);
  }
  function color(label, path) {
    var c = h("input", { type: "color", value: getPath(data, path) || "#000000" });
    c.addEventListener("input", function () { setPath(data, path, c.value); changed(); });
    return h("label", { class: "color" }, [c, h("span", { text: label })]);
  }
  function select(label, path, options, onchange) {
    var s = h("select");
    Object.keys(options).forEach(function (k) { s.appendChild(h("option", { value: k, text: options[k] })); });
    s.value = getPath(data, path) == null ? "" : String(getPath(data, path));
    s.addEventListener("change", function () { var v = s.value; setPath(data, path, /^\d+$/.test(v) ? +v : v); if (onchange) onchange(v); changed(); });
    return fld(label, s);
  }

  /* generic list editor: arrays of objects or strings */
  function listEditor(path, opts) {
    var arr = getPath(data, path); if (!Array.isArray(arr)) { arr = []; setPath(data, path, arr); }
    var box = h("div", { class: "list" });
    function draw() {
      box.innerHTML = "";
      arr.forEach(function (item, i) {
        var bodyKids = opts.fields(path + "." + i, item, i);
        var head = h("div", { class: "item-head" }, [
          h("div", { class: "ttl", text: opts.title(item, i) || "—" }),
          icoBtn("up", "لفوق", function () { move(i, -1); }), icoBtn("down", "لتحت", function () { move(i, 1); }),
          icoBtn("del", "حذف", function () { if (confirm("حذف هالعنصر؟")) { arr.splice(i, 1); draw(); changed(); } }, "del")
        ]);
        head.children[1].disabled = i === 0; head.children[2].disabled = i === arr.length - 1;
        box.appendChild(h("div", { class: "item" }, [head, bodyKids ? h("div", { class: "item-body" }, bodyKids) : null]));
      });
      box.appendChild(h("button", { type: "button", class: "add-btn", html: ICO.plus + "<span>" + (opts.addLabel || "إضافة") + "</span>", onclick: function () { arr.push(opts.make()); draw(); changed(); } }));
    }
    function move(i, d) { var j = i + d; if (j < 0 || j >= arr.length) return; var t = arr[i]; arr[i] = arr[j]; arr[j] = t; draw(); changed(); }
    draw();
    return box;
  }

  /* ======================= panels ======================= */
  var panels = {};

  panels.content = function () {
    var p = [];
    p.push(group("الهوية", "الاسم والمسمى", [
      text("اسم البراند (اللوغو)", "brand", { dir: "ltr" }),
      bi("الاسم الكامل", "name"),
      bi("المسمى المهني", "role"),
      bi("المدينة", "location")
    ], { section: "hero", open: true }));
    p.push(group("الواجهة", "أول شي بيشوفه الزائر", [
      bi("السطر الصغير فوق العنوان", "hero.kicker"),
      bi("العنوان الكبير", "hero.title", { hint: "الكلام اللي بين نجمتين *هيك* بيطلع باللون المميز." }),
      bi("الوصف تحت العنوان", "hero.subtitle", { multi: true, rows: 3 })
    ], { section: "hero" }));
    p.push(group("الأرقام", null, [listEditor("stats", {
      title: function (s) { return s.value + " — " + ((s.label || {}).ar || ""); },
      fields: function (base) { return [text("الرقم", base + ".value", { dir: "ltr", hint: "علامة + بتطلع باللون المميز" }), bi("الوصف", base + ".label")]; },
      make: function () { return { value: "0", label: { ar: "", en: "" } }; }, addLabel: "إضافة رقم"
    })], { section: "stats" }));
    p.push(group("نبذة عني", null, [
      bi("العنوان", "about.title"),
      bi("النبذة", "about.text", { multi: true, rows: 6 }),
      bi("الدراسة", "about.education"),
      h("p", { class: "sec-title", text: "البرامج" }),
      listEditor("tools", {
        title: function (t) { return t.name; },
        fields: function (base) { return [h("div", { class: "row2" }, [text("الاختصار", base + ".short", { dir: "ltr" }), text("الاسم", base + ".name", { dir: "ltr" })]), h("div", { class: "colors" }, [color("لون الاختصار", base + ".color")])]; },
        make: function () { return { short: "Ab", name: "", color: "#9999ff" }; }, addLabel: "إضافة برنامج"
      })
    ], { section: "about" }));
    p.push(group("الخدمات", null, [listEditor("services", {
      title: function (s) { return (s.title || {}).ar; },
      fields: function (base) { return [select("الأيقونة", base + ".icon", ICON_NAMES), bi("الاسم", base + ".title"), bi("الوصف", base + ".text", { multi: true, rows: 2 })]; },
      make: function () { return { icon: "cut", title: { ar: "خدمة جديدة", en: "New service" }, text: { ar: "", en: "" } }; }, addLabel: "إضافة خدمة"
    })], { section: "services" }));
    p.push(group("العملاء والدول", null, [
      h("p", { class: "sec-title", text: "العملاء" }),
      listEditor("clients", {
        title: function (c) { return c; },
        fields: function (base) { return [input(base, { dir: "ltr", oninput: function () {} })]; },
        make: function () { return "Client"; }, addLabel: "إضافة عميل"
      }),
      h("p", { class: "sec-title", text: "الدول" }),
      listEditor("countries", {
        title: function (c) { return (c.flag || "") + " " + ((c.name || {}).ar || ""); },
        fields: function (base) { return [text("العلم (إيموجي)", base + ".flag"), bi("اسم الدولة", base + ".name")]; },
        make: function () { return { flag: "🏳️", name: { ar: "", en: "" } }; }, addLabel: "إضافة دولة"
      })
    ], { section: "clients" }));
    p.push(group("آراء العملاء", "بيظهر القسم بس إذا في آراء", [listEditor("testimonials", {
      title: function (q) { return q.name; },
      fields: function (base) { return [text("اسم العميل", base + ".name"), bi("صفته", base + ".role"), bi("الرأي", base + ".text", { multi: true, rows: 3 })]; },
      make: function () { return { name: "", role: { ar: "", en: "" }, text: { ar: "", en: "" } }; }, addLabel: "إضافة رأي"
    })], { section: "testimonials" }));
    p.push(group("التواصل", null, [
      text("رقم الواتساب", "whatsapp", { dir: "ltr", hint: "مع رمز الدولة، مثلاً 963952651066" }),
      text("إنستغرام", "instagram", { dir: "ltr", hint: "اسم الحساب بدون @" }),
      text("الإيميل (اختياري)", "email", { dir: "ltr" })
    ], { section: "contact" }));
    if (!data.labels) data.labels = { ar: {}, en: {} };
    function labelInput(lng, k) {   // label keys contain dots ("nav.work"), so bind directly instead of by path
      if (!data.labels[lng]) data.labels[lng] = {};
      var el = h("input", { type: "text", dir: lng === "en" ? "ltr" : null, spellcheck: "false" });
      el.value = data.labels[lng][k] || "";
      el.addEventListener("input", function () { data.labels[lng][k] = el.value; changed(); });
      return el;
    }
    var labelKids = Object.keys(LABEL_NAMES).map(function (k) {
      return h("div", { class: "fld" }, [h("span", { text: LABEL_NAMES[k] }), h("div", { class: "bi" }, [
        h("div", { class: "lang", "data-l": "ع" }, [labelInput("ar", k)]),
        h("div", { class: "lang", "data-l": "EN" }, [labelInput("en", k)])
      ])]);
    });
    p.push(group("نصوص الأزرار والعناوين", "كل الكلام الثابت بالموقع", labelKids));
    return p;
  };

  /* ---------- videos ---------- */
  panels.videos = function () {
    var zone = h("div", { class: "upload-zone", onclick: function () { $("#videoInput").click(); } }, [
      h("b", { html: ICO.plus + "<span>إضافة فيديو</span>" }),
      h("small", { text: "اضغط أو اسحب فيديو لهون · MP4 · يفضّل أقل من 50 ميغا" })
    ]);
    ["dragenter", "dragover"].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add("drag"); }); });
    ["dragleave", "drop"].forEach(function (ev) { zone.addEventListener(ev, function () { zone.classList.remove("drag"); }); });
    zone.addEventListener("drop", function (e) { e.preventDefault(); addVideos(e.dataTransfer.files); });

    var reels = data.works.filter(function (w) { return !w.wide; }), wides = data.works.filter(function (w) { return w.wide; });
    var list = h("div", { class: "vlist" });
    list.appendChild(h("div", { class: "section-tag", text: "فيديوهات طولية (" + reels.length + ") — بتطلع بالكاروسيل" }));
    reels.forEach(function (w) { list.appendChild(videoRow(w, reels)); });
    list.appendChild(h("div", { class: "section-tag", text: "فيديوهات عرضية (" + wides.length + ") — بتطلع كبيرة تحت" }));
    wides.forEach(function (w) { list.appendChild(videoRow(w, wides)); });
    return [zone, list];
  };

  function heroIds() { if (!data.hero) data.hero = {}; if (!Array.isArray(data.hero.showcase)) data.hero.showcase = []; return data.hero.showcase; }
  function videoRow(w, sameKind) {
    var idx = sameKind.indexOf(w), isOpen = openVideo === w.id, inHero = heroIds().indexOf(w.id) > -1;
    var posterUrl = pending[clean(w.poster)] ? pending[clean(w.poster)].url : w.poster;
    var thumb = h("div", { class: "vthumb" + (w.wide ? " wide" : ""), style: { backgroundImage: posterUrl ? "url('" + posterUrl + "')" : "" } }, [pending[clean(w.video)] ? h("span", { class: "new", text: "جديد" }) : null]);
    var head = h("div", { class: "vhead" }, [
      thumb,
      h("div", { class: "vmeta" }, [h("b", { text: (w.title && w.title.ar) || (w.title && w.title.en) || "بدون اسم" }), h("small", null, [
        w.client ? h("span", { class: "tag", text: w.client }) : null, inHero ? h("span", { class: "tag hero", text: "بالواجهة" }) : null
      ])]),
      icoBtn("up", "لفوق", function () { moveWork(w, sameKind, -1); }),
      icoBtn("down", "لتحت", function () { moveWork(w, sameKind, 1); }),
      icoBtn("edit", "تعديل", function () { openVideo = isOpen ? null : w.id; render(); }),
      icoBtn("del", "حذف", function () { deleteWork(w); }, "del")
    ]);
    head.children[2].disabled = idx === 0; head.children[3].disabled = idx === sameKind.length - 1;
    var row = h("div", { class: "vitem" + (isOpen ? " open" : "") }, [head]);
    if (isOpen) {
      var base = "works." + data.works.indexOf(w);
      var heroToggle = h("input", { type: "checkbox", checked: inHero || null });
      heroToggle.addEventListener("change", function () {
        var ids = heroIds(), at = ids.indexOf(w.id);
        if (heroToggle.checked && at < 0) { if (ids.length >= 3) { heroToggle.checked = false; toast("الواجهة بتعرض 3 فيديوهات بالحد الأقصى، شيل واحد أول"); return; } ids.push(w.id); }
        if (!heroToggle.checked && at > -1) ids.splice(at, 1);
        changed("hero"); render();
      });
      var wideToggle = h("input", { type: "checkbox", checked: w.wide || null });
      wideToggle.addEventListener("change", function () { w.wide = wideToggle.checked; changed("work"); render(); });
      row.appendChild(h("div", { class: "vbody" }, [
        bi("اسم المشروع", base + ".title", { oninput: function () { head.querySelector(".vmeta b").textContent = w.title.ar || w.title.en; } }),
        bi("وصف قصير (بيطلع لما ينفتح الفيديو)", base + ".desc", { multi: true, rows: 2 }),
        text("اسم العميل (اختياري)", base + ".client", { dir: "ltr" }),
        h("label", { class: "toggle" }, [h("span", { text: "يظهر بالواجهة (أول الصفحة)" }), heroToggle, h("span", { class: "sw" })]),
        h("label", { class: "toggle" }, [h("span", { text: "فيديو عرضي (أفقي)" }), wideToggle, h("span", { class: "sw" })]),
        h("div", { class: "vbtns" }, [
          h("button", { type: "button", class: "btn ghost sm", text: "تغيير الغلاف", onclick: function () { pickCover(w); } }),
          h("button", { type: "button", class: "btn ghost sm", text: "استبدال الفيديو", onclick: function () { replaceVideo(w); } })
        ])
      ]));
    }
    return row;
  }
  function moveWork(w, sameKind, d) {
    var i = sameKind.indexOf(w), other = sameKind[i + d];
    if (!other) return;
    var a = data.works.indexOf(w), b = data.works.indexOf(other);
    data.works[a] = other; data.works[b] = w;
    changed("work"); render();
  }
  function markDelete(path) {
    var p = clean(path); if (!p) return;
    if (pending[p]) { URL.revokeObjectURL(pending[p].url); delete pending[p]; return; }
    if (/^media\//.test(p)) toDelete[p] = true;
  }
  function deleteWork(w) {
    if (!confirm("حذف \"" + ((w.title && w.title.ar) || "الفيديو") + "\" من الموقع؟")) return;
    data.works.splice(data.works.indexOf(w), 1);
    var ids = heroIds(), at = ids.indexOf(w.id); if (at > -1) ids.splice(at, 1);
    ["video", "preview", "poster"].forEach(function (k) { if (w[k]) markDelete(w[k]); });
    changed("work"); render(); toast("انحذف — بيروح من الموقع لما تنشر");
  }

  /* ---------- media processing in the browser ---------- */
  function loadVideoMeta(url) {
    return new Promise(function (res, rej) {
      var v = document.createElement("video");
      v.preload = "metadata"; v.muted = true; v.playsInline = true; v.src = url;
      v.onloadedmetadata = function () { res(v); };
      v.onerror = function () { rej(new Error("الملف ما بينقرأ كفيديو بالمتصفح")); };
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
      v.onseeked = function () { v.onseeked = null; setTimeout(draw, 60); };
      v.currentTime = Math.min(at, Math.max(0, v.duration - 0.1));
    });
  }
  function addPending(path, blob) { var url = URL.createObjectURL(blob); pending[path] = { blob: blob, url: url }; delete toDelete[path]; return url; }
  function extOf(file) { var m = /\.(\w+)$/.exec(file.name || ""); return (m ? m[1] : "mp4").toLowerCase(); }

  async function prepareVideo(file) {
    if (!/^video\//.test(file.type) && !/\.(mp4|webm|mov|m4v)$/i.test(file.name)) throw new Error(file.name + ": هاد مو فيديو");
    if (file.size > 95 * 1048576) throw new Error(file.name + " حجمه " + mb(file.size) + " — الحد الأقصى 95 ميغا. اضغطه أول (مثلاً بـ HandBrake) وجرّب مرة تانية.");
    var tmpUrl = URL.createObjectURL(file);
    var v = await loadVideoMeta(tmpUrl);
    var poster = await grabFrame(v, v.duration * 0.3, v.videoWidth > v.videoHeight ? 960 : 540);
    URL.revokeObjectURL(tmpUrl);
    return { width: v.videoWidth, height: v.videoHeight, duration: v.duration, poster: poster, ext: extOf(file) === "webm" ? "webm" : "mp4" };
  }

  async function addVideos(files) {
    files = Array.prototype.slice.call(files || []);
    if (!files.length) return;
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      try {
        toast("عم جهّز " + f.name + "…");
        var info = await prepareVideo(f);
        var id = uid(), vPath = "media/" + id + "." + info.ext, pPath = "media/" + id + ".jpg";
        addPending(vPath, f); addPending(pPath, info.poster);
        var base = f.name.replace(/\.[^.]+$/, "");
        var w = { id: id, title: { ar: base, en: base }, desc: { ar: "", en: "" }, client: "", wide: info.width > info.height, video: vPath, preview: "", poster: pPath };
        data.works.unshift(w);
        openVideo = id;
        if (f.size > 50 * 1048576) toast(f.name + " حجمه " + mb(f.size) + " — رح يشتغل، بس يفضّل تضغطه ليفتح أسرع عالموبايل");
        else toast("انضاف — عدّل اسمه وانشر");
      } catch (err) { toast(err.message, true); }
    }
    changed("work"); render();
  }
  $("#videoInput").addEventListener("change", function (e) { addVideos(e.target.files); e.target.value = ""; });

  function replaceVideo(w) {
    var inp = h("input", { type: "file", accept: "video/mp4,video/webm,video/quicktime" });
    inp.addEventListener("change", async function () {
      var f = inp.files[0]; if (!f) return;
      try {
        toast("عم جهّز الفيديو…");
        var info = await prepareVideo(f);
        var stamp = Date.now().toString(36);
        ["video", "preview", "poster"].forEach(function (k) { if (w[k]) markDelete(w[k]); });
        w.video = "media/" + w.id + "-" + stamp + "." + info.ext; w.poster = "media/" + w.id + "-" + stamp + ".jpg"; w.preview = "";
        addPending(w.video, f); addPending(w.poster, info.poster);
        w.wide = info.width > info.height;
        changed("work"); render(); toast("تبدّل الفيديو");
      } catch (err) { toast(err.message, true); }
    });
    inp.click();
  }

  var coverFor = null;
  function pickCover(w) {
    coverFor = w;
    var v = $("#coverVideo");
    var url = pending[clean(w.video)] ? pending[clean(w.video)].url : w.video;
    v.src = url; v.currentTime = 0;
    openModal("#coverModal");
  }
  function setCover(blob) {
    var w = coverFor; if (!w) return;
    if (w.poster) markDelete(w.poster);
    w.poster = "media/" + w.id + "-c" + Date.now().toString(36) + ".jpg";
    addPending(w.poster, blob);
    closeModals(); changed("work"); render(); toast("تغيّر الغلاف");
  }
  $("#coverUse").addEventListener("click", async function () {
    var v = $("#coverVideo");
    try { v.pause(); var b = await grabFrame(v, null, v.videoWidth > v.videoHeight ? 960 : 540); setCover(b); }
    catch (e) { toast("ما قدرت آخد اللقطة — جرّب ترفع صورة بدالها", true); }
  });
  $("#coverFile").addEventListener("change", async function (e) {
    var f = e.target.files[0]; e.target.value = ""; if (!f) return;
    setCover(await resizeImage(f, 960));
  });

  function resizeImage(file, maxSide) {
    return new Promise(function (res, rej) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var s = Math.min(1, maxSide / Math.max(img.width, img.height));
        var c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { res(b); }, "image/jpeg", 0.88);
      };
      img.onerror = function () { rej(new Error("الصورة ما انقرت")); };
      img.src = url;
    });
  }

  /* ---------- design ---------- */
  panels.design = function () {
    if (!data.theme) data.theme = clone(DEFAULT_THEME);
    var th = data.theme;
    Object.keys(DEFAULT_THEME).forEach(function (k) { if (th[k] == null) th[k] = DEFAULT_THEME[k]; });
    var p = [];

    function fontPicker(key) {
      var box = h("div", { class: "fonts" });
      Object.keys(FONTS).forEach(function (name) {
        loadAdminFont(name);
        box.appendChild(h("button", { type: "button", class: "font-opt" + (th[key] === name ? " active" : ""), style: { fontFamily: '"' + name + '"' }, onclick: function () {
          th[key] = name;
          var ws = FONTS[name].split(";").map(Number);
          if (key === "fontHeading" && ws.indexOf(th.headingWeight) < 0) th.headingWeight = ws[ws.length - 1] >= 700 ? 700 : ws[ws.length - 1];
          changed(); render();
        } }, [h("b", { text: "مونتاج Edit" }), h("small", { text: name })]));
      });
      return box;
    }
    var weights = {}; FONTS[th.fontHeading].split(";").forEach(function (w) { weights[w] = WEIGHT_NAMES[w] + " (" + w + ")"; });

    p.push(group("الخطوط", th.fontHeading + (th.fontBody !== th.fontHeading ? " + " + th.fontBody : ""), [
      h("p", { class: "sec-title", text: "خط العناوين" }), fontPicker("fontHeading"),
      select("سماكة العناوين", "theme.headingWeight", weights),
      h("p", { class: "sec-title", text: "خط النصوص" }), fontPicker("fontBody")
    ], { open: true }));

    p.push(group("الأحجام", "بالنسبة المئوية", [
      range("حجم الخط العام", "theme.baseSize", 80, 130, 1, "%", 100),
      range("حجم العناوين", "theme.headingScale", 60, 150, 1, "%", 100),
      range("حجم الخط على الموبايل", "theme.mobileScale", 80, 120, 1, "%", 100),
      range("حجم أسماء الفيديوهات", "theme.cardTitleScale", 60, 160, 1, "%", 100),
      range("المسافات بين الأقسام", "theme.spacing", 40, 160, 1, "%", 100)
    ]));

    var presetBox = h("div", { class: "presets" }, PRESETS.map(function (pr) {
      return h("button", { type: "button", class: "preset", onclick: function () { ["accent", "bg", "surface", "text", "muted"].forEach(function (k) { th[k] = pr[k]; }); changed(); render(); } },
        [h("i", { style: { background: pr.bg, borderColor: pr.accent } }), pr.name]);
    }));
    p.push(group("الألوان", null, [
      h("p", { class: "sec-title", text: "ألوان جاهزة" }), presetBox,
      h("p", { class: "sec-title", text: "أو اختار بنفسك" }),
      h("div", { class: "colors" }, [color("اللون المميز", "theme.accent"), color("الخلفية", "theme.bg"), color("الصناديق", "theme.surface"), color("النص", "theme.text"), color("النص الثانوي", "theme.muted")])
    ]));

    var pill = h("input", { type: "checkbox", checked: th.buttonRadius >= 999 || null });
    var btnRange = range("استدارة الأزرار", "theme.buttonRadius", 0, 30, 1, "px", 30);
    btnRange.hidden = th.buttonRadius >= 999;
    pill.addEventListener("change", function () { th.buttonRadius = pill.checked ? 999 : 12; btnRange.hidden = pill.checked; if (!pill.checked) { btnRange.querySelector("input").value = 12; btnRange.querySelector("output").textContent = "12px"; } changed(); });
    p.push(group("الأشكال", "الصناديق والأزرار", [
      range("استدارة زوايا الصناديق والفيديوهات", "theme.radius", 0, 40, 1, "px", 18),
      h("label", { class: "toggle" }, [h("span", { text: "أزرار دائرية بالكامل" }), pill, h("span", { class: "sw" })]),
      btnRange
    ]));

    var phone = h("div", { class: "pos-phone" });
    var posLabels = { "top-start": "أعلى اليمين", "top-end": "أعلى اليسار", "center": "بالنص", "bottom-end": "أسفل اليسار" };
    Object.keys(posLabels).forEach(function (k) {
      phone.appendChild(h("button", { type: "button", "data-pos": k, title: posLabels[k], class: th.playIcon === k ? "active" : "", onclick: function () { th.playIcon = k; changed("work"); render(); } }));
    });
    var hideIcon = h("input", { type: "checkbox", checked: th.playIcon === "hidden" || null });
    hideIcon.addEventListener("change", function () { th.playIcon = hideIcon.checked ? "hidden" : "top-end"; changed("work"); render(); });
    p.push(group("بطاقات الفيديو", null, [
      h("div", { class: "fld" }, [h("span", { text: "مكان أيقونة التشغيل ▶" }), h("div", { class: "pos-pick" }, [phone, h("div", { class: "pos-side" }, [
        h("span", { text: "اضغط على النقطة اللي بدك ياها." }),
        h("span", { text: "(بالنسخة الإنجليزية بتنعكس الجهة)" }),
        h("label", { class: "toggle" }, [h("span", { text: "إخفاء الأيقونة" }), hideIcon, h("span", { class: "sw" })])
      ])])]),
      range("عدد الفيديوهات بالصف — كمبيوتر", "theme.reelsPerRow", 2, 6, 1, "", 4),
      range("عدد الفيديوهات بالصف — موبايل", "theme.reelsPerRowMobile", 1, 3, 0.1, "", 1.7),
      toggle("إظهار اسم العميل على الفيديو", "theme.showClient", true)
    ], { section: "work" }));

    p.push(group("لمسات", null, [
      toggle("حبيبات الفيلم (Grain) فوق الصفحة", "theme.grain", true),
      toggle("شريط التايملاين تحت الواجهة", "theme.timeline", true),
      h("button", { type: "button", class: "btn danger sm", text: "رجّع كل التصميم للأصل", onclick: function () { if (confirm("ترجيع كل إعدادات التصميم للأصل؟")) { data.theme = clone(DEFAULT_THEME); changed(); render(); } } })
    ]));
    return p;
  };
  var adminFonts = {};
  function loadAdminFont(name) {
    if (adminFonts[name]) return; adminFonts[name] = true;
    var l = document.createElement("link"); l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(name).replace(/%20/g, "+") + ":wght@" + FONTS[name].split(";").slice(-1)[0] + "&display=swap&text=" + encodeURIComponent("مونتاج Edit");
    document.head.appendChild(l);
  }

  /* ---------- sections ---------- */
  panels.sections = function () {
    if (!Array.isArray(data.sections)) data.sections = Object.keys(SECTION_NAMES).map(function (id) { return { id: id, on: true }; });
    var list = h("div", { class: "list" });
    data.sections.forEach(function (s, i) {
      var cb = h("input", { type: "checkbox", checked: s.on !== false || null });
      cb.addEventListener("change", function () { s.on = cb.checked; changed(s.id); render(); });
      var up = icoBtn("up", "لفوق", function () { swap(i, -1); }), down = icoBtn("down", "لتحت", function () { swap(i, 1); });
      up.disabled = i === 0; down.disabled = i === data.sections.length - 1;
      list.appendChild(h("div", { class: "srow" + (s.on === false ? " off" : "") }, [
        h("span", { class: "name", text: SECTION_NAMES[s.id] || s.id }), up, down,
        h("label", { class: "toggle", title: "إظهار / إخفاء" }, [cb, h("span", { class: "sw" })])
      ]));
    });
    function swap(i, d) { var j = i + d, a = data.sections; var t = a[i]; a[i] = a[j]; a[j] = t; changed(a[j].id); render(); }
    return [h("p", { class: "hint", style: { margin: "0 0 12px" }, text: "رتّب أقسام الصفحة، وطفّي أي قسم ما بدك يبين." }), list];
  };

  /* ---------- photos ---------- */
  panels.photos = function () {
    function photoCard(key, title, hint, file) {
      var cur = data[key], url = cur ? (pending[clean(cur)] ? pending[clean(cur)].url : cur) : "";
      var prev = h("div", { class: "photo-prev", text: url ? "" : "ما في صورة" });
      if (url) { var probe = new Image(); probe.onload = function () { prev.style.backgroundImage = "url('" + url + "')"; }; probe.onerror = function () { prev.textContent = "ما في صورة"; }; probe.src = url; }
      var inp = h("input", { type: "file", accept: "image/*", hidden: true });
      inp.addEventListener("change", async function () {
        var f = inp.files[0]; if (!f) return;
        var blob = await resizeImage(f, 1400);
        if (data[key] && clean(data[key]) !== file) markDelete(data[key]);
        if (pending[file]) URL.revokeObjectURL(pending[file].url);
        addPending(file, blob);
        data[key] = file + "?v=" + Date.now().toString(36);
        changed(key === "photo" ? "about" : "hero"); render(); toast("انضافت الصورة");
      });
      return group(title, null, [h("div", { class: "photo-card" }, [prev, h("div", null, [
        h("p", { class: "hint", style: { margin: 0 }, text: hint }),
        h("div", { class: "vbtns" }, [
          h("label", { class: "btn accent sm" }, ["رفع صورة", inp]),
          url ? h("button", { type: "button", class: "btn ghost sm", text: "إزالة", onclick: function () { if (pending[clean(data[key])]) markDelete(data[key]); data[key] = ""; changed(); render(); } }) : null
        ])
      ])])], { open: true, section: key === "photo" ? "about" : "hero" });
    }
    return [
      photoCard("photoHero", "صورة الواجهة", "بتطلع بأول الصفحة جنب العنوان، ومعها فيديوهين صغار. إذا ما في صورة، بتطلع 3 فيديوهات بدالها.", "media/photo-hero.jpg"),
      photoCard("photo", "صورة قسم نبذة عني", "صورة شخصية طولية (عمودية) بتطلع جنب النبذة.", "media/photo.jpg")
    ];
  };

  /* ======================= render & tabs ======================= */
  function render() {
    var panel = $("#panel"), keep = panel.scrollTop;
    var openGroups = $$(".group", panel).map(function (g) { return g.open; });
    panel.innerHTML = "";
    if (!data) { panel.appendChild(h("p", { class: "muted", text: "عم يحمّل…" })); return; }
    if (tab === "preview") return;
    (panels[tab]() || []).forEach(function (el) { panel.appendChild(el); });
    var groups = $$(".group", panel);
    if (openGroups.length === groups.length) groups.forEach(function (g, i) { g.open = openGroups[i]; });
    panel.scrollTop = keep;
    refreshStatus();
  }
  var tabSection = { content: "hero", videos: "work", design: null, sections: null, photos: "about" };
  $$("#tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-tab");
      $$("#tabs button").forEach(function (x) { x.classList.toggle("active", x === b); });
      $("#layout").classList.toggle("show-preview", next === "preview");
      if (next !== tab) { tab = next; $("#panel").scrollTop = 0; render(); }
      if (tabSection[next]) sendPreview(tabSection[next]); else if (next === "preview") sendPreview();
    });
  });
  $$("#deviceSeg button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("#deviceSeg button").forEach(function (x) { x.classList.toggle("active", x === b); });
      $("#frameWrap").classList.toggle("mobile", b.getAttribute("data-device") === "mobile");
    });
  });
  $$("#langSeg button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("#langSeg button").forEach(function (x) { x.classList.toggle("active", x === b); });
      previewLang = b.getAttribute("data-lang"); sendPreview();
    });
  });

  /* ======================= modals ======================= */
  function openModal(sel) { $(sel).hidden = false; }
  function closeModals() { $$(".modal").forEach(function (m) { if (m.id !== "pubModal" || !$("#pubActions").hidden) m.hidden = true; }); var v = $("#coverVideo"); v.pause(); }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal")) closeModals();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModals(); });

  function openLogin(msg) {
    $("#tokenInput").value = "";
    $("#ownerInput").value = cfg.owner; $("#repoInput").value = cfg.repo; $("#repoName").textContent = cfg.repo;
    $("#logoutBtn").hidden = !cfg.token;
    $("#loginBtn").textContent = cfg.token ? "تحديث المفتاح" : "ربط الحساب";
    var m = $("#loginMsg"); m.className = "msg" + (msg ? " ok" : ""); m.textContent = msg || (cfg.token ? "الحساب مربوط ✓" : "");
    openModal("#loginModal");
  }
  $("#accountBtn").addEventListener("click", function () { openLogin(); });
  $("#loginBtn").addEventListener("click", async function () {
    var tok = $("#tokenInput").value.trim() || cfg.token, m = $("#loginMsg");
    var owner = $("#ownerInput").value.trim() || DEFAULT_REPO.owner, repo = $("#repoInput").value.trim() || DEFAULT_REPO.repo;
    if (!tok) { m.className = "msg err"; m.textContent = "الصق المفتاح أول."; return; }
    m.className = "msg"; m.textContent = "عم اتأكد…";
    try {
      var r = await fetch("https://api.github.com/repos/" + owner + "/" + repo, { headers: ghHeaders(tok) });
      if (r.status === 401) throw new Error("المفتاح غلط أو منتهي.");
      if (r.status === 404) throw new Error("ما لقيت المستودع، أو المفتاح ما إلو صلاحية عليه. تأكد إنك اخترت " + repo + " بـ Repository access.");
      var j = await r.json();
      if (!j.permissions || !j.permissions.push) throw new Error("المفتاح ما فيه صلاحية كتابة. خلّي Contents = Read and write.");
      cfg.token = tok; cfg.owner = owner; cfg.repo = repo; cfg.branch = j.default_branch || "main";
      LS.set("pf.token", tok); LS.set("pf.owner", owner); LS.set("pf.repo", repo);
      m.className = "msg ok"; m.textContent = "تمام، انربط الحساب ✓";
      refreshStatus();
      setTimeout(closeModals, 700);
      if (dirtyCount() === 0) loadContent();
    } catch (err) { m.className = "msg err"; m.textContent = err.message || "صار خطأ بالاتصال."; }
  });
  $("#logoutBtn").addEventListener("click", function () {
    cfg.token = ""; LS.set("pf.token", null); refreshStatus(); closeModals(); toast("انفصل الحساب عن هالجهاز");
  });

  /* ======================= GitHub ======================= */
  function ghHeaders(tok) { return { Authorization: "Bearer " + (tok || cfg.token), Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }; }
  async function gh(path, opts) {
    opts = opts || {};
    var r = await fetch("https://api.github.com/repos/" + cfg.owner + "/" + cfg.repo + path, {
      method: opts.method || "GET",
      headers: Object.assign(ghHeaders(), opts.body ? { "Content-Type": "application/json" } : {}),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    if (!r.ok) {
      var msg = "GitHub " + r.status;
      try { msg += ": " + (await r.json()).message; } catch (e) {}
      if (r.status === 401) msg = "المفتاح منتهي أو غلط — اربط الحساب من جديد.";
      if (r.status === 403 || r.status === 404) msg += " (تأكد إن المفتاح إلو صلاحية Contents: Read and write على المستودع)";
      throw new Error(msg);
    }
    return r.status === 204 ? null : r.json();
  }
  function blobToBase64(blob) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { res(String(fr.result).split(",")[1] || ""); };
      fr.onerror = function () { rej(fr.error); };
      fr.readAsDataURL(blob);
    });
  }
  function utf8ToBase64(str) { return btoa(unescape(encodeURIComponent(str))); }
  function referencedPaths() {
    var set = {};
    (data.works || []).forEach(function (w) { ["video", "preview", "poster"].forEach(function (k) { if (w[k]) set[clean(w[k])] = true; }); });
    if (data.photo) set[clean(data.photo)] = true;
    if (data.photoHero) set[clean(data.photoHero)] = true;
    return set;
  }
  function isReferenced(p) { return !!referencedPaths()[p]; }

  async function publish() {
    if (!cfg.token) { openLogin(); toast("اربط حسابك أول حتى تقدر تنشر"); return; }
    var refs = referencedPaths();
    var uploads = Object.keys(pending).filter(function (p) { return refs[p]; });
    var deletes = Object.keys(toDelete).filter(function (p) { return !refs[p]; });
    var total = uploads.length + 3, done = 0;
    var bar = $("#pubBar"), txt = $("#pubText");
    function step(msg) { done++; bar.style.width = Math.min(100, Math.round(done / total * 100)) + "%"; txt.textContent = msg; }
    $("#pubTitle").textContent = "جارٍ النشر…"; $("#pubActions").hidden = true; bar.style.width = "3%"; txt.textContent = "عم جهّز…";
    openModal("#pubModal");
    try {
      var ref = await gh("/git/ref/heads/" + cfg.branch);
      var head = await gh("/git/commits/" + ref.object.sha);
      step("عم اتصل بالمستودع…");
      var tree = [];
      for (var i = 0; i < uploads.length; i++) {
        var p = uploads[i], file = pending[p].blob;
        txt.textContent = "عم ارفع " + (i + 1) + " من " + uploads.length + " (" + mb(file.size) + ")…";
        var b64 = await blobToBase64(file);
        var blob = await gh("/git/blobs", { method: "POST", body: { content: b64, encoding: "base64" } });
        tree.push({ path: p, mode: "100644", type: "blob", sha: blob.sha });
        step("انرفع " + (i + 1) + " من " + uploads.length);
      }
      var json = JSON.stringify(data, null, 2) + "\n";
      var cblob = await gh("/git/blobs", { method: "POST", body: { content: utf8ToBase64(json), encoding: "base64" } });
      tree.push({ path: "content.json", mode: "100644", type: "blob", sha: cblob.sha });
      if (deletes.length) {
        var existing = {};
        var full = await gh("/git/trees/" + head.tree.sha + "?recursive=1");
        (full.tree || []).forEach(function (e) { existing[e.path] = true; });
        deletes.filter(function (p) { return existing[p]; }).forEach(function (p) { tree.push({ path: p, mode: "100644", type: "blob", sha: null }); });
      }
      var newTree = await gh("/git/trees", { method: "POST", body: { base_tree: head.tree.sha, tree: tree } });
      var commit = await gh("/git/commits", { method: "POST", body: { message: "تحديث من لوحة التحكم", tree: newTree.sha, parents: [ref.object.sha] } });
      await gh("/git/refs/heads/" + cfg.branch, { method: "PATCH", body: { sha: commit.sha } });
      step("تم");
      bar.style.width = "100%";
      Object.keys(pending).forEach(function (p) { URL.revokeObjectURL(pending[p].url); });
      pending = {}; toDelete = {};
      baseJSON = JSON.stringify(data);
      $("#pubTitle").textContent = "انتشر التحديث ✓";
      txt.textContent = "التعديلات صارت على GitHub. الموقع بيتحدّث لحاله خلال دقيقة أو دقيقتين.";
      $("#pubActions").hidden = false;
      refreshStatus(); render();
    } catch (err) {
      $("#pubTitle").textContent = "ما زبط النشر";
      txt.textContent = err.message || String(err);
      $("#pubActions").hidden = false; $("#pubOpen").hidden = true;
      return;
    }
    $("#pubOpen").hidden = false;
  }
  $("#publishBtn").addEventListener("click", publish);
  $("#discardBtn").addEventListener("click", function () {
    if (!confirm("بدك تلغي كل التعديلات اللي ما انتشرت؟")) return;
    Object.keys(pending).forEach(function (p) { URL.revokeObjectURL(pending[p].url); });
    pending = {}; toDelete = {}; openVideo = null;
    data = JSON.parse(baseJSON); render(); changed(); toast("رجع كل شي متل ما هو على الموقع");
  });
  window.addEventListener("beforeunload", function (e) { if (data && dirtyCount()) { e.preventDefault(); e.returnValue = ""; } });

  /* ======================= load ======================= */
  async function loadContent() {
    try {
      var json;
      if (cfg.token) {
        var r = await fetch("https://api.github.com/repos/" + cfg.owner + "/" + cfg.repo + "/contents/content.json?ref=" + cfg.branch + "&t=" + Date.now(), { headers: Object.assign(ghHeaders(), { Accept: "application/vnd.github.raw+json" }) });
        if (r.ok) json = await r.text();
      }
      if (!json) json = await (await fetch("content.json?v=" + Date.now(), { cache: "no-store" })).text();
      data = JSON.parse(json);
      if (!data.works) data.works = [];
      baseJSON = JSON.stringify(data);
      render(); sendPreview();
    } catch (err) {
      $("#panel").innerHTML = "";
      $("#panel").appendChild(h("p", { class: "msg err", text: "ما قدرت حمّل المحتوى: " + err.message }));
    }
  }
  refreshStatus();
  render();
  loadContent();
  if (!cfg.token) setTimeout(function () { toast("أهلين! عدّل وشوف المعاينة. لما تخلص اربط حسابك (أيقونة الشخص) وانشر."); }, 600);
})();
